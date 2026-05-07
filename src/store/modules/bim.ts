import { api } from "@/api/api";
import { BimModelItem, BimState } from "@/types";
import { defineStore } from "pinia";

const useBimStore = defineStore({
  id: import.meta.env.VITE_APP_TITLE + '-' + 'bim',
  state: (): BimState => ({
    currCategoryNode: {
      id: undefined,
      leaf: false,
      name: '',
      parent: false,
      type: '',
      entity: {}
    },
    bimInfo: null,
    infoVisible: false,
    stateInfoVisible:false,
    moveVisible: false,
    viewer: null,
    sceneList: [],
    allSceneList: [],
    currentSelectModelId: {},
    currentSceneList: [],
    eyeOpenedSceneList: [],
    isLoad: true,
    viewPointList: [],
    creatingMr: false,

  }),
  actions: {
    setCurrNode(currCategoryNode: BimModelItem ) {
      this.currCategoryNode = currCategoryNode;
    },
    setBimInfo(bimInfo: api.BimInfo) {
      this.bimInfo = bimInfo;
    },   
    setInfoVisible(infoVisible: boolean) {
      this.infoVisible = infoVisible;
    },
    setStateInfoVisible(stateInfoVisible: boolean) {
      this.stateInfoVisible = stateInfoVisible;
    },
    setMoveVisible(moveVisible: boolean) {
      this.moveVisible = moveVisible;
    },
    setViewer(viewer: any) {
      this.viewer = viewer;
    },
    setSceneList(sceneList: any) {
      this.sceneList = sceneList;
    },
    setAllSceneList(allSceneList: any) {
      this.allSceneList = allSceneList;
    },
    setCurrentSelectModelId(currentSelectModelId: any) {
      this.currentSelectModelId = currentSelectModelId;
    },
    setCurrentSceneList(currentSceneList: any) {
      this.currentSceneList = currentSceneList;
    },
    setEyeOpenedSceneList(v: any) {
      this.eyeOpenedSceneList = v;
    },
    setIsLoad(isLoad: boolean) {
      this.isLoad = isLoad;
    },
    setCreatingMr(v: boolean) {
      this.creatingMr = v;
    },
    setViewPointList(viewPointList: any) {
      this.viewPointList = viewPointList;
    },
    getCameraInfo() {
      const cameraInfo = this.viewer.getCameraInfo();
      return {
        position: cameraInfo.position,
        quaternion: cameraInfo.quaternion,
        lookAt: cameraInfo.target
      };
    },
    getScreenShot(width = 300, height = 100): string {
      return this.viewer.getScreenshot(width, height);
    },
    /**
   * 设置视点
   * @param {ViewPoint} viewpoint
   */
  setViewpoint(cameraPosition: string) {
    if (!cameraPosition) {
      return;
    }
    const cameraInfo = JSON.parse(cameraPosition);
    const position = new THREE.Vector3(cameraInfo.position.x, cameraInfo.position.y, cameraInfo.position.z);
    const quaternion = new THREE.Quaternion(cameraInfo.quaternion._x, cameraInfo.quaternion._y, cameraInfo.quaternion._z, cameraInfo.quaternion._w);
    const lookAt = new THREE.Vector3(cameraInfo.lookAt.x, cameraInfo.lookAt.y, cameraInfo.lookAt.z);
    this.viewer.setViewport(position, quaternion, lookAt);
  },
  flyToPositionTarget(cameraPosition: string) {
    if (!cameraPosition) {
      return;
    }
    const cameraInfo = JSON.parse(cameraPosition);
    const position = new THREE.Vector3(cameraInfo.position.x, cameraInfo.position.y, cameraInfo.position.z);
    const lookAt = new THREE.Vector3(cameraInfo.lookAt.x, cameraInfo.lookAt.y, cameraInfo.lookAt.z);
    this.viewer.flyToPositionTarget(position, lookAt);
  }
  } 
})

export default useBimStore;