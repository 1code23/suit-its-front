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
      v-model:translation="translation"
      v-model:mouseTranslateDis="mouseTranslateDis"
      v-model:panelTranslateDis="panelTranslateDis"
      v-model:panelRotateAngle="panelRotateAngle"
      v-model:sceneList="sceneList"
      v-model:scenes="scenes"
      :suitBaseSettings="true" 
      :suitMeasure="false" 
      :suitClippings= "false" 
      :oldProjectLocation="oldProjectLocation"
      :scene4CenterMap="scene4CenterMap"
    />

    <Drawer
      v-model:display="gisVisible"
      :inner="true"
      :mask="false"
      class="drawerTree"
      position="left"
    >
      <el-tabs type="border-card" v-model="bigActiveName" class="one_tab">
        <!-- cim -->
        <el-tab-pane label="BIM资源树" name="bimResources">
          <el-button type="primary" @click="dialogVisible = true;">选择资源</el-button>
          <hr/>
          <CheckTree ref="checkTreeRef" :data="treeData" :showCheckAll="state.showCheckAll" :showCheckbox="true" :checkChange="checkChange" :nodeKey="'id'" class="tree">
            <template v-slot:Icon>
              <i :class="['icon', 'iconfont', 'tree-detail', state.checkAllEyeVisible?'icon-yanjing02-mianxing':'icon-biyanjing']"  @click="checkAllEyeClick(treeData)"></i>
            </template>
            <template v-slot:detail="slotProps">
              <div class="icons">
                <i :class="['icon', 'iconfont', 'tree-detail', slotProps.data.visible?'icon-yanjing02-mianxing':'icon-biyanjing']" @click="nodeEyeClick(slotProps.data.id)"></i>
                <i class="icon iconfont icon-a-zu20096 tree-detail"  @click="zoomTo(slotProps.data.sceneId)"></i>
              </div>
            </template>
          </CheckTree>
        </el-tab-pane>
        <el-tab-pane label="CIM资源树" name="cimResources">
          <Cim  @yanjingHandler="yanjingHandler"/>
        </el-tab-pane>
        
      </el-tabs>

      <!-- 选择BIM资源弹框 -->
      <el-dialog title="选择场景" v-model="dialogVisible" :close-on-click-modal="false" draggable>
        <modelTreeS 
          v-model:checkedKeys="checkedKeys"
          ref="modelTree"
        >
        </modelTreeS>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="cancelScene">取 消</el-button>
            <el-button type="primary" @click="loadModel">确定</el-button>
          </div>
        </template>
      </el-dialog>

    </Drawer>

    <div class="right-Panel" v-show="rightPanelVisible">
      <div class="top">
        <div class="icons">
          <i id='translation' :class="['icon', 'iconfont', 'icon-a-lianhe195', state.mode === 'translation' ? 'active':'']" @click="switchPanel"></i>
          <i id='rotation' :class="['icon', 'iconfont', 'icon-a-lianhe196', state.mode === 'rotation' ? 'active':'']" @click="switchPanel"></i>
          <i class="icon iconfont icon-close1" @click="closePanel"></i>
        </div>
      </div>
      <hr/>
      <div class="content">
        <div class="adjust">
          <span v-text="state.mode === 'translation'? '移动' : '旋转'"></span>
          <div class="input">
            <div class="inputx">
              <span>X</span>
              <el-input-number :readonly="state.countChecked === 0 ? true : false" v-model="totalDis.x" @change="valueXChange"/>
              <span v-text="state.mode === 'translation' ? 'm' : '°'"></span>
            </div>
            <div class="inputy">
              <span>Y</span>
              <el-input-number :readonly="state.countChecked === 0 ? true : false" v-model="totalDis.y" @change="valueYChange"/>
              <span v-text="state.mode === 'translation' ? 'm' : '°'"></span>
            </div>
            <div class="inputz">
              <span>Z</span>
              <el-input-number :readonly="state.countChecked === 0 ? true : false" v-model="totalDis.z" @change="valueZChange"/>
              <span v-text="state.mode === 'translation' ? 'm' : '°'"></span>
            </div>
          </div>
        </div>
        <div class="transparent">
          <span>地形透明度</span>
          <el-slider v-model="value" show-input :max="1" :min='0' :step="0.1" @input="changeHandle"/>
        </div>
        <div class="button">
          <el-button class="reset" type="primary" @click="reset">重置</el-button>
          <el-button class="save" type="primary" @click="save">完成</el-button>
        </div>
      </div>
    </div>
    
    <i class="icon iconfont icon-a-lujing20272" :style="leftIconStyle" @click="iconClick('left');"></i>
    <!-- 下方按钮 -->
    <bottomButton 
      class="btnButton"
      :btnList="btnList"
      v-model:lefttoolBarSelectType="leftcurrentType"
      v-model:righttoolBarSelectType="rightcurrentType"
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
import { BimScene, BimSceneQueryParam, Project, modelMoveForm, sceneItem, Proj4, CheckResourceItem } from '@/types';
import modelTreeS from '../../components/modelTree/index.vue';
import Cim from '../../components/cim/index.vue';
import bottomButton from '../../components/bottomButton/index.vue';
import { ElMessage } from 'element-plus';
import { octTreeFromCache, projectsInTiles, updateOctTree, getCIMInfos } from '@/api/system/bimFolder';
import axios from 'axios';

