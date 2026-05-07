<template>
  <div class="bottomBtn">
    <div class="leftMenu" v-if="!isExpand" @click="isExpand = true;">
      <i class="icon iconfont icon-a-zu18723"></i>
    </div>
    <div class="bimBottomModel" v-if="isExpand">
      <!-- v-if="isExpand" -->
      <!-- <div class="toolBoxItem leftMenu" @click="isExpand = true;" v-if="!isExpand">
        <div class="flex innerTollBox flex-middle contract">
          <i class="icon iconfont icon-a-zu18723"></i>
        </div>
      </div> -->
      <div class="toolBoxItem contract" @click="isExpand = false;">
        <div class="flex innerTollBox flex-middle contract">
          <i class="icon iconfont icon-a-lujing6745"></i>
        </div>
      </div>
      <div
        class="toolBoxItem"
        title="模型树"
        @click="toolClick('mxs', 'left')"
        v-if="checkAuth('mxs')"
      >
        <div class="flex innerTollBox" :class="lefttoolBarSelectType === 'mxs' ? 'isActive' : ''">
          <div class="flex-middle">
            <i class="icon iconfont icon-a-zu18720"></i>
          </div>
        </div>
      </div>
      <div
        class="toolBoxItem"
        @click="toolClick('sk', 'right')"
        title="视口"
        v-if="checkAuth('sk')"
      >
        <div class="flex innerTollBox" :class="righttoolBarSelectType === 'sk' ? 'isActive' : ''">
          <div class="flex-middle">
            <i class="icon iconfont icon-a-zu18725"></i>
          </div>
        </div>
      </div>
      <div
        class="toolBoxItem"
        @click="toolClick('sx', 'right')"
        title="属性"
        v-if="checkAuth('sx')"
      >
        <div class="flex innerTollBox" :class="righttoolBarSelectType === 'sx' ? 'isActive' : ''">
          <div class="flex-middle">
            <i class="icon iconfont icon-a-zu18722"></i>
          </div>
        </div>
      </div>
      <div
        class="toolBoxItem"
        @click="toolClick('mr', 'right')"
        title="MR"
        v-if="checkAuth('mr')"
      >
        <div class="flex innerTollBox" :class="righttoolBarSelectType === 'mr' ? 'isActive' : ''">
          <div class="flex-middle">
            <i class="icon iconfont icon-a-zu19588"></i>
          </div>
        </div>
      </div>
      <div
        class="toolBoxItem"
        @click="toolClick('my', 'right')"
        title="漫游"
        v-if="checkAuth('my')"
      >
        <div class="flex innerTollBox" :class="righttoolBarSelectType === 'my' ? 'isActive' : ''">
          <div class="flex-middle">
            <i class="icon iconfont icon-a-zu18721"></i>
          </div>
        </div>
      </div>
      <div
        class="toolBoxItem"
        @click="toolClick('dtlk', 'right')"
        title="地图镂空"
        v-if="checkAuth('dtlk')"
      >
        <div class="flex innerTollBox" :class="righttoolBarSelectType === 'dtlk' ? 'isActive' : ''">
          <div class="flex-middle">
            <i class="icon iconfont icon-a-zu18724"></i>
          </div>
        </div>
      </div>
      <div
        class="toolBoxItem"
        @click="toolClick('sz', 'right')"
        title="设置"
        v-if="checkAuth('sz')"
      >
        <div class="flex innerTollBox" :class="righttoolBarSelectType === 'sz' ? 'isActive' : ''">
          <div class="flex-middle">
            <i class="icon iconfont icon-a-zu20054"></i>
          </div>
        </div>
      </div>
      <div
        class="toolBoxItem"
        title="测量"
        v-if="checkAuth('cl')"
      >
      <measureCL class="measureCL" :class="isAngleMeasure?'isActiveAngle':''" :dialogVisible="aboveVisible" @change="angleMeasure"></measureCL>
        <div @click="toolClick('cl', 'above')" class="flex innerTollBox" :class="abovetoolBarSelectType === 'cl' ? 'isActive' : ''">
          <div class="flex-middle">
            <i class="icon iconfont icon-a-zu20017"></i>
          </div>
        </div>
      </div>
      <div
        class="toolBoxItem"
        @click="toolClick('pm', 'right')"
        title="剖面"
        v-if="checkAuth('pm')"
      >
        <div class="flex innerTollBox" :class="righttoolBarSelectType === 'pm' ? 'isActive' : ''">
          <div class="flex-middle">
            <i class="icon iconfont icon-a-zu20015"></i>
          </div>
        </div>
      </div>
      <div
        class="toolBoxItem"
        @click="toolClick('cimzy', 'left')"
        title="CIM资源"
        v-if="checkAuth('cimzy')"
      >
        <div class="flex innerTollBox" :class="lefttoolBarSelectType === 'cimzy' ? 'isActive' : ''">
          <div class="flex-middle">
            <i class="icon iconfont icon-a-zu20029"></i>
          </div>
        </div>
      </div>
      <div
        class="toolBoxItem"
        @click="toolClick('rightPanel', 'right')"
        title="微调操作框"
        v-if="checkAuth('rightPanel')"
      >
        <div class="flex innerTollBox" :class="righttoolBarSelectType === 'rightPanel' ? 'isActive' : ''">
          <div class="flex-middle">
            <i class="icon iconfont icon-a-zu23307"></i>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
