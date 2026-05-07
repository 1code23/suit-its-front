<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-03-27 15:29:12
 * @Description:
 * @FilePath: \suit-its-front-yangxin\src\views\project\visualizedOperationScreen\businessModules\monitorTraffic\index.vue
 * @LastEditTime: 2025-06-16 14:45:14
 * @LastEditors: tianmengxue 3117180756@qq.com
 *
-->
<template>
  <div class="congestion-warning-content">
    <div style="width: 100%">
      <div class="tab-radio">
      <el-radio-group
            v-model="form.tabPosition"
          >
          <div  style="display: flex; flex-wrap: nowrap">
            <el-radio-button
              value="1"
              @click="handleChangetab(1,'/trafficDirection/cntLenBySLevel')"
              >服务水平</el-radio-button
            >
            <el-radio-button
              value="2"
               @click="handleChangetab(2,'/trafficDirection/cntLenByCLevel')"
              >拥堵度</el-radio-button
            >
          </div>
          </el-radio-group>
        </div>
      <Echarts
        id="echarts"
        style="width: 450px"
        v-if="visible"
        :height="'170px'"
        :full-options="echartsOptions"
        :loading="loadingEcharts"
      >
      </Echarts>
      <div class="grading"><span class="grading-span">分级筛选：</span>
        <el-form :model="form" label-width="auto" label-position="left">
          <el-form-item>
            <div class="grading-slider"> <el-slider v-if="isShowSlider" v-model="form.sliderValue" range show-stops :min="0" :max="form.tabPosition==1?1:100" :step="form.tabPosition==1?0.1:1" @change='handleChangeSlider'/></div>
          </el-form-item>
          <div class="vc-bar">
            <div
              v-for="(segment, index) in segments.slice(0,dataList.length)"
              :key="index"
              :style="{
                // width:segment.width + '%',
                backgroundColor: segment.color
              }"
              class="vc-bar-segment"
            ></div>
          </div>
        <el-form-item label="路段类型：">
          <el-checkbox-group v-model="form.roadType" @change="handleChangeCheckbox">
            <el-checkbox v-for="(item,index) in roadTypeList" :key="index" :value="item.value">
              {{ item.name }}
            </el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        <el-form-item>
          <SearchMileage @search='handleSearch' @refresh='handleRefresh'></SearchMileage>
        </el-form-item>
      </el-form>
      <div class="time-wrapper" style="font-size:14px">
      <div style="display: flex; align-items: center">
        <div class="time-title">更新时间：</div>
        <div class="time-value">{{lastRefreshTime}}</div>
        <el-icon
          color="#4f7aff"
          size="16"
          class="time-refresh"
          :class="{ rotating: isRotating }"
          @click="handleTimeRefresh"
        >
          <Refresh />
        </el-icon>
      </div>
      <!-- 列表 -->
      <div>
        <TrafficList :list-data="listData" @itemClick="handleItemDetail"></TrafficList>
      </div>
    </div>
      </div>
    </div>
  </div>
</template>
  <script lang="ts">
export default {
  name: 'earlyWarning'
};
</script>
  <script setup lang="ts">
  import { ElMessage } from 'element-plus';
