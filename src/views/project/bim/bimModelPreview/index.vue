<template>
  <div class="model-preview-container" id="bimView_QQPT" ref="bimView">
    <!-- 左侧场景树 -->
    <drawer
      v-model:display="modelTreeSelect"
      :inner="true"
      :mask="false"
      position="left"
    >
      <SceneTree :sceneList="sceneList" :height="height" v-if="sceneList.length > 0" :rightcurrentType="rightcurrentType" :viewPointVisible="viewPointVisible" ></SceneTree>
      <!-- <modelTree :height="myHeight" :sceneList="sceneList"></modelTree> -->
    </drawer>
    <i class="icon iconfont icon-a-lujing20272" :style="leftIconStyle" @click="iconClick('left');"></i>
    <Bim :sceneList="sceneList"></Bim>
    <!-- 下方按钮组 -->
    <bottomButton 
      class="btnButton"
      :btnList="btnList"
      v-model:lefttoolBarSelectType="leftcurrentType"
      v-model:righttoolBarSelectType="rightcurrentType"
      @btnClick="clickFun"
      v-drag
    ></bottomButton>
    <!-- 右侧面板 -->
    <Drawer
      v-model:display="viewPointVisible"
      :inner="true"
      :mask="false"
      position="right"
    >
      <!-- 视口 -->
      <!-- <viewPoint v-if="currentType === 'sk'"></viewPoint> -->
      <!-- 属性 -->
      <attribute v-if="rightcurrentType === 'sx'"></attribute>
    </Drawer>
    <i class="icon iconfont icon-a-lujing20272" :style="rightIconStyle" @click="iconClick('right');"></i>
  </div>
</template>
<script lang="ts">
export default {
  name: 'modelPreview'
}
</script>
<script setup lang="ts">
import { computed, onMounted, reactive, toRefs, onUnmounted, ref, nextTick, PropType } from 'vue';
import bottomButton from '../../components/bottomButton/index.vue';
import attribute from '../../components/attribute/index.vue'
import { sessionStorage } from '@/utils/storage';
import { api } from '@/api/api';
import { BimAttachItem } from '@/types';

const props = defineProps({
  currAttach: {
    type: Object as PropType<api.BimInfo | BimAttachItem>,
    default: () => {}
  }
})

const state = reactive({
  modelTreeSelect: true,
  viewPointVisible: false,
  myHeight: '',
  btnList: [
    'sx',
    'mxs'
  ],
  leftcurrentType: 'mxs',
  rightcurrentType: '',
  oldRightCurrentType: '',
  height: 600
})

const {
  modelTreeSelect,
  myHeight,
  btnList,
  leftcurrentType,
  rightcurrentType,
  viewPointVisible,
  height
} = toRefs(state)

  // 初始化
  onMounted(() => {
    // document.getElementById('bimView_QQPT').style.height =
    //   document.getElementById('app').clientHeight - 140 + 'px'
    // state.myHeight = document.getElementById('app').clientHeight - 190
    // console.log("myHeight: ", state.myHeight)
    setTimeout(() => {
      getHeight();
      window.addEventListener('resize', getHeight)
    }, 100)
  })

  onUnmounted(() => {
    window.removeEventListener('resize', getHeight)
  })
  const bimView = ref()
  function getHeight() {
    nextTick(() => {
      if(bimView.value) {
        let newHeight = bimView.value?.clientHeight
        state.height = (newHeight - 149);
        // state.height = 420;
        console.log('newHeight', newHeight);
      }
    })
  }
  
  const sceneList = computed(() => {
    return [
      {
        sceneId: props.currAttach ? props.currAttach.sceneId : sessionStorage.get('currAttach').sceneId,
        version: props.currAttach ? props.currAttach.sceneVersion : sessionStorage.get('currAttach').sceneVersion
      }
    ]
  })

  function iconClick(position: string) {
    const pos = position;
    let display = false;
    let type = '';
    if(position === 'left') {
      display = !state.modelTreeSelect;
      type = 'mxs';
    } else {
      display = !state.viewPointVisible;
      type = state.oldRightCurrentType !== '' ? state.oldRightCurrentType : 'sx';
    }
    clickFun({ display, pos, type });
  }

  // 点击下方按钮组执行的方法
  function clickFun(val: any) {
    if(val.pos === 'left') {
      state.leftcurrentType = val.type;
    } else {
      state.oldRightCurrentType = state.rightcurrentType = val.type;
    }
    if(val.type === 'mxs') {
      state.modelTreeSelect = val.display
      if(!val.display) state.leftcurrentType = '';
    }
    if(val.type === 'sk' || val.type === 'sx') {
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
.model-preview-container {
  // height: calc(100vh - 100px); // 预览弹框高度
  // height: 869px;
  height: calc(100% - 76px);
  min-height: 70vh;
  // min-height: 400px;
}

.icon-a-lujing20272 {
  position: absolute;
  // color: map.get($icon-color, 'light');
  color:var(--icon-color-light);
  font-size: 16px;
  top: calc(50% - 23px);
  cursor: pointer;
}

:deep .el-dialog__body{
  overflow-x: hidden;
}
</style>