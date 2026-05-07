<template>
  <div class="modelMove-container" v-loading="loading">
    <!-- cim引擎 -->
    <CesiumViewer 
      ref="suitCim"
      :proj4Code="formData.proj4Code"
      :proj4="proj4"
      :loadType="'modelMove'"
      :projectIds="projectIds"
      :allProjects="allProjects"
      :sceneIds="sceneIds"
      v-model:location="formData.location"
      v-model:matrix="formData.matrix"
      v-model:sceneList="sceneList"
      v-model:scenes="scenes"
      :suitBaseSettings="true" 
      :suitMeasure="false" 
      :suitClippings= "false" 
      :modelMoveType="loadModelType"
      :sceneCenter="sceneCenter"
      :oldProjectLocation="oldProjectLocation"
      :scene4CenterMap="scene4CenterMap"
    />
    <!-- 右侧面板 -->
    <div class="right-Panel">
      <div class="top">
        <span>载入模型</span>
        <div class="way">
          <span>移动方式</span>
          <el-tooltip placement="top">
            <template #content> 移动项目的位置时，可在地图中载入少量场景，移动<br />这些场导的位置代表移动整个项目的位置。 </template>
            <i class="icon iconfont icon-bangzhu"></i>
          </el-tooltip>
          <el-radio-group v-model="loadModelType" @change="typeChangeHandle">
            <el-radio label="project">移动项目</el-radio>
            <el-radio label="scene">移动场景</el-radio>
          </el-radio-group>
        </div>
        <div class="selectScene">
          <span>选择需载入模型</span>
          <el-tooltip placement="top">
            <template #content> 避免地图中载入的模型数量过多导致浏览器崩溃，请<br />用户选择少量场景一次载入到地图中。 </template>
            <i class="icon iconfont icon-bangzhu"></i>
          </el-tooltip>
          <el-button type="primary" @click="dialogVisible = true;">选择场景</el-button>
        </div>
        <div>
          <el-button type="primary" class="load" @click="loadModel">载入</el-button>
        </div>
      </div>
      <div class="content">
        <el-row>
          <el-col :span="5">位置控制</el-col>
          <el-col :span="19" class="control">
            <!-- <el-button type="primary" @click="addImageMarker">
              <i class="icon iconfont icon-a-zu19369"></i>
              图标位置矫正
            </el-button> -->
            <el-button type="primary" @click="zoomTo">
              <i class="icon iconfont icon-a-lianhe129"></i>
              定位到模型
            </el-button>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="5">经度</el-col>
          <el-col :span="19">
            <el-slider v-model="formData.location.longitude" show-input :max="180" :min='-180' :step="0.00001" @change="changeHandle"/>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="5">纬度</el-col>
          <el-col :span="19">
            <el-slider v-model="formData.location.latitude" show-input :max="90" :min='0' :step="0.00001" @change="changeHandle"/>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="5">高度</el-col>
          <el-col :span="19">
            <el-slider v-model="formData.location.height" show-input :max="8848" :min='-8848' :step="0.5" @change="changeHandle"/>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="5">x轴旋转</el-col>
          <el-col :span="19">
            <el-slider v-model="formData.location.xDeg" show-input :max="180" :min='-180' :step="0.005" @change="changeHandle"/>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="5">y轴旋转</el-col>
          <el-col :span="19">
            <el-slider v-model="formData.location.yDeg" show-input :max="180" :min='-180' :step="0.005" @change="changeHandle"/>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="5">z轴旋转</el-col>
          <el-col :span="19">
            <el-slider v-model="formData.location.zDeg" show-input :max="180" :min='-180' :step="0.005" @change="changeHandle"/>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6" :offset="9">
            <el-button class="baocun" type="primary" @click="save">保存</el-button>
          </el-col>
        </el-row>
      </div>
    </div>
    <!-- 选择模型弹框 -->
    <el-dialog title="选择场景" v-model="dialogVisible" :close-on-click-modal="false" draggable>
      <modelTreeS 
        v-model:checkedKeys="checkedKeys"
        >
      </modelTreeS>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelScene">取 消</el-button>
          <el-button type="primary" @click="getScene">确定</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 左侧弹框 -->
    <Drawer
      v-model:display="gisVisible"
      :inner="true"
      :mask="false"
      class="drawerTree"
      position="left"
    >
      <!-- cim -->
      <Cim :title="'CIM资源'" @yanjingHandler="yanjingHandler"/>
    </Drawer>
    <i class="icon iconfont icon-a-lujing20272" :style="leftIconStyle" @click="iconClick('left');"></i>
    <!-- 下方按钮 -->
    <bottomButton 
      class="btnButton"
      :btnList="btnList"
      v-model:lefttoolBarSelectType="leftcurrentType"
      @btnClick="clickFun"
      v-drag
    ></bottomButton>
  </div>
