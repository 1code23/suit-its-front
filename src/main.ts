/*
 * @Author: wangteng wangteng@suitbim.com
 * @Date: 2022-12-01 10:27:08
 * @LastEditors: wangteng wangteng@suitbim.com
 * @LastEditTime: 2023-04-20 15:21:45
 * @FilePath: \suit-admin\src\main.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { createApp, Directive } from 'vue';
import App from './App.vue';
import router from '@/router'
import { createPinia } from 'pinia';
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'; // 持久化存储插件
// 自定义样式
import '@/styles/index.scss';
import { STable, SForm, DictSelect, SSelect, SearchBar } from '@suit/components-front'
import AMap from "@/components/positionSelect/AMap.vue";
import '@suit/components-front/lib/suit-components/index.css'
import ElementPlus from 'element-plus';
import * as ElementPlusIconsVue from '@element-plus/icons-vue';
// import 'element-plus/theme-chalk/index.css';
import '@/permission';

import '@/styles/variables.module.scss';

// vue-qr
import VueQr from 'vue-qr/src/packages/vue-qr.vue';

// 引入svg注册脚本
import 'virtual:svg-icons-register';
// suit-datav组件引入
import { SuitCesium } from 'suit-datav';
import 'suit-datav/lib/styles/index.css';
// json编辑器组件引入
import { VAceEditor } from 'vue3-ace-editor';
import '../node_modules/ace-builds/src-noconflict/mode-json';
import '../node_modules/ace-builds/src-noconflict/theme-chrome';
import '../node_modules/ace-builds/src-noconflict/ext-language_tools';
// highcharts
import HighchartsVue from "highcharts-vue";
// vuedraggable组件引入
import draggable from 'vuedraggable';

// 国际化
import i18n from '@/lang/index';

// roboto 字体
import '@/font/roboto/index.css';
// boldFace-Normal 字体
import '@/font/boldFace/index.css';
// 思源
import '@/font/SourceHanSansCn/index.css';
import 'video.js/dist/video-js.min.css';
// iconfont
import '@/iconfont/iconfont.css';
import '@/iconfont/iconfont'
import useStore from "@/store";
import { idbCache } from '@/utils/idbCache'
// 根据字典编码获取字典列表全局方法
const myApp = createApp(App);

// 自定义指令
import * as directive from '@/directive';

// 注入$api,这样声明能够在使用的时候再进行引入，降低首屏的加载压力
myApp.config.globalProperties.$api = async function () {
  return await import("./api");
};

Object.keys(directive).forEach(key => {
  myApp.directive(key, (directive as { [key: string]: Directive })[key]);
});

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  myApp.component(key, component)
}

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

// 注册全局组件
myApp
  .component('TableList', STable)
  .component('SForm', SForm)
  .component('SearchBar', SearchBar)
  .component('DictSelect', DictSelect)
  .component('SSelect', SSelect)
  .component('VueQr', VueQr)
  .component('SuitCesium', SuitCesium)
  .component('VAceEditor', VAceEditor)
  .component('draggable', draggable)
  .component('AMap', AMap)

  // .use(createPinia() as any)
  .use(pinia)
  .use(router as any)
  .use(ElementPlus)
  .use(i18n as any)
  .use(HighchartsVue as any)

const { app } = useStore();
(async () => {
  await app.setDictMap()
  await app.setRootSysCategory()
  await app.setFileUrl()
  await app.setSysParamsMap()
  await app.setDefinitionMap()
  await idbCache.init()
  myApp.mount('#app')
})()

