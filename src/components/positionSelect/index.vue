<template>
  <div class="bdMapDiv">
    <div style="display:flex;align-items: center;" v-if="mapType === ''">
      <img :src="displayText === '已选择'?blueCheck:grayCheck" alt="" style="width:20px;height:20px;margin-right:10px;">
      <span
        style="width:60px;font-size:16px;cursor:pointer;margin-right:30px;font-family:Source Han Sans CN-Regular;font-weight: bold;"
        :style="displayText === '已选择'?'color:#1A99FF;':'color:#B1B9C1;'"
        @click="handleOpen"
      >{{ displayText }}</span>
      <span class="select-location">{{ state.positionForm.address ? state.positionForm.address : '' }}</span>
    </div>
    <div v-else>
      <el-button type="primary" @click="visible = true">地图选点</el-button>
    </div>

    <el-dialog
      v-model="visible"
      title="选取坐标"
      append-to-body
      draggable
      class="el-dialog_none"
    >
      <el-form
        ref="positionFormRef"
        :rules="state.rules"
        :model="positionForm"
        label-position="left"
        label-width="80px"
        requireAsteriskPosition="right"
      >
        <el-row>
          <el-col :span="8">
            <el-form-item label="省" prop="provinceId">
              <el-select-v2
                v-model="positionForm.provinceId"
                filterable
                placeholder="请选择省"
                :options="provinceList"
                @change="changeProvince"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="市" prop="cityId">
              <el-select-v2
                v-model="positionForm.cityId"
                filterable
                placeholder="请选择市"
                :options="cityList"
                @change="changeCity"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="区/县" prop="countyId">
              <el-select-v2
                v-model="positionForm.countyId"
                filterable
                placeholder="请选择区/县"
                :options="countyList"
                @change="changeCounty"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="街道" prop="streetId">
              <el-select-v2
                v-model="positionForm.streetId"
                filterable
                placeholder="请选择街道"
                :options="streetList"
                @change="changeStreet"
              />
            </el-form-item>
          </el-col>
          <el-col :span="16">
            <el-form-item label="详细地址" prop="detailAddress" class="detailAdress">
              <el-input
                v-model="positionForm.detailAddress"
                type="text"
                class="filter-item"
                placeholder="请输入详细地址"
                @input="changeDetail"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

      <div id="map"></div>
      <div class="position">
              <div class="number">
                <span> <span style="font-weight: 700;">纬度：</span>{{ positionForm.latitude }}</span>
                <span><span style="font-weight: 700;">经度：</span>{{ positionForm.longitude }}</span>
              </div>
              <div class="notice"> <i class="icon iconfont icon-a-zu18722"></i><span>点击地图选择项目位置</span></div>
        </div>

      <template #footer>
        <div class="dialog-footer">
          <el-button @click="visible = false">取消</el-button>
          <el-button type="primary" @click="surePosition">确定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>
<script lang="ts">
export default {
  name: 'BaiDuMap'
}
</script>
<script setup lang="ts">
import { getCurrentInstance, nextTick, onMounted, reactive, ref, toRefs, watch } from 'vue';
import { AreaFormData, AreaItem, AreaPageResult } from '@/types';
import { sessionStorage } from '@/utils/storage';
import blueCheck from '@/assets/img/blueCheck.png'
import grayCheck from '@/assets/img/grayCheck.png'
const { proxy }:any = getCurrentInstance();

const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  location: {
    type: Object,
    default: () => {
      return {};
    }
  },
  isChoose: {
    type: Boolean,
    default: false
  },
  customRules:{
    type : Object,
    default : ()=>{ return {}}
  },
  mapType: {
    type: String,
    default: ''
  },

})

const emit = defineEmits(['getLocation'])

const state = reactive({
  visible: false,
  isChecked: false,
  displayText: '未选择',
  positionForm: {} as AreaFormData,
  // 行政区列表
  provinceList: [],
  cityList: [],
  countyList: [],
  streetList: [],
  rules: {
    provinceId: [{ required: true, message: '请选择省', trigger: 'change' }],
    cityId: [{ required: true, message: '请选择市', trigger: 'change' }],
    countyId: [{ required: true, message: '请选择区/县', trigger: 'change' }],
    streetId: [{ required: false, message: '请选择街道', trigger: 'change' }],
    detailAddress: [{ required: false, message: '请填写详细地址' }],
    },
  currentProvinceName: '',
  currentCityName: '',
  currentCountyName: '',
  currentStreetName: '',
  marker: null as any,
  map: {} as any
})