</template>
<script lang="ts">
export default {
  name: 'ProjectDashboard'
}
</script>
<script setup lang="ts">
import { computed, getCurrentInstance, onMounted, reactive, ref, toRefs } from 'vue';
import { api } from '@/api/api';
import { sessionStorage } from '@/utils/storage';
import useStore from '@/store';
import { BimScene, BimSceneQueryParam, Project, modelMoveForm, sceneItem, Proj4 } from '@/types';
import modelTreeS from '../../components/modelTree/index.vue';
import Cim from '../../components/cim/index.vue';
import bottomButton from '../../components/bottomButton/index.vue';
import { ElMessage } from 'element-plus';
import { octTreeFromCache, projectsInTiles, updateOctTree } from '@/api/system/bimFolder';

const { app, cesium } = useStore();
const { proxy }: any = getCurrentInstance();

const state = reactive({
  project: {} as Project,
  projectIds: [] as number[],
  sceneIds: [] as number[],
  value: 0,
  formData: {
    matrix: [],
    location: {
      longitude: 0,
      latitude: 0,
      height: 0,
      xDeg: 0,
      yDeg: 0,
      zDeg: 0
    },
    proj4Code: '',
    name: '',
    projectId: undefined
  } as modelMoveForm,
  dialogVisible: false,
  checkedKeys: [] as sceneItem[],
  range: true,
  bimProjectId: undefined,
  loadModelType: 'project',
  sceneList: [] as BimScene[],
  scenes: {} as any,
  queryParams: {} as BimSceneQueryParam,
  allProjects: [] as any,
  loading: false
})

