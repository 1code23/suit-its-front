<template>
  <div class="viewConfigContainer">
    <!-- cesium引擎 -->
    <CesiumViewer
      ref="suitCim"
      @createViewer="viewerCreated"
      :location="location"
      :projectIds="projectIds"
      :sceneIds="sceneIds"
      :camera="camera"
      :viewInfo="viewInfo"
      v-model:mapExcavateDataList="mapExcavateDataList"
      v-model:activeName="activeName"
      v-model:panelVisible="panelVisible"
      v-model:panelPosition="panelPosition"
      v-model:resetPanel="resetPanel"
      :loadType="'view'"
    ></CesiumViewer>
    <!-- 下方按钮组 -->
    <bottomButton
      class="btnButton"
      :btnList="btnList"
      v-model:lefttoolBarSelectType="leftcurrentType"
      v-model:righttoolBarSelectType="rightcurrentType"
      v-model:abovetoolBarSelectType="abovecurrentType"
      @btnClick="clickFun"
      :aboveVisible="aboveVisible"
      v-drag
    ></bottomButton>
    <!-- 左侧面板 -- 模型树 -->
    <drawer
      v-model:display="modelTreeSelect"
      :inner="true"
      :mask="false"
      class="drawerTree"
      position="left"
    >
      <el-tabs type="border-card" v-model="bigActiveName" class="one_tab" @tab-click="handleTabClick">
        <el-tab-pane label="BIM资源" name="bimResources">
          <el-tabs v-model="activeName" class="tree_tab" @tab-click="handleTabClick">
            <!-- :class="activeName === 'componentTree' ? 'demo-tabs' : ''" -->
            <el-tab-pane label="模型树" name="modelTree">
              <!-- 搜索 -->
              <el-input
                v-model="query"
                placeholder="请选择模型"
              >
                <template #prefix>
                  <img src="@/assets/img/search.png" alt="" style="width: 14px; height: 14px; margin-right: 9px;">
                </template>
                <template #append>
                  <el-button class="bnt" @click="onQueryChanged(query)">确定</el-button>
                </template>
              </el-input>
              <!-- 选择模型 -->
              <el-button type="primary" @click="dialogVisible = true;" class="selectScene" :class="dialogVisible ? 'is-click' : ''" v-if="type === 'config'">选择模型</el-button>
              <!-- 模型树 -->
              <modelTree
                style="background:none;height: calc(100% - 95px);overflow-y:auto;"
                :modelTreeData="modelTreeData"
                :query="query"
                v-model:sceneList="sceneList"
                v-model:viewInfo="viewInfo"
                v-model:checkedSceneKeys="checkedSceneKeys"/>
            </el-tab-pane>
            <el-tab-pane label="构件树" name="componentTree">
              <!-- 搜索 -->
              <el-input
                v-model="modelQuery"
                placeholder="请选择场景"
              >
                <template #prefix>
                  <img src="@/assets/img/search.png" alt="" style="width: 14px; height: 14px; margin-right: 9px;">
                </template>
                <template #append>
                  <el-button class="bnt" @click="onQueryChanged(modelQuery)">确定</el-button>
                </template>
              </el-input>
              <!-- 选择模型 -->
              <el-button type="primary" @click="dialogVisible = true;" class="selectScene" :class="dialogVisible ? 'is-click' : ''" v-if="type === 'config'">选择模型</el-button>
              <!-- 构件树 -->
              <sceneTree
                class = "viewSceneTree"
                v-model:sceneList="sceneList"
                :type="type"
                :rightcurrentType="rightcurrentType"
                :viewPointVisible="viewPointVisible"
                :modelQuery="modelQuery"
                v-model:viewInfo="viewInfo"
                v-model:isShowAllModel="isShowAllModel"
                v-model:isUpdateViewInfo="isUpdateViewInfo"
                v-model:checkedSceneKeys="checkedSceneKeys">
              </sceneTree>
            </el-tab-pane>
          </el-tabs>
        </el-tab-pane>
        <el-tab-pane label="CIM资源" name="cimResources">
          <!-- 搜索 -->
          <el-input
            v-model="resourceQuery"
            placeholder="请选择场景"
            style="margin-top: 15px;"
          >
            <template #prefix>
              <img src="@/assets/img/search.png" alt="" style="width: 14px; height: 14px; margin-right: 9px;">
            </template>
            <template #append>
              <el-button class="bnt" @click="onQueryChanged(resourceQuery)">确定</el-button>
            </template>
          </el-input>
          <!-- 选择资源按钮 -->
          <el-button type="primary" @click="openresource" class="selectScene" :class="resourceVisible ? 'is-click' : ''" v-if="type === 'config'">选择资源</el-button>
          <!-- todo:列表 -->
          <el-tree
            :props="defaultProps"
            :highlight-current="true"
            node-key="id"
            :data="confirmselectedResource"
            ref="treeRef"
            class="filter-tree trans-tree"
            :filter-node-method="filterNode"
          >
          <template #default="{ node }">
            <span class="model-tree-node">
              <span :title="node.label" style="margin-left: 7px">{{
                node.label
              }}</span>
            </span>
            <div class="node-btn">
              <i class="icon iconfont icon-yanjing02-mianxing" v-if="node.data.isVisible"  @click="yanjingHandler(node)"></i>
              <i class="icon iconfont icon-biyanjing" v-if="!node.data.isVisible" @click="yanjingHandler(node)"></i>
            </div>
          </template>
        </el-tree>
        </el-tab-pane>
      </el-tabs>

      <!-- 选择模型弹框 -->
      <el-dialog title="选择模型" v-model="dialogVisible" :close-on-click-modal="false" draggable>
        <modelTreeS
          v-model:checkedKeys="checkedKeys"
          v-model:modelData="modelData"
          >
        </modelTreeS>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="cancelScene">取 消</el-button>
            <el-button type="primary" @click="saveScene">确定</el-button>
          </div>
        </template>
      </el-dialog>

      <!-- 选择资源弹框 -->
      <el-dialog title="选择资源" v-model="resourceVisible" :close-on-click-modal="false" draggable>
        <resourceTree v-model:checkedResourceKeys="checkedResourceKeys"
            v-model:selectedResource="selectedResource"
            v-model:visibleResourceid = "visibleResourceid"
            ></resourceTree>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="closeResource">取 消</el-button>
            <el-button type="primary" @click="saveResource">确定</el-button>
          </div>
        </template>
      </el-dialog>
    </drawer>
    <i class="icon iconfont icon-a-lujing20272" :style="leftIconStyle" @click="iconClick('left');"></i>

    <!-- 右侧面板 -->
    <Drawer
      v-model:display="viewPointVisible"
      :inner="true"
      :mask="false"
      position="right"
      class="rightdraw"
    >
      <!-- 视口 -->
      <viewPoint v-if="rightcurrentType === 'sk'"></viewPoint>
      <!-- 属性 -->
      <attribute v-if="rightcurrentType === 'sx'"></attribute>
      <!-- 漫游 -->
      <roam v-if="rightcurrentType === 'my'"></roam>
      <!-- 地图镂空 -->
      <mapExcavate v-if="rightcurrentType === 'dtlk'" v-model:mapExcavateDataList="mapExcavateDataList"></mapExcavate>

      <!-- 系统设置 -->
      <scesiumSet v-if="rightcurrentType === 'sz'"></scesiumSet>
      <!-- 剖面 -->
      <bisect v-if="rightcurrentType === 'pm'"></bisect>
    </Drawer>
    <i class="icon iconfont icon-a-lujing20272" :style="rightIconStyle" @click="iconClick('right');"></i>

    <!-- 保存视图 -->
    <el-button type="primary" class="saveViewBtn" v-if="type === 'config'" @click="isCustomPic = false;getViewPoint();saveDialogVisible = true;">
      <i class="icon iconfont icon-a-baocun1"></i>
      保存视图
    </el-button>

    <!-- 退出视图配置按钮 -->
    <div class="exitBtn" :class="viewPointVisible ? 'exit' : ''" @click="exit">
      <i class="icon iconfont icon-zhiyuanfanhui16"></i>
      返回
    </div>

    <!-- 保存视图弹框 -->
    <el-dialog
      title="保存"
      v-model="saveDialogVisible"
      :close-on-click-modal="false"
      draggable
    >
      <el-form :model="formData" label-position="top" label-width="30px">
        <!-- 视口 -->
        <el-form-item label="视口" prop="camera">
          <el-select v-model="selectValue" class="m-2" @change="selectChanged">
            <el-option
              v-for="(item, index) in viewPointList"
              :key="index"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <!-- 预览 -->
        <el-form-item label="预览" prop="pic">
          <el-switch
            v-model="isCustomPic"
            inline-prompt
            size="small"
            active-text="自定义"
            inactive-text="默认"
            @change="switchChange"
          >
          </el-switch>
          <!-- 预览图 -->
          <div class="imgBg" v-if="!isCustomPic">
            <img class="pic" :src="formData.pic"/>
          </div>
          <el-upload
            class="upload-viewPoint"
            name="attach"
            ref="uploadId"
            drag
            action="string"
            :http-request="uploadImg"
            multiple
            :limit="1"
            :before-upload="beforeUpload"
            style="width: 100%"
            v-else-if="isCustomPic && dataUrl === ''"
          >

            <div class="innerImg">
              <p>点击上传</p>
            </div>

          </el-upload>
          <div v-else class="imgBg uploadImgDiv">
            <img class="upload-img" :src="app.fileUrl + 'img/' + dataUrl" alt="" />
            <i class="icon iconfont icon-a-zu18621" @click="handleRemove()"></i>
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="saveDialogVisible = false;">取 消</el-button>
          <el-button type="primary" @click="saveView">确定</el-button>
        </div>
      </template>
    </el-dialog>

    <!-- 隔离隐藏面板 -->
    <isolateHidenPanel
      class="viewCascaderPanel"
      v-show="panelVisible"
      :style="panelPosition"
      v-model:panelVisible="panelVisible"
      v-model:resetPanel="resetPanel"
      v-model:isTreeClick="isTreeClick"
      @familyTypeHandle="familyTypeHandle"
      @modelChange="modelChange"
      @showAllModel="showAllModel"
      @otherModelHandle="otherModelHandle"
      @cancelModelColor="cancelModelColor"
      @panelUpdateViewInfo="panelUpdateViewInfo"
    ></isolateHidenPanel>

    <!-- 按钮上方面板 -->
    <!-- <measuree class="measureContent" v-if="aboveVisible" :dialogVisible="aboveVisible"> </measuree> -->
    <!-- <popoverCL v-if="aboveVisible" :dialogVisible="aboveVisible"></popoverCL> -->
  </div>