const {
  visible,
  isChecked,
  displayText,
  positionForm,
  provinceList,
  cityList,
  countyList,
  streetList,
  currentProvinceName,
  currentCityName,
  currentCountyName,
  currentStreetName,
  marker,
  map
} = toRefs(state)

  // 初始化
  onMounted(() => {
    initData();
  })

  function initData(){
    getProvince();
    // 合并地图组件自定义规则
    for (let key in state.rules) {
      state.rules[key as keyof typeof state.rules][0] = Object.assign(state.rules[key as keyof typeof state.rules][0],props.customRules[key as keyof typeof props.customRules])
    }

    state.isChecked = props.isChoose;
    state.displayText = props.isChoose ? '已选择' : '未选择';
    const proto = Object.getPrototypeOf(props.location);
    state.positionForm = Object.assign({}, Object.create(proto), props.location);
  }

  watch(() => props.location, (val) => {
    initData();
  }, {deep: true, immediate: true})

  watch(
    () => state.visible,
    (val) => {
      if(val) {
        state.displayText = props.isChoose ? '已选择' : '未选择';
        nextTick(() => {
          // if(!state.map) {
            initMap();
            // if(props.mapType !== '' && props.location.longitude && props.location.latitude) {
            //   addMarker()
            // }
          // }
        })
      }
    },
    {
      deep: true,
      immediate: true
    }
  )

  watch(
    () => props.isChoose,
    (val) => {
      state.isChecked = val;
      state.displayText = val ? '已选择' : '未选择';
    },
    {
      deep: true,
      immediate: true
    }
  )

  watch(
    () => state.positionForm.provinceId,
    (val) => {
      if(val) {
        // 获取城市
        state.currentCityName = '';
        getCity(val);
        state.countyList = [];
        state.streetList = [];
      }
    },
    {
      deep: true,
      immediate: true
    }
  )

  watch(
    () => state.positionForm.cityId,
    (val) => {
      if(val) {
        state.currentCountyName = '';
        // 获取区县
        getCounty(val);
        state.streetList = [];
      }
    },
    {
      deep: true,
      immediate: true
    }
  )

  watch(
    () => state.positionForm.countyId,
    (val) => {
      if(val) {
        state.currentStreetName = '';
        // 获取街道
        getStreet(val);
      }
    },
    {
      deep: true,
      immediate: true
    }
  )

  watch(
    () => state.positionForm.detailAddress,
    (val) => {
      if(val && state.visible) {
        // addMarker()
      }
    },
    {
      deep: true,
      immediate: true
    }
  )
  // 通过经纬度获取具体地址
  function getLocation(loc:any){
    const BMap = (window as any).BMap;
    const geoc = new BMap.Geocoder();
    const point = new BMap.Point(loc.lng,loc.lat);
    geoc.getLocation(point, (rs:any) => {
      const addComp = rs.addressComponents;
      const surPois = rs.surroundingPois;
      const pId:any = state.provinceList.find((item:any) => item.label === addComp.province);
      positionForm.value.provinceId = pId.value
      getCity(pId.value).then(async ()=>{
        const cId:any = state.cityList.find((item:any) => item.label === addComp.city)
        positionForm.value.cityId = cId.value||undefined;
        await getCounty(cId.value)
      }).then(()=>{
        const sId:any = state.countyList.find((item:any) => item.label === addComp.district )
        positionForm.value.countyId = sId.value||undefined;
        positionForm.value.streetId = undefined;
      })
      positionForm.value.detailAddress = surPois[0]?.title
    });
  }

  // 初始化地图
  function initMap() {
    const BMap = (window as any).BMap;
    state.map = new BMap.Map('map');
    let pointLongitude = 111.388205;
    let pointLatitude = 22.248484;
    if(props.location.longitude && props.location.latitude){
      pointLongitude = props.location.longitude
      pointLatitude = props.location.latitude
    }
    const point = new BMap.Point(pointLongitude, pointLatitude);
    state.map.addEventListener('click',(e:any)=>{
      const clickPoint = e.point;
      state.positionForm.latitude = clickPoint.lat
      state.positionForm.longitude = clickPoint.lng
      const marker = new BMap.Marker(clickPoint);
      state.map.clearOverlays();
      state.map.addOverlay(marker);
      state.map.addOverlay(marker);
      state.positionForm.detailAddress = ''
      if(props.customRules.countyId){
        state.positionForm.countyId = undefined
        state.positionForm.cityId = undefined
      }
      getLocation(clickPoint)
    })
    if(state.positionForm.longitude && state.positionForm.longitude !== null) {
        state.map.centerAndZoom(new BMap.Point(state.positionForm.longitude, state.positionForm.latitude), 12)
    } else {
      state.map.centerAndZoom(point, 11)
    }
    state.map.enableScrollWheelZoom(true);
    let markerLongitude = 111.38094669148;
    let markerLatitude = 22.12710328002105;
    if(props.location.longitude && props.location.latitude){
      markerLongitude = props.location.longitude
      markerLatitude = props.location.latitude
    }
    const initMarkerPoint = new BMap.Point(markerLongitude, markerLatitude);
    addMarker(initMarkerPoint);
    // 初始化的时候反选地址
    if(!props.location.address){
        const loc = {
          lng : state.positionForm.longitude,
          lat : state.positionForm.latitude
        }
      getLocation(loc)
    }
  }

  // 获取所有的行政区 - 根节点 - 省
  async function getProvince() {
    const api = await proxy.$api();
    const res = await api.api.areaRest.rootList.request();
    if(res && res.success) {
      state.provinceList = res.result.map((item: any) => ({
        value: item.id,
        label: item.name
      }));
    }
  }

  // 获取所有城市 - 市
  async function getCity(provinceId?: number) {
    const api = await proxy.$api();
    const res = await api.api.areaRest.getChildren.request({ id: provinceId });
    if(res && res.success) {
      state.cityList = res.result = res.result.map((item: any) => ({
        value: item.id,
        label: item.name
      }));
    }
  }

  // 获取所有区、县
  async function getCounty(cityId?: number) {
    const api = await proxy.$api();
    const res = await api.api.areaRest.getChildren.request({ id: cityId });
    if(res && res.success) {
      state.countyList = res.result = res.result.map((item: any) => ({
        value: item.id,
        label: item.name
      }));
    }
  }

  // 获取所有的街道
  async function getStreet(countyId?: number) {
    const api = await proxy.$api();
    const res = await api.api.areaRest.getChildren.request({ id: countyId });
    if(res && res.success) {
      state.streetList = res.result = res.result.map((item: any) => ({
        value: item.id,
        label: item.name
      }));
    }
  }

  // 省改变时执行
  function changeProvince() {
    state.positionForm.cityId = undefined;
    state.positionForm.countyId = undefined;
    state.positionForm.streetId = undefined;
    state.positionForm.detailAddress = '';
    let currentProvince = {} as any;
    currentProvince = state.provinceList.find((item: any) => item.value === state.positionForm.provinceId);
    if(currentProvince) {
      state.currentProvinceName = currentProvince.label;
    }
    addMarker()
    getCity(state.positionForm.provinceId);
  }

  // 市改变时执行
  function changeCity() {
    state.positionForm.countyId = undefined;
    state.positionForm.streetId = undefined;
    state.positionForm.detailAddress = '';
    let currentCity = {} as any;
    currentCity = state.cityList.find((item: any) => item.value === state.positionForm.cityId);
    if(currentCity) {
      state.currentCityName = currentCity.label;
    }
    addMarker()
    getCounty(state.positionForm.cityId);
  }

  // 区、县改变时执行
  function changeCounty() {
    state.positionForm.streetId = undefined;
    state.positionForm.detailAddress = '';
    let currentCounty = {} as any;
    currentCounty = state.countyList.find((item: any) => item.value === state.positionForm.countyId);
    if(currentCounty) {
      state.currentCountyName = currentCounty.label;
    }
    addMarker()
    getStreet(state.positionForm.countyId);
  }

  // 街道改变时执行
  function changeStreet() {
    state.positionForm.detailAddress = '';
    let currentStreet = {} as any;
    currentStreet = state.streetList.find((item: any) => item.value === state.positionForm.streetId);
    if(currentStreet) {
      state.currentStreetName = currentStreet.label;
      state.positionForm.detailAddress = '';
    }
    addMarker()
  }
  // 详细地址改变时执行
  function changeDetail(){
    addMarker()
  }

  // 添加覆盖物
  function addMarker(position?: any) {
    const BMap = (window as any).BMap;
    const myGeo = new BMap.Geocoder();
    if(state.marker !== null) {
      state.map.clearOverlays();
    }
    if(position) {
      state.marker = new BMap.Marker(position, {
        enableDragging: false
      });
      state.map.addOverlay(state.marker);
    } else {
      let currentProvince = {} as any;
        let currentCity = {} as any;
        let currentCounty = {} as any;
        let currentStreet = {} as any;
        currentProvince = state.provinceList.find((item: any) => item.value === state.positionForm.provinceId);
        currentCity = state.cityList.find((item: any) => item.value === state.positionForm.cityId);
        currentCounty = state.countyList.find((item: any) => item.value === state.positionForm.countyId);
        currentStreet = state.streetList.find((item: any) => item.value === state.positionForm.streetId);
        if(currentProvince) {
          state.currentProvinceName = currentProvince.label;
        }
        if(currentCity) {
          state.currentCityName = currentCity.label;
        }
        if(currentCounty) {
          state.currentCountyName = currentCounty.label;
        }
        if(currentStreet) {
          state.currentStreetName = currentStreet.label;
        }
      const address = state.currentProvinceName + state.currentCityName + state.currentCountyName + state.currentStreetName + state.positionForm.detailAddress;
      myGeo.getPoint(address, function(point: any){
        if(point){
          state.map.centerAndZoom(point, 13);
          state.marker = new BMap.Marker(point, {
            enableDragging: false
          });
          state.map.addOverlay(state.marker);
          state.positionForm.longitude = point.lng;
          state.positionForm.latitude = point.lat;
        }else{
            alert('您选择的地址没有解析到结果！');
        }
      }, state.currentProvinceName)
    }
  }

  // 确定
  const positionFormRef = ref();
  function surePosition() {
    state.isChecked = true;
    positionFormRef.value.validate((valid: any) => {
      if(valid) {
        let currentProvince = {} as any;
        let currentCity = {} as any;
        let currentCounty = {} as any;
        let currentStreet = {} as any;
        currentProvince = state.provinceList.find((item: any) => item.value === state.positionForm.provinceId);
        currentCity = state.cityList.find((item: any) => item.value === state.positionForm.cityId);
        currentCounty = state.countyList.find((item: any) => item.value === state.positionForm.countyId);
        currentStreet = state.streetList.find((item: any) => item.value === state.positionForm.streetId);
        if(currentProvince) {
          state.currentProvinceName = currentProvince.label;
        }
        if(currentCity) {
          state.currentCityName = currentCity.label;
        }
        if(currentCounty) {
          state.currentCountyName = currentCounty.label;
        }
        if(currentStreet) {
          state.currentStreetName = currentStreet.label;
        }
        state.positionForm.address = state.currentProvinceName + state.currentCityName + state.currentCountyName + state.currentStreetName + state.positionForm.detailAddress;
        emit('getLocation', state.positionForm);
        sessionStorage.set('location', JSON.stringify(state.positionForm));
        state.visible = false;
        state.displayText = '已选择';
      }
    })
  }

  // 打开弹框
  function handleOpen() {
    if(props.title === '编辑') {
      getProvince();
      if (state.isChecked) {
        state.positionForm = JSON.parse(sessionStorage.get('location'));
      }
    } else if(props.title === '添加' && state.displayText === '未选择') {
      state.positionForm = {};
      state.provinceList = [];
      state.cityList = [];
      state.countyList = [];
      state.streetList = [];
      getProvince();
    } else if(props.title === '添加' && state.displayText === '已选择') {
      if (state.isChecked) {
        state.positionForm = JSON.parse(sessionStorage.get('_location'));
      } else {
        state.positionForm = JSON.parse(sessionStorage.get('location'));
      }
    }
    state.visible = true;
  }