export default {
  name: 'BottomButton'
}
</script>
<script setup lang="ts">
import { onMounted, reactive, toRefs, watch,ref,computed } from 'vue'
import measureCL from '../measureCL/index.vue'
const props = defineProps({
  btnList: {
    type: Array,
    default: () => []
  },
  lefttoolBarSelectType: {
    type: String,
    default: 'mxs'
  },
  righttoolBarSelectType: {
    type: String,
    default: ''
  },
  abovetoolBarSelectType:{
    type:String,
    default:'cl'
  },
  passExpend : {
    type : Boolean,
    defalt : false
  },
  aboveVisible:{
    type: Boolean,
    default:false
  }
})
const emit = defineEmits(['btnClick', 'update:lefttoolBarSelectType', 'update:righttoolBarSelectType','update:abovetoolBarSelectType'])
const state = reactive({
  // 左侧选中的按钮类型
  // lefttoolBarSelectType: props.leftdefaultToolBarSelectType,
  // 右侧选中的按钮类型
  // righttoolBarSelectType: props.rightdefaultToolBarSelectType,
  // 右侧面板是否显示
  rightToolDisplay: false,
  // 左侧面板是否显示
  leftToolDisplay: props.lefttoolBarSelectType === 'mxs',
  aboveToolDisplay:props.abovetoolBarSelectType === 'cl',
  isExpand: false,
  isAngleMeasure:false
})

const {
  // lefttoolBarSelectType,
  // righttoolBarSelectType,
  rightToolDisplay,
  leftToolDisplay,
  aboveToolDisplay,
  isExpand,
  isAngleMeasure
} = toRefs(state)

  // 初始化
  onMounted(() => {
    isExpand.value  = props.passExpend;
    // setTimeout(() => {
    //   state.lefttoolBarSelectType = props.leftdefaultToolBarSelectType;
    // })
  })

  function angleMeasure(val:any){
    isAngleMeasure.value = val
  }

  // 判断是否是按钮列表中的按钮
  function checkAuth(type: string) {
    return props.btnList.findIndex((item: any) => item === type) !== -1
  }

  // 按钮点击事件
  function toolClick(type: string, pos: string) {
    if(pos === 'left') {
      if (props.lefttoolBarSelectType === type) {
        state.leftToolDisplay = false
        // state.lefttoolBarSelectType = ''
        emit('update:lefttoolBarSelectType', '')
      } else {
        state.leftToolDisplay = true
        // state.lefttoolBarSelectType = type
        emit('update:lefttoolBarSelectType', type)
      }
      emit('btnClick', { type: type, display: state.leftToolDisplay, pos: 'left' })
    } else if(pos === 'above'){
      if(props.abovetoolBarSelectType === type){
        state.aboveToolDisplay = false
        emit('update:abovetoolBarSelectType', '')
      } else {
        state.aboveToolDisplay = true
        emit('update:abovetoolBarSelectType', type)
      }
      emit('btnClick', { type: type, display: state.aboveToolDisplay, pos: 'above' })
    } else {
      if (props.righttoolBarSelectType === type) {
        state.rightToolDisplay = false
        // state.righttoolBarSelectType = ''
        emit('update:righttoolBarSelectType', '')
      } else {
        state.rightToolDisplay = true
        // state.righttoolBarSelectType = type
        emit('update:righttoolBarSelectType', type)
      }
      emit('btnClick', { type: type, display: state.rightToolDisplay, pos: 'right' })
    }
  }
  let aboveVisible = computed(()=>{
    return props.aboveVisible
  })