import { ref, reactive, onMounted } from 'vue';
import useStore from '@/store';
import Echarts from '@/views/project/components/echarts/index.vue';
import TrafficList from "./components/trafficList.vue"
import SearchMileage from './components/searchMileage.vue'//头部搜索框
import { MapOperationTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
import { refreshInterval } from '@/views/project/visualizedOperationScreen/hook/refreshInterval';
import { chartOption } from './components/echartsoptions';
import { handleBDLineData } from '@/views/project/visualizedOperationScreen/hook/handleBDLineData';
import {numberToChinese} from '@/utils/index';
const mapDialogCloseData: any = inject('mapDialogCloseData');
const { proxy }: any = getCurrentInstance();
const { app } = useStore();

const visible = ref(false);
const isSelectDetail = ref(false)//是否点击了详情
let loadingEcharts = ref(true);
// 事件详情相关按钮操作通知可视化操控屛主页面的方法
const notifyBDMap:any = inject('notifyBDMap');
const isShowSlider = ref(true)//是否显示分级筛选
const activePath = ref('/trafficDirection/cntLenBySLevel')//选中的 服务水平 拥堵度的路径
//颜色对比
const segments = ref([
  { width: 16.66, color: '#b9ed9b' },
  { width: 16.66, color: '#9cf1ee' },
  { width: 16.66, color: '#bfe2ff' },
  { width: 16.66, color: '#ffcf92' },
  { width: 16.66, color: '#ff7d81' },
  { width: 16.66, color: '#c895f5' }
]);

// 路段类型
const roadTypeList = ref([
  {
    name:'一般路段',
    value: 'normal_road'
  },
  {
    name:'隧道段',
    value: 'tunnel'
  },
  {
    name:'桥梁段',
    value: 'bridge'
  }
])
const roadoptions = ref([])//路段
const form=ref<any>({roadType:['bridge','tunnel','normal_road'],sliderValue:[0,1],minSpeed:'', tabPosition: '1'})
const structureIds = ref(null)//存储查询的空间ids
const lastRefreshTime = ref()//最后更新时间
//图表
const echartsOptions = reactive({
  options: {},
  init: false
});

const listData = ref<any>([]);
//刷新
const isRotating = ref(false);
// 列表
const dataList = ref<any>([]);

// #region 定时刷新
// 饼图定时
interface queryParamsTypePie {
  array: boolean,
  method: string,
  params: {
    sectionAttribute: string,
    minVc?: number,//服务水平 分类筛选最小值
    maxVc?:number,//服务水平 分类筛选最大值
    minSpeed?: number,//拥堵度 分类筛选最小值
    maxSpeed?: number,//拥堵度 分类筛选最大值
  },
  path: string
}
const queryParamsPie = ref<queryParamsTypePie>({
  array: true,
  method: "post",
  params: {
    sectionAttribute: form.value.roadType.join(','),
    minVc: form.value.sliderValue[0],//服务水平 分类筛选最小值
    maxVc: form.value.sliderValue[1],//服务水平 分类筛选最大值
    minSpeed: form.value.sliderValue[0],//拥堵度 分类筛选最小值
    maxSpeed: form.value.sliderValue[1],//拥堵度 分类筛选最大值
  },
  path: activePath.value
})
const getDataPie = async(value:queryParamsTypePie)=>{
  await transferApi(value)
}
const {start:startPie, stop:stopPie,updateParams:updateParamsPie} = refreshInterval<queryParamsTypePie>(
  getDataPie,
  60000,
  queryParamsPie.value
)
// 列表定时
interface queryParamsTypeList {
  array: boolean,
  method: string,
  params: {
    sectionAttribute: string,
    structureIds:any[]|null,
    minVc?:number,
    maxVc?:number,
    minSpeed?:number,
    maxSpeed?:number,
  },
  path: string
}
const queryParamsList = ref<queryParamsTypeList>({
    array: true,
    method: "post",
    params: {
      sectionAttribute: form.value.roadType.join(','),
      structureIds: structureIds.value,
      minVc: form.value.sliderValue[0],//服务水平 分类筛选最小值
      maxVc: form.value.sliderValue[1],//服务水平 分类筛选最大值
      minSpeed: form.value.sliderValue[0],//拥堵度 分类筛选最小值
      maxSpeed: form.value.sliderValue[1],//拥堵度 分类筛选最大值
    },
    path: "/trafficDirection/list"
})
const getDataList = async(value:queryParamsTypeList)=>{
  await getListApi(value)
}
const {start:startList, stop:stopList,updateParams:updateParamsList} = refreshInterval<queryParamsTypeList>(
  getDataList,
  60000,
  queryParamsList.value
)
// #endregion 定时刷新

//刷新时间
const handleTimeRefresh = () => {
  if (isRotating.value) return;
  isRotating.value = true;
  // 动画结束后重置状态
  // getListApi()//获取列表
  stopList()
  updateParamsList({
    array: true,
    method: "post",
    params: {
      sectionAttribute: form.value.roadType.join(','),
      structureIds: structureIds.value,
      minVc: form.value.sliderValue[0],//服务水平 分类筛选最小值
      maxVc: form.value.sliderValue[1],//服务水平 分类筛选最大值
      minSpeed: form.value.sliderValue[0],//拥堵度 分类筛选最小值
      maxSpeed: form.value.sliderValue[1],//拥堵度 分类筛选最大值
    },
    path: "/trafficDirection/list"
  })
  startList()
  setTimeout(() => {
    isRotating.value = false;
  }, 1000); // 2秒后结束（1秒/圈 × 2圈）
};
// 点击详情选择
const handleItemDetail= async (item: any) => {
  isSelectDetail.value = true
  // notifyBDMap(
  //     {
  //       source: 'TrafficDetailsDialog',
  //       operationType: MapOperationTypeEnum.REMOVE_DIALOG,
  //     }
  //   );
  //   setTimeout(() => {
  //     notifyBDMap(
  //       {
  //         source: 'TrafficDetailsDialog',
  //         operationType: MapOperationTypeEnum.ADD_DIALOG,
  //         data: {lng: 111.023808,lat: 22.214962,...item},
  //       }
  //     );
  //   });
  removeDialog()

  // 单个画线
  item?.direction_id&&getStructureMileagePath(item)

};
//初始图表
const initEchart=(data)=>{
  dataList.value = data
  visible.value = true;
  //初始化图表
  echartsOptions.options = chartOption.monitorTrafficOption(
    data
  );
  loadingEcharts.value = false;
}
// 服务水平 拥堵度 选择
const handleChangetab=(index:number,url:string)=>{
  if(index==1){//服务水平
    form.value.sliderValue=[0,1]
    // segments.value = [
    // { width: 16.66, color: '#b9ed9b' },
    // { width: 16.66, color: '#9cf1ee' },
    // { width: 16.66, color: '#bfe2ff' },
    // { width: 16.66, color: '#ffcf92' },
    // { width: 16.66, color: '#ff7d81' },
    // { width: 16.66, color: '#c895f5' },
    // ]
  }else{//拥堵度
  // segments.value= [
  //   { width: 25, color: '#b9ed9b' },
  //   { width: 25, color: '#9cf1ee' },
  //   { width: 25, color: '#bfe2ff' },
  //   { width: 25, color: '#ffcf92' },
  // ];
    form.value.sliderValue=[0,100]
  }
  isShowSlider.value = false
  setTimeout(()=>{
    isShowSlider.value = true
  })
  activePath.value = url
  // transferApi()//饼图
  stopPie()
  updateParamsPie({
    array: true,
    method: "post",
    params: {
      sectionAttribute: form.value.roadType.join(','),
      minVc: form.value.sliderValue[0],//服务水平 分类筛选最小值
      maxVc: form.value.sliderValue[1],//服务水平 分类筛选最大值
      minSpeed: form.value.sliderValue[0],//拥堵度 分类筛选最小值
      maxSpeed: form.value.sliderValue[1],//拥堵度 分类筛选最大值
    },
    path: activePath.value
  })
  startPie()

  // 列表
  stopList()
  updateParamsList({
    array: true,
    method: "post",
    params: {
      sectionAttribute: form.value.roadType.join(','),
      structureIds: structureIds.value,
      minVc: form.value.sliderValue[0],//服务水平 分类筛选最小值
      maxVc: form.value.sliderValue[1],//服务水平 分类筛选最大值
      minSpeed: form.value.sliderValue[0],//拥堵度 分类筛选最小值
      maxSpeed: form.value.sliderValue[1],//拥堵度 分类筛选最大值
    },
    path: "/trafficDirection/list"
  })
  startList()
}
// 分级筛选
const handleChangeSlider = (value:number[])=>{
  // transferApi()//饼图
  stopPie()
  updateParamsPie({
    array: true,
    method: "post",
    params: {
      sectionAttribute: form.value.roadType.join(','),
      minVc: form.value.sliderValue[0],//服务水平 分类筛选最小值
      maxVc: form.value.sliderValue[1],//服务水平 分类筛选最大值
      minSpeed: form.value.sliderValue[0],//拥堵度 分类筛选最小值
      maxSpeed: form.value.sliderValue[1],//拥堵度 分类筛选最大值
    },
    path: activePath.value
  })
  startPie()
}
// 路段类型选择
const handleChangeCheckbox = (value:string[])=>{
  // transferApi()//饼图
  stopPie()
  updateParamsPie({
    array: true,
    method: "post",
    params: {
      sectionAttribute: form.value.roadType.join(','),
      minVc: form.value.sliderValue[0],//服务水平 分类筛选最小值
      maxVc: form.value.sliderValue[1],//服务水平 分类筛选最大值
      minSpeed: form.value.sliderValue[0],//拥堵度 分类筛选最小值
      maxSpeed: form.value.sliderValue[1],//拥堵度 分类筛选最大值
    },
    path: activePath.value
  })
  startPie()

  // getListApi()//列表
  stopList()
  updateParamsList({
    array: true,
    method: "post",
    params: {
      sectionAttribute: form.value.roadType.join(','),
      structureIds: structureIds.value,
      minVc: form.value.sliderValue[0],//服务水平 分类筛选最小值
      maxVc: form.value.sliderValue[1],//服务水平 分类筛选最大值
      minSpeed: form.value.sliderValue[0],//拥堵度 分类筛选最小值
      maxSpeed: form.value.sliderValue[1],//拥堵度 分类筛选最大值
    },
    path: "/trafficDirection/list"
  })
  startList()
}
// 顶部饼图
const transferApi = async (value:queryParamsTypePie) => {
  const {array,method,path} = value
  const {sectionAttribute,minVc,maxVc,minSpeed,maxSpeed} = value.params

  let obj ={}//参数
  if(path=='/trafficDirection/cntLenBySLevel'){//服务水平
    obj = {
      array,
      method,
      params: {
        sectionAttribute,
        minVc,//服务水平 分类筛选最小值
        maxVc,//服务水平 分类筛选最大值
      },
      path
    }
  }else if(path=='/trafficDirection/cntLenByCLevel'){//拥堵度
    obj = {
      array,
      method,
      params: {
        sectionAttribute,
        minSpeed,//拥堵度 分类筛选最小值
        maxSpeed,//拥堵度 分类筛选最大值
      },
      path
    }
  }
  const api = await proxy.$api();
  const res = await api.api.dataWayDorisRest.transfer.request(obj);
  if(res.success){
    let data = []
    if(activePath.value=='/trafficDirection/cntLenBySLevel'){//服务水平
      data = res.result.map((item: any) => {
        return {
          value: (item.sectionLength/1000).toFixed(2),
          name:`${numberToChinese(item.service_level)}级`
        }
      })
    }else if(activePath.value=='/trafficDirection/cntLenByCLevel'){ //拥堵度
      data = res.result.map((item: any) => {
        return {
          value: (item.sectionLength/1000).toFixed(2),
          name:`${numberToChinese(item.congestion_level)}级`
        }
      })
    }
    initEchart(data)
  }else{
    initEchart([])
  }
}
// 获取列表api
const getListApi = async (value:queryParamsTypeList) => {
  listData.value = []
  const {sectionAttribute,structureIds,minVc,maxVc,minSpeed,maxSpeed}= value.params
  const obj = {
    array: true,
    method: "post",
    params: {
      sectionAttribute,
      structureIds,
    },
    path: "/trafficDirection/list"
  }
  if(activePath.value=='/trafficDirection/cntLenBySLevel'){//服务水平
    Object.assign(obj.params,{
      minVc,//服务水平 分类筛选最小值
      maxVc,//服务水平 分类筛选最大值
    })
  }else if(activePath.value=='/trafficDirection/cntLenByCLevel'){//拥堵度
    Object.assign(obj.params,{
      minSpeed,//拥堵度 分类筛选最小值
      maxSpeed,//拥堵度 分类筛选最大值
    })
  }
  const api = await proxy.$api();
  const res = await api.api.dataWayDorisRest.transfer.request(obj);
  if(res.success){
    if(Array.isArray(res.result) && res.result.length>0){
      listData.value = res.result;
      lastRefreshTime.value = new Date().toLocaleString();
      if(!isSelectDetail.value){
        clearLine()//清除画线
        getStructureMileagePathByIds(listData.value.map((item:any)=>item.direction_id))
      }
    }
  }
}
// #region 画线
// 获取经纬度 路段画线 多个id
async function getStructureMileagePathByIds(ids:Array<number>){
  if(!ids.length) return
  const api = await proxy.$api();
  const res = await api.api.trafficStructureRest.getStructureMileagePathByIds.request(ids);
  if(res.success){
    // callback&&callback(res.result,res)//详情画线信息在回调完成
    if(!isSelectDetail.value){//全部画线信息
      if(res.success&&Object.keys(res.result).length===0||!res.result){
        ElMessage.warning('路段暂无经纬度数据')
        return
      }
      // 清除轨迹
      if (notifyBDMap) {
        clearLine()
      }
      // notifyBDMap(handleBDLineData(res.result,form.value.tabPosition==1?'服务水平':'拥堵度'))
      notifyBDMap(handleBDLineData(res.result,'交通运行'))
    }
  }else{
    ElMessage.error(res.message)
  }
}
// 单个画线
async function getStructureMileagePath(dataItem:any){
  clearLine()//清除画线
  const api = await proxy.$api();
  const res = await api.api.trafficStructureRest.getStructureMileagePath.request({id:dataItem.direction_id});
  if(res.success){
    if(res.result.length==0){
      ElMessage.warning('路段暂无经纬度数据。');
      return
    }
    // 弹框
    if(res.success&&res.result.length>0){
      const length = res.result[0].path.length;
      let indexLogLat= length % 2 === 0? length / 2 : Math.ceil(length / 2);
      notifyBDMap({
        source: 'TrafficDetailsDialog',
        operationType: MapOperationTypeEnum.ADD_DIALOG,
        key:'交通运行',
        // data: {lng: 111.023808,lat: 22.214962,...item},
        data: { lng:res.result[0].path[indexLogLat].longitude||111.023808, lat:res.result[0].path[indexLogLat].latitude||22.214962, ...dataItem }
      });
    }
    // 画线
    notifyBDMap(handleBDLineData(res.result,'交通运行'))
  }
}
// 清除线段
function clearLine(){
  notifyBDMap({
    operationType: MapOperationTypeEnum.REMOVE_LINE_LAYER,
    // key:form.value.tabPosition==1?'服务水平':'拥堵度'
    key:'交通运行'
  });
}
// 清除弹框
function removeDialog(){
  notifyBDMap({
    source: 'TrafficDetailsDialog',
    operationType: MapOperationTypeEnum.REMOVE_DIALOG,
    key:'交通运行'
  });
}
// #endregion 画线

// 查询列表
const handleSearch = (value:any)=>{
  structureIds.value = value
  // getListApi()//列表
  stopList()
  updateParamsList({
    array: true,
    method: "post",
    params: {
      sectionAttribute: form.value.roadType.join(','),
      structureIds: structureIds.value,
      minVc: form.value.sliderValue[0],//服务水平 分类筛选最小值
      maxVc: form.value.sliderValue[1],//服务水平 分类筛选最大值
      minSpeed: form.value.sliderValue[0],//拥堵度 分类筛选最小值
      maxSpeed: form.value.sliderValue[1],//拥堵度 分类筛选最大值
    },
    path: "/trafficDirection/list"
  })
  startList()
}
// 重置列表
const handleRefresh =()=>{
  structureIds.value = null
  // getListApi()//列表
  stopList()
  updateParamsList({
    array: true,
    method: "post",
    params: {
      sectionAttribute: form.value.roadType.join(','),
      structureIds: structureIds.value,
      minVc: form.value.sliderValue[0],//服务水平 分类筛选最小值
      maxVc: form.value.sliderValue[1],//服务水平 分类筛选最大值
      minSpeed: form.value.sliderValue[0],//拥堵度 分类筛选最小值
      maxSpeed: form.value.sliderValue[1],//拥堵度 分类筛选最大值
    },
    path: "/trafficDirection/list"
  })
  startList()
}
// 点击弹框X
watch(mapDialogCloseData, async (value) => {
  clearLine()//清除画线
  isSelectDetail.value = false
});
onBeforeUnmount(() => {
  stopPie()//停止定时器
  stopList()//停止列表定时刷新
  clearLine()//清除画线
  removeDialog()
})
onMounted(()=>{
  startPie()//开始饼图定时刷新
  startList()
})
</script>

  <style scoped lang="scss">
@keyframes rotate-animation {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
.congestion-warning-content {
    width: 100%;
    height: 100%;
    padding: 0px 20px;
    padding-top: 20px;
    .time-refresh{
      margin: 0 10px;
      cursor: pointer;
      &.rotating {
        animation: rotate-animation 1s linear 2; // 旋转2次，每次1秒
      }
    }
    .search-button{
      width:24px;
      height:22px;
      padding: 0;
    }
  .tab-radio{
    margin-bottom: 10px;
    display:flex;
    justify-content: center;
  }
  .grading {
    .grading-span {
      font-size: 16px;
    }
    .grading-slider {
      width: 90%;
      padding: 0px 10px;
    }
    .vc-bar {
      display: flex;
      height: 20px;
      border-radius: 10px;
      overflow: hidden;
      background-color: #e8e8e8;
      width: 90%;
    }
    .vc-bar-segment {
      height: 100%;
      display: inline-block;
      flex: 1;
    }
    :deep(.el-form-item--default .el-form-item__content ){
      display: flex;
      flex-wrap: nowrap;
    }
    :deep(.el-form-item--default){
      margin-top:5px
    }
    :deep(.el-form-item--default .el-select){
      width:100px !important;
    }
    :deep(.el-form-item__label){
      font-weight:normal
    }
    :deep(.el-checkbox){
      margin-right:2px
    }
  }
}
</style>
