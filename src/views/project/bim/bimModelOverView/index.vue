<template>
  <div class="model-overview-container">
    <drawer
      v-model:display="modelTreeSelect"
      :inner="true"
      :mask="false"
      position="left"
    >
      <SceneTree :sceneList="sceneList" :height="height" v-if="sceneList.length > 0" :isLoad="isLoad" :loading="loading" :rightcurrentType="rightcurrentType" :viewPointVisible="viewPointVisible"></SceneTree>
      <!-- @model="model" -->
    </drawer>
    <i class="icon iconfont icon-a-lujing20272" :style="leftIconStyle" @click="iconClick('left');"></i>
    <Bim :sceneList="sceneLoadList" :isLoad="isLoad"></Bim>      
    <!-- 下方按钮组 -->
    <bottomButton 
      class="btnButton"
      :btnList="btnList"
      v-model:lefttoolBarSelectType="leftcurrentType"
      v-model:righttoolBarSelectType="rightcurrentType"
      @btnClick="clickFun"
    ></bottomButton>
    <!-- 右侧面板 -->
    <Drawer
      v-model:display="viewPointVisible"
      :inner="true"
      :mask="false"
      position="right"
      class="rightdrawer"
    >
      <!-- 视口 -->
      <!-- <viewPoint v-if="currentType === 'sk'"></viewPoint> -->
      <!-- 属性 -->
      <attribute v-if="rightcurrentType === 'sx'" type="overview"></attribute>
      <!--  -->
      <mr v-if="rightcurrentType === 'mr'"></mr>
      <!-- :model="models" -->
    </Drawer>
    <i class="icon iconfont icon-a-lujing20272" :style="rightIconStyle" @click="iconClick('right');"></i>
    <div ref="tip" class="mouseInfo">
      <p>{{tipInfo}}</p>
  </div>
  </div>
</template>
<script lang="ts">
export default {
  name: 'BimModelOverView'
}
</script>
<script setup lang="ts">
import { computed, getCurrentInstance, onMounted, reactive, ref, toRefs, watch } from 'vue';
import attribute from '../../components/attribute/index.vue'
import mr from '../../components/mr/index.vue'
import bottomButton from '../../components/bottomButton/index.vue';
import { ElMessage } from 'element-plus';
import { bimProjectQueryParam, BimInfoPageResult, Project } from '@/types';
import { localStorage, sessionStorage } from '@/utils/storage';
import useStore from '@/store';
const { bim } = useStore();
const { proxy }:any = getCurrentInstance();
const tip = ref()
const viewer = computed(() => {
    return bim.viewer
  })
const BIMRUN = (window as any).BIMRUN;
const state = reactive({
  modelTreeSelect: true,
  viewPointVisible: false,
  sceneList: [] as BimInfoPageResult[],
  sceneLoadList: [] as BimInfoPageResult[],
  queryParams: {
    currPage: 1,
    pageSize: 9999,
    params: {
      projectId: null
    }
  } as bimProjectQueryParam,
  project: {} as Project,
  isLoad: false,
  loading: false,
  btnList: [
    'sx',
    'mxs',
    'mr'
  ],
  leftcurrentType: 'mxs',
  rightcurrentType: '',
  oldRightCurrentType: '',
  height: 710,
  tipInfo: '请用鼠标左键点击模型确定二维码位置'
})

