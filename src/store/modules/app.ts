import { AppState } from '@/types';
import { localStorage, sessionStorage } from '@/utils/storage';
import { defineStore } from 'pinia';
import { getLanguage } from '@/lang/index';
import { bimProjectInfo, getDictMap } from '@/api/system/dict'
import { registryDictMap } from '@suit/components-front'
import { getFileUrl } from '@/api/system/file';
import { properties, getDefinitionList } from '@/api/system/sysParam';
import { getSysCategoryTreeData } from '@/api/system/sysCategory';
import { getDefinition, resetBimUrl } from '@/utils';
import { api } from '@/api/api';
import {rootList} from "@/api/mods/sysCategoryRest";

const useAppStore = defineStore({
  id: import.meta.env.VITE_APP_TITLE + '-' + 'app',
  state: (): AppState => ({
    device: 'desktop',
    sidebar: {
      opened: localStorage.get('sidebarStatus')
        ? !!+localStorage.get('sidebarStatus')
        : true,
      withoutAnimation: false
    },
    sidebarStatus: 1,
    language: getLanguage(),
    size: localStorage.get('size') || 'default',
    projectStatus: sessionStorage.get('project') ? true: false,
    projectId: undefined,
    groupId: 0,
    dictMap: Map,
    fileUrl: '',
    sysParamsMap: Map,
    isAccessOuterNet: true,  // 是否可以访问外网
    bimServerUrl: '',
    definitionMap: {},
    definition: {},
    rootSysCategoryMap: Map
  }),
  actions: {
    // 改变项目状态
    changeStatus(val:boolean) {
      this.projectStatus = val
    },
    toggleSidebar(opened?: boolean) {
      this.sidebar.opened = opened !== undefined ? opened : !this.sidebar.opened;
      this.sidebar.withoutAnimation = false;
      if (this.sidebar.opened) {
        localStorage.set('sidebarStatus', 1);
        this.setSidebarStatus(1);
      } else {
        localStorage.set('sidebarStatus', 0);
        this.setSidebarStatus(0);
      }
    },
    setSidebarStatus(sidebarStatus: number) {
      this.sidebarStatus = sidebarStatus;
    },
    closeSideBar(withoutAnimation: any) {
      localStorage.set('sidebarStatus', 0);
      this.sidebar.opened = false;
      this.sidebar.withoutAnimation = withoutAnimation;
    },
    toggleDevice(device: string) {
      this.device = device;
    },
    setSize(size: string) {
      this.size = size;
      localStorage.set('size', size);
    },
    setProjectId(projectId?: number) {
      this.projectId = projectId;
    },
    setGroupId(groupId?: number) {
      this.groupId = groupId;
    },
    setLanguage(language: string) {
      this.language = language;
      localStorage.set('language', language);
    },
    async setDictMap() {
      const res = await getDictMap()
      if (res && res.success) {
        // 写入字典
        registryDictMap(res.result)
        this.dictMap = res.result;
      }
    },
    async setFileUrl() {
      const res = await getFileUrl();
      if(res && res.success) {
        this.fileUrl = res.result;
      }
    },
    async setSysParamsMap() {
      try {
        const res = await properties();
        if(res && res.success) {
          this.sysParamsMap = res.result;
          this.setBimServerUrl();
        } else {
          console.error('获取系统参数失败');
        }
      } catch (error) {
        console.error('获取系统参数失败', error);
      }
    },
    setIsAccessOuterNet(isAccessOuterNet: boolean) {
      this.isAccessOuterNet = isAccessOuterNet;
    },
    async setBimServerUrl() {
      // 首选项目绑定信息里的url，没有的话使用系统参数配置里的
      if(this.projectId) { // todo 此段代码暂时注释，如果需要使用引擎功能需要取消掉注释
        // const res = await bimProjectInfo(this.projectId)
        // if(res && res.success && res.result) {
        //   this.bimServerUrl = res.result.platformUrl ? res.result.platformUrl : this.sysParamsMap.bimServerUrl;
        //   this.groupId = res.result.groupId;
        // } else {
        //   this.bimServerUrl = this.sysParamsMap.bimServerUrl;
        // }
      } else {
        this.bimServerUrl = this.sysParamsMap.bimServerUrl;
      }
      resetBimUrl(this.bimServerUrl + '/bim/');
    },
    // 获取资源列表
    async setDefinitionMap() {
      const res = await getDefinitionList({});
      if(res && res.success) {
        this.definitionMap = {}
        res.result.forEach((item: api.AssetDefinition) => {
          if(item.code) this.definitionMap[item.code] = item;
        })
      }
    },
    setDefinitionMapData(definitionMap: any) {
      this.definitionMap = definitionMap;
    },
    setDefinition(definition: api.AssetDefinition) {
      this.definition = definition;
    },
    // 设置分类数据
    async setRootSysCategory() {
      const res = await rootList.request()
      const map = new Map()
      if (res && res.success) {
        for (const item of res.result) {
          map.set(item?.code, item)
        }
      }
      this.rootSysCategoryMap = map
    }
  },
  persist: {
    paths: ['projectId', 'groupId', 'definitionMap', 'definition'],
  },
});

export default useAppStore;