const {
  projectIds,
  sceneIds,
  formData,
  dialogVisible,
  checkedKeys,
  range,
  bimProjectId,
  loadModelType,
  sceneList,
  scenes,
  allProjects,
  queryParams,
  loading
} = toRefs(state)


  // watch(
  //   () => app.projectId,
  //   projectId => {
  //     const project = sessionStorage.get('project');
  //     state.projectIds = []
  //     if(project) state.projectIds = [project.id];
  //   },
  //   {
  //     deep: true,
  //     immediate: true
  //   }
  // )

  const suitCim = ref();
  let height = ref<number>(0); // // 项目高度
  let oldProjectLocation = ref<any>({longitude: 0,
      latitude: 0,
      height: 0,
      xDeg: 0,
      yDeg: 0,
      zDeg: 0});
  onMounted(async () => {
    state.project = sessionStorage.get('project');
    // if(state.project && state.project.id) {
    //   state.projectIds = [state.project.id];
    // }
    state.allProjects = [state.project];
    state.project.id ? bimProjectInfo(state.project.id) : '';
    cesium.setSuitCim(suitCim.value);
    state.bimProjectId = sessionStorage.get('bimProjectId');
  })

  // 获取bim项目信息，包含投影及项目转换矩阵等
  async function bimProjectInfo(projectId: number) {
    const api = await proxy.$api();
    const res = await api.api.bimTransRest.bimProjectInfo.request({projectId: projectId});
    if(res && res.success) {
      if(res.result) {
        state.formData = Object.assign(state.formData, res.result);
        state.queryParams.groupId = res.result.groupId;
        state.queryParams.projectId = res.result.projectId;
        if(res.result.location) oldProjectLocation.value = Object.assign(oldProjectLocation.value, res.result.location);
        if(res.result.location && res.result.location.height) {
          height.value = res.result.location.height;
        }
        if(!res.result.location) ElMessage.warning('请先设置项目原点坐标！！')
        await addImageMarker();
      // 有投影时获取场景列表中第一个场景的center
      if(state.formData.proj4Code !== '') getSceneCenter()
      }
    }
  }

  // 获取多场景转换列表
  async function bimSceneMatrices() {
    const api = await proxy.$api();
    const res = await api.api.bimTransRest.bimSceneMatrices.request(state.queryParams);
    if(res && res.success) {
      state.sceneList = res.result;
      state.scenes = {}
      // res.result.forEach((scene: any) => {
      //   if(scene.matrix) state.scenes[scene.id] = scene.matrix;
      // })
    }
  }

  // 移动类型修改
  function typeChangeHandle(val: any) {
    state.sceneIds = [];
    state.checkedKeys = [];
  }

  function changeHandle() {
    cesium.suitCim.updateChange(state.formData.location);
  }

  
  function cancelScene() {
    state.dialogVisible = false;
  }

  // 获取需要加载的场景
  function getScene() {
    state.queryParams.sceneIds = state.sceneIds = state.checkedKeys.length > 0 ? state.checkedKeys.map(item => item.sceneId) : [];
    state.dialogVisible = false;
    if(state.loadModelType === 'scene') { 
      bimSceneMatrices();
    }
  }

  // 载入
  async function loadModel() {
    const project = sessionStorage.get('project');
    if(state.project && state.project.id) {
      state.projectIds = [state.project.id];
    }
    // 只在有投影的时候点击载入获取接口中新的location值
    if(project && state.formData.proj4Code !== '') bimProjectInfo(project.id);
    if(state.loadModelType === 'scene') { 
      bimSceneMatrices();
    }
    state.allProjects = [state.formData];
    cesium.suitCim.update([state.formData], state.projectIds);
  }

  // 保存接口
  function save() {
    state.bimProjectId = sessionStorage.get('bimProjectId');
    state.loading = true;
    if(state.loadModelType === 'project') {
      saveBimProjectInfo()
    } else {
      saveSceneMatrices()
    }
  }

  // 更新项目location、matrix
  async function saveBimProjectInfo() {
    if(state.formData.matrix) state.formData.matrix = Array.from(state.formData.matrix);
    const api = await proxy.$api();
    const res = await api.api.bimTransRest.saveBimProject.request(state.formData);
    // const res = await api.api.bimTransRest.saveBimProjectInfo.request(state.formData);
    if(res && res.success) {
      // 更新包围盒
      if(state.bimProjectId) {
        octTreeFromCache(state.bimProjectId, true)
          .then((response) => {
            state.loading = false;
            ElMessage.success(res.message);
          })
          .catch((error) => {
            state.loading = false;
            ElMessage.error(error);
          })
        if(state.sceneIds.length > 0) updateSceneTree()
      }
    } else {
      state.loading = false;
      if(res) ElMessage.error(res.message);
    }
  }

  // 更新场景matrix
  async function saveSceneMatrices() {
    const newHeight = state.formData.location.height ? state.formData.location.height : 0
    const h = newHeight - height.value;
    state.sceneList.forEach(item => {
      if(state.scenes[item.id]) {
        let martix = Array.from(state.scenes[item.id]) as any[]
        // 当场景移动过远(10公里 高度从0变为-16)时，高度会变高或变低，解决方法：矩阵中高度使用 场景矩阵中原有的高度 + (面板上最新的location高度 - location中原来的高度)
        martix[11] = item.matrix ? h + item.matrix[11] : h;
        item.matrix = martix
      }
      // if(state.scenes[item.id]) item.matrix = Array.from(state.scenes[item.id])
    })
    const api = await proxy.$api();
    const res = await api.api.bimTransRest.saveSceneMatrices.request(state.sceneList);
    if(res && res.success) {
      if(state.bimProjectId) {
        // 更新项目包围盒
        octTreeFromCache(state.bimProjectId, false)
          .then((response) => {
            state.loading = false;
            ElMessage.success(res.message);
          })
          .catch((error) => {
            state.loading = false;
            // ElMessage.error(error);
          })
        // 更新场景八叉树
        updateSceneTree()
      }
      // 选择场景拖动了一次点保存之后，没有点载入接着移动场景bug修改【每次保存之后更新originMartix的值】
      if(state.loadModelType === 'scene') { 
        cesium.suitCim.updateOriginMatrix();
      }
    } else {
      state.loading = false;
      if(res) ElMessage.error(res.message);
    }
  }

  // 更新场景八叉树
  function updateSceneTree() {
    if(state.bimProjectId) {
      const sceneIds = state.sceneIds.join(',');
      updateOctTree(state.bimProjectId, sceneIds).then((res) => {
        // ElMessage.success(res.message);
      });
    }
  }

  // 获取第一个场景的center
  let sceneCenter = ref<Record<string,number>>({
    x: 0,
    y: 0,
    z: 0
  });
  let scene4CenterMap = ref<Record<number,any>>({});
  let proj4 = ref<Proj4>({});
  function getSceneCenter() {
    state.bimProjectId = sessionStorage.get('bimProjectId');
    if(state.bimProjectId) {
      // sceneCenter.value = {x: 121.8184439346817, y: 31.133449933146377, z: 0}
      projectsInTiles(state.bimProjectId)
        .then((response: any) => {
          scene4CenterMap.value = {}
          if(response.length > 0 && response[0].projectDtos.length > 0) {
            proj4.value = response[0].projectDtos[0].proj4;
            if(response[0].projectDtos[0].sceneList.length > 0) {
              sceneCenter.value = response[0].projectDtos[0].sceneList[0].center;
              response[0].projectDtos[0].sceneList.forEach((scene: any) => {
                scene4CenterMap.value[scene.id] = scene.proj4Center
              })
            }
          }
        })
        .catch(() => {
          sceneCenter.value = {x: 0, y: 0, z: 0}
        })
    }   
  }

  // 定位到模型
  function zoomTo() {
    cesium.suitCim.zoomTo();
  }

  // 图标位置矫正
  function addImageMarker() {
    cesium.suitCim.addImageMarker([formData.value]);
  }

  let gisVisible = ref<boolean>(false);
  function yanjingHandler(node: any) {
    node.data.isVisible = !node.data.isVisible
    if (node.data.isVisible) {
      cesium.suitCim.loadGisResource(node.data)
    } else { 
      cesium.suitCim.removeGisResource(node.data)
    }
  }

  const btnList = [
    'cimzy'
  ]
  let leftcurrentType = ref<string>('')

  const leftIconStyle = computed(() => {
    return {
      left: gisVisible.value ? '320px' : '5px',
      transition: 'left 0.6s'
    }
  })

  function iconClick(position: string) {
    const pos = position;
    let display = false;
    let type = '';
    if(position === 'left') {
      display = !gisVisible.value;
      type = display ? 'cimzy' : '';
    }
    clickFun({ display, pos, type });
  }

  // 点击下方按钮组执行的方法
  function clickFun(val: any) {
    if(val.pos === 'left') {
      leftcurrentType.value = val.display ? val.type : '';
    }
    gisVisible.value = val.display;
  }