const { app, cesium } = useStore();
const { proxy }: any = getCurrentInstance();

const state = reactive({
  project: {} as Project,
  projectIds: [] as number[],
  sceneIds: [] as number[],
  value: 1,
  mode: 'translation',
  bigActiveName: 'bimResources',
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
  rightPanelVisible: false,
  checkedKeys: [] as sceneItem[],
  range: true,
  bimProjectId: undefined,
  sceneList: [] as BimScene[],
  scenes: {} as any,
  queryParams: {} as BimSceneQueryParam,
  allProjects: [] as any,
  showCheckAll: false,
  checkAllEyeVisible: true,
  loading: false,
  checkedScene: [] as any,
  translation: {
    x: 0,
    y: 0,
    z: 0
  },
  rotation: {
    x: 0,
    y: 0,
    z: 0
  },
  mouseTranslateDis: {
    x: 0,
    y: 0,
    z: 0
  },
  panelTranslateDis: {
    x: 0,
    y: 0,
    z: 0
  },
  panelRotateAngle: {
    x: 0,
    y: 0,
    z: 0
  },
  countChecked: 0
})

const {
  projectIds,
  sceneIds,
  value,
  formData,
  dialogVisible,
  rightPanelVisible,
  checkedKeys,
  range,
  bimProjectId,
  sceneList,
  scenes,
  allProjects,
  showCheckAll,
  checkAllEyeVisible,
  queryParams,
  loading,
  checkedScene,
  translation,
  mouseTranslateDis,
  panelTranslateDis,
  panelRotateAngle,
  countChecked,
  bigActiveName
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
        
        getSceneCenter()  //获取场景中心点
      }
    }
  }

  let treeData = ref<any[]>([]);
  function checkChange(nodeData: any, checked: any) {
    const sceneId = nodeData.sceneId
    if(checked) {
      
      cesium.suitCim.mouseTranslateModel(sceneId)

      state.checkedScene.push(sceneId)

      if(state.checkedScene.length > 1){
        setMultiSceneTranslation()
      }else {
        setSingleSceneTranslation(sceneId)
      }

      state.countChecked++
    }else {
      cesium.suitCim.cancelMouseMoveModel(sceneId)

      state.checkedScene.splice(state.checkedScene.indexOf(sceneId), 1)

      if(state.checkedScene.length === 1){
        setSingleSceneTranslation(state.checkedScene[0])
      }else {
        setMultiSceneTranslation()
      }

      if(state.countChecked !== 0) state.countChecked--
    }

    if(state.countChecked === treeData.value.length) {
      proxy.$refs.checkTreeRef.checkAll = true
    }else {
      proxy.$refs.checkTreeRef.checkAll = false
    }
  }

  function setSingleSceneTranslation(sceneId: any) {
    const sceneInfo = state.sceneList.filter( sceneInfo => sceneInfo.id === sceneId)[0]
    state.translation.x = sceneInfo.matrix ? sceneInfo.matrix[3] : 0;
    state.translation.y = sceneInfo.matrix ? sceneInfo.matrix[7] : 0;
    state.translation.z = sceneInfo.matrix ? sceneInfo.matrix[11] : 0;
  }

  function setMultiSceneTranslation() {
    state.translation.x = 0
    state.translation.y = 0
    state.translation.z = 0
  }

  function switchPanel(event: any) {
    if(event.target.id === "translation") {
      state.mode = "translation"
    }else {
      state.mode = "rotation"
    }
  }

  function closePanel() {
    state.rightPanelVisible = false
    rightcurrentType.value = '';
  }

  let countCloseEye = 0
  function nodeEyeClick(id: number) {
    const treeNode = proxy.$refs.modelTree.getCheckedNodes()
    const node = treeNode.filter((item: any) => item.id === id)[0]
    node.visible = !node.visible

    if(!node.visible) {
      countCloseEye++
    }else {
      countCloseEye--
    }

    const nodeNum = treeNode.filter((item: any) => item.visible !== undefined).length
    if(countCloseEye === nodeNum) {
      state.checkAllEyeVisible = false
    }else {
      state.checkAllEyeVisible = true
    }
    cesium.suitCim.showModel(node.sceneId, node.visible)
  }

  function checkAllEyeClick(treeData: any) {
    state.checkAllEyeVisible = !state.checkAllEyeVisible
    treeData.forEach((node: any) => {
      if(!state.checkAllEyeVisible) {
        node.visible = false
      }else {
        node.visible = !node.visible
      }
      cesium.suitCim.showModel(node.sceneId, node.visible)
    });
  }

  function valueXChange(currentValue?: number, oldValue?: number) {
    if(currentValue === undefined || oldValue === undefined) return
    if(state.mode === 'translation') {
      state.panelTranslateDis.x = currentValue - oldValue
      state.panelTranslateDis.y = 0
      state.panelTranslateDis.z = 0
      state.translation.x += state.panelTranslateDis.x
      cesium.suitCim.panelTranslateModel()
      state.panelTranslateDis.x = 0
    }else {
      state.panelRotateAngle.x = currentValue - oldValue
      state.panelRotateAngle.y = 0
      state.panelRotateAngle.z = 0
      state.rotation.x += state.panelRotateAngle.x
      cesium.suitCim.panelRotateModel()
      state.panelRotateAngle.x = 0
    }
  }

  function valueYChange(currentValue?: number, oldValue?: number) {
    if(currentValue === undefined || oldValue === undefined) return
    if(state.mode === 'translation') {
      state.panelTranslateDis.x = 0
      state.panelTranslateDis.y = currentValue - oldValue
      state.panelTranslateDis.z = 0
      state.translation.y += state.panelTranslateDis.y
      cesium.suitCim.panelTranslateModel()
      state.panelTranslateDis.y = 0
    }else {
      state.panelRotateAngle.x = 0
      state.panelRotateAngle.y = currentValue - oldValue
      state.panelRotateAngle.z = 0
      state.rotation.y += state.panelRotateAngle.y
      cesium.suitCim.panelRotateModel()
      state.panelRotateAngle.y = 0
    }
  }

  function valueZChange(currentValue?: number, oldValue?: number) {
    if(currentValue === undefined || oldValue === undefined) return
    if(state.mode === 'translation') {
      state.panelTranslateDis.x = 0
      state.panelTranslateDis.y = 0
      state.panelTranslateDis.z = currentValue - oldValue
      state.translation.z += state.panelTranslateDis.z
      cesium.suitCim.panelTranslateModel()
      state.panelTranslateDis.z = 0
    }else {
      state.panelRotateAngle.x = 0
      state.panelRotateAngle.y = 0
      state.panelRotateAngle.z = currentValue - oldValue
      state.rotation.z += state.panelRotateAngle.z
      cesium.suitCim.panelRotateModel()
      state.panelRotateAngle.z = 0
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
    cesium.suitCim.adjustGlobeOpacity(state.value)
  }
  
  function cancelScene() {
    state.dialogVisible = false;
  }

  // 载入
  async function loadModel() {
    state.sceneIds = []
    state.queryParams.sceneIds = state.sceneIds = state.checkedKeys.length > 0 ? state.checkedKeys.map(item => item.sceneId) : [];
    state.dialogVisible = false;
    const project = sessionStorage.get('project');
    if(state.project && state.project.id) {
      state.projectIds = [state.project.id];
    }
    // 只在有投影的时候点击载入获取接口中新的location值
    if(project && state.formData.proj4Code !== '') bimProjectInfo(project.id);

    bimSceneMatrices();
    const treeNode = proxy.$refs.modelTree.getCheckedNodes()
    const sceneList = treeNode.filter((item: any) => {
      if(item.sceneId) {
        item.label = item.name
        item.visible = true
        return item
      }
    })
    if(sceneList.length) {
      state.showCheckAll = true
    }else {
      state.showCheckAll = false
    }
    treeData.value = sceneList

    //重新加载模型重置全选框
    state.countChecked = 0
    proxy.$refs.checkTreeRef.checkAll = false

    state.allProjects = [state.formData];
    setTimeout( () => {
      cesium.suitCim.update(state.projectIds);
    })
    
  }

  //重置模型位置
  function reset() {
    cesium.suitCim.resetModel()
    cesium.suitCim.clearSceneMat() //清空场景转移矩阵
    state.translation = {x:0, y:0, z:0}
    state.rotation = {x:0, y:0, z:0}
    resetScenesMatrix() //清除后端保存的场景矩阵
    updateSceneTree() //更新场景八叉树
  }

  // 保存接口
  function save() {
    state.bimProjectId = sessionStorage.get('bimProjectId');
    state.loading = true;
    saveSceneMatrices()
  }

  // 更新场景matrix
  async function saveSceneMatrices() {
    cesium.suitCim.clearSceneMat() //清空场景转移矩阵
    const newHeight = state.translation.z ? state.translation.z : 0
    const h = state.translation.z
    const list = state.sceneList.filter(item => {
      if(state.checkedScene.indexOf(item.id) === -1) return
      if(state.scenes[item.id]) {
        let martix = Array.from(state.scenes[item.id]) as any[]
        martix[11] = h;
        item.matrix = martix
      }
      return item
    })
    const api = await proxy.$api();
    const res = await api.api.bimTransRest.saveSceneMatrices.request(list);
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
    } else {
      state.loading = false;
      if(res) ElMessage.error(res.message);
    }
  }

  // 清除后端保存的场景矩阵
  async function resetScenesMatrix() {
    state.sceneList.forEach(item => {
      if(state.checkedScene.indexOf(item.id) === -1) return
      let martix = Array(16).fill(0)
      martix[0] = 1;
      martix[5] = 1;
      martix[10] = 1;
      martix[15] = 1;
      item.matrix = martix
    })
    const api = await proxy.$api();
    const res = await api.api.bimTransRest.saveSceneMatrices.request(state.sceneList);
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
  let scene4CenterMap = ref<Record<number,any>>({});
  let proj4 = ref<Proj4>({});
  function getSceneCenter() {
    state.bimProjectId = sessionStorage.get('bimProjectId');
    if(state.bimProjectId) {
      projectsInTiles(state.bimProjectId)
        .then((response: any) => {
          scene4CenterMap.value = {}
          if(response.length > 0 && response[0].projectDtos.length > 0) {
            proj4.value = response[0].projectDtos[0].proj4;
            if(response[0].projectDtos[0].sceneList.length > 0) {
              response[0].projectDtos[0].sceneList.forEach((scene: any) => {
                scene4CenterMap.value[scene.id] = {matrix: scene.matrix, center: scene.center}
              })
            }
          }
        })
        .catch(() => {
        })
    }   
  }

  // 定位到模型
  function zoomTo(sceneId: any = undefined) {
    cesium.suitCim.zoomTo(sceneId);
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
    'cimzy', 'rightPanel'
  ]
  let leftcurrentType = ref<string>('')
  let rightcurrentType = ref<string>('')

  const leftIconStyle = computed(() => {
    return {
      left: gisVisible.value ? '320px' : '5px',
      transition: 'left 0.6s'
    }
  })

  const totalDis = computed(() => {
    
    if(state.mode === 'rotation') {
      return {
        x: state.rotation.x + state.panelRotateAngle.x,
        y: state.rotation.y + state.panelRotateAngle.y,
        z: state.rotation.z + state.panelRotateAngle.z
      }
    }

    return {
      x: state.translation.x + state.mouseTranslateDis.x + state.panelTranslateDis.x,
      y: state.translation.y + state.mouseTranslateDis.y + state.panelTranslateDis.y,
      z: state.translation.z + state.mouseTranslateDis.z + state.panelTranslateDis.z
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
      gisVisible.value = val.display;
    }else if(val.pos === 'right') {
      state.rightPanelVisible = !state.rightPanelVisible
      rightcurrentType.value = state.rightPanelVisible ? val.type : '';
    }
    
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
// @use 'sass:map';
// @use '@/styles/elementVar.scss' as *;
.modelMove-container {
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
    // color: map.get($icon-color, 'light');
    color:var(--icon-color-light);
    font-size: 16px;
    top: calc(50% - 23px);
    cursor: pointer;
  }

  :deep(.el-input-number .el-input__wrapper) {
    padding-left: 28px;
    padding-right: 28px;
    background: transparent;

    .el-input__inner {
      color: var(--el-text-color-disabled);
    }
  }

  :deep(.searchBarItem .el-select) {
    min-width: 120px;
  }

  // tab页样式
  :deep(.el-tabs--border-card.one_tab) {
    >.el-tabs__header {
      background-color: transparent;
      .el-tabs__item.is-active {
        background-color: transparent;
      }
    }
  }

  :deep(.one_tab > .el-tabs__header) {
    // background: linear-gradient(185deg, #2670FF 0%, var(--el-color-primary) 100%);
    background-image: url('@/assets/img/cesium/labBg.png');
    // background-image: url('@/assets/img/cesium/leftLab.png');

    .el-tabs__nav {
      transform: none !important;
      .el-tabs__item.is-top {
        // border-top-left-radius: 4px;
        // border-top-right-radius: 4px;
      }
      .el-tabs__item.is-top:first-child {
        // background: linear-gradient(180deg, #198FFF 0%, #1F80FF 100%);
        background: var(--el-color-primary);
      }
      .el-tabs__item.is-top:last-child {
        // background: linear-gradient(180deg, #1F80FF 0%, #2670FF 100%);
        background: var(--el-color-primary);
      }
      .is-active {
        background: none !important;
      }
    }

    .el-tabs__item.is-top {
      // background: linear-gradient(185deg, #198FFF 0%, #1F80FF 100%);
    }
  }
  
  :deep(.el-tabs__content){
    padding-top: 25px;
    .el-tab-pane {
      margin-left: 5px;
      .el-button {
        width: 280px;
        height: 32px;
      }
      hr {
        width: 280px;
        height: 1px;
        background: var(--el-bg-color-base);
        margin-top: 17px;
        margin-bottom: 12px;
      }
      i {
        // color: map.get($icon-color, 'dark');
        color:var(--icon-color-dark);
        font-size: 20px;
        cursor: pointer;
      }
      .check_all {
        padding-left: 0px;
        margin-bottom: 10.2px;
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        padding-right: 40px;
        background: rgba(234,241,249,0.99);
        border-radius: 4px;
      }
      .el-tree-node {
        // padding-left: 15.6px !important;
        .el-tree-node__expand-icon{
          padding: 0;
          margin-left: 0;
          display: none;
        }
      }
      .el-checkbox__label {
        padding-left: 9.18px;
      }
      .el-checkbox {
        margin-left: 11px;
      }
      .nodeCtx {
        width: 180px;
        margin-left: 1.8px !important;
        white-space: nowrap;
        text-overflow: ellipsis;
        overflow: hidden;
        display: inline-block;
      }
    }
  }

  .icons {
    position: absolute;
    right: 10.4px;
    .icon-yanjing02-mianxing {
      margin-right: 10px;
    }
    .icon-biyanjing {
      margin-right: 10px;
    }
  }

  .right-Panel {
    width: 320px;
    height: 299px;
    opacity: 0.85;
    background: rgba(255,255,255,0.89);
    border-radius: 17px;
    position: absolute;
    top: 20px;
    right: 17px;
    hr {
      width: 280px;
      height: 0px;
      border: 1px solid #ffffff;
      margin-top: 7px;
      margin-bottom: 21px;
    }
    .top {
      width: 280px;
      height: 32px;
      padding: 0;
      margin-top: 14px;
      margin-bottom: 7px;
      margin-left: 20px;
      margin-right: 20px;
      .icons {
        height: 32px;
        display: flex;
        flex-direction: row;
        position: relative;
        left: 0px;
        // justify-content: center;
        align-items: center;
        i {
          cursor: pointer;
        }
        .active {
          padding: 6px;
          color: white;
          background: var(--el-color-primary);
          border-radius: 4px;
        }
        .icon-a-lianhe195 {
          margin-right: 10px;
          padding: 6px;
          // color: white;
          // background: var(--el-color-primary);
          // border-radius: 4px;
        }
        .icon-a-lianhe196 {
          padding: 6px;
        }
        .icon-close1 {
          font-size: 18px;
          position: absolute;
          right: 0;
        }
      }
    }
    .content {
      width: 280px;
      height: 218px;
      margin-left: 20px;
      .adjust {
        width: 280px;
        height: 127px;
        position: relative;
        > span {
          // margin-left: 30.5px;
          font-size: 14px;
          font-family: var(--el-font-family-bold);
          color: var(--el-text-color-primary);
        }
        .input {
          position: absolute;
          left: 70.6px;
          top: 0;
          // margin-top: 21px;
          span {
            margin-right: 10.5px;
          }
          :deep(.el-input-number) {
            height: 26px;
            margin-right: 4.1px;
          }
          .inputy {
            margin-top: 14px;
            margin-bottom: 14px;
          }
        }
      }
      .transparent {
        width: 280px;
        height: 43px;
        position: relative;
        > span {
          font-size: 14px;
          font-family: var(--el-font-family-bold);
          color: var(--el-text-color-primary);
        }
        :deep(.el-input-number) {
          width: 78px;
          height: 26px;
          margin-right: 4.1px;
        }
        :deep(.el-slider) {
          width: 187px;
          height: 26px;
          position: absolute;
          left: 89px;
          top: 0;
          // margin-right: 4.1px;
        }
        :deep(.el-slider__runway, .show-input) {
          width: 100px !important;
          height: 6.4px;
          margin-right: 14px !important;
          .el-slider__button {
            width: 16px !important;
            height: 16px !important;
          }  
        }
      }
      :deep(.el-input-number__decrease){
        width: 18px;
        height: 26px;
      }
      :deep(.el-input-number__increase){
        width: 18px;
        height: 26px;
      }
      .button {
        width: 280px;
        height: 47px;
        display: flex;
        align-items: center;
        justify-content: center;
        .el-button{
          width: 130px;
          height: 26px;
        }
      }
    }
  }
  
} 
</style>