</script>
<style lang="scss" scoped>
// @use 'sass:map';
// @use '@/styles/elementVar.scss' as *;
.bottomBtn {
  display: flex;

  .leftMenu {
    width: 48px;
    height: 47px;
    line-height: 47px;
    background: rgba(255, 255, 255, 0.6);
    border-radius: 24px;
    text-align: center;
    &:hover {
      animation: rotate 0.5s linear 1;
    }
    .icon {
      font-size: 24px;
      color: var(--el-text-color-click);
    }
  }

  /* 绕着Z轴转 */
  @keyframes rotate {
    0% {
      transform: rotateZ(0);
    }

    100% {
      transform: rotateZ(360deg);
    }
  }
}

.bimBottomModel {
  transform: 'translate(-50%, 0)';
  display: flex;
  height: 47px;
  line-height: 47px;
  background: rgba(255, 255, 255, 0.6);
  border-radius: 40px;
  padding-right: 2px;
  padding-left: 2px;
  color: var(--el-text-color-click);
  text-align: center;
  justify-content: space-around;
  align-items: center;
  animation: bimBottomModel-open 0.5s linear;
  /* 动画执行一次 */
  animation-iteration-count: 1;
  /* 停留在最后一帧 */
  animation-fill-mode: both;
  // overflow-x: hidden;
  position: relative;
  .innerTollBox {
    height: 40px;
    margin: 0 auto;
    justify-content: center;
    align-items: center;
    .flex-middle {
      display: flex;
    }
  }

  .titleName {
    font-size: 10px;
    word-break: break-all;
    color: var(--el-text-color-secondary);
    display: block;
    width: 43px;
  }

  .toolBoxItem {
    position: relative;
    height: 47px;
    width: 47px;
    padding: 3.5px;
    font-size: 24px;
    cursor: pointer;
    .measureCL{
    position: absolute;
    border-radius: 4px;
    top:-210px;
    left:-65px;
    color: var(--el-text-color-primary);
  }
    .icon {
      font-size: 24px;
      color: var(--el-text-color-click);
    }
  }
  .isActiveAngle {
      top:-131px !important;
    }
  .contract {
    width: 20px;
    // animation: bimBottomModel-close 5s linear;
    .icon {
      font-size: 14px;
      // color: map.get($icon-color, ''); // #A2BDDB #8997A7
      color:var(--icon-color-default)
    }
  }

  .toolBoxItem:last-child:before {
    content: '';
    width: 0;
  }

  .isActive {
    background: var(--el-color-primary);
    border-radius: 50%;
    .icon {
      // color: map.get($icon-color, 'light') !important;
      color:var(--icon-color-light) !important;
    }
  }
}


// .bimBottomModel-enter-active {
//   transition: all 0.8s ease;
// }
// .bimBottomModel-leave-active {
//   transition: all 0.5s cubic-bezier(1, 0.5, 0.8, 1);
// }
// .bimBottomModel-enter, .bimBottomModel-leave-to {
//   transform: translateX(-100px);
//   opacity: 1;
// }

@keyframes bimBottomModel-open {
  0% {
    width: 0%;
  }
  25% {
    width: 25%;
  }
  75% {
    width: 75%;
  }
  100% {
    width: 100%;
  }
}
@keyframes bimBottomModel-close {
  0% {
    width: 100%;
  }
  25% {
    width: 75%;
  }
  75% {
    width: 25%;
  }
  100% {
    width: 0%;
  }
}
</style>