</script>
<style rel="stylesheet/scss" lang="scss">
.modelMove-container {
  width: 100%;
  height: calc(100vh - 100px);
  #cesiumViewer #cesiumContainer{
    width: 100% !important;
    height: calc(100vh - 100px) !important;
    // margin-top: 30px;
  }
} 
</style>
<style rel="stylesheet/scss" lang="scss" scoped>
.modelMove-container {
  .right-Panel {
    // width: 402px;
    width: 362px;
    position: absolute;
    top: 45px;
    right: 7px;
    background: transparent;
    color: var(--el-text-color-base);
    font-size: 14px;

    .top, .content {
      background: rgba(0,0,0,0.61);
      border-radius: 10px;
      padding: 20px;
    }

    .top {
      height: 182px;
      // height: 72px;
      span {
        font-size: 14px;
      }
      > span {
        font-size: 16px;
        font-weight: 700;
      }
      .el-button {
        float: right;
      }
      i {
        cursor: pointer;
        margin-left: 8.1px;
        &:hover {
          color: var(--el-color-primary);
        }
      }
      div {
        line-height: 40px;
        vertical-align: middle;
      }
      & > div:last-child {
        text-align: center;
        .load {
          float: none;
        }
      }
      
      .way {
        .el-radio-group {
          float: right;

          :deep(.el-radio__label) {
            color: var(--el-text-color-base);
          }
        }
      }
    }

    .content {
      margin-top: 10px;
      .el-row {
        margin-bottom: 10px;

        .control {
          .el-button {
            width: 120px;
            float: right;
            .icon-a-lianhe129 {
              font-size: 12px;
            }
          }
        }

        :deep(.el-slider) {
          .el-slider__runway.show-input {
            margin-right: 10px;
          }
          .el-slider__input {
            width: 110px;
          }
          .el-input-number__decrease, .el-input-number__increase {
            width: 23px;
            background: rgba(255,255,255,0.32);
            .el-icon {
              font-size: 14px;
              color: #c1c1c1;
            }
          }
        }

        
      }
    }
  }

  .el-button {
    border: none;
    letter-spacing: 1px !important;
  }

  .btnButton {
    position: absolute;
    bottom: 20px;
    left: 50%;
    cursor: move;
  }

  .icon-a-lujing20272 {
    position: absolute;
    color: #FFFFFF;
    font-size: 16px;
    top: calc(50% - 23px);
    cursor: pointer;
  }

  :deep(.el-input-number .el-input__wrapper) {
    padding-left: 28px;
    padding-right: 28px;
    background: transparent;

    .el-input__inner {
      color: #c1c1c1;
    }
  }
} 
</style>