</template>
<script lang="ts">
export default {
  name: 'ViewConfig'
}
</script>
<script setup lang="ts">
import bottomButton from '../../components/bottomButton/index.vue';
import modelTreeS from '../../components/modelTree/index.vue';
import viewPoint from '../viewPoint/index.vue';
import modelTree from './components/modelTree.vue';
import resourceTree from './components/resources.vue';
import sceneTree from '../../components/sceneTree/index.vue';
import attribute from '../../components/attribute/index.vue';
import roam from '../../components/roam/index.vue';
import scesiumSet from '../../components/cesiumSet/index.vue';
import mapExcavate from '../../components/mapExcavate/index.vue';
import bisect from '../../components/bisect/index.vue'
import isolateHidenPanel from './components/isolateHidenPanel.vue';
import { computed, getCurrentInstance, onMounted, reactive, ref, toRefs, watch } from 'vue';
import { sessionStorage } from '@/utils/storage'
import useStore from '@/store';
import { useRoute, useRouter } from 'vue-router';
import { bimCategoryPageResult, BimInfoPageResult, bimProjectQueryParam, BimViewItem, BimModelPageResult, sceneItem, BimViewFormData, BimViewPointQueryParam, BimViewPointItem, MapExcavateItem, BimModelItem, GisListQueryParam, GisPageResult, CheckResourceItem, GisItem, Project } from '@/types';
import { ElMessage, ElMessageBox } from 'element-plus';
import { dataURLtoBlob, treeToList, handleViewInfo } from '@/utils';

const { cesium, app } = useStore();
const { proxy }:any = getCurrentInstance()
const route = useRoute();
const router = useRouter();

