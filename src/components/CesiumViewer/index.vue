<template>
  <div id="cesiumViewer">
    <!-- 地图 -->
    <suit-cesium
      ref="suitCim"
      @getViewer="getViewer"
      :cameraControlType="'SUIT'"
      :suitBaseSettings="props.suitBaseSettings"
      :suitMeasure="suitMeasure"
      :suitClippings= "suitClippings"
      :baseLayer="baseLayer"
      style="width: 100%;height: 100%;"
    ></suit-cesium>
  </div>
</template>
<script lang="ts">
export default {
  name: 'Cesium'
}
</script>
<script setup lang="ts">
import { getCurrentInstance, onMounted, onUnmounted, PropType, reactive, ref, toRefs, watch, computed, onBeforeUnmount } from 'vue';
import { BimViewItem, MapExcavateInfo, GisItem, BimScene, View, Proj4, Translate } from '@/types';
import { sessionStorage } from '@/utils/storage';
import useStore from '@/store';
import { ElMessage } from 'element-plus';
import pointImg from '@/assets/img/cesium/pointImg.png';
import biaoji2 from '@/assets/img/biaoji2.png'
import { handleViewInfo } from '@/utils';
const { bim, cesium, app } = useStore();
const { proxy }:any = getCurrentInstance();

const props = defineProps({
  projectIds: {
    type: Array as PropType<number[]>,
    default() {
      return []
    }
  },
  sceneIds: {
    type: Array as PropType<number[]>,
    default: () => []
  },
  camera: {
    type: String,
    default: ""
  },
  mapExcavateDataList: {
    type: Array,
    default: () => []
  },
  viewInfo: {
    type: Object,
    default: () => {}
  },
  activeName: {
    type: String,
    default: "componentTree"
  },
  location: {
    type: Object,
    default: () => {}
  },
  oldProjectLocation: {
    type: Object,
    default: () => {}
  },
  matrix: {
    type: Array as PropType<number[]>,
    default: () => []
  },
  translation: {
    type: Object,
    default: () => {}
  },
  mouseTranslateDis: {
    type: Object as PropType<Translate>,
    default: () => {}
  },
  panelTranslateDis: {
    type: Object as PropType<Translate>,
    default: () => {}
  },
  panelRotateAngle: {
    type: Object as PropType<Translate>,
    default: () => {}
  },
  proj4Code: {
    type: String,
    default: ''
  },
  proj4: {
    type: Object as PropType<Proj4>,
    default: () => {}
  },
  loadType: {
    type: String,
    default: ''
  },
  sceneList: {
    type: Array as PropType<BimScene[]>,
    default: () => []
  },
  scenes: {
    type: Object as PropType<any>,
    default: () => {}
  },
  allProjects: {
    type: Array as PropType<any>,
    default: () => []
  },
  suitBaseSettings: { // 基础设置 例如：透明度、抗锯齿等
    type: Boolean,
    default: true
  },
  suitMeasure: {
    type: Boolean,
    default: true
  },
  suitClippings: {
    type: Boolean,
    default: false
  },
  panelVisible: {
    type: Boolean,
    default: false
  },
  panelPosition: {
    type: Object as PropType<Record<string,string>>,
    default: () => {}
  },
  resetPanel: {
    type: Boolean,
    default: false
  },
  scene4CenterMap: {
    type: Object as PropType<Record<number,any>>,
    default: () => {}
  }
})
const emits = defineEmits([
  'createViewer',
  'update:mapExcavateDataList',
  'update:activeName',
  'update:location',
  'update:matrix',
  'update:translation',
  'update:mouseTranslateDis',
  'update:panelTranslateDis',
  'update:panelRotateAngle',
  'update:sceneList',
  'update:scenes',
  'update:panelVisible',
  'update:panelPosition',
  'update:resetPanel'
])

const state = reactive({
  viewer: {} as any,
  primitives: null as any,
  bimView: {} as BimViewItem,
  viewEngine: {}  as any,
  bimrunTileset: {} as any,
  clippingPlanes: [] as Array<any>,
  bimProjectIds: [] as Array<number>,
  quadtreeManager: {} as any,
  gisResourcesMap: new Map() as any,
  clippingPlaneCollections: {} as any
})

