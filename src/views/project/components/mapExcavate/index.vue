<template>
  <div class="mapExcavateContainer">
    <div class="flex title">
      <label class="titleLabel">地形镂空</label>
    </div>
    <!-- 公开 -->
    <el-button plain class="btn selectBtn" :class="shareBtnVisible ? 'is_click' : ''" @click="shareSelectBtnClick();">
      <i class="icon iconfont icon-gongxiang2 iconLeft"></i>
      <span>共享镂空</span>
      <i class="icon iconfont iconRight" :class="shareBtnVisible ? 'icon-a-lianhe101' : 'icon-a-lianhe100'"></i>
    </el-button>
    <el-button type="primary" class="btn" v-if="shareBtnVisible && type === 'config'" @click="shareBtnClick();">选择共享镂空</el-button>    
    <div class="shareContent" v-if="shareBtnVisible">
      <div v-for="(item, index) in shareMapExcavateData" :key="index" class="views"> 
        <div
          class="contentDiv"
          :key="index"
        >
          <div class="top">
            <div class="image" :style="{backgroundImage: 'url(' + app.fileUrl + 'img/' + item.pic + '?size=180*180' + ')'}" @click="goView(item)">
              <div class="shareLable">
                <span>共享</span>
              </div>
            </div>
            <div class="right">
              <div class="name">
                <label class="flex1" :title="item.name">- {{ item.name }} -</label>
              </div>
              <span class="bimViewName" :title="item.bimViewName">{{ item.bimViewName }}</span>
              <div class="btnList">
                <div>
                  <el-switch
                    v-model="item.show"
                    inline-prompt
                    size="small"
                    active-text="显示"
                    inactive-text="隐藏"
                    class="showBtn"
                    @change="showHidenExcavate(item)"
                  >
                  </el-switch>
                </div>
              </div>
            </div>
          </div>
          <!-- 删除按钮 -->
          <i class="icon iconfont icon-a-zu18691 close" @click="postShareMapExcavate(item, false)" v-if="type === 'config'"></i>
        </div>
      </div>
    </div>
    <!-- 当前视图可共享的视口列表 -->
    <div class="shareList" v-if="shareListVisible">
      <!-- 搜索 -->
      <el-input
        v-model="query"
        placeholder="请选择镂空"
        @input="onQueryChanged"
        clearable
      >
        <template #prefix>
          <img src="@/assets/img/search.png" alt="" style="width: 14px; height: 14px; margin-right: 9px;">
        </template>
      </el-input>
      <div class="content">
        <div v-for="(item, index) in sharedMapExcavateList" :key="index" class="views">
          <div
            class="flex contentDiv"
            v-if="item.name"
            :key="index"
          >
            <div class="image" :style="{backgroundImage: 'url(' + app.fileUrl + 'img/' + item.pic + '?size=180*180' + ')'}">
              <div class="mask">
                <i class="icon iconfont" :class="item.isLink ? 'icon-a-lujing19023' : 'icon-a-lujing6720'" @click="postShareMapExcavate(item, !item.isLink)"></i>
              </div>
              <div class="shareLable" v-if="item.isLink">
                <span>已选择</span>
              </div>
            </div>
            <div class="right">
              <div class="viewName">
                <label class="flex1" :title="item.name">- {{ item.name }} -</label>
              </div>
              <span :title="item.bimViewName">{{ item.bimViewName }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 私有 -->
    <el-button plain class="btn selectBtn privateBtn" :class="privateBtnVisible ? 'is_click' : ''" @click="privateBtnClick();">
      <i class="icon iconfont icon-a-zu18710 iconLeft"></i>
      私有镂空
      <i class="icon iconfont iconRight" :class="privateBtnVisible ? 'icon-a-lianhe101' : 'icon-a-lianhe100'"></i>
    </el-button>
    <el-button type="primary" class="btn" v-if="privateBtnVisible && type === 'config'" @click="addMapExcavate">
      <i class="icon iconfont icon-tianjia"></i>
      新建
    </el-button>
    <div class="privateContent" v-if="privateBtnVisible">
      <div v-for="(item, index) in mapExcavateData" :key="index" class="views"> 
        <div
          class="contentDiv"
          :key="index"
        >
          <div class="top">
            <div class="image" :style="item.pic ? {backgroundImage: 'url(' + app.fileUrl + 'img/' + item.pic + '?size=180*180' + ')'} : {}" @click="goView(item)">
              <img :src="dataURL" alt="" v-if="!item.pic">
            </div>
            <div class="right">
              <div class="name">
                <el-input v-model="mapExcavateFormData.name" v-if="item.isVisible" clearable></el-input>
                <label class="flex1" v-else :title="item.name">{{ item.name }}</label>
              </div>
              <div class="btnList">
                <i class="icon iconfont icon-a-lujing6651" v-if="!item.isVisible && type === 'config'" @click="updateMapExcavate(item)"></i>
                <div>
                  <el-switch
                    v-model="item.show"
                    inline-prompt
                    size="small"
                    active-text="显示"
                    inactive-text="隐藏"
                    class="showBtn"
                    @change="showHidenExcavate(item)"
                  >
                  </el-switch>
                  <el-switch
                    v-model="item.shared"
                    inline-prompt
                    size="small"
                    active-text="公开"
                    inactive-text="私有"
                    :before-change="shareBeforeChange.bind(this, item)"
                    v-if="type === 'config'"
                    >
                  </el-switch>
                </div>
              </div>
            </div>
          </div>
          <div class="dataContent" v-if="item.isVisible">
            <div class="over">
              <span>绘制设置</span>
              <el-button @click="clear(item)">清空</el-button>
            </div>
            <table-list :columns="columns" :data="mapExcavateDataList" stripe></table-list>
            <div class="footer">
              <el-button @click="cancel(item)">取消</el-button>
              <el-button type="primary" @click="saveMapExcavate">保存</el-button>
            </div>
          </div>
          <!-- 删除按钮 -->
          <i class="icon iconfont icon-a-zu18691 close" @click="deleteMapExcavate(item)" v-if="type === 'config' && item.id"></i>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
export default {
  name: "MapExcavate"
}
</script>
<script setup lang="ts">
import { getCurrentInstance, h, onMounted, reactive, ref, toRefs, watch } from 'vue';
import { api } from '@/api/api';
import useStore from '@/store';
import { mapExcavateForm, MapExcavateItem, MapExcavatePageResult, mapExcavateQueryParam, MapExcavateSharedQueryParam, Project, shareMapExcavateQueryParam } from '@/types';
import { ElMessage, ElMessageBox } from 'element-plus';
import { sessionStorage } from '@/utils/storage';
import { mapExcavateSave } from '@/api/system/bimFolder';
import { dataURLtoBlob } from '@/utils';
import { useRoute } from 'vue-router';
import moment from 'moment';

const { cesium, app } = useStore();
const { proxy }:any = getCurrentInstance();
const route = useRoute();

const props = defineProps({
  mapExcavateDataList: {
    type: Array,
    default: () => []
  }
})
const emits = defineEmits(['update:mapExcavateDataList'])

const state = reactive({
  project: {} as Project,
  bimView: {} as api.BimView,
  shareBtnVisible: false,
  privateBtnVisible: false,
  shareListVisible: false,
  query: "",
  dataURL: "",
  bimViewObj: {} as any,
  mapExcavateData: [] as MapExcavatePageResult, // 私有
  shareMapExcavateData: [] as MapExcavatePageResult, // 公开
  shareMapExcavateIdList: [] as number[],
  sharedMapExcavateList: [] as MapExcavatePageResult, // 可共享的地形镂空 - 展示（查询之后）
  sharedMEList: [] as MapExcavatePageResult, // 可共享的地形镂空 - 接口里所有的
  queryParam: {
    currPage: 1,
    pageSize: 9999,
    params: {
      projectId: undefined,
      bimViewId: undefined
    }
  } as mapExcavateQueryParam,
  shareQueryParam: {
    bimViewId: undefined,
    projectId: undefined
  } as MapExcavateSharedQueryParam,
  shareExcavateQueryParam: {
    mapExcavateId: undefined,
    id: undefined,
    share: undefined
  } as shareMapExcavateQueryParam,
  mapExcavateFormData: {} as mapExcavateForm,
  isVisible: false,
  columns: [
    {
      label: '编号',
      width: 50,
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
    {
      prop: 'longitude',
      label: '经度(lon)'
    },
    {
      prop: 'latitude',
      label: '纬度(lat)'
    }
  ],
  type: 'config',
  mapExcavateShowObj: {} as any,
  mapExcavateNameList: [] as string[],
  oldName: "",
  editCollectionsArr: null as any
})

const {
  mapExcavateData,
  shareMapExcavateData,
  shareMapExcavateIdList,
  sharedMapExcavateList,
  sharedMEList,
  dataURL,
  queryParam,
  shareQueryParam,
  shareExcavateQueryParam,
  mapExcavateFormData,
  project,
  bimView,
  shareBtnVisible,
  privateBtnVisible,
  shareListVisible,
  query,
  bimViewObj,
  isVisible,
  columns,
  type,
  mapExcavateShowObj,
  mapExcavateNameList,
  oldName
} = toRefs(state)

  onMounted(() => {
    state.project = sessionStorage.get('project');
    state.bimView = sessionStorage.get('bimView');
    state.bimViewObj = sessionStorage.get('bimViewObj');
    state.queryParam.params.bimViewId = state.shareQueryParam.bimViewId = state.bimView.id;
    state.queryParam.params.projectId = state.shareQueryParam.projectId = state.project.id;
    state.type = String(route.query.type);
  })

  // 获取已关联镂空列表
  function shareSelectBtnClick() {
    state.shareBtnVisible = !state.shareBtnVisible;
    state.shareListVisible = false;
    if(state.shareBtnVisible) getSharedMapExcavateList();
  }

  // 选择共享镂空按钮事件
  function shareBtnClick() {
    state.shareListVisible = !state.shareListVisible;
    if(state.shareListVisible) {
      mapExcavateSharedList();
      state.privateBtnVisible = false;
    }
  }

  // 获取私有镂空
  function privateBtnClick() {
    state.privateBtnVisible = !state.privateBtnVisible;
    if(state.privateBtnVisible) getMapExcavate();
  }

  // 查询
  async function getMapExcavate() {
    const api = await proxy.$api();
    const res = await api.api.mapExcavateRest.list.request(state.queryParam);
    if(res && res.success) {
      res.result.list.forEach((item: MapExcavateItem) => {
        item.isVisible = false;
        if(item.id && (state.mapExcavateShowObj[item.id] === true || state.mapExcavateShowObj[item.id] === false)) {
          item.show = state.mapExcavateShowObj[item.id]
        } else {
          item.show = true;
          if(item.id) state.mapExcavateShowObj[item.id] = true;
        }
      })
      state.mapExcavateData = res.result.list.reverse();
      state.mapExcavateNameList = res.result.list.map((item: MapExcavateItem) => item.name);
      if(!cesium.isExcavate) {
        state.mapExcavateData.forEach((item: MapExcavateItem) => {
          if(item.show && item.excavateInfo && item.excavateInfo !== '{}' && JSON.parse(item.excavateInfo)?.clippingPoints.length > 0) {
            showHidenExcavate(item);
          }
        })
      }
    } else {
      ElMessage.error(res.message);
    }
  }

  // 将镂空设置为共享
  function shareBeforeChange(mapExcavate: MapExcavateItem) {
    if(mapExcavate.id) {
      state.mapExcavateFormData = { ...mapExcavate };
      delete state.mapExcavateFormData.show;
      delete state.mapExcavateFormData.isVisible;
      state.mapExcavateFormData.shared = !state.mapExcavateFormData.shared;
      const promise: Promise<boolean> = new Promise((resolve, reject) => {
        try{
          mapExcavateSave(state.mapExcavateFormData)
            .then((response) => {
              if(response && response.success) {
                getMapExcavate();
                return resolve(true)
              } else {
                reject(false)
                if(response) ElMessage.error(response.message);
              }
            })
            .catch(error => {
              reject(false)
            })
        }catch(err){
          reject(false)
        }
      })
      return promise
    } else {
      const promise: Promise<boolean> = new Promise((resolve, reject) => {
        state.mapExcavateFormData.shared = !state.mapExcavateFormData.shared;
        return resolve(true)
      })
      return promise
    }
    
  }

  // 已关联镂空列表
  async function getSharedMapExcavateList() {
    const api = await proxy.$api();
    const response = await api.api.bimViewRest.sharedExcavateList.request({id: state.bimView.id});
    if(response && response.success) {
      response.result.forEach((item: MapExcavateItem) => {
        // 插入视图名称
        if(item.bimViewId) item.bimViewName = state.bimViewObj[item.bimViewId];
        if(item.id && (state.mapExcavateShowObj[item.id] === true || state.mapExcavateShowObj[item.id] === false)) {
          item.show = state.mapExcavateShowObj[item.id];
        } else {
          item.show = true;
          if(item.id) state.mapExcavateShowObj[item.id] = true;
        }
      })
      state.shareMapExcavateData = response.result;
      state.shareMapExcavateIdList = response.result.map((item: MapExcavateItem) => item.id);
    } else {
      ElMessage.error(response.message);
    }
  }

  // 共享/停止镂空
  async function postShareMapExcavate(mapExcavate: MapExcavateItem, shared: boolean) {
    state.shareExcavateQueryParam.mapExcavateId = mapExcavate.id;
    state.shareExcavateQueryParam.id = state.bimView.id;
    state.shareExcavateQueryParam.share = shared;
    const api = await proxy.$api();
    const response = await api.api.bimViewRest.shareExcavate.request(state.shareExcavateQueryParam);
    if(response && response.success) {
      await getSharedMapExcavateList();
      if(shared) {
        mapExcavate.show = true;
        ElMessage.success(response.message);
      } else {
        mapExcavate.show = false;
        ElMessage.success("取消关联成功");
      }
      showHidenExcavate(mapExcavate);
      await mapExcavateSharedList();
    } else {
      ElMessage.error(response.message);
    }
  }

  // 获取当前视图可共享镂空列表
  async function mapExcavateSharedList() {
    const api = await proxy.$api();
    const response = await api.api.mapExcavateRest.sharedList.request(state.shareQueryParam);
    if(response && response.success) {     
      // 判断哪些是已经关联了的，哪些是没关联的
      response.result.forEach((item: MapExcavateItem) => {
        // 插入视图名称
        if(item.bimViewId) item.bimViewName = state.bimViewObj[item.bimViewId];
        if(item.id && state.shareMapExcavateIdList.includes(item.id)) {
          item.isLink = true;
        } else {
          item.isLink = false;
        }
      })
      state.sharedMEList = response.result;
      state.sharedMapExcavateList = [...response.result];
    } else {
      ElMessage.error(response.message);
    }
  }

  // 选择共享视口里面的查询
  function onQueryChanged() {
    state.sharedMapExcavateList = state.sharedMEList.filter(item => item.name.indexOf(state.query) !== -1);
  }

  // 新建地形镂空
  async function addMapExcavate() {
    // 保存上一次新建的值
    if(JSON.stringify(state.mapExcavateFormData) !== '{}') {
      await saveMapExcavate();
    }
    state.oldName = '';
    const date = new Date();
    const time = moment(date.getTime()).format('YYYYMMDDhhmmss');
    state.mapExcavateFormData = {
      shared: false,
      bimViewId: state.bimView.id,
      projectId: state.project.id,
      name: "默认镂空" + time,
      excavateInfo: JSON.stringify({}),
      show: true,
      isVisible: true
    }
    state.mapExcavateData.unshift({
      shared: false,
      bimViewId: state.bimView.id,
      projectId: state.project.id,
      name: "默认镂空" + time,
      excavateInfo: JSON.stringify({}),
      show: true,
      isVisible: true
    })
    const viewPoint = cesium.suitCim.saveViewPoint();
    state.dataURL = viewPoint.dataURL;
    emits('update:mapExcavateDataList', [])
    cesium.suitCim.createMapExcavate();
  }

  // 保存
  async function saveMapExcavate() {
    if(state.mapExcavateFormData.name === '') {
      ElMessage.error('名称不能为空');
    } else if(state.mapExcavateFormData.name && state.mapExcavateFormData.name !== state.oldName && 
      state.mapExcavateNameList.includes(state.mapExcavateFormData.name)) {
      ElMessage.error('该镂空名称已存在');
    } else {
      // 获取当前视角和图片
      // cesium.suitCim.clearPoint(); // 清除点
      const viewPoint = cesium.suitCim.saveViewPoint()
      state.dataURL = viewPoint.dataURL;
      const camera = {
        destination: viewPoint.destination,
        orientation: viewPoint.orientation,
      }
      state.mapExcavateFormData.camera = JSON.stringify(camera);
      // 存储图片
      const formData = new FormData();
      formData.append('attach', dataURLtoBlob(state.dataURL));
      formData.append('projectId', String(state.project.id))
      const api = await proxy.$api();
      const res = await api.api.docRest.uploadImg.request(formData);
      if(res && res.success) {
        state.mapExcavateFormData.pic = res.result;
        state.mapExcavateFormData.excavateInfo = JSON.stringify(cesium.mapExcavateInfo);
        // 保存镂空
        const response = await api.api.mapExcavateRest.save.request(state.mapExcavateFormData);
        if(response && response.success) {
          ElMessage.success(response.message);
          state.isVisible = false;
          emits('update:mapExcavateDataList', []);
          state.mapExcavateFormData = {};
          const collectionsArr = cesium.suitCim.getClippingPlane();
          cesium.suitCim.updateClippingCollections(response.result.id, collectionsArr, false);
          cesium.suitCim.stopCreatePoint(); // 停止绘制
          cesium.suitCim.clearPoint(); // 清除点
          if(cesium.removeClickEvent) cesium.removeClickEvent();
          cesium.suitCim.clearTerrainClipping();
          await getMapExcavate();
        } else {
          ElMessage.error(response.message);
        }
      }
    }
    
  }

  /**
   * 新建时的取消 ----- 1、清除镂空   2、清除点
   * 编辑时的取消
   *  1、如果取消之前有清除镂空并新建了镂空  -----  1、清除新建的镂空，重载原来的镂空  2、清除点
   *  2、如果取消之前只清除镂空，并没有新建镂空  -----  1、重载原来的镂空
   *  3、如果取消之前什么都没做  -----  
   */
  function cancel(val: MapExcavateItem) {
    val.isVisible = false;
    state.mapExcavateFormData = {};
    state.dataURL = "";
    emits('update:mapExcavateDataList', []);
    remove(val); // 清除镂空
    if(val.id && !cesium.clippingPlaneCollections[val.id]) {
      if(val.excavateInfo && val.excavateInfo !== '{}' && JSON.parse(val.excavateInfo)?.clippingPoints.length > 0) {
        cesium.suitCim.reloadClippings(val.id, JSON.parse(val.excavateInfo)?.clippingPoints); // 重载原来的镂空
      }
    }
    cesium.suitCim.stopCreatePoint(); // 停止绘制
    cesium.suitCim.clearPoint(); // 清除点
    if(cesium.removeClickEvent) cesium.removeClickEvent();
    getMapExcavate();
  }

  // 清空
  function clear(val: MapExcavateItem) {
    emits('update:mapExcavateDataList', []);
    remove(val); // 清除镂空
    cesium.suitCim.clearPoint(); // 清除点
    val.isVisible = true;
    cesium.suitCim.createMapExcavate();
  }

  // 清除镂空
  function remove(val: MapExcavateItem) {
    let collectionsArr = null;
    collectionsArr = cesium.suitCim.getClippingPlane();
    if(collectionsArr) cesium.suitCim.removeClippings(undefined, collectionsArr);
    if(val.id) cesium.suitCim.removeClippings(val.id); // 清除镂空
  }

  // 添加/清空镂空
  function showHidenExcavate(val: any) {
    state.mapExcavateShowObj[val.id] = val.show;
    if(val.show && val.excavateInfo !== "[[]]" && val.excavateInfo !== "{}") {
      // 添加
      const excavateInfo = JSON.parse(val.excavateInfo);
      if(excavateInfo.clippingPoints) {
        cesium.suitCim.reloadClippings(val.id, excavateInfo.clippingPoints);
      }
    } else {
      remove(val); // 清除镂空
    }
  }

  // 更新镂空
  function updateMapExcavate(val: MapExcavateItem) {
    state.editCollectionsArr = val.id ? cesium.clippingPlaneCollections[val.id] : null;
    val.isVisible = true;
    state.mapExcavateFormData = {...val};
    state.oldName = val.name;
    if(state.mapExcavateFormData.excavateInfo && state.mapExcavateFormData.excavateInfo !== '{}' && JSON.parse(state.mapExcavateFormData.excavateInfo)?.clippingPoints.length > 0) {
      const excavateInfo = JSON.parse(state.mapExcavateFormData.excavateInfo);
      emits('update:mapExcavateDataList', excavateInfo.clickPoints.map((item: any) => {
        return {
          longitude: item[0],
          latitude: item[1]
        }
      }))
    } else {
      cesium.suitCim.createMapExcavate();
    }
  }

  // 切换视角
  function goView(val: any) {
    cesium.suitCim.flyTo(JSON.parse(val.camera));
  }

  // 删除
  function deleteMapExcavate(val: any) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async () => {
        const api = await proxy.$api();
        const res = await api.api.mapExcavateRest.remove.request({id: val.id});
        if(res && res.success) {
          remove(val);
          ElMessage.success(res.message);
          getMapExcavate();
          cesium.suitCim.stopCreatePoint(); // 停止绘制
        } else {
          ElMessage.error(res.message);
        }
      })
  }