const {
  modelTreeSelect,
  viewPointVisible,
  sceneList,
  sceneLoadList,
  queryParams,
  project,
  isLoad,
  loading,
  btnList,
  leftcurrentType,
  rightcurrentType,
  height,
  tipInfo
} = toRefs(state)

  // 初始化
  onMounted(() => {
    state.project = sessionStorage.get('project');
    getAllScene();
  })

  watch(
    () => bim.creatingMr,
    async (newVal) => {
        function handleMoving(event:any) {
          // console.log('handleMoving')
          const e = event.event
          const sidebar = localStorage.get('sidebarStatus')
          const miniSidebarX = 54, sidebarY = 70,maxSiderbarX = 230;
          let offsetX
              let offsetY = -sidebarY
              if(sidebar) {
                offsetX = -maxSiderbarX;
              } else {
                offsetX = -miniSidebarX
              }
              let x = e.pageX, y = e.pageY;
              tip.value.style.left = x + offsetX + "px";
              tip.value.style.top = y + offsetY + "px";
              
        }
        if(tip.value) {
          if(newVal) {
            tip.value.style.display = 'block';
            viewer.value.addEventListener(BIMRUN.Events.MouseMove, handleMoving )
          } else {
            viewer.value.removeEventListener(BIMRUN.Events.MouseMove, handleMoving )
            tip.value.style.display = 'none';
            document.body.style.cursor = 'auto';
            //模拟触发事件
            const ele = document.getElementById('BimrunViewer');
            fireKeyEvent(ele, 'keydown', 27);
            fireKeyEvent(ele, 'keypress', 27);
            fireKeyEvent(ele, 'keyup', 27);
          }
        }
    },
    {
      immediate: true,
      deep: true
    }
  )
 // 模拟键盘触发事件
 function fireKeyEvent(el:any, evtType:any, keyCode:any) {
    const doc = el.ownerDocument;
    const win = doc.defaultView || doc.parentWindow;
    let evtObj = null as any;
    if (doc.createEvent) {
      if (win.KeyEvent) {
        evtObj = doc.createEvent('KeyEvents');
        evtObj.initKeyEvent(evtType, true, true, win, false, false, false, false, keyCode, 0);
      } else {
        evtObj = doc.createEvent('UIEvents');
        Object.defineProperty(evtObj, 'keyCode', {
          get: function () { return this.keyCodeVal; }
        });
        Object.defineProperty(evtObj, 'which', {
          get: function () { return this.keyCodeVal; }
        });
        evtObj.initUIEvent(evtType, true, true, win, 1);
        evtObj.keyCodeVal = keyCode;
        if (evtObj.keyCode !== keyCode) {
          console.log('keyCode ' + evtObj.keyCode + ' 和 (' + evtObj.which + ') 不匹配');
        }
      }
      el.dispatchEvent(evtObj);
    } else if (doc.createEventObject) {
      evtObj = doc.createEventObject();
      evtObj.keyCode = keyCode;
      el.fireEvent('on' + evtType, evtObj);
    }
  }
  // 获取所有场景
  async function getAllScene() {
    state.loading = true;
    state.queryParams.params.projectId = state.project.id;
    const api = await proxy.$api();
    const res = await api.api.bimInfoRest.list.request(state.queryParams);
    if(res && res.success) {
      state.sceneList = res.result.list.filter((item: any) => item.sceneId && item.sceneVersion !== undefined);
    } else {
      state.loading = false;
      if(res) ElMessage.error(res.message);
    }
  }

  function iconClick(position: string) {
    const pos = position;
    let display = false;
    let type = '';
    if(position === 'left') {
      display = !state.modelTreeSelect;
      type = 'mxs';
    } else {
      // 右侧Drawer
      display = !state.viewPointVisible;
      type = state.oldRightCurrentType !== '' ? state.oldRightCurrentType : 'sx';
    }
    clickFun({ display, pos, type });
  }

  // 点击下方按钮组执行的方法
  function clickFun(val: any) {
    console.log(val);
    if(val.pos === 'left') {
      state.leftcurrentType = val.type;
    } else {
      state.oldRightCurrentType = state.rightcurrentType = val.type;
    }
    if(val.type === 'mxs') {
      state.modelTreeSelect = val.display
      if(!val.display) state.leftcurrentType = '';
    }
    if(val.type === 'sk' || val.type === 'sx' || val.type ==='mr') {
      state.viewPointVisible = val.display
      if(!val.display) state.rightcurrentType = '';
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
</script>
<style lang="scss" scoped>
// @use 'sass:map';
// @use '@/styles/elementVar.scss' as *;
.btnButton {
    position: absolute;
    bottom: 20px;
    left: 50%;
    cursor: move;
  }
.rightdrawer {
  :deep(.main) {
    opacity: 0.9;
  }
}
.mouseInfo {
  width: auto;
  height: 30px;
  line-height: 30px;
  text-align: center;
  padding: 0 8px;
  position: absolute;
  z-index: 9;
  color: var(--el-color-primary);
  border: 1px solid var(--el-color-primary);
  display: none;
}
.model-overview-container {
  height: calc(100vh - 100px);
  display: flex;
  position: relative;

  .icon-a-lujing20272 {
    position: absolute;
    // color: map.get($icon-color, 'light');
    color:var(--icon-color-light);
    font-size: 16px;
    top: calc(50% - 23px);
    cursor: pointer;
  }
}
</style>