const {
  viewer,
  primitives,
  bimView,
  viewEngine,
  bimrunTileset,
  clippingPlanes,
  bimProjectIds
} = toRefs(state)

  const Cesium = (window as any).Cesium;
  // 不能访问外网时加载本地地图
  const baseLayer = computed(() => {
    if(app.isAccessOuterNet) {
      return undefined
      // return Cesium.ImageryLayer.fromProviderAsync(
      //     Cesium.ArcGisMapServerImageryProvider.fromUrl(
      //         'https://services.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer'
      // ));
    } else {
      return Cesium.ImageryLayer.fromProviderAsync(
        Cesium.TileMapServiceImageryProvider.fromUrl(
          Cesium.buildModuleUrl("./cesium/Assets/Textures/NaturalEarthII")
        )
      );
    }
  })

  // 初始化
  onMounted(() => {
    state.bimView = sessionStorage.get('bimView');
    if (state.bimView) {
      const views = handleViewInfo(state.bimView.viewInfo);
      const viewInfo = views['bim'];
      state.bimView.viewInfo = JSON.stringify(viewInfo);
    }
    if(props.loadType !== 'modelMove') {
      getBimProjectId(props.projectIds);
    }
  })

  let cameraTrackControls = {} as any;
  let cesiumViewer = {} as any;
  let handler = {} as any;
  // const terrainProvider = Cesium.createWorldTerrain();
  let quadtreeManager:any = {};
  let collection:any = {};
  let dynamicGisCoord: any = null;
  let originalMatrix:any = {};
  let debugPrimitive: any = null;
  let proj: any = null; //投影
  let panelRotate = Cesium.Matrix4.IDENTITY
  let mouseTranslateDis = props.mouseTranslateDis as Translate; //鼠标移动的距离
  let panelTranslateDis = props.panelTranslateDis as Translate; //面板移动的距离
  let panelRotateAngle = props.panelRotateAngle as Translate; //面板旋转的角度
  let mousetranslateMat: any = null; //单次移动的矩阵（left_up后清空）
  let allowMovingScene: any = []; //允许移动的场景数组
  let leftHandler = null as any; //鼠标左键事件
  let tilesetOptions = {} as any;
  let modelToFeatureMap = {} as Record<number, any>; // 所有的model feature  例子：{22020: [feature], 22021: [feature]}
  let familyToFeatureMap = {} as Record<number, any>; // 所有的family feature  例子：{22020: [feature], 22021: [feature]}
  let familyTypeToFeatureMap = {} as Record<number, any>; // 所有的familyType feature  例子：{22020: [feature], 22021: [feature]}
  let sceneToFeatureMap = {} as Record<number, any>; // 所有的scene feature  例子：{22020: [feature], 22021: [feature]}
  let showHiddenMap = {
    sceneId: {} as Record<number, boolean>,
    familyId: {} as Record<number, boolean>,
    familyTypeId: {} as Record<number, boolean>,
    modelId: {} as Record<number, boolean>,
  } as any; // 需要显示/隐藏的map  例如：{22015: false, 24512: true}
  let colorMap = {
    sceneId: {} as Record<number, boolean>,
    familyId: {} as Record<number, boolean>,
    familyTypeId: {} as Record<number, boolean>,
    modelId: {} as Record<number, boolean>
  } as any; // 需要着色/取消着色的map  例如：{22015: false, 24512: true}
  let isolateTransMap = {
    familyTypeId: {} as Record<number, boolean>,
    modelId: {} as Record<number, boolean>,
  } as any; // 需要隔离半透明的map  例如：{22015: false, 24512: true}
  let otherHiddenMap = {
    familyTypeId: {} as Record<number, boolean>,
    modelId: {} as Record<number, boolean>,
  } as any; // 其它构件隐藏的map  例如：{22015: false, 24512: true}

  watch(
    () => props.projectIds,
    async(val) => {
      if(val.length > 0) {
        // if(props.loadType === 'modelMove' && state.bimProjectIds.length === 0) {
        // // if(props.loadType === 'modelMove' && props.sceneIds.length === 0) {
        //   await getBimProjectId(val);
        // }
      }
    },
    {
      deep: true,
      immediate: true
    }
  )

  watch(
    () => props.sceneIds,
    async (newVal, oldVal) => {
      if(oldVal !== undefined) {
        // if(props.loadType === 'modelMove' && state.bimProjectIds.length > 0) {
        //   if(collection) collection.removeAllTilesets();
        //   displayScenes(newVal, state.bimProjectIds[0]);
        //   return
        // }
        if(props.loadType === 'view') {
          if(state.bimProjectIds.length === 0) {
            await getBimProjectId(props.projectIds);
          } else if(state.bimView && state.bimView.viewInfo === '{}') {
            // 和之前的场景比较，删除去掉的场景，添加新增的场景
            oldVal.forEach((sceneId) => {
              if(newVal.findIndex(item => item === sceneId) === -1) {
                if(collection) {
                  collection.removeTileset(sceneId);
                }
              }
            })
            const sceneIds:Array<number> = [];
            newVal.forEach((sceneId) => {
              if(oldVal.findIndex(item => item === sceneId) === -1) {
                sceneIds.push(sceneId);
              }
            })
            if(sceneIds.length > 0) {
              displayScenes(sceneIds, state.bimProjectIds[0]);
            }
          }
        }
      }
    },
    {
      deep: true,
      immediate: true
    }
  )

  // 根据projectId获取bimrun的projectId
  async function getBimProjectId(projectIds: any) {
    const api = await proxy.$api();
    projectIds.forEach(async (projectId: any) => {
      const res = await api.api.bimTransRest.bimProjectId.request({projectId: projectId});
      if(res && res.success) {
        state.bimProjectIds = []
        state.bimProjectIds.push(res.result);
        sessionStorage.set('bimProjectId', res.result);
        displayModelByType();
      } else {
        ElMessage.error(res.message);
      }
    })
  }

  /**
   * 根据不同的页面加载不同的模型
   * （1）项目首页：刚进去加载项目  displayProjects
   * （2）视图：
   *      未配置：加载场景displayScenes   已配置：加载视图displayView
   * （3）模型微调：刚进去不加载任何模型，只显示图标(图标位置取bimrun项目中的location)
   *      按场景加载：displayScenes   按项目加载：displayProjects
   */
  function displayModelByType() {
    switch(props.loadType) {
      case 'project':
        displayProjects(state.bimProjectIds);
        break;
      case 'modelMove':
        displayScenes(props.sceneIds, state.bimProjectIds[0]);
        break;
      case 'view':
        // 判断是加载场景还是加载视图
        if(state.bimView && state.bimView.viewInfo && state.bimView.viewInfo !== '{}' && state.bimView.camera) {
          updateBimView(JSON.parse(state.bimView.viewInfo));
        } else {
          displayScenes(props.sceneIds, state.bimProjectIds[0]);
        }
        break;
    }
  }

  // 获取viewer对象
  const suitCim = ref()
  async function getViewer(viewer: any) {
    state.viewer = viewer;
    (window as any).viewer = cesiumViewer = viewer;
    cesiumViewer.addFreeRoaming();
    // 打开地形深度监测
    cesiumViewer.scene.globe.depthTestAgainstTerrain = true;
    // 去除地图瓦片间裙边
    cesiumViewer.scene.globe.showSkirts = false;
    // 创建镂空对象
    cesiumViewer.scene.globe.multiClippingPlanes = new Cesium.MultiClippingPlaneCollection();
    // 漫游控制
    cameraTrackControls = suitCim.value.createRoaming();
    cesium.setCesiumViewer(state.viewer);
    emits('createViewer', true)
    handler = new Cesium.ScreenSpaceEventHandler(cesiumViewer.scene.canvas);
    setMsaaSamples(8)//设置默认抗锯齿
    loadModel();
  }

  // 加载模型
  function loadModel() {
    // 关闭遮挡剔除（不关闭的话，模型着色时，颜色加透明度会报错）
    Cesium.OcclusionCulling.enabled = false;
    Cesium.OcclusionCulling.configuration({
      scene: cesiumViewer.scene,
    });
    // 初始化
    collection = cesiumViewer.addSuitcimTilesetCollection({
      serverHost: app.bimServerUrl + '/bim',
      enableOcclusion: false,
    });

    // 左键点击事件 --- 单选
    handler.setInputAction((movement: any) => {
      // console.log('屏幕坐标：',movement.position)
      let feature = cesiumViewer.scene.pick(movement.position);
      // console.log('getPropertyIds: ', feature.getPropertyIds())
      getPickedId(feature, true);
    }, Cesium.ScreenSpaceEventType.LEFT_CLICK);

    // 左键点击事件 ---- 多选
    handler.setInputAction((movement: any) => {
      let feature = cesiumViewer.scene.pick(movement.position);
      getPickedId(feature)
    }, Cesium.ScreenSpaceEventType.LEFT_CLICK, Cesium.KeyboardEventModifier.ALT)

    // 右键点击事件
    handler.setInputAction((movement: any) => {
      // 当未打开测量是可展示隔离隐藏面板
      if(isRightClick) {
        // 获取当前鼠标点击的x和y,为面板提供left和right
        const position = movement.position;
        const style = {
          left: position.x + 'px',
          top: position.y + 'px'
        }
        emits('update:panelPosition', style);
        // 弹出隔离隐藏的面板
        emits('update:panelVisible', true);
        // 重置面板
        emits('update:resetPanel', true);
      }
    }, Cesium.ScreenSpaceEventType.RIGHT_CLICK)
  }

  // 根据pick获取modelId、sceneId、familyId、familyTypeId
  function getPickedId(feature: any, isRadio?: boolean) {
    let models = {} as Record<number, boolean>;
    // 关闭隔离隐藏面板
    emits('update:panelVisible', false)
    if(!feature) {
      // 未点击中构件时，之前所有选中的取消掉
      cacelModelColor();
      return
    }
    // 判断是否选中模型
    if(feature && feature.tileset && feature.tileset.isSuitcim3DTileset) {
      const propertyIdObject = getFeaturePropertyId(feature);
      const {sceneId, familyId, familyTypeId, modelId} = propertyIdObject;
      if(modelId && sceneId) {
        // 单选：取消之前所有选中的； 多选：如果选中的构件之前已经选中，则取消
        if(isRadio) cacelModelColor();
        const currentSelectModelMap = cesium.currentSelectModelMap;
        // 如果选中的构件之前已经选中，则取消
        if(currentSelectModelMap.model[modelId]) {
          delete currentSelectModelMap.model[modelId];
          models[modelId] = false;
        } else {
          currentSelectModelMap.model[modelId] = {sceneId, familyId, familyTypeId, show: true, key: sceneId + '' + modelId};
          models[modelId] = true;
        }
        // 着色和取消着色操作
        modelsChange('color', models);
        const selectModel = {
          id: modelId,
          sceneId: sceneId,
          familyId: familyId,
          familyTypeId: familyTypeId
        }
        bim.setCurrentSelectModelId(selectModel);
        // 存储选中的构件
        cesium.setIsUpdateTreeCheckedKeys(true);
        cesium.setCurrentSelectModelMap(currentSelectModelMap);
        // 更新树的选中
        emits('update:activeName', 'componentTree');
      }
    }
  }

  // 获取feature的modelId、sceneId、familyId、familyTypeId
  function getFeaturePropertyId(feature: any) {
    const modelId = feature.getProperty('modelId');
    const sceneId = feature.getProperty('sceneId');
    const familyId = feature.getProperty('familyId');
    const familyTypeId = feature.getProperty('familyTypeId');
    return {sceneId, familyId, familyTypeId, modelId}
  }

  // 获取显示的构件
  function getShowModels() {
    let showModels = [] as any[]
    for(let sceneId in sceneToFeatureMap) {
      showModels.push(sceneToFeatureMap[sceneId].filter((feature: any) => feature.show));
      if(showModels.length > 0) cesium.setIsShowModels(true)
    }
    if(showModels.length === 0) cesium.setIsShowModels(false)
  }

  // 定位到模型
  function zoomTo(sceneId: any = undefined) {
    if(!state.bimrunTileset) {
      ElMessage.info('请先添加模型');
      return
    }
    if(!sceneId) {
      cesiumViewer.zoomTo(collection.tileset);
      return;
    }

    const tileset = collection.tilesetMap.get(sceneId.toString())
    const point = tileset._root._boundingVolume._boundingSphere.center
    const radius = tileset._root._boundingVolume._boundingSphere.radius / 1.5

    const boundingSphere = new Cesium.BoundingSphere(point, radius)

    cesiumViewer.camera.flyToBoundingSphere(boundingSphere, {duration:0});

  }

  //#region 视图、视点、视角相关功能
  // 加载项目
  function displayProjects(projectIds?: number[]) {
    collection.displayProjects(state.bimProjectIds);
    zoomToCollection();
    collectionReadyPromise();
  }

  // 加载场景
  function displayScenes(sceneIds: number[], projectId?: number) {
    if(!sceneIds.length) return
    collection.displayScenes(state.bimProjectIds[0], sceneIds);
    zoomToCollection();
    collectionReadyPromise();
  }

  // 模型加载完之后定位到模型
  function zoomToCollection() {
    collection.readyPromise.then((tilesetCollection: any) => {
      cesiumViewer.zoomTo(collection);
    })
  }

  // collection readyPromise
  function collectionReadyPromise() {
    collection.readyPromise.then((tilesetCollection: any) => {
      state.bimrunTileset = tilesetCollection;
      if(props.loadType === 'view') tileLoadListener(tilesetCollection);
      if(props.loadType === 'modelMove') {
        originalMatrix = Cesium.Matrix4.clone(tilesetCollection.tileset.root.computedTransform, new Cesium.Matrix4());
        // quadtreeTileset.tileset.debugShowBoundingVolume = true;
        if(props.proj4Code === '') {
          // 将项目矩阵转换成项目的经纬度坐标
          dynamicGisCoord = gisCoordFromTransform(originalMatrix);
        } else {
          dynamicGisCoord = props.location;
          // 经纬度转为矩阵
          originalMatrix = tilesetTransform({longitude: props.location.longitude, latitude: props.location.latitude, height: props.location.height || 0}, {xAxis: props.location.xDeg || 0, yAxis: props.location.yDeg || 0, zAxis: props.location.zDeg || 0})
        }

        // this.globals.tilesetPublish(true);
        // 面板经纬度坐标
        // emits('update:location', dynamicGisCoord);
        // if(props.loadType === 'modelMove') {
        //   if(debugPrimitive) cesiumViewer.scene.primitives.remove(debugPrimitive);
        //     debugPrimitive = cesiumViewer.scene.primitives.add(
        //       new Cesium.DebugModelMatrixPrimitive({
        //         modelMatrix: tilesetCollection.tileset.modelMatrix,
        //         length: 10000.0,
        //         width: 2.0,
        //       })
        //     );
        // }
        zoomTo();
      }
    })
  }

  // 加载视图、强制更新视图
  function updateBimView(viewInfo: any, option?: any, camera?: any) {
    let cameraPose = state.bimView.camera ? JSON.parse(state.bimView.camera) : "";
    // let options = {}
    let options = {tilesetFromScene: true}
    if(option) {
      cameraPose = camera ? camera : state.bimView.camera ? JSON.parse(state.bimView.camera) : "";
      options = {...options, ...option};
    }
    const view = {
      viewInfo: viewInfo,
      cameraPose: cameraPose,
      projectId: state.bimProjectIds[0],
      id: state.bimView.id
    }
    collection.displayView(view, options);
    collectionReadyPromise();
  }

  // 加载视图
  function displayView(view: View) {
    collection.displayView(
      view,
      {tilesetFromScene: true} // 模型微调功能更新之后，只更新了tilset接口，tilsetCache接口未更新
      // {}
    );

  }

  // 监听相机是否变化
  let cameraListener = ref<any>();
  function addCameraListener() {
    cameraListener.value = cesiumViewer.camera.changed.addEventListener(function() {
      cesium.setIsChangeCamera(true);
    });
  }

  // 移除监听相机变化
  function removeCameraListener() {
    cameraListener.value();
    cesium.setIsChangeCamera(false);
  }

  // 清除所有模型
  function removeAllTilesets() {
    collection.removeAllTilesets();
  }

  // 保存视点信息
  function saveViewPoint() {
    let cesiumContainer = {} as HTMLElement | null;
    cesiumContainer = document.getElementById('cesiumContainer')
    if(cesiumContainer) {
      const canvas = cesiumContainer.getElementsByTagName('canvas')
      const dataURL = canvas[0].toDataURL()
      const camera = state.viewer.camera
      const position = camera.position.clone()
      const heading = camera.heading
      const pitch = camera.pitch
      const roll = camera.roll
      return {
        dataURL: dataURL,
        destination: position,
        orientation: {
          heading: heading,
          pitch: pitch,
          roll: roll
        }
      }
    }
  }

  // 视角 callback?:()=>void
  function flyTo(camera: any) {
    state.viewer.camera.flyTo(camera)
  }
  //#endregion

  //#region 漫游相关功能
  // 添加漫游停住点
  function addCameraTrack() {
    cameraTrackControls.addCameraTrack(state.viewer.camera)
  }

  // 获取漫游停住点
  function getCameraTrack() {
    return cameraTrackControls.exportJson()
  }

  // 开始漫游
  function start(cameraData: any, isChange: false) {
    const cameraKeys = JSON.parse(JSON.stringify(cameraData))
    if(isChange) {
      // cameraKeys.forEach((item: any) => {
      //   item.time = item.time * 1000
      // })
      for(let i = 0; i < cameraKeys.length; i++) {
        if(i === 0) {
          cameraKeys[i].time = 0;
        } else {
          const time = cameraKeys[i - 1].time + cameraKeys[i].time * 1000;
          cameraKeys[i].time = time;
        }
      }
    }
    cameraTrackControls.cameraKeys = cameraKeys;
    cameraTrackControls.play();
  }

  // 获取viewer和漫游实例
  function getViewerAndCameraControl() {
    // return {
    //   viewer: cesiumViewer,
    //   cameraTrackControls: cameraTrackControls
    // }
    return cameraTrackControls
  }

  // 暂停
  function pause() {
    cameraTrackControls.pause();
  }

  // 停止漫游
  function stop() {
    cameraTrackControls.stop();
  }
  //#endregion

  //#region 构件相关功能 -- 显示、隐藏、着色
  // 监听事件 --- 模型加载时存储feature
  const mapKeys = ['sceneId', 'familyId', 'familyTypeId', 'modelId']
  function tileLoadListener(tilesetCollection: any) {
    tilesetCollection.tilesetCollections.forEach((tileset: any) => {
      tileset.tileLoad.addEventListener(function (tile: any) {
        const tileContent = tile.content;
        if (tileContent !== undefined && (tileContent instanceof Cesium.Model3DTileContent)) {
          const batchTable = tileContent.batchTable;
          // 获取所有的feature
          const featuresLength = batchTable.featuresLength;
          for(let i = 0; i < featuresLength; i++) {
            // 获取feature
            const feature = tileContent.getFeature(i);
            // 判断showHiddenMap是否有数据  有数据：执行显示隐藏操作；没有数据：将feature直接存入Map中
            mapKeys.forEach((key: string) => {
              const id = feature.getProperty(key);
              if(showHiddenMap[key][id] !== undefined) {
                feature.show = showHiddenMap[key][id];
              }
              if(colorMap[key][id] !== undefined) {
                feature.color = colorMap[key][id] ? new Cesium.Color(29 / 255, 97 / 255, 232 / 255, 0.57) : Cesium.Color.WHITE;
              }
              if(key === 'familyTypeId' || key === 'modelId') {
                if(JSON.stringify(isolateTransMap[key]) !== '{}' && isolateTransMap[key][id] === undefined){
                  feature.color = new Cesium.Color(255 / 255, 255 / 255, 255 / 255, 0.2);
                  // feature.color = isolateTransMap[key][id] ? new Cesium.Color(255 / 255, 255 / 255, 255 / 255, 0.2) : Cesium.Color.WHITE;
                }
                if(JSON.stringify(otherHiddenMap[key]) !== '{}' && otherHiddenMap[key][id] === undefined) {
                  feature.show = otherHiddenMap[key][id];
                }
              }
              if(key === 'modelId') {
                delete showHiddenMap[key][id];
                delete colorMap[key][id];
              }
              setFeatureMap(key, id, feature);
            })
          }
        }
      })
    });
  }

  // 获取不同类型的map对象
  function getFeatureMap(type: string) {
    let map = {} as any
    switch(type) {
      case 'modelId':
        map = modelToFeatureMap;
        break;
      case 'familyId':
        map = familyToFeatureMap;
        break;
      case 'familyTypeId':
        map = familyTypeToFeatureMap;
        break;
      case 'sceneId':
        map = sceneToFeatureMap;
        break;
      default:
        break;
    }
    return map
  }

  // 获取存储的用于显示/隐藏、着色的Map
  function getSaveMap(type: string) {
    let map = {} as any
    switch(type) {
      case 'show':
        map = showHiddenMap;
        break;
      case 'color':
        map = colorMap;
        break;
      default:
        break;
    }
    return map
  }

  // 组织FeatureMap数据
  function setFeatureMap(type: string, id: number, feature: any) {
    const map = getFeatureMap(type);
    if(!map[id]) {
      map[id] = [feature];
    } else {
      map[id].push(feature);
    }
  }

  /**
   * 改变模型  ----- 显示、隐藏、着色
   * @param type string  用于区分是显示/隐藏，还是着色  取值：'show'、'color'
   * @param models Record<number, boolean>  要显示/隐藏，或者要着色的模型
   * @param property string  所传的模型是场景、族、族类型还是构件  取值：'modelId'、'familyId'、'familyTypeId'、'sceneId'
   */
  function modelsChange(type: string, models: Record<number, boolean>, property?: string, isOther?: boolean) {
    if(!property) {
      property = 'modelId'
    }
    // 获取对应类型的featureMap
    const featureMap = getFeatureMap(property);
    // 获取存储的用于显示/隐藏、着色的Map
    const saveManageMap = getSaveMap(type);
    // 查看featureMap中是否已经有当前构件的feature，有的话直接改feature的show，没有的话先存下来
    if(!isOther) {
      for(let id in models) {
        if(property === 'sceneId') {
          saveManageMap[property] = Object.assign({}, saveManageMap[property], models);
        }
        if(featureMap[id] === undefined) {
          const obj = {} as any;
          obj[id] = models[id];
          saveManageMap[property] = Object.assign({}, saveManageMap[property], obj);
          // saveManageMap[property] = Object.assign({}, saveManageMap[property], models);
        } else {
          const featureList = featureMap[id];
          if(featureList && featureList.length > 0) {
            featureList.forEach((feature: any) => {
              feature[type] =
                type === 'show' ? models[id]
                : models[id] ? new Cesium.Color(29 / 255, 97 / 255, 232 / 255, 0.57) : Cesium.Color.WHITE;
            })
          }
        }
      }
    } else {
      let isolateMap = cesium.isModelTrans ? isolateTransMap : otherHiddenMap;
      isolateMap[property] = Object.assign({}, isolateMap[property], models);
      // 其它类型
      for(let idd in featureMap) {
        const id = Number(idd);
        if(models[id] === undefined) {
          const featureList = featureMap[idd];
          if(featureList && featureList.length > 0) {
            featureList.forEach((feature: any) => {
              feature[type] =
                type === 'show' ? models[id]
                : models[id] ? Cesium.Color.WHITE : new Cesium.Color(255 / 255, 255 / 255, 255 / 255, 0.2);
            })
          }
        }
      }
    }
    // 隐藏或隔离时取消着色
    if(type === 'show' || isOther) {
      cacelModelColor();
    }
  }

  /**
   * 显示全部构件
   */
  function showAllModel(models: Record<number, boolean>, property?: string) {
    if(!property) {
      property = 'modelId'
    }
    // 获取对应类型的featureMap
    const featureMap = getFeatureMap(property);
    for(let id in models) {
      if(featureMap[id] === undefined) {
        showHiddenMap = {sceneId: {},familyId: {},familyTypeId: {},modelId: {}}
        colorMap = {sceneId: {},familyId: {},familyTypeId: {},modelId: {}}
      } else {
        const featureList = featureMap[id];
        if(featureList && featureList.length > 0) {
          featureList.forEach((feature: any) => {
            feature.show = true;
            feature.color = Cesium.Color.WHITE;
          })
        }
      }
    }
    cesium.setIsUpdateTreeCheckedKeys(true);
    //重置存储的数据
    cesium.setCurrentSelectModelMap({model: {}, familyType: {}});
    cesium.setCurrentHiddenModelMap({model: {}, familyType: {}});
    showHiddenMap = colorMap = {sceneId: {},familyId: {},familyTypeId: {},modelId: {}};
    isolateTransMap = {familyTypeId: {}, modelId: {}};
    otherHiddenMap = {familyTypeId: {}, modelId: {}};
  }

  /**
   * 取消所有的着色
   */
  function cacelModelColor() {
    if(JSON.stringify(cesium.currentSelectModelMap.familyType) !== '{}') {
      const familyTypeIds = Object.keys(cesium.currentSelectModelMap.familyType);
      const familyTypes = {} as Record<number, boolean>;
      familyTypeIds.forEach(id => {
        familyTypes[Number(id)] = false;
      })
      modelsChange('color', familyTypes, 'familyTypeId');
    }
    if(JSON.stringify(cesium.currentSelectModelMap.model) !== '{}') {
      const modelIds = Object.keys(cesium.currentSelectModelMap.model);
      const models = {} as Record<number, boolean>;
      modelIds.forEach(id => {
        models[Number(id)] = false;
      })
      modelsChange('color', models, 'modelId');
    }
    cesium.setIsUpdateTreeCheckedKeys(true);
    cesium.setCurrentSelectModelMap({model: {}, familyType: {}});
  }

  // 通过modelcode着色并获取modelId
  function getModelIdByModelcode(modelcode: string) {
    let modelId = null;
    collection.readyPromise.then((tilesetCollection: any) => {
      state.bimrunTileset = tilesetCollection;
      tilesetCollection.tilesetCollections[0].tileLoad.addEventListener(function (tile: any) {
        const tileContent = tile.content;
        if (tileContent !== undefined && (tileContent instanceof Cesium.Model3DTileContent)) {
          const batchTable = tileContent.batchTable;
          // 获取所有的feature
          const featuresLength = batchTable.featuresLength;
          for(let i = 0; i < featuresLength; i++) {
            // 获取feature
            const feature = tileContent.getFeature(i);
            const modelCode = feature.getProperty('modelCode');
            if(modelCode === modelcode) {
              modelId = feature.getProperty('modelId');
              feature.color = new Cesium.Color(29 / 255, 97 / 255, 232 / 255, 0.77);
              bim.setCurrentSelectModelId({
                id: modelId
              })
            }
          }
        }
      })
    })
  }
  //#endregion

  //#region cesium小工具
  //测量
  let isRightClick = true;
  function activeMeasure(options?:any){
    const mode = 'Cesium.MeasureMode.Distance'
    const unit = '米'
    const precision = 2
    const snap = true
    cesiumViewer.activeMeasure(options?options:{mode,unit,precision,snap})
    isRightClick = false;
  }
  //换单位
  function setMeasureUnit(unit:string){
    cesiumViewer.setMeasureUnit(unit)
  }
  //换精度
  function setMeasurePrecision(prcisionVal:number){
    cesiumViewer.setMeasurePrecision(prcisionVal)
  }
  //吸附开关
  function setMeasureSnapping(snapVal:boolean){
    cesiumViewer.setMeasureSnapping(snapVal)
  }
  //停止绘制但不清空测量结果
  function deactiveMeasure(){
    cesiumViewer.deactiveMeasure()
    isRightClick = true;
  }
  //清空测量结果并停止绘制
  function clearMeasure(){
    cesiumViewer.clearMeasure()
    isRightClick = true;
  }

  // 设置地形透明的方法
  function adjustGlobeOpacity(alpha:number) {
    //地形透明时开启透明拾取
    if(alpha != 1) {
      cesiumViewer.scene.pickTranslucentDepth = true;
    }else {
      cesiumViewer.scene.pickTranslucentDepth = false;
    }
    cesiumViewer.scene.globe.translucency.enabled = true; // 允许球体透明(大前提)
    cesiumViewer.scene.globe.translucency.frontFaceAlpha = alpha; // 调节球体透明度
    cesiumViewer.scene.globe.translucency.backFaceAlpha = alpha;
    cesiumViewer.scene.skyAtmosphere.brightnessShift = (alpha - 1) * 1.2; // 逐渐关闭大气层(天空从亮变暗)
    cesiumViewer.scene.globe.baseColor = new Cesium.Color(0.0, 0.0, 0.0);
    if (cesiumViewer.scene.globe.imageryLayers) {
      for (let i = 0; i < cesiumViewer.scene.globe.imageryLayers.length; i++) {
        cesiumViewer.scene.globe.imageryLayers.get(i).alpha = alpha;
      }
    }
  }
  //设置抗拒齿
  function setMsaaSamples(msaaSamples:number){
      cesiumViewer.scene.msaaSamples = msaaSamples
  }
  //换天气

  //阴影开关


  //#endregion

  //#region 剖切相关功能
  let mapExcavateInfo = {
    clippingPoints: [],
    clickPoints: []
  } as MapExcavateInfo;
  let terrainClipping = null as any;
  let clippingCollections = {} as any

  // 新建剖切
  function createMapExcavate() {
    terrainClipping = new Cesium.TerrainClipping(cesiumViewer, pointImg);
    cesium.removeClickEvent = terrainClipping.clickEvent.addEventListener(function(e: boolean) {
      if(e) {
        mapExcavateInfo.clickPoints = terrainClipping.latLonArr.slice(0, terrainClipping.latLonArr.length - 1);
        mapExcavateInfo.clippingPoints = terrainClipping.clippingPolygons;
        emits('update:mapExcavateDataList', mapExcavateInfo.clickPoints.map((item: any) => {
          return {
            longitude: item[0],
            latitude: item[1]
          }
        }))
        cesium.setMapExcavateInfo(mapExcavateInfo);
      }
    })
  }

  /**
   * 维护镂空 - 返回镂空
   * （1）点击保存，获取镂空并存下来
   * （2）新建的时候直接点击取消，获取镂空，清除镂空
   * （3）镂空已存在，点击编辑，再点击清空，清除楼空和点的数据；  ------- 3.1 点击取消，还原镂空
   */
  function getClippingPlane() {
    if(terrainClipping) {
      return terrainClipping.collectionsArr;
    } else {
      return false
    }
  }

  // 清除点
  function clearPoint() {
    terrainClipping?.clearPoint();
  }

  // 清除 terrainClipping
  function clearTerrainClipping() {
    terrainClipping = null;
  }

  // 清除镂空
  function removeClippings(id?: number, clippingCollectionsArr?: any) {
    let clippingCollection = null;
    if(id) {
      clippingCollection = clippingCollections[id];
      if(!clippingCollection) return
    }
    Cesium.TerrainClipping.removeClippings(
      cesiumViewer,
      clippingCollectionsArr ? clippingCollectionsArr : id ? clippingCollections[id] : null
    );
    if(id) delete clippingCollections[id]
  }

  // 重载镂空
  function reloadClippings(id: number, clippingPolygons: number[]) {
    // 获取新的镂空
    const clippingCollectionsArr = Cesium.TerrainClipping.reloadClippings(
      cesiumViewer,
      clippingPolygons
    );
    // 存储镂空
    clippingCollections[id] = clippingCollectionsArr;
  }

  // 更新镂空数据
  function updateClippingCollections(id: number, clippingCollectionsArr: any, isDelete?: boolean) {
    isDelete ? delete clippingCollections[id] : clippingCollections[id] = clippingCollectionsArr;
  }

  // 停止绘制
  function stopCreatePoint() {
    terrainClipping?.stopCreatePoint();
  }
  //#endregion

  // 矩阵转换成经纬度
  function gisCoordFromTransform(transform: any) {
    const transformCenter = Cesium.Matrix4.getTranslation(transform, new Cesium.Cartesian3());
    const cartographic = Cesium.Cartographic.fromCartesian(transformCenter);
    const longitude = Cesium.Math.toDegrees(cartographic.longitude);
    const latitude = Cesium.Math.toDegrees(cartographic.latitude);
    const height = cartographic.height;


    const m1 = Cesium.Transforms.eastNorthUpToFixedFrame(Cesium.Matrix4.getTranslation(transform, new Cesium.Cartesian3()), Cesium.Ellipsoid.WGS84, new Cesium.Matrix4());
    const m3 = Cesium.Matrix4.multiply(Cesium.Matrix4.inverse(m1, new Cesium.Matrix4()), transform, new Cesium.Matrix4());
    const mat3 = Cesium.Matrix4.getMatrix3(m3, new Cesium.Matrix3());
    const q = Cesium.Quaternion.fromRotationMatrix(mat3);
    const hpr = Cesium.HeadingPitchRoll.fromQuaternion(q);
    const z = Cesium.Math.toDegrees(hpr.heading);
    const y = Cesium.Math.toDegrees(hpr.pitch);
    const x = Cesium.Math.toDegrees(hpr.roll);

    return {longitude, latitude, height, xDeg: x, yDeg: y, zDeg: z};
  }

  // 场景更新
  async function update(projectIds?: number[]) {
    if(props.loadType === 'modelMove' && state.bimProjectIds.length === 0) {
      await getBimProjectId(projectIds);
    } else {
      if(collection) collection.removeAllTilesets();
      displayScenes(props.sceneIds, state.bimProjectIds[0]);
    }
    if(leftHandler) {
      leftHandler.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_DOWN);
      leftHandler.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_UP);
      leftHandler.removeInputAction(Cesium.ScreenSpaceEventType.MOUSE_MOVE);
      leftHandler = null
    }
    allowMovingScene = []
  }

  //根据场景id显隐模型
  function showModel(sceneId: any = undefined, show = true) {
    if(!sceneId) return

    const tileset = collection.tilesetMap.get(sceneId.toString())

    if(!tileset) return

    if(show) {
      tileset.style = new Cesium.Cesium3DTileStyle({
        color: "color('white', 1)"
      });
    }else {
      tileset.style = new Cesium.Cesium3DTileStyle({
        color: "color('white', 0)"
      });
    }
  }

  // 清除图标
  function clear(type: any) {
    const entities = cesiumViewer.entities.values;
    for (let i = 0; i < entities.length; i++) {
      const item = entities[i];
      const _type = item.class;
      if (type === _type) {
        cesiumViewer.entities.remove(item);
        i--;
      }
    }
  }

  function mouseTranslateModel(sceneId: any) {
    allowMovingScene.push(sceneId)

    if(leftHandler) return

    let leftDownCartesian;
    let leftDownCartographic: any;
    let leftDownLon: any;
    let leftDownLat: any;
    let leftDownHeight: any;
    let leftUpCartographic;
    let leftUpLon;
    let leftUpLat;
    let moveEndLon: any;
    let moveEndLat: any;
    let moveEndHeight: any;

    if(props.proj4 && JSON.stringify(props.proj4) !== '{}') {
      proj = new Cesium.Projection(props.proj4.longitude, props.proj4.latitude, props.proj4.deltaX); //投影
    }

    leftHandler = new Cesium.ScreenSpaceEventHandler(cesiumViewer.scene.canvas);
    leftHandler.setInputAction((leftDown: any) => {
      const pickedFeature = cesiumViewer.scene.pick(leftDown.position);

      if(
        pickedFeature
        &&
        allowMovingScene.indexOf(
          pickedFeature._content.batchTable._propertyTable._jsonMetadataTable._properties.sceneId[0]
        ) === -1
      ) return

      // tileset 模型点击
      if (pickedFeature && pickedFeature.tileset) {
        const modelMatrix = pickedFeature.tileset.modelMatrix
        const modelMatrix_inv = Cesium.Matrix4.inverse(modelMatrix, new Cesium.Matrix4())

        cesiumViewer.scene.screenSpaceCameraController.enableRotate = false;
        leftDownCartesian = cesiumViewer.scene.pickPosition(leftDown.position);
        leftDownCartographic = Cesium.Cartographic.fromCartesian(leftDownCartesian);
        leftDownLon = Cesium.Math.toDegrees(leftDownCartographic.longitude);
        leftDownLat = Cesium.Math.toDegrees(leftDownCartographic.latitude);
        leftDownHeight = leftDownCartographic.height
        // const startMat = Cesium.Transforms.eastNorthUpToFixedFrame(Cesium.Cartesian3.fromDegrees(leftDownLon, leftDownLat))
        // const startMat_inv = Cesium.Matrix4.inverse(startMat, new Cesium.Matrix4())

        const startPoint = Cesium.Matrix4.multiplyByPoint(modelMatrix_inv, Cesium.Cartesian3.fromDegrees(leftDownLon, leftDownLat, leftDownHeight), new Cesium.Cartesian3())

        //按勾选的场景记录原始的modelMatrix
        allowMovingScene.forEach((sceneId: any) => {
          const tileset = collection.tilesetMap.get(sceneId.toString())
          tileset.originalModelMatrix = Cesium.clone(tileset.modelMatrix, true);
        });

        const modelMatrix2 = Cesium.Transforms.eastNorthUpToFixedFrame(pickedFeature.tileset._root._boundingVolume._boundingSphere.center)
        const modelMatrix_inv2 = Cesium.Matrix4.inverse(modelMatrix2, new Cesium.Matrix4())
        const startPoint2 = Cesium.Matrix4.multiplyByPoint(modelMatrix_inv2, Cesium.Cartesian3.fromDegrees(leftDownLon, leftDownLat, leftDownHeight), new Cesium.Cartesian3())

        // 鼠标移动时获取最后的位置坐标，在原来的坐标加上
        leftHandler.setInputAction((movement: any) => {
          const endPosition = cesiumViewer.scene.pickPosition(movement.endPosition)
          if(!endPosition) return
          const moveCartographic = Cesium.Cartographic.fromCartesian(endPosition);
          moveEndLon = Cesium.Math.toDegrees(moveCartographic.longitude);
          moveEndLat = Cesium.Math.toDegrees(moveCartographic.latitude);
          moveEndHeight = moveCartographic.height

          // const endMat = Cesium.Transforms.eastNorthUpToFixedFrame(Cesium.Cartesian3.fromDegrees(moveEndLon, moveEndLat))

          // mousetranslateMat = Cesium.Matrix4.multiply(startMat_inv, endMat, new Cesium.Matrix4());

          const endPoint = Cesium.Matrix4.multiplyByPoint(modelMatrix_inv, Cesium.Cartesian3.fromDegrees(moveEndLon, moveEndLat, moveEndHeight), new Cesium.Cartesian3())
          mousetranslateMat = Cesium.Matrix4.fromTranslation(
            new Cesium.Cartesian3(endPoint.x - startPoint.x, endPoint.y - startPoint.y, 0)
          )

          const endPoint2 = Cesium.Matrix4.multiplyByPoint(modelMatrix_inv2, Cesium.Cartesian3.fromDegrees(moveEndLon, moveEndLat, moveEndHeight), new Cesium.Cartesian3())
          let mousetranslateMat2 = Cesium.Matrix4.fromTranslation(
            new Cesium.Cartesian3(endPoint2.x - startPoint2.x, endPoint2.y - startPoint2.y, 0)
          )

          if(proj) {
            const projEnd = proj.LonLat2XY([moveEndLon, moveEndLat])
            const projStart = proj.LonLat2XY([leftDownLon, leftDownLat])
            const list = [projEnd[0] - projStart[0], projEnd[1] - projStart[1]]

            mouseTranslateDis = {
              x: list[0],
              y: list[1],
              z: mousetranslateMat[14]
            } //在面板上显示的值是投影后的
          }else {
            mouseTranslateDis = {
              x: mousetranslateMat2[12],
              y: mousetranslateMat2[13],
              z: mousetranslateMat2[14]
            } //mousetranslateMat用于前端更新模型位置（考虑旋转），mousetranslateMat2传给后端保存（不考虑选旋转）
          }

          allowMovingScene.forEach((sceneId: any) => {
            const tileset = collection.tilesetMap.get(sceneId.toString())
            const rotate_inv = Cesium.Matrix4.inverse(panelRotate, new Cesium.Matrix4())
            let mat = Cesium.Matrix4.multiply(tileset.originalModelMatrix, rotate_inv, new Cesium.Matrix4());
            mat = Cesium.Matrix4.multiply(mat, mousetranslateMat2, new Cesium.Matrix4());
            tileset.modelMatrix = Cesium.Matrix4.multiply(mat, panelRotate, new Cesium.Matrix4());
          });

          emits('update:mouseTranslateDis', mouseTranslateDis);

          // mouseUpdateModel(mousetranslateMat)

        }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);

        leftHandler.setInputAction((movement: any) => {
          leftUpCartographic = Cesium.Cartographic.fromCartesian(cesiumViewer.scene.pickPosition(movement.position));
          leftUpLon = Cesium.Math.toDegrees(leftUpCartographic.longitude);
          leftUpLat = Cesium.Math.toDegrees(leftUpCartographic.latitude);
          const lonOffset = (leftUpLon - leftDownLon);
          const latOffset = (leftUpLat - leftDownLat);

          // 有偏移才会触发模型的移动
          if (Math.abs(lonOffset) > 0 || Math.abs(latOffset) > 0) {

            if (props.sceneList && props.sceneList.length > 0) {
              calculateSaveMat("translation")
            }

          }

          let translation = props.translation;
          translation.x += mouseTranslateDis.x
          translation.y += mouseTranslateDis.y
          translation.z += mouseTranslateDis.z
          emits('update:translation', translation);

          mouseTranslateDis = {x: 0, y: 0, z: 0}
          emits('update:mouseTranslateDis', mouseTranslateDis);

          // 移除移动的事件
          leftHandler.removeInputAction(Cesium.ScreenSpaceEventType.MOUSE_MOVE);
          leftHandler.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_UP);
          cesiumViewer.scene.screenSpaceCameraController.enableRotate = true;
          mousetranslateMat = null;
        }, Cesium.ScreenSpaceEventType.LEFT_UP);

      } else {
        cesiumViewer.scene.screenSpaceCameraController.enableRotate = true;
      }
    }, Cesium.ScreenSpaceEventType.LEFT_DOWN);
  }

  function panelTranslateModel() {
    calculateSaveMat("translation")
  }

  function panelRotateModel() {
    calculateSaveMat("rotation")
  }

  function calculateSaveMat(mode: any) {
    const scenes = {} as any;
    let rotationMat = Cesium.Matrix4.IDENTITY
    for (const scene of props.sceneList) {
      if(allowMovingScene.indexOf(scene.id) === -1) continue

      const tileset = collection.tilesetMap.get(scene.id.toString())

      if(!scene.sceneMat) {
        scene.sceneMat = Cesium.Matrix4.IDENTITY
      }

      if(mode === 'translation') { //平移
        if(mousetranslateMat) { //鼠标移动
          mousetranslateMat[12] = mouseTranslateDis.x
          mousetranslateMat[13] = mouseTranslateDis.y
          mousetranslateMat[14] = mouseTranslateDis.z
          // scene.sceneMat = Cesium.Matrix4.multiply(scene.sceneMat, mousetranslateMat, new Cesium.Matrix4());
          scene.sceneMat = calculateSceneMat(scene.sceneMat, mousetranslateMat)

        }else { //面板移动

          let center = collection.tileset._root._boundingVolume._boundingSphere.center
          const startMat = Cesium.Transforms.eastNorthUpToFixedFrame(center);
          const startMat_inv = Cesium.Matrix4.inverse(startMat, new Cesium.Matrix4())
          let panelTranslateMat

          if(proj) {
            let cartographic = Cesium.Cartographic.fromCartesian(center);
            let longitude = Cesium.Math.toDegrees(cartographic.longitude);
            let latitude = Cesium.Math.toDegrees(cartographic.latitude);
            let height = cartographic.height
            const projXY = proj.LonLat2XY([longitude, latitude])
            const lonLat = proj.XY2LonLat([projXY[0] + panelTranslateDis.x, projXY[1] + panelTranslateDis.y])

            // const endMat = Cesium.Transforms.eastNorthUpToFixedFrame(Cesium.Cartesian3.fromDegrees(lonLat[0], lonLat[1], height));
            // panelTranslateMat = Cesium.Matrix4.multiply(startMat_inv, endMat, new Cesium.Matrix4());

            //避免旋转影响平移方向，要先转回去再平移再转回来
            const rotate_inv = Cesium.Matrix4.inverse(panelRotate, new Cesium.Matrix4())
            tileset.modelMatrix = Cesium.Matrix4.multiply(tileset.modelMatrix, rotate_inv, new Cesium.Matrix4());

            //使用局部坐标系计算平移矩阵代替ENU矩阵，避免赤道原点的受ENU旋转分量的影响，导致位置不准，但该方法在平移很远的情况下在视觉上模型高度会有问题（重新加载不会有问题）
            const modelMatrix = tileset.modelMatrix
            const modelMatrix_inv = Cesium.Matrix4.inverse(modelMatrix, new Cesium.Matrix4())
            const startPoint = Cesium.Matrix4.multiplyByPoint(modelMatrix_inv, center, new Cesium.Cartesian3())
            const endPoint = Cesium.Matrix4.multiplyByPoint(modelMatrix_inv, Cesium.Cartesian3.fromDegrees(lonLat[0], lonLat[1], height), new Cesium.Cartesian3())
            panelTranslateMat = Cesium.Matrix4.fromTranslation(
              new Cesium.Cartesian3(endPoint.x - startPoint.x, endPoint.y - startPoint.y, panelTranslateDis.z)
            )

            // tileset.originalModelMatrix = Cesium.clone(tileset.modelMatrix, true);
            // panelUpdateModel(panelTranslateMat, tileset)

            tileset.originalModelMatrix = Cesium.clone(tileset.modelMatrix, true);
            tileset.originalModelMatrix = Cesium.Matrix4.multiply(tileset.originalModelMatrix, panelTranslateMat, new Cesium.Matrix4());
            tileset.modelMatrix = Cesium.Matrix4.multiply(tileset.originalModelMatrix, panelRotate, new Cesium.Matrix4());

            panelTranslateMat[12] = panelTranslateDis.x
            panelTranslateMat[13] = panelTranslateDis.y
            panelTranslateMat[14] = panelTranslateDis.z
          }else {
            let cartesian = new Cesium.Cartesian3(panelTranslateDis.x, panelTranslateDis.y, panelTranslateDis.z)
            Cesium.Matrix4.multiplyByPoint(startMat, cartesian, cartesian)
            const endMat = Cesium.Transforms.eastNorthUpToFixedFrame(cartesian);
            panelTranslateMat = Cesium.Matrix4.multiply(startMat_inv, endMat, new Cesium.Matrix4());

            // tileset.originalModelMatrix = Cesium.clone(tileset.modelMatrix, true);
            // panelUpdateModel(panelTranslateMat, tileset)

            //避免旋转影响平移方向，要先转回去再平移再转回来
            const rotate_inv = Cesium.Matrix4.inverse(panelRotate, new Cesium.Matrix4())
            tileset.modelMatrix = Cesium.Matrix4.multiply(tileset.modelMatrix, rotate_inv, new Cesium.Matrix4());
            tileset.originalModelMatrix = Cesium.clone(tileset.modelMatrix, true);
            tileset.originalModelMatrix = Cesium.Matrix4.multiply(tileset.originalModelMatrix, panelTranslateMat, new Cesium.Matrix4());
            tileset.modelMatrix = Cesium.Matrix4.multiply(tileset.originalModelMatrix, panelRotate, new Cesium.Matrix4());
          }

          // scene.sceneMat = Cesium.Matrix4.multiply(scene.sceneMat, panelTranslateMat, new Cesium.Matrix4());
          scene.sceneMat = calculateSceneMat(scene.sceneMat, panelTranslateMat)
        }
      }else { //旋转
        tileset.originalModelMatrix = Cesium.clone(tileset.modelMatrix, true);

        if(panelRotateAngle.x !== 0) {
          const mat = Cesium.Matrix3.fromRotationX(Cesium.Math.toRadians(panelRotateAngle.x));
          rotationMat = Cesium.Matrix4.fromRotation(mat, new Cesium.Matrix4());
        }else if(panelRotateAngle.y !== 0) {
          const mat = Cesium.Matrix3.fromRotationY(Cesium.Math.toRadians(panelRotateAngle.y));
          rotationMat = Cesium.Matrix4.fromRotation(mat, new Cesium.Matrix4());
        }else if(panelRotateAngle.z !== 0) {
          const mat = Cesium.Matrix3.fromRotationZ(Cesium.Math.toRadians(panelRotateAngle.z));
          rotationMat = Cesium.Matrix4.fromRotation(mat, new Cesium.Matrix4());
        }
        panelUpdateModel(rotationMat, tileset)

        scene.sceneMat = Cesium.Matrix4.multiply(scene.sceneMat, rotationMat, new Cesium.Matrix4());
      }


      let saveMat = scene.sceneMat && scene.sceneMat.clone()
      // Cesium.Matrix4.transpose(saveMat, saveMat)

      if(scene.matrix) {
        const sceneMat = scene.matrix;
        // Cesium.Matrix4.multiply(saveMat, sceneMat, saveMat);
        Cesium.Matrix4.transpose(sceneMat, sceneMat)
        saveMat = calculateSceneMat(saveMat, sceneMat)
        Cesium.Matrix4.transpose(saveMat, saveMat)
      }
      scenes[scene.id] = saveMat;
      emits('update:scenes', scenes);
    }
    panelRotate = Cesium.Matrix4.multiply(panelRotate, rotationMat, new Cesium.Matrix4())
  }

  //把旋转和平移分开，避免旋转矩阵和平移矩阵相乘时，旋转影响平移方向
  function calculateSceneMat(mat1: any, mat2: any) {
    const rotationMat = Cesium.Matrix3.multiply(
      Cesium.Matrix4.getRotation(mat1, new Cesium.Matrix3()),
      Cesium.Matrix4.getRotation(mat2, new Cesium.Matrix3()),
      new Cesium.Matrix3()
    )
    const translation = new Cesium.Cartesian3(
      mat1[12] + mat2[12],
      mat1[13] + mat2[13],
      mat1[14] + mat2[14],
    )
    const result = Cesium.Matrix4.fromRotationTranslation(
      rotationMat,
      translation,
      new Cesium.Matrix4()
    )
    return result
  }

  function mouseUpdateModel(translateMat: any) {
    if(translateMat) {
      allowMovingScene.forEach((sceneId: any) => {
        const tileset = collection.tilesetMap.get(sceneId.toString())
        tileset.modelMatrix = Cesium.Matrix4.multiply(tileset.originalModelMatrix, translateMat, new Cesium.Matrix4());
      });
    }
  }

  function panelUpdateModel(translateMat: any, tileset: any) {
    if(translateMat) {
      tileset.modelMatrix = Cesium.Matrix4.multiply(tileset.originalModelMatrix, translateMat, new Cesium.Matrix4());
    }
  }

  function resetModel() {
    panelRotate = Cesium.Matrix4.IDENTITY
    allowMovingScene.forEach((sceneId: any) => {
      const scenes = {} as any
      scenes[sceneId] = Cesium.Matrix4.IDENTITY
      emits('update:scenes', scenes);
      const tileset = collection.tilesetMap.get(sceneId.toString())
      const center = props.scene4CenterMap[sceneId].center
      let matrix = Cesium.Matrix4.fromArray(props.scene4CenterMap[sceneId].matrix)
      Cesium.Matrix4.transpose(matrix, matrix)
      const rotation = Cesium.Matrix4.getRotation(matrix, new Cesium.Matrix3())
      const translation = Cesium.Matrix4.getTranslation(matrix, new Cesium.Cartesian3())
      const rotation_inv = Cesium.Matrix3.inverse(rotation, rotation)
      const translation_inv = Cesium.Cartesian3.negate(translation, new Cesium.Cartesian3())
      //旋转和平移分开乘，避免旋转影响平移方向
      tileset.modelMatrix = Cesium.Transforms.eastNorthUpToFixedFrame(Cesium.Cartesian3.fromDegrees(center.x, center.y, center.z))
      tileset.modelMatrix = Cesium.Matrix4.multiplyByTranslation(tileset.modelMatrix, translation_inv, new Cesium.Matrix4());
      tileset.modelMatrix = Cesium.Matrix4.multiplyByMatrix3(tileset.modelMatrix, rotation_inv, new Cesium.Matrix4());
    });
  }

  function clearSceneMat() {
    for (const scene of props.sceneList) {
      scene.sceneMat = undefined
    }
  }

  function cancelMouseMoveModel(sceneId: any) {
    allowMovingScene.splice(allowMovingScene.indexOf(sceneId), 1)
  }

  // 将经纬度、高程和旋转角度转为矩阵
  function tilesetTransform(gisCoord: any, rotation: any) {
    const position = Cesium.Cartesian3.fromDegrees(Number(gisCoord.longitude), Number(gisCoord.latitude), Number(gisCoord.height));
    const heading = Cesium.Math.toRadians(Number(rotation.zAxis));
    const pitch = Cesium.Math.toRadians(Number(rotation.yAxis));
    const roll = Cesium.Math.toRadians(Number(rotation.xAxis));
    const headingPitchRoll = new Cesium.HeadingPitchRoll(heading, pitch, roll);
    const matrix4 = Cesium.Transforms.headingPitchRollToFixedFrame(position, headingPitchRoll, Cesium.Ellipsoid.WGS84, Cesium.Transforms.eastNorthUpToFixedFrame, new Cesium.Matrix4());
    // console.log('m:', matrix4);
    return matrix4;
  }
  //#region GIS相关功能
  // 加载gis资源
  async function loadGisResource(data: GisItem) {
    const { gisType, layer, url, id, bindingBox, gisConfig } = data
    let bounding_box = [] as number[];
    if(bindingBox) {
      const list= bindingBox.split(',');
      bounding_box.push(Number(list[0]), Number(list[1]), Number(list[2]), Number(list[3]));
    }
    const latitude = props.location.latitude || 31
    const longitude = props.location.longitude || 121
    // const height = props.location.height || 2000 // 模型位置太低啦
    const height = 2000
    if (state.gisResourcesMap.has(id)) {
      console.log(`id为${id}的资源已加载过`)
      return
    }
    switch (gisType) {
      case 'osgb_model': {
        // 加载倾斜摄影
        const osgb_model = await Cesium.Cesium3DTileset.fromUrl(url,
          {
            maximumScreenSpaceError: 16
          }
        );
        const osgb_layer = cesiumViewer.scene.primitives.add(osgb_model);
        state.gisResourcesMap.set(id, osgb_layer)
        cesiumViewer.zoomTo(osgb_layer);
      }
        break;
      case 'kml': {
        // 加载kml
        const kml_dataSource = Cesium.KmlDataSource.load(url);
        const kml_layer = cesiumViewer.dataSources.add(kml_dataSource);
        state.gisResourcesMap.set(id, kml_layer)
        cesiumViewer.zoomTo(kml_layer);
      }
        break;
      case 'geojson': {
        // 加载geojson
        const geojson_dataSource = Cesium.GeoJsonDataSource.load(url);
        geojson_dataSource.then((values: any) => {
          const geojson_layer = cesiumViewer.dataSources.add(geojson_dataSource);
          cesiumViewer.zoomTo(geojson_dataSource);
          const entities = values.entities.values;
          for (let i = 0; i < entities.length; i++) {
            if(entities[i].billboard) {
              entities[i].billboard = undefined;
              entities[i].point = new Cesium.PointGraphics({
                  pixelSize: 8,
                  color: Cesium.Color.YELLOW,
              });
            }
          }
          state.gisResourcesMap.set(id, geojson_layer)
        })
        // cesiumViewer.zoomTo(geojson_layer);
      }
        break;
      case 'arcgis_terrain': {
        // 加载ArcGIS地形：全球
        const arcGisProvider = await Cesium.ArcGISTiledElevationTerrainProvider.fromUrl(url);
        cesiumViewer.terrainProvider = arcGisProvider;
        state.gisResourcesMap.set(id, arcGisProvider)
        // 如果删除采用地形还原方法，因此不放入gisResourcesMap中
        cesiumViewer.camera.flyTo({
          destination: Cesium.Cartesian3.fromDegrees(longitude, latitude, height)
        });
      }
        break;
      case 'dem_terrain': {
          // 加载本地地形
        const dem_provider = await Cesium.CesiumTerrainProvider.fromUrl(url);
        cesiumViewer.terrainProvider = dem_provider;
        state.gisResourcesMap.set(id, dem_provider);
        // 如果删除采用地形还原方法，因此不放入gisResourcesMap中
        cesiumViewer.camera.flyTo({
          destination: Cesium.Cartesian3.fromDegrees(longitude, latitude, height)
        });
        }
        break;
      case 'wms_services': {
        // 加载WMS地图服务
        const wms_imageryProvider = new Cesium.WebMapServiceImageryProvider({
          // 这里是你的geoserver服务点击查看图层的 url
          url,
          // 这里是自定义的图层名称
          layers: layer,
          parameters: {
            service: 'WMS',
            format: 'image/png',
            transparent: true
          },
          rectangle: bounding_box.length > 0 ? Cesium.Rectangle.fromDegrees(bounding_box[0], bounding_box[1], bounding_box[2], bounding_box[3]) : Cesium.Rectangle(0.0, 0.0, 0.0, 0.0)
        });
        // 图层添加
        const wms_layer = cesiumViewer.imageryLayers.addImageryProvider(wms_imageryProvider);
        state.gisResourcesMap.set(id, wms_layer)
        if(bindingBox) {
          cesiumViewer.zoomTo(wms_layer);
        } else {
          cesiumViewer.camera.flyTo({
            destination: Cesium.Cartesian3.fromDegrees(longitude, latitude, height)
          });
        }
      }
        break;
      case 'wmts_services': {
        let obj = {} as any;
        let tilingScheme = new Cesium.WebMercatorTilingScheme()
        if(gisConfig) {
          obj = JSON.parse(gisConfig);
          if(obj.coordinateSys) {
            if(obj.coordinateSys === 'WGS84/CGCS2000') tilingScheme = new Cesium.GeographicTilingScheme();
            delete obj.coordinateSys;
          }
        }
        // 加载WMTS地图服务
        const wmts_imageryProvider = new Cesium.WebMapTileServiceImageryProvider({
          url,
          layer: layer,
          style: 'raster',
          tileMatrixSetID: 'EPSG:900913',
          ...obj,
          tilingScheme,
          rectangle: bounding_box.length > 0 ? Cesium.Rectangle.fromDegrees(bounding_box[0], bounding_box[1], bounding_box[2], bounding_box[3]) : Cesium.Rectangle(0.0, 0.0, 0.0, 0.0)
        });
        // 图层添加
        const wmts_layer = cesiumViewer.imageryLayers.addImageryProvider(wmts_imageryProvider);
        state.gisResourcesMap.set(id, wmts_layer)
        if(bindingBox) {
          cesiumViewer.zoomTo(wmts_layer);
        } else {
          cesiumViewer.camera.flyTo({
            destination: Cesium.Cartesian3.fromDegrees(longitude, latitude, height)
          });
        }
      }
        break;
      case 'tms_services': {
        // 加载TMS地图服务
        const tms_imageryProvider = await Cesium.TileMapServiceImageryProvider.fromUrl(url, {
          rectangle: bounding_box.length > 0 ? Cesium.Rectangle.fromDegrees(bounding_box[0], bounding_box[1], bounding_box[2], bounding_box[3]) : Cesium.Rectangle(0.0, 0.0, 0.0, 0.0)
        });
        // 图层添加
        const tms_layer = cesiumViewer.imageryLayers.addImageryProvider(tms_imageryProvider);
        state.gisResourcesMap.set(id, tms_layer)
        if(bindingBox) {
          cesiumViewer.zoomTo(tms_layer);
        } else {
          cesiumViewer.camera.flyTo({
            destination: Cesium.Cartesian3.fromDegrees(longitude, latitude, height)
          });
        }
      }
        break;
      case 'arcgis_services': {
        // 加载ArcGIS地图服务:全球
        const arcgis_imageryProvider = await Cesium.ArcGisMapServerImageryProvider.fromUrl(url);
        // 图层添加
        const arcgis_layer = cesiumViewer.imageryLayers.addImageryProvider(arcgis_imageryProvider);
        state.gisResourcesMap.set(id, arcgis_layer)
        cesiumViewer.flyTo(arcgis_layer);
        // cesiumViewer.camera.flyTo({
        //   destination: Cesium.Cartesian3.fromDegrees(longitude, latitude, height)
        // });
      }
        break;
      case 'tdt_img_services':
      case 'tdt_cia_services': {
        // 加载WMTS地图服务
        const token = data.assetToken;

        let _url = `https://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILECOL={TileCol}&TILEROW={TileRow}&TILEMATRIX={TileMatrix}&tk=${token}`
        if (gisType == "tdt_cia_services") _url = `https://t0.tianditu.gov.cn/cia_c/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=cia&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILECOL={TileCol}&TILEROW={TileRow}&TILEMATRIX={TileMatrix}&tk=${token}`;
        const wmts_imageryProvider = new Cesium.WebMapTileServiceImageryProvider({
          url: _url,
          layer: "",
          style: 'default',
          tileMatrixSetID: 'EPSG:900913',
          rectangle: bounding_box.length > 0 ? Cesium.Rectangle.fromDegrees(bounding_box[0], bounding_box[1], bounding_box[2], bounding_box[3]) : Cesium.Rectangle(0.0, 0.0, 0.0, 0.0)
        });
        // 图层添加
        const wmts_layer = cesiumViewer.imageryLayers.addImageryProvider(wmts_imageryProvider);
        state.gisResourcesMap.set(id, wmts_layer)
        if(bindingBox) {
          cesiumViewer.zoomTo(wmts_layer);
        } else {
          cesiumViewer.camera.flyTo({
            destination: Cesium.Cartesian3.fromDegrees(longitude, latitude, height)
          });
        }
      }
        break;
      case 'arcgis3d_services': {
        // 加载arvgis3d服务
        const i3sOptions = {
          traceFetches: false, // for tracing I3S fetches
          // geoidTiledTerrainProvider: geoidService, // pass the geoid service
          cesium3dTilesetOptions: {
            skipLevelOfDetail: false,
            debugShowBoundingVolume: false,
          }, // options for internal Cesium3dTileset
        };
        const i3sProvider = Cesium.I3SDataProvider.fromUrl(
          url,
          i3sOptions
        );

        i3sProvider.then((layer: any) => {
          // Add the i3s layer provider as a primitive data type
          // 图层添加
          cesiumViewer.scene.primitives.add(layer);
          state.gisResourcesMap.set(id, layer)
          if(layer.extent) {
            const center = Cesium.Rectangle.center(layer.extent);
            center.height = 5000.0;
            cesiumViewer.camera.setView({
              destination: Cesium.Ellipsoid.WGS84.cartographicToCartesian(center),
            });
          } else {
            cesiumViewer.camera.flyTo({
              destination: Cesium.Cartesian3.fromDegrees(longitude, latitude, height)
            });
          }
        })


      }
        break;
      default:
        ElMessage.warning('请确定上传类型正确');
    }
  }
  // 移除gis资源
  function removeGisResource(data: GisItem) {
    const { gisType, id } = data
    if (!state.gisResourcesMap.has(id)) {
      console.log(`没有加载过id为${id}的资源`)
      return
    }
    // 根据类型及id移除
    switch (gisType) {
      case 'osgb_model': {
        // 移除倾斜摄影
        const res = state.gisResourcesMap.get(id)
        res.show = false
        res.destroy()
        state.gisResourcesMap.delete(id);
      }
        break;
      case 'kml': {
        // 移除kml
        const kml_layer = state.gisResourcesMap.get(id)
        kml_layer.then((kmlDataSource: any) => {
          cesiumViewer.dataSources.remove(kmlDataSource, true);
          state.gisResourcesMap.delete(id);
        })
      }
        break;
      case 'geojson': {
        // 移除geojson
        const geojson_layer = state.gisResourcesMap.get(id)
        geojson_layer.then((dataSource: any) => {
          cesiumViewer.dataSources.remove(dataSource, true);
          state.gisResourcesMap.delete(id);
        })
      }
        break;
      case 'arcgis_terrain': {
        // 还原地形
        cesiumViewer.terrainProvider = new Cesium.EllipsoidTerrainProvider();
        state.gisResourcesMap.delete(id);
        // 如果删除采用地形还原方法，因此不放入gisResourcesMap中
      }
        break;
      case 'dem_terrain': {
        // 还原地形
        cesiumViewer.terrainProvider = new Cesium.EllipsoidTerrainProvider();
        state.gisResourcesMap.delete(id);
      }
        break;
      case 'wms_services': {
        // 移除WMS地图服务
        const wms_layer = state.gisResourcesMap.get(id)
        wms_layer.show = false;
        wms_layer.destroy();
        state.gisResourcesMap.delete(id);
        // if (wms_layer.isDestroyed()) {
        //   console.log('地图服务 destroyed')
        // }
      }
        break;
      case 'wmts_services': {
        // 移除WMTS地图服务
        const wmts_layer = state.gisResourcesMap.get(id);
        wmts_layer.show = false;
        wmts_layer.destroy();
        state.gisResourcesMap.delete(id);
        // if (wmts_layer.isDestroyed()) {
        //   console.log('wmts_layer地图服务 destroyed')
        // }
      }
        break;
      case 'tms_services': {
        // 移除TMS地图服务
        const tms_layer = state.gisResourcesMap.get(id)
        tms_layer.show = false
        tms_layer.destroy()
        state.gisResourcesMap.delete(id);
        // if (tms_layer.isDestroyed()) {
        //   console.log('tms_layer地图服务 destroyed')
        // }
      }
        break;
      case 'arcgis_services': {
        // 移除ArcGIS地图服务:全球
        const arcgis_layer = state.gisResourcesMap.get(id);
        arcgis_layer.show = false;
        arcgis_layer.destroy();
        state.gisResourcesMap.delete(id);
        // if (arcgis_layer.isDestroyed()) {
        //   console.log('arcgis destroyed')
        // }
      }
        break;
      case 'tdt_img_services':
      case 'tdt_cia_services': {
        // 移除ArcGIS地图服务:全球
        const layer = state.gisResourcesMap.get(id);
        layer.show = false;
        layer.destroy();
        state.gisResourcesMap.delete(id);
      }
        break;
      case 'arcgis3d_services': {
        // 移除ArcGIS地图服务:全球
        const layer = state.gisResourcesMap.get(id);
        layer.show = false;
        layer.destroy();
        state.gisResourcesMap.delete(id);
      }
        break;
      default:
        ElMessage.warning('请确定上传类型正确');
    }
  }

  function destroyViewer() {
    suitCim.value.destroyViewer();
  }
  //#endregion

  onBeforeUnmount(() => {
    cesiumViewer.removeFreeRoaming();
    destroyViewer();
  })

  onUnmounted(() => {
    sessionStorage.remove('bimView');
  })

  defineExpose({
    saveViewPoint,
    flyTo,
    zoomTo,
    addCameraTrack,
    getCameraTrack,
    start,
    pause,
    stop,
    modelsChange,
    getShowModels,
    mouseTranslateModel,
    panelTranslateModel,
    cancelMouseMoveModel,
    showModel,
    panelRotateModel,
    showAllModel,
    createMapExcavate,
    getClippingPlane,
    clearPoint,
    clearTerrainClipping,
    removeClippings,
    reloadClippings,
    stopCreatePoint,
    updateClippingCollections,
    updateBimView,
    displayView,
    removeAllTilesets,
    getModelIdByModelcode,
    update,
    loadGisResource,
    removeGisResource,
    getViewerAndCameraControl,
    addCameraListener,
    removeCameraListener,
    destroyViewer,
    activeMeasure,
    setMeasureUnit,
    setMeasurePrecision,
    setMeasureSnapping,
    deactiveMeasure,
    clearMeasure,
    setMsaaSamples,
    adjustGlobeOpacity,
    resetModel,
    clearSceneMat
  })
</script>
<style rel="stylesheet/scss" lang="scss" scoped>
#cesiumViewer {
  #cesiumContainer {
    display: block;
    position: absolute;
    border: none;
    height: 100%;
    width: 100%;
    top: 0;
  }
}
</style>