const state = reactive({
  activeName: 'modelTree',
  bigActiveName: 'bimResources',
  activeIndex: '1',
  modelTreeSelect: true,
  viewPointVisible: false,
  aboveVisible:false,
  btnList: [
    'sk',
    'mxs',
    'sx',
    'my',
    'dtlk',
    'sz',
    'cl',
    // 'pm'
  ],
  leftcurrentType: 'mxs',
  rightcurrentType: '',
  abovecurrentType:'',
  oldRightCurrentType: '',
  dialogVisible: false,
  checkedKeys: [] as sceneItem[],
  checkedSceneKeys: [] as number[], // 选中的场景id
  sceneIds: [] as number[],
  modelData: [] as BimModelPageResult,
  modelTreeData: [] as BimModelPageResult,
  projectIds: [] as number[],
  sceneList: [] as sceneItem[],
  type: 'config',
  camera: "",
  bimView: {} as BimViewItem,
  cimViewInfo: [] as GisItem[],
  queryParams: {
    currPage: 1,
    pageSize: 9999,
    params: {
      projectId: null
    }
  } as bimProjectQueryParam,
  bimViewQueryParam: {
    currPage: 1,
    pageSize: 9999,
    params: {
      projectId: undefined,
      bimViewId: undefined
    }
  } as BimViewPointQueryParam,
  formData: {} as BimViewFormData,
  categoryList: [] as bimCategoryPageResult,
  infoList: [] as BimInfoPageResult,
  query: "",
  modelQuery: "",
  resourceQuery: "",
  project: {} as Project,
  viewInfo: {} as any, // 视图数据
  oldViewInfo: {} as any,
  saveDialogVisible: false,
  viewPointList: [] as any,// 视口列表
  isCustomPic: false,
  dataUrl: "",
  mapExcavateDataList: [] as any[],
  selectValue: 0,
  resourceVisible: false,
  resourceQueryParam: {
    currPage: 1,
    pageSize: 9999,
    params: {
      gisType: '',
      projectId: undefined
    }
  } as GisListQueryParam,
  selectedResource: [] as GisItem[],
  confirmselectedResource: [] as GisItem[],
  checkedResourceKeys: [] as CheckResourceItem[],
  confirmResourceKeys: [] as CheckResourceItem[],
  defaultProps: {
    label: 'name',
  },
  location: {} as any,
  isCimTab: false,
  visibleResourceid: {} as any
  // gisInfoList: [] as GisItem[]
})

const {
  activeName,
  bigActiveName,
  activeIndex,
  modelTreeSelect,
  viewPointVisible,
  aboveVisible,
  btnList,
  leftcurrentType,
  rightcurrentType,
  abovecurrentType,
  dialogVisible,
  checkedKeys,
  checkedSceneKeys,
  sceneIds,
  modelData,
  modelTreeData,
  projectIds,
  sceneList,
  camera,
  type,
  bimView,
  queryParams,
  bimViewQueryParam,
  formData,
  categoryList,
  infoList,
  query,
  modelQuery,
  resourceQuery,
  viewInfo,
  oldViewInfo,
  saveDialogVisible,
  viewPointList,
  isCustomPic,
  dataUrl,
  mapExcavateDataList,
  selectValue,
  resourceVisible,
  // gisInfoList,
  checkedResourceKeys,
  selectedResource,
  defaultProps,
  location,
  confirmselectedResource,
  confirmResourceKeys,
  isCimTab,
  visibleResourceid

} = toRefs(state)

  const treeRef = ref();
  let panelVisible = ref<boolean>(false);
  let panelPosition = ref<Record<string,string>>({left: '0px', right: '0px'});
  let resetPanel = ref<boolean>(false);


  watch(
    () => state.sceneList,
    (newValue,oldValue) => {
      state.checkedKeys = [...newValue];
      if(oldValue && newValue.length !== oldValue.length) {
        state.sceneIds = [];
      }
      const lists = treeToList(state.modelTreeData);
      let categoryList = [] as any[];
      let obj = {} as any
      newValue.forEach(item => {
        obj[item.sceneId] = item.isVisible;
        if(oldValue && newValue.length !== oldValue.length) {
          state.sceneIds.push(item.sceneId);
        }

      })
      lists.forEach((item: any) => {
        item.isVisible = obj[item.sceneId];
        if(item.type === "treeNode") categoryList.push(item);
      })
      categoryList.forEach((item: any) => {
        const list = treeToList(item.children).filter((itm: any) => !itm.type);
        item.isVisible = list.some((itm: any) => itm.isVisible === true);
      })
    },
    {
      deep: true,
      immediate: true
    }
  )

  watch(
    () => state.modelData,
    () => {
      createModelTreeData();
    },
    {
      deep: true,
      immediate: true
    }
  )
  /**
   * 场景1:
   * 进入页面，有两个值，可见和不可见
   * 打开弹框：
   * （1）删掉不可见，不需要处理
   * （2）删掉可见，那么oldv中remove掉曾经可见资源
   *
   * 场景2:操作眼睛可见或者不可见
   * 眼睛操作按钮会处理，此处无需处理
   *
   * 场景3: 第一次进入页面时
   * 需要根据是否可见处理是否加载资源
   */
  watch(
    () => state.confirmselectedResource,
    (newv, oldv) => {
      const newvk = newv.map(it => it.id)
      if (oldv?.length) {
        oldv?.forEach(oit => {
          if (!newvk.includes(oit.id)) {
            if (oit.isVisible) {
              cesium.suitCim.removeGisResource(oit)
            }
          }
        })
      } else {
        // 首次进入页面，根据眼睛显隐控制资源的载入
        newv.forEach(it => {
          if (it.isVisible) {
            cesium.suitCim.loadGisResource(it)
          }
        })
      }
    },
    {
      deep: true,
      immediate: true
    }
  )

  function handleTabClick(tab: any, event: any) {
    state.activeName = tab.paneName.value;
    state.query = '';
    if (tab.props.name === 'cimResources') {
      state.isCimTab = true
    } else {
      state.isCimTab = false
    }
  }

  // 获取模型树
  async function getModelTree() {
    const api = await proxy.$api();
    const res = await api.api.bimCategoryRest.list.request(state.queryParams);
    if(res && res.success) {
      state.categoryList = res.result.list;
    } else {
      ElMessage.error(res.message);
    }
  }

  // 获取节点下的场景
  async function getScene() {
    const api = await proxy.$api();
    const res = await api.api.bimInfoRest.list.request(state.queryParams);
    if(res && res.success) {
      res.result.list.forEach((item: any) => {
        if(item.sceneId) {
          item.label = item.name;
          item.treeId = item.sceneId;
          state.infoList.push(item)
        }
      })
    } else {
      ElMessage.error(res.message);
    }
  }

  // 获取资源列表
  // async function getGisInfoList() {
  //   if (!state.resourceQueryParam.params.gisType) {
  //     delete state.resourceQueryParam.params.gisType
  //   }
  //   state.resourceQueryParam.params.projectId = state.project.id;
  //   const api = await proxy.$api();
  //   const res = await api.api.gisInfoRest.list.request(state.queryParams);
  //   if(res && res.success) {
  //     state.gisInfoList = res.result.list;
  //   }
  // }

  // 初始化
  onMounted(async() => {
    const project = sessionStorage.get('project');
    state.queryParams.params.projectId = state.bimViewQueryParam.params.projectId = project.id;
    state.type = String(route.query.type);
    state.camera = String(route.query.camera);
    state.bimView = sessionStorage.get('bimView');
    if (state.bimView) {
      const views = handleViewInfo(state.bimView.viewInfo)
      state.viewInfo = state.bimView.viewInfo = views['bim'];
      state.cimViewInfo = views['cim'];
      state.confirmselectedResource = state.cimViewInfo || [];
      let res: { id: number; isVisible: boolean; }[] = []

      state.confirmselectedResource.forEach(it => {
        it.id && (state.visibleResourceid[it.id] = it.isVisible)
        if ((it.id !== undefined) && (it.isVisible !== undefined)) { res.push({ id: it.id, isVisible: it.isVisible }) }
      })
      state.confirmResourceKeys = res
    }
    state.bimViewQueryParam.params.bimViewId = state.bimView && state.bimView.id;
    state.projectIds = [project.id];
    cesium.setSuitCim(suitCim.value);

    if(state.type === 'config') {
      state.leftcurrentType = "mxs";
      state.modelTreeSelect = true;
    } else {
      state.leftcurrentType = "";
      state.abovecurrentType = "";
      state.aboveVisible = false
      state.modelTreeSelect = false;
    }

    await getModelTree();
    await getScene();
    await bimProjectInfo(project.id);

    state.oldViewInfo = '{}'

    if(state.bimView && (!state.bimView.viewInfo || JSON.stringify(state.bimView.viewInfo) === '{}')) {
      cesium.setIsView(false);
      if(state.type === 'config') {
        state.dialogVisible = true;
      }
    } else {
      cesium.setIsView(true);
      createCategoryData();
    }

    setTimeout(() =>{
      getMapExcavate();
      getSharedMapExcavateList();
    })

    // await getGisInfoList();
  })

  // 组织模型树回显数据
  function createCategoryData() {
    if(state.bimView && state.bimView.viewInfo) {
      state.sceneList = [];
      // state.viewInfo = JSON.parse(state.bimView.viewInfo);
      state.viewInfo = state.bimView.viewInfo;
      state.oldViewInfo = state.bimView.viewInfo;
      for(let scene in state.viewInfo) {
        state.sceneList.push({sceneId: Number(scene), isVisible: state.viewInfo[scene].show})
      }
      state.checkedKeys = state.sceneList;
      // 生成左侧模型树
      const sceneIds = state.checkedKeys.map(item => item.sceneId);
      let sceneDataList = [] as any[];
      state.infoList.forEach(item => {
        if(item.sceneId && sceneIds.includes(item.sceneId)) {
          const scene = state.checkedKeys.find(itm => itm.sceneId === item.sceneId);
          sceneDataList.push({...item, isVisible: scene?.isVisible})
        }
      })
      // const sceneDataList = state.infoList.filter(item => item.sceneId ? sceneIds.includes(item.sceneId) : false);
      const bimCategoryIds = sceneDataList.map(item => item.bimCategoryId);
      const categoryList = [] as any;
      state.categoryList.forEach((item: any) => {
        item.type = 'treeNode';
        if(bimCategoryIds.includes(item.id)) {
          item.treeId = item.id;
          item.label = item.name;
          if (sceneDataList.length > 0) {
            const list = sceneDataList.filter(
              (itm: any) => itm.bimCategoryId === item.id
            );
            if (list.length > 0) {
              item.isVisible = list.every(info => info.isVisible === true);
              item.children = [...list];
            }
          }
          categoryList.push(item);
        }
      })
      const categoryIds = categoryList.map((item: any) => item.id);
      const categoryL = categoryList.filter((item: any) => item.parentId && !categoryIds.includes(item.parentId));
      let categoryLUnique = [] as any[];
      let map = new Map();
      for (let item of categoryL) {
          map.set(item.parentId, item);
      }
      categoryLUnique = [...map.values()];
      categoryLUnique.forEach((item: any) => {
        categoryFn(categoryList, item)
      })
      state.modelTreeData = treeListUtil(categoryList);
    }
  }

  // 用于模型树的回显
  function categoryFn(categoryList: any, category: any) {
    const categoryId = categoryList.map((item: any) => item.id);
    const cate = state.categoryList.find(item => item.id === category.parentId);
    if(cate) cate.isVisible = category.isVisible;
    if(category.parentId && !categoryId.some((item: any) => item === category.parentId)) {
      categoryList.push(cate);
    }
    if(cate && cate.parentId && !categoryId.some((item: any) => item === category.parentId)) {
      categoryFn(categoryList, cate);
    }
  }

  const suitCim = ref()

  function iconClick(position: string) {
    const pos = position;
    let display = false;
    let type = '';
    if(position === 'left') {
      display = !state.modelTreeSelect;
      type = 'mxs';
    } else {
      display = !state.viewPointVisible;
      type = state.oldRightCurrentType !== '' ? state.oldRightCurrentType : 'sk';
    }
    clickFun({ display, pos, type });
  }

  // 点击下方按钮组执行的方法
  function clickFun(val: any) {
    if(val.pos === 'left') {
      state.leftcurrentType = val.type;
    } else if(val.pos === 'above'){
      state.abovecurrentType = val.type
    } else {
      state.oldRightCurrentType = state.rightcurrentType = val.type;
    }
    if(val.type === 'mxs') {
      state.modelTreeSelect = val.display;
      if(!val.display) state.leftcurrentType = '';
    }
    if(val.type === 'sk' || val.type === 'sx' || val.type === 'my' || val.type === 'dtlk'|| val.type === 'sz' || val.type==='pm') {
      state.viewPointVisible = val.display;
      if(!val.display) state.rightcurrentType = '';
    }
    if(val.type === 'cl'){
      state.aboveVisible = val.display
      if(!val.display) state.abovecurrentType = ''
    }
  }

  // 隔离隐藏面板 ---- 同类模型操作方法
  let isTreeClick = ref<boolean>(true);
  function familyTypeHandle(type: string) {
    if(type === 'familyTypeOtherHidden' || type === 'familyTypeOtherTrans') {
      cesium.setIsOther(true);
    }
    if(type === 'familyTypeOtherTrans') cesium.setIsModelTrans(true);
    // 获取familyTypeId并去重
    const values = Object.values(cesium.currentSelectModelMap.model);
    const familyTypeIdList = Array.from(new Set(values.map(item => item.familyTypeId)));
    const value = type === 'familyTypeHidden' || type === 'familyTypeOtherHidden' ? 'show' : 'color';
    const currentModelMap = type === 'familyTypeHidden' || type === 'familyTypeOtherHidden' ? cesium.currentHiddenModelMap : cesium.currentSelectModelMap;
    for(let id in cesium.currentSelectModelMap.model) {
      const {sceneId, familyId, familyTypeId, show} = cesium.currentSelectModelMap.model[id];
      currentModelMap.familyType[cesium.currentSelectModelMap.model[id].familyTypeId] = {sceneId, familyId, familyTypeId, show, key: sceneId + '' + familyTypeId};
    }
    // cancelModelColor('familyTypeId');
    if(type === 'familyTypeHidden' || type === 'familyTypeOtherHidden') panelUpdateViewInfo('familyType');
    if(type === 'familyTypeHidden' || type === 'familyTypeSelect') {
      modelChange(value, familyTypeIdList, 'familyTypeId');
    } else {
      modelChange(value, familyTypeIdList, 'familyTypeId', true);
    }
    if(type === 'familyTypeHidden' || type === 'familyTypeOtherHidden') {
      cesium.setCurrentHiddenModelMap(currentModelMap)
    } else {
      cesium.setIsUpdateTreeCheckedKeys(true);
      cesium.setCurrentSelectModelMap(currentModelMap)
    }
  }

  function otherModelHandle(val: string) {
    cesium.setCurrentHiddenModelMap(cesium.currentSelectModelMap);
    // cancelModelColor('modelId');
    cesium.setIsOther(true);
    if(val === 'otherTrans') cesium.setIsModelTrans(true);
    let modelIds = [] as number[];
    let familyTypeIds = [] as number[];
    const currentModelMap = val === 'otherHidden' ? cesium.currentHiddenModelMap : cesium.currentSelectModelMap;
    const type = val === 'otherHidden' ? 'show' : 'color';
    if(JSON.stringify(currentModelMap.familyType) === '{}') {
      for(let id in currentModelMap.model) {
        modelIds.push(Number(id))
      }
      modelChange(type, modelIds, 'modelId', true);
    } else if(JSON.stringify(currentModelMap.familyType) !== '{}') {
      // cancelModelColor('familyTypeId');
      for(let id in currentModelMap.familyType) {
        familyTypeIds.push(Number(id))
      }
      modelChange(type, familyTypeIds, 'familyTypeId', true);
    }
    panelUpdateViewInfo('model');
  }

  watch(
    () => cesium.currentSelectModelMap,
    (newVal) => {
      if(JSON.stringify(newVal.model) === '{}') {
        // cancelModelColor('modelId')
      }
      if(JSON.stringify(newVal.familyType) === '{}') {
        // cancelModelColor('familyTypeId')
      }
    }
  )

  // 构件恢复原来的颜色
  function cancelModelColor(type: string) {
    const modelObject = type === 'familyTypeId' ? cesium.currentSelectModelMap.familyType : cesium.currentSelectModelMap.model;
    const allModels = Object.keys(modelObject);
    const models = {} as any;
    allModels.forEach((id: string) => {
      models[id] = false
    })
    cesium.suitCim.modelsChange('color', models, type);
  }

  // 同类构件选中/隐藏
  function modelChange(type: string, familyTypeIdList: number[], property: string, isOther?: boolean) {
    const familyTypes = {} as any;
    familyTypeIdList.forEach((id) => {
      familyTypes[id] = type === 'color' ? true : false;
    })
    cesium.suitCim.modelsChange(type, familyTypes, property, isOther)
  }

  // 显示全部构件
  let isShowAllModel = ref<boolean>(false);
  function showAllModel() {
    const models = {} as any;
    state.sceneList.forEach((item: any) => {
      models[item.sceneId] = true;
    })
    panelUpdateViewInfo('scene', models);
    cesium.suitCim.showAllModel(models, 'sceneId');
    panelVisible.value = false;
    isShowAllModel.value = true;
  }


  let isUpdateViewInfo = ref<boolean>(false);
  function panelUpdateViewInfo(type: string, models?: any) {
    const viewInfo = state.viewInfo;
    if(type === 'scene') {
      for(let sceneId in models) {
        viewInfo[sceneId] = {
          show: true,
          modelList: [],
          familyList: [],
          familyTypeList: []
        }
      }
      return
    }
    if(type === 'familyType') {
      const values = Object.values(cesium.currentSelectModelMap.model);
      let show = false
      if(cesium.isOther) {
        isUpdateViewInfo.value = true;
        show = true;
      }
      values.forEach((item: any) => {
        const list = viewInfo[item.sceneId].familyTypeList;
        const index = list.findIndex((familyType: any) => familyType.id === Number(item.familyTypeId));
        if(index !== -1) {
          viewInfo[item.sceneId].familyTypeList[index].show = show;
        } else {
          viewInfo[item.sceneId].familyTypeList.push({id: Number(item.familyTypeId), show: show});
        }
      })
      return
    }
    if(type === 'model') {
      const values = cesium.currentSelectModelMap.model;
      let show = false
      if(cesium.isOther) {
        isUpdateViewInfo.value = true;
        show = true;
      }
      for(let modelId in values) {
        const sceneId = values[modelId].sceneId;
        const list = viewInfo[sceneId].modelList;
        const index = list.findIndex((model: any) => model.id === Number(modelId));
        if(index !== -1) {
          viewInfo[sceneId].modelList[index].show = show;
        } else {
          viewInfo[sceneId].modelList.push({id: Number(modelId), show: show});
        }
      }
      return
    }
  }

  const rightIconStyle = computed(() => {
    return {
      right: state.viewPointVisible ? '320px' : '0',
      transition: 'right 0.6s'
    }
  })
  const leftIconStyle = computed(() => {
    return {
      left: state.modelTreeSelect ? '320px' : '5px',
      transition: 'left 0.6s'
    }
  })

  // 组织模型树
  function createModelTreeData() {
    let bimCategoryList = [] as BimModelPageResult;
    let sceneList = [] as BimModelPageResult;
    const modelData1 = JSON.parse(JSON.stringify(state.modelData));
    modelData1.forEach((item: any) => {
      item.label = item.name;
      item.isVisible = true;
      if(item.type) {
        item.children = [];
        bimCategoryList.push(item);
      } else {
        sceneList.push(item);
      }
    })
    bimCategoryList.forEach((item: any) => {
      const list = modelData1.filter((itm: any) => itm.bimCategoryId === item.id);
      item.children.push(...list);
    })
    state.modelTreeData = treeListUtil(bimCategoryList);
  }

  // 保存选择的场景
  function saveScene() {
    createModelTreeData();
    state.sceneList = [...state.checkedKeys];
    state.sceneIds = state.sceneList.map(item => item.sceneId);
    state.dialogVisible = false;
    state.checkedKeys.forEach((item: sceneItem) => {
      if(!state.viewInfo[item.sceneId]) {
        state.viewInfo[item.sceneId] = {
          show: true,
          familyTypeList:[],
          familyList:[],
          modelList:[]
        }
      }
    })
    const bimView = sessionStorage.get('bimView');
    const views = handleViewInfo(bimView.viewInfo);
    const viewInfo = JSON.stringify(views['bim']);
    if(viewInfo && viewInfo !== '{}') {
      cesium.suitCim.updateBimView(state.viewInfo, {forceUpdate: true});
    }
  }

  // 取消选择的场景
  function cancelScene() {
    state.checkedKeys = [...state.sceneList];
    state.dialogVisible = false;
  }

  // 将list数据转换成tree数据
  function treeListUtil(data: any, parentId?: number) {
    let object = {} as any
    data.forEach((item: any) => {
      if(!item.children) item.children = []
      object[item.id] = item
    })
    return data.filter((item: any) => {
      if (item.parentId !== parentId) {
        if(object[item.parentId]) object[item.parentId].children.push(item)
        return false
      }
      return true
    })
  }

  // 退出方法
  function exit() {
    if(state.type === 'config') {
      if(JSON.stringify(state.viewInfo) !== state.oldViewInfo) {
        ElMessageBox.confirm('是否保存对视图的更改？', '提示', {
          customClass: 'BindBimRun',
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
          .then(() => {
            // 保存
            saveView();
            // 回到视图列表
            router.push({path: '/projectView/View'});
          })
          .catch(() => {
            router.push({path: '/projectView/View'});
          })
      } else {
        router.push({path: '/projectView/View'});
      }
    } else {
      // 回到视图列表
      router.push({path: '/projectView/View'});
    }

  }
  //#region CIM资源
  // 搜索
function onQueryChanged(v: any) {
    treeRef.value!.filter(v);
  }
function filterNode(value: any, data: any) {
    if (value === '') return true
    return data.name.includes(value)
  }
function openresource() {
  state.resourceVisible = true;
  state.checkedResourceKeys = [...state.confirmResourceKeys];
}
  function closeResource() {
    state.checkedResourceKeys = [...state.confirmResourceKeys];
    state.resourceVisible = false;
  }
  function saveResource() {
    const terrainList = state.selectedResource.filter(item => item.gisType === 'arcgis_terrain' || item.gisType === 'dem_terrain');
    if(terrainList.length <= 1) {
      state.resourceVisible = false;
      state.confirmselectedResource = state.selectedResource
      state.confirmResourceKeys = state.checkedResourceKeys
    } else {
      ElMessage.warning('DEM资源与ArcGis地形数据之多选择一种地形数据！')
    }
  }
function yanjingHandler(node: any) {
  node.data.isVisible = !node.data.isVisible
  state.visibleResourceid[node.data.id] = node.data.isVisible
  if (node.data.isVisible) {
    cesium.suitCim.loadGisResource(node.data)
  } else {
    cesium.suitCim.removeGisResource(node.data)
  }
}
function viewerCreated() {
  cesium.setSuitCim(suitCim.value)
}
// 获取bim项目信息，包含投影及项目转换矩阵等
async function bimProjectInfo(projectId: number | undefined) {
  const api = await proxy.$api();
  const res = await api.api.bimTransRest.bimProjectInfo.request({ projectId: projectId });
  if (res && res.success) {
    if (res.result && res.result.location) {
      state.location = res.result.location;
    }
  } else {
    if (res) ElMessage.error(res.message);
  }
}
  //#endregion


  function handleRemove() {
    state.dataUrl = "";
    state.bimView.pic = "";
  }

  function selectChanged(value: any) {
    if(value !== 0) {
      const list = state.viewPointList.filter((item: any) => item.value === value);
      if(list.length > 0) {
        cesium.suitCim.flyTo(JSON.parse(list[0].camera));
        state.formData.pic = app.fileUrl + 'img/' + list[0].pic;
      }
    } else {
      const viewPoint = cesium.suitCim.saveViewPoint();
      // 默认视角
      const camera = {
        destination: viewPoint.destination,
        orientation: viewPoint.orientation,
      }
      cesium.suitCim.flyTo(camera);
      state.formData.pic = viewPoint.dataURL;
    }
    // cesium.suitCim.flyTo(JSON.parse(camera));
  }

  // 查询所有的视口列表
  async function getViewPoint() {
    const viewPoint = cesium.suitCim.saveViewPoint();
    // 默认视角
    const camera = {
      destination: viewPoint.destination,
      orientation: viewPoint.orientation,
    }
    state.formData.camera = JSON.stringify(camera);
    state.formData.pic = viewPoint.dataURL;
    const api = await proxy.$api();
    const res = await api.api.bimViewpointRest.list.request(state.bimViewQueryParam);
    const response = await api.api.bimViewRest.sharedViewpointList.request({id: state.bimView.id});
    if(res && res.success && response && response.success) {
      const dataList = res.result.list.concat(response.result);
      state.viewPointList = dataList.map((item: BimViewPointItem) => {
        return {
          label: item.name,
          value: item.id,
          camera: item.camera,
          pic: item.pic
        }
      })
      state.viewPointList.unshift({
        label: "默认视口",
        value: 0,
        camera: state.formData.camera
      });
    } else {
      ElMessage.error(res.message);
    }
  }

  // 上传前做一些判断
  function beforeUpload(file: any) {
    const ext = file.name.substring(file.name.lastIndexOf('.') + 1)
    const extension =
      ext === 'jpg' || ext === 'png' || ext === 'webp' || ext === 'gif'
    if (!extension) {
        ElMessage.error('只能上传图片')
        return false
    }
  }

  // 上传图片
  async function uploadImg(params: any) {
    const formData = new FormData();
    formData.append('attach', params.file);
    formData.append('projectId', String(state.project.id))
    const api = await proxy.$api();
    const res = await api.api.docRest.uploadImg.request(formData);
    if(res && res.success) {
      state.bimView.pic = res.result;
      state.dataUrl = res.result;
    } else {
      ElMessage.error(res.message);
    }
  }

  // 是否是默认图片状态改变时调用
  function switchChange() {
    state.dataUrl = "";
  }

  // 保存视图
  function saveView() {
    // 调保存视图的接口
    bimViewSave();
  }

  // 保存视图调接口
  async function bimViewSave() {
    // 获取视口信息
    const viewPoint = cesium.suitCim.saveViewPoint()
    // 默认视角
    const camera = {
      destination: viewPoint.destination,
      orientation: viewPoint.orientation,
    }
    // 去除整个场景隐藏的模型
    for(let sceneId in state.viewInfo) {
      const info = state.viewInfo[sceneId];
      if(info.show === false) {
        if(info.familyTypeList.length === 0 && info.familyList.length === 0 && info.modelList.length === 0) {
          delete state.viewInfo[sceneId];
        }
      }
    }
    const resviewinfo = {bim: state.viewInfo, cim: state.confirmselectedResource}
    state.bimView.viewInfo = JSON.stringify(resviewinfo);
    state.bimView.camera = JSON.stringify(camera);
    // 保存图片(调updateImage接口)
    if(!state.isCustomPic) {
      const formData = new FormData();
      formData.append('attach', dataURLtoBlob(viewPoint.dataURL));
      formData.append('projectId', String(state.project.id))
      const api = await proxy.$api();
      const res = await api.api.docRest.uploadImg.request(formData);
      if(res && res.success) {
        state.bimView.pic = res.result;
        // 保存接口
        await save();
      } else {
        ElMessage.error(res.message);
      }
    } else {
      // 保存接口
      await save();
    }
  }

  // 保存接口 --- 存储视角、视图信息
  async function save() {
    const api = await proxy.$api();
    const response = await api.api.bimViewRest.save.request(state.bimView);
    if(response.success) {
      ElMessage.success(response.message);
      // 收起左侧菜单栏
      app.toggleSidebar();
      // 回到视图列表
      setTimeout(() => {
        router.push({path: '/projectView/View'});
      })
    } else {
      ElMessage.error(response.message);
    }
  }

  // 查询私有镂空并进行显示
  async function getMapExcavate() {
    const api = await proxy.$api();
    const res = await api.api.mapExcavateRest.list.request(state.bimViewQueryParam);
    if(res && res.success) {
      res.result.list.forEach((item: MapExcavateItem) => {
        if(item.excavateInfo && item.excavateInfo !== '{}' && JSON.parse(item.excavateInfo)?.clippingPoints.length > 0) {
          const excavateInfo = JSON.parse(item.excavateInfo);
          cesium.suitCim.reloadClippings(item.id, excavateInfo.clippingPoints);
        }
      })
      cesium.setIsExcavate(true);
    } else {
      ElMessage.error(res.message);
    }
  }

  // 查询共享的镂空并进行显示
  async function getSharedMapExcavateList() {
    const api = await proxy.$api();
    const response = await api.api.bimViewRest.sharedExcavateList.request({id: state.bimView.id});
    if(response && response.success) {
      response.result.forEach((item: MapExcavateItem) => {
        item.show = false;
        if(item.excavateInfo && item.excavateInfo !== '{}' && JSON.parse(item.excavateInfo)?.clippingPoints.length > 0) {
          const excavateInfo = JSON.parse(item.excavateInfo);
          cesium.suitCim.reloadClippings(item.id, excavateInfo.clippingPoints);
        }
      })
    } else {
      ElMessage.error(response.message);
    }
  }
</script>
<style lang="scss" scoped>
// @use 'sass:map';
// @use '@/styles/variables.module.scss' as *;
// @use '@/styles/elementVar.scss' as *;
.viewConfigContainer {
  height: calc(100vh - 100px);

  .viewCascaderPanel {
    position: absolute;
    left: 400px;
    top: 200px;
    background: var(--el-bg-color);
    box-shadow: 0px 2px 6px 0px var(--box-shadow-primary);

    :deep(.el-cascader-node:not(.is-disabled):focus), :deep(.el-cascader-node:not(.is-disabled):hover) {
      background: var(--el-bg-color-hover);
    }
  }

  .icon-a-lujing20272 {
    position: absolute;
    color: var(--el-text-color-base);
    font-size: 16px;
    top: calc(50% - 23px);
    cursor: pointer;
  }
  .drawerTree{
    height: 600px;
    :deep(.drawer-body) {
      // padding: 20px;
    }
  }

  &>:deep(.el-button) span{
    transform: scale(0.85) !important;
  }

  .saveViewBtn {
    width: 100px;
    height: 22px;
    position: absolute;
    top:-26px;
    // left: calc(50% - 50px);
    right: 97px;
    background: var(--el-color-primary);
    font-size: 12px;
    .iconfont {
      font-size: 8px;
      margin-top: 3px;
    }
    &:hover {
      background: var(--el-color-primary);
      border-color: var(--el-color-primary);
    }
    &>span {
      transform: scale(0.5) !important;
    }
  }
  :deep(.el-button:not(.is-text), .el-button:not(.is-link), .el-button:not(.el-button--text)) {
    border: none;
  }

  .exitBtn {
    position: absolute;
    top: -26px;
    right: 20px;
    width: 63px;
    height: 22px;
    line-height: 22px;
    text-align: center;
    background: var(--el-bg-color);
    color: var(--el-text-color-placeholder);
    cursor: pointer;
    border-radius: 4px;
    font-size: 12px;
    box-shadow: 0px 0px 6px 0px var(--box-shadow-primary);
    .icon {
      font-size: 10px;
      transform: scale(0.9);
    }
    &:hover {
      background: var(--el-color-primary);
      border-color: var(--el-color-primary);
      color: var(--el-text-color-base);
    }
  }
  // .exit {
  //   right: 340px;
  // }
  .btnButton {
    position: absolute;
    bottom: 20px;
    left: calc(50% - 24px);
    cursor: move;
  }
  .measureContent{
    position: absolute;
    top:26%;
    left:50%;
  }
  .drawleft {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
    .title {
      font-size: 16px;
      font-weight: bold;
      color: var(--el-text-color-primary);
      letter-spacing: 1px;
    }
  }
  .rightdraw, .drawleft {
    :deep(.main-show) {
      background-color: rgba(245, 248, 255, 0.85);
    }
  }
  :deep(.main) {
    background-color: rgba(245, 248, 255, 0.85) !important;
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
    height: 40px;
    // background: linear-gradient(185deg, #2670FF 0%, #1890FF 100%);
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

  :deep(.one_tab > .el-tabs__content) {
    padding-top: 0;
  }
  :deep(.el-tabs__content) {
    background-color: transparent !important;
    height: calc(100% - 35px);
    .el-tab-pane {
      height: 100%;
    }
    .selectScene {
      width: 100% !important;
      margin-top: 12px;
      background: var(--el-bg-color-list);
      border: 1px solid #F9F9F9;
      color: var(--el-text-color-secondary);
    }
    .is-click {
      background: var(--el-color-primary);
      border: 1px solid var(--el-color-primary);
      color: var(--el-text-color-base);
    }
    .el-input-group__append button.el-button {
      background: var(--el-color-primary);
      color: var(--el-text-color-base);
    }
  }

  .tree_tab {
    :deep(.el-tabs__header) {
      width: auto;
      background-color: transparent !important;
    }
    :deep(.el-tabs__nav-wrap::after) {
      display: none;
    }
    :deep(.el-tabs__active-bar) {
      width: 55px !important;
      height: 3px;
      background: linear-gradient(270deg,rgba(24,144,255,0.00) 0%, var(--el-color-primary) 54%, rgba(24,144,255,0.00) 100%) !important;
    }
    :deep(.el-tabs__item) { // .el-tabs__item:hover,
      color: var(--el-text-color-secondary) !important;
      font-size: 16px;
      width: 55px !important;
      margin-right: 30px !important;
      background-color: transparent !important;
    }
    :deep(.el-tabs__item.is-active) { // .el-tabs__item:hover,
      color: var(--el-text-color-primary) !important;
      font-weight: 500;
    }
    :deep(.el-tabs--top) {
      .el-tabs__item.is-top:last-child {
        padding-left: 10px;
      }
    }
  }


  // 表单
  .el-form-item--default:first-child {
    margin-top: 0 !important;

  }
  .el-form-item {
    :deep(.el-switch) {
      position: absolute;
      left: 44px;
      top: -37px;
    }
    .el-form-item__content > div:nth-child(2) {
      width: 420px;
      height: 125px;
      overflow: hidden;
    }
  }

  // 上传
  :deep(.el-upload) {
    width: 420px;
    height: 125px;
    border-radius: 0;
    :deep(.el-upload-list__item.is-success) {
      width: 204px !important;
    }
    .el-upload-dragger {
      width: 204px;
      height: 100%;
      margin: 0 auto;
      padding: 0;
      border-radius: 0;
      .el-icon {
        display: inline-block;
        margin-top: calc(30% - 7px);
      }
    }
    .el-upload-list__item + .el-upload.is-drag {
      display: none !important;
    }
  }

  .imgBg {
    background-color: var(--el-bg-color-list);
    width: 100%;
    height: 125px;
    i {
      display: none;
      position: absolute;
      top: calc(45% - 8px);
      left: calc(50% - 8px);
      color: var(--el-text-color-base);
      cursor: pointer;
    }
  }
  img {
    width: 204px;
    height: 125px;
    margin-left: calc(50% - 102px);
  }
  .uploadImgDiv:hover {
    i {
      display: block !important;
    }
  }
}
// 上传预览图
:deep .innerImg{
  height: 100%;
  background-image: url('@/assets/img/panoramaUpload.png');
  background-repeat: no-repeat;
  background-position: 50% 35px;
  background-color: var(--el-bg-color-list) ;

  & > p {
    font-size: 12px;
    color: var(--el-text-color-placeholder); 
    position: relative; 
    top: 72px;
  }
}
:deep .el-form{
  :first-child{
    margin-top: 0 !important;
  }
}

.isolateHiden {
  background-color: var(--el-bg-color);
  z-index: 100;
}

:deep(.trans-tree) {
  .node-btn {
    position: absolute;
    right: 14px;

    & > i {
      font-size: 16px;
      margin-top: 5px; 
      // color: map.get($icon-color, '');
      color:var(--icon-color-default)
    }
  }
}
</style>