</script>
<style rel="stylesheet/scss" lang="scss" scoped>
// @use 'sass:map';
// @use '@/styles/variables.module.scss' as *;
// @use '@/styles/elementVar.scss' as *;
.mapExcavateContainer {
  // width: 320px;
  height: 100%;
  margin: 20px 20px;
  .title {
    justify-content: space-between;
    align-items: center;
    margin-bottom: 14px;
    .titleLabel {
      font-size: 16px;
      font-weight: 400;
      color: var(--el-text-color-primary);
    }
  }

  .btn {
    width: 100%;
    margin: 0 0 6px 0;
    line-height: 30px;
    height: 30px;
    background-color: var(--el-button-bg-color) !important;
    .icon-tianjia {
      font-size: 14px;
    }
  }
  .privateBtn {
    margin-top: 4px;
  }
  .selectBtn {
    justify-content: start !important;
    padding-left: 12px;
    padding-right: 12px;
    position: relative;   
    background: var(--el-bg-color);
    border-radius: 4px;
    .iconLeft {
      font-size: 14px;
      color: var(--el-color-primary);
    }
    .iconRight {
      font-size: 12px;
      color: var(--el-text-color-disabled);
      float: right;
      position: absolute;
      right: 12px;
      transform: scale(0.5);
    }
    &:hover { // , &:focus
      box-shadow: 0px 3px 3px 1px var(--box-shadow-button);
      border: 1px solid var(--el-color-primary);
    }
  }
  .is_click {
    box-shadow: 0px 3px 3px 1px var(--box-shadow-button);
    border: 1px solid var(--el-color-primary);
  }

  .privateContent, .shareContent {
    width: 100%;
    max-height: calc(100% - 161px);
    overflow-y: auto;

    .views {
      width: 100%;
      min-height: 92px;
      background: var(--el-bg-color);
      margin-bottom: 14px;
      padding: 10px;
      border-radius: 4px;
      .contentDiv {
        cursor: pointer;
        border-radius: 4px;
        position: relative;
        .top {
          width: 100%;
          display: flex;
          height: 72px;
          position: relative;
          .image {
            width: 72px;
            height: 72px;
            border-radius: 4px;
            cursor: pointer;
            background-size: cover;
            background-repeat: no-repeat;
            background-position: 50%;
            position: relative;
            .shareLable {
              width: 34px;
              height: 12px;
              background: var(--el-color-primary);
              border-radius: 0px 4px 0px 4px;
              position: absolute;
              top: 0;
              right: 0;
              text-align: center;
              line-height: 12px;
              span {
                display: inline-block;
                transform: scale(0.7);
                color: var(--el-text-color-base);
              }
            }
            img {
              width: 72px;
              height: 72px;
              border-radius: 4px;
              cursor: pointer;
            }
          }
          .right {
            margin-left: 10px;
            // padding-top: 11px;
            padding-bottom: 5px;
            width: 178px;
            height: 100%;
            .name {
              :deep(.el-input) {
                line-height: 24px;
                .el-input__wrapper {
                  height: 24px;
                  .el-input__inner {
                    height: 24px;
                    line-height: 24px;
                  }
                }
              }
              width: calc(100% - 12px);
              overflow: hidden;
              white-space: nowrap;
              text-overflow: ellipsis;
            }
            .bimViewName {
              display: inline-block;
              width: 100%;
              overflow: hidden;
              white-space: nowrap;
              text-overflow: ellipsis;
            }
            .flex1 {
              font-size: 14px;
              font-weight: 400;
              color: var(--el-text-color-primary);
            }
            .btnList {
              width: 178px;
              height: 22px;
              position: absolute;
              bottom: 5px;
              display: flex;
              justify-content: space-between;
              .icon {
                // color: map.get($icon-color, '');
                color:var(--icon-color-default);
                // position: absolute;
                // bottom: 0;
                margin-top: 10px;
                font-size: 14px;
              }
              .showBtn {
                margin-right: 10px;
              }
              &> div {
                position: absolute;
                right: 0;
              }
            }
          }
          
          :deep(.el-switch) {
            // position: absolute;
            right: 0;
          }
        }

        &:hover {
          .close {
            display: block;
          }
        }
        .close {
          position: absolute;
          right: -4px;
          top: -4px;
          color: var(--el-text-color-disabled);
          cursor: pointer;
          display: none;
        }
        .dataContent {
          width: 100%;
          padding-top: 10px;
          .el-button {
            width: 60px;
            height: 22px;
            line-height: 22px;
          }

          .over {
            .el-button {
              float: right;
            }
            span {
              font-size: 12px;
              font-weight: 400;
              color: var(--el-text-color-primary);
            }
          }

          .footer {
            margin-left: 120px;
          }

          :deep(.el-table) {
            max-height: 180px;
            margin-top: 9px;
            margin-bottom: 10px;
            border: 1px solid #ECECEC !important;
            border-radius: 4px;
            font-size: 12px;
            font-weight: 400;
            overflow-x: hidden;

            .el-table__empty-block {
              background: none;
            }
            .el-table__row {
              font-weight: 400;
              height: 30px;
            }
            .el-table__header {
              min-height: 21px;
            }
            .el-table__cell {
              padding: 0;
            }
            .el-table__body-wrapper {
              color: var(--el-text-color-placeholder);
              max-height: 150px;
              overflow-y: auto;
              overflow-x: hidden;
            }
            .el-table__cell.is-center, .el-table__cell {
              text-align: center;
            }
          }
          :deep(.el-table--border) {
            .el-table__inner-wrapper tr td:first-child .cell,
            .el-table__inner-wrapper tr:first-child th:first-child .cell,
            .el-table__inner-wrapper tr td:last-child .cell.el-tooltip {
              padding: 0 !important;
            }
          }
          :deep(.el-table__header .cell) {
            font-weight: 400;
            color: var(--el-text-color-regular);
          }
        }
      }
    }
  }
  .shareContent .views .contentDiv .top .right .btnList .showBtn {
    margin-right: 0;
  }

  .shareContent {
    .right {
      .name {
        font-weight: bold; 
        .flex1 {
          font-weight: 700 !important;
        } 
      }
    }
  }

  .shareList {
    width: 280px;
    max-height: 841px;
    background: var(--el-text-color-base);
    box-shadow: 0px 3px 6px 1px var(--box-shadow-primary);
    border-radius: 4px;
    position: absolute;
    top: 127px;
    left: 20px;
    z-index: 1000;
    padding: 8px 10px 10px 10px;

    .content {
      max-height: 661px;
      overflow: scroll;
      .views {
        width: 100%;
        height: 92px;
        background: var(--el-text-color-base);
        padding: 10px 0;
        border-radius: 4px;
        border-bottom: 1px solid var(--el-border-color-light);
        .contentDiv {
          cursor: pointer;
          border-radius: 5px;
          position: relative;
          .mask, .image {
            width: 72px;
            height: 72px;
            border-radius: 4px;
            cursor: pointer;
          }
          .image {
            background-size: cover;
            background-repeat: no-repeat;
            background-position: 50%;
            position: relative;
            &:hover {
              .mask {
                display: block;
              }
            }
            .shareLable {
              width: 72px;
              height: 15px;
              background: var(--el-color-primary);
              border-radius: 0 0 4px 7px;
              position: absolute;
              bottom: 0;
              right: 0;
              text-align: center;
              line-height: 15px;
              span {
                display: inline-block;
                transform: scale(0.7);
                color: var(--el-text-color-base);
              }
            }
          }
          .mask {
            background: rgba(0, 0, 0, 0.5);
            position: absolute;
            left: 0;
            top: 0;
            display: none;
            text-align: center;
            line-height: 72px;
            z-index: 10;
            .icon {
              font-size: 16px;
              // color: map.get($icon-color, 'light');
              color:var(--icon-color-light)
            }
          }
          .right {
            margin-left: 10px;
            width: 178px;
            height: 100%;
            font-size: 14px;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
            .viewName, span {
              line-height: 20px;
              color: var(--el-text-color-primary);
              width: 100%;
              overflow: hidden;
              white-space: nowrap;
              text-overflow: ellipsis;
            }
            .viewName {
              font-size: 14px !important;
              font-weight: bold; 
              .flex1 {
                font-weight: 700 !important;
              } 
            }
            span {
              font-weight: 400;
            }
          }
        }
      }
    }
  }
}    
</style>