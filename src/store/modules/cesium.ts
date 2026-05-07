import { api } from "@/api/api";
import { CesiumState, HiddenOrSelectModel, MapExcavateInfo } from "@/types";
import { defineStore } from "pinia";

const useCesiumStore = defineStore({
  id: import.meta.env.VITE_APP_TITLE + '-' + 'cesium',
  state: (): CesiumState => ({
    cesiumViewer: null,
    suitCim: null,
    isLoading: true,
    mapExcavateInfo: {
      isClockWise: true,
      isConcave: true,
      clippingPoints: [],
      clickPoints: []
    },
    isModelLoadingComplete: false,
    clippingPlaneCollections: {},
    removeClickEvent: null,
    isExcavate: false,
    currentSelectModelMap: {
      model: {},
      familyType: {}
    },
    currentHiddenModelMap: {
      model: {},
      familyType: {}
    },
    isView: false,
    isShowModels: true,
    isOther: false,
    isFamilyType: false,
    isModelTrans: false,
    isUpdateTreeCheckedKeys: false,
    isChangeCamera: false
  }),
  actions: {
    setCesiumViewer(viewer: any) {
      this.cesiumViewer = viewer;
    },
    setSuitCim(suitCim: any) {
      this.suitCim = suitCim;
    },
    setIsLoading(isLoading: boolean) {
      this.isLoading = isLoading;
    },
    setMapExcavateInfo(mapExcavateInfo: MapExcavateInfo) {
      this.mapExcavateInfo = mapExcavateInfo;
    },
    setIsModelLoadingComplete(isModelLoadingComplete: boolean) {
      this.isModelLoadingComplete = isModelLoadingComplete;
    },
    setClippingPlaneCollections(clippingPlaneCollections: any) {
      this.clippingPlaneCollections = clippingPlaneCollections;
    },
    setIsExcavate(isExcavate: boolean) {
      this.isExcavate = isExcavate;
    },
    setCurrentSelectModelMap(currentSelectModelMap: HiddenOrSelectModel) {
      this.currentSelectModelMap = currentSelectModelMap;
    },
    setCurrentHiddenModelMap(currentHiddenModelMap: HiddenOrSelectModel) {
      this.currentHiddenModelMap = currentHiddenModelMap;
    },
    setIsView(isView: boolean) {
      this.isView = isView;
    },
    setIsShowModels(isShowModels: boolean) {
      this.isShowModels = isShowModels;
    },
    setIsOther(isOther: boolean) {
      this.isOther = isOther;
    },
    setIsFamilyType(isFamilyType: boolean) {
      this.isFamilyType = isFamilyType;
    },
    setIsModelTrans(isModelTrans: boolean) {
      this.isModelTrans = isModelTrans;
    },
    setIsUpdateTreeCheckedKeys(isUpdateTreeCheckedKeys: boolean) {
      this.isUpdateTreeCheckedKeys = isUpdateTreeCheckedKeys;
    },
    setIsChangeCamera(isChangeCamera: boolean) {
      this.isChangeCamera = isChangeCamera;
    }
  }
})

export default useCesiumStore;