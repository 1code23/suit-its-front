<template>
  <div class="SystemSet">
    <div class="flex title">
      <label class="titleLabel">系统设置</label>
    </div>
    <el-divider class="divider"/>
    <el-button plain class="btn selectBtn" :class="shareBtnVisible ? 'is_click' : ''" @click="shareSelectBtnClick();">
      <span>页面显示设置</span>
      <i class="icon iconfont iconRight" :class="shareBtnVisible ? 'icon-a-lianhe101' : 'icon-a-lianhe100'"></i>
    </el-button>
    <div class="shareContent" v-if="shareBtnVisible" >
      <div class="setItem">
        <span class="name" >抗锯齿</span>
          <el-select
            v-model="state.options.msaaSamples"
            placeholder="请选择"
            clearable class="selectOption"
            placement="bottom-start"
            @change="msaaSamplesChange"
          >
            <el-option
              v-for="item in optionList"
              :key="item.value"
              :label="item.label"
              :value="item.value" />
          </el-select>
      </div>
      <div class="setItem">
        <span class="name" >天气</span>
          <el-select
            v-model="state.options.weather"
            placeholder="请选择"
            clearable class="selectOption"
            placement="bottom-start"
            @change="weatherChange"
          >
            <el-option
              v-for="item in weatherList"
              :key="item.value"
              :label="item.label"
              :value="item.value" />
          </el-select>
      </div>
      <div class="setItem">
        <span class="name" >阴影</span>
        <el-switch class="shadowSwitch el-switch-fill" size="small" v-model="state.options.shadow" @change="shadowChange(state.options.shadow)" />
      </div>
      <div class="setItem slider-item">
        <span class="name">地图透明度</span>
        <el-slider v-model="state.options.alpha" class="slider" :show-tooltip="false" @change="aplhaChange(state.options.alpha)"/>
        <span class="sliderValue" >{{ state.options.alpha+'%' }}</span>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
export default {
  name: 'CesiumSet'
}
</script>
<script setup lang="ts">
import { ref,reactive,toRefs } from 'vue';
import useStore from '@/store';
const { cesium } = useStore();
let shareBtnVisible = ref<boolean>(false)

let optionList  = [
  { value:'1', label:'OFF'},
  { value:'2', label:'2X'},
  { value:'4', label:'4X'},
  { value:'8', label:'8X'}
]

let weatherList = [
  {value:'晴',label:'晴'},
  {value:'雨',label:'雨'},
  {value:'雾',label:'雾'}
]

const state = reactive({
  options: {
    msaaSamples:'8X',
    weather:'晴',
    shadow: true,
    alpha: 100,
  },
})

const {
  options
} = toRefs(state)

function shareSelectBtnClick(){
  shareBtnVisible.value = !shareBtnVisible.value
}

//改变抗锯齿
function msaaSamplesChange(val:number){
  cesium.suitCim.setMsaaSamples(val)
}
//改变透明度
function aplhaChange(val:number){
  cesium.suitCim.adjustGlobeOpacity(val/100)
}

//改变天气
function weatherChange(val:string){
  console.log(val,'天气')
}

//阴影
function shadowChange(val:boolean){
  console.log(val,'val')
}
</script>

<style lang="scss" scoped>
// @use '@/styles/variables.module.scss' as *;
.SystemSet{
  height: 100%;
  margin: 20px 20px;
  .title {
    justify-content: space-between;
    align-items: center;
    margin-bottom: 14px;
    .titleLabel {
      font-size: 16px;
      font-weight: 400;
      color: var(--el-text-color-primary);
    }
  }
  .divider {
    height: 1px;
    background: var(--el-bg-color-base);
    opacity: 1;
    margin: 0;
  }
  .btn {
    width: 100%;
    margin: 0 0 6px 0;
    line-height: 30px;
    height: 30px;
    background-color: var(--el-button-bg-color) !important;
    .icon-tianjia {
      font-size: 14px;
    }
  }
  .selectBtn {
    justify-content: start !important;
    padding-left: 12px;
    padding-right: 12px;
    position: relative;
    background: var(--el-bg-color);
    border-radius: 4px;
    border: 1px solid #FFFFFF;
    .iconLeft {
      font-size: 14px;
      color: var(--el-color-primary);
    }
    .iconRight {
      font-size: 12px;
      color: var(--el-text-color-disabled);
      float: right;
      position: absolute;
      right: 10px;
      transform: scale(0.5);
    }
  }
  .selectBtn:hover , .is_click {
    box-shadow: 0px 3px 3px 1px var(--box-shadow-button);
    border: 1px solid var(--el-color-primary);
  }
  .shareContent{
    height:500px;
    // background-color:skyblue;
    margin-top: 15px;

    .setItem{
      margin-bottom:20px;
      .name{
        margin-left:14px;
        font-size:14px;
        line-height:24px;
      }
      .selectOption{
        width:66px;
        height:24px;
        float:right;
        font-size:14px;
      }
      .shadowSwitch{
        height:30px;
        width:30px;
      }

    }
    .slider-item{
        display:flex;
        align-items: center;
        .slider{
        width:100px;
        margin-left:10px
        }
        .sliderValue{
          border: 1px solid #999999;
          border-radius: 3px;
          width:61px;
          text-align:center;
          line-height: 24px;
          margin-left:22px;
        }

    }

  }
  :deep(.el-input){
    --el-input-height:26px;
  }
  :deep(.el-input__wrapper){
    padding:1px 10px;
  }

  :deep(.el-switch) {
    position: absolute;
    right: 50px;
  }
}
</style>
