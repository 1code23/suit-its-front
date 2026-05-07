/*
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-04-24 10:13:36
 * @Description: 
 * @FilePath: \suit-its-front\src\store\index.ts
 * @LastEditTime: 2025-05-21 10:06:51
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
 */
import useUserStore from './modules/user';
import useAppStore from './modules/app';
import usePermissionStore from './modules/permission';
import useSettingStore from './modules/settings';
import useTagsViewStore from './modules/tagsView';
import useBimStore from './modules/bim';
import useCesiumStore from './modules/cesium';
import useVisualScreenState from "./modules/visualScreen";
import useIntelHighwayStore from "./modules/intelHighway";
const useStore = () => ({
  user: useUserStore(),
  app: useAppStore(),
  permission: usePermissionStore(),
  setting: useSettingStore(),
  tagsView: useTagsViewStore(),
  bim: useBimStore(),
  cesium: useCesiumStore(),
  visualScreen: useVisualScreenState(),
  intelHighway: useIntelHighwayStore(),
});

export default useStore;