</script>
<style lang="scss" scoped>
// @use '@/styles/variables.module.scss' as *;
.select-location {
  font-size: 14px;
  font-weight: normal;
  color: var(--el-text-color-regular);
}
/*去除下标*/
:deep(.BMap_cpyCtrl) {
  display: none;
}
:deep(.anchorBL) {
  display: none;
}
.el-dialog_none {
  .el-form-item {
    :deep(.el-form-item__label) {
      display: flex;
      align-items: center;
      margin-bottom: 0 !important;
      margin-left: 20px;

    }
    :deep(.el-form-item__content) {
      margin-right: 6px;
    }
  }
  .detailAdress .el-input{
      width: 100% !important;
  }

  .el-row {
    .el-col:nth-child(2), .el-col:nth-child(3) {
      .el-form-item {
        margin-top: 0 !important;
      }
    }
  }
    #map {
    position: relative;
    height: 350px;
    margin-top: 30px;
  }
  .position{
    position: absolute;
    display: flex;
    top: 210px;
    left: 46px;
  }
  .number{
    display: flex;
    flex-direction: column;
    width: 170px;
    height: 56px;
    padding-left: 6.5px;
    border-radius: 4px;
    box-shadow: 0px 3px 6px 0px var(--box-shadow-primary);
    background-color: var(--el-bg-color-list);
    span{
      max-width: 140px; /* 设置最大宽度 */
      overflow: hidden;
      height: 28px;
      line-height: 28px;
      color: var(--el-text-color-placeholder);
      font-size: 14px;
      white-space: nowrap; /* 防止文字换行 */
      overflow: hidden; /* 超出部分隐藏 */
    }
  }
  .notice{
    width: 240px;
    height: 30px;
    line-height: 30px;
    text-align: center;
    margin-left: 150px;
    color: var(--el-color-primary);
    background-color: var(--el-bg-color-hover);
    border-radius: 4px;
    i{
      margin-right: 8px;
    }
  }


}
</style>
