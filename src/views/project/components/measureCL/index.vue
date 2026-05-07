<template>
  <div class="measureCL" v-if="dialogVisible">
    <div class="measureContent" :class="isAngleMeasure?'AngleMeasure':''">
      <div class="item">
        <span class="name">测量：</span>
          <el-select v-model="state.options.mode" class="selectCL" placeholder="请选择" size="large" @change="measureModechange">
            <el-option
              v-for="item in measureList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
      </div>
      <div class="item">
        <span class="name">吸附：</span>
        <el-checkbox class="checkbox" v-model="state.options.snap" size="large" @change="snapChange(state.options.snap)" />
      </div>
      <div class="item" v-if="!isAngleMeasure">
        <span class="name">单位：</span>
        <el-select v-model="state.options.unit" class="selectCL" placeholder="请选择" size="large" @change="unitChange">
            <el-option
              v-for="item in unitList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
        </el-select>
      </div>
      <div class="item" v-if="!isAngleMeasure">
        <span class="name">精度：</span>
        <el-select v-model="state.options.precision" class="selectCL" placeholder="请选择" size="large" @change="precisionChange">
            <el-option
              v-for="item in accuracyList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
      </div>
      <div class="item removeButton">
        <el-button type="primary" @click="removeAll">清空</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {ref,computed,reactive,toRefs,watch } from 'vue'
import useStore from '@/store';
const { cesium } = useStore();
const props = defineProps({
  dialogVisible:{
    type: Boolean,
    default:false
  }
})
let measureList  = [
  { value:0, label:'多线段测量'},//Cesium.MeasureMode.Distance,
  { value:1, label:'垂直测量'},//Cesium.MeasureMode.Vertical,
  { value:2, label:'水平测量'},//Cesium.MeasureMode.Horizontal,
  { value:3, label:'角度测量'},//Cesium.MeasureMode.Angle,
  { value:4, label:'面积测量'},//Cesium.MeasureMode.Area
  { value:5, label:'综合测量'}//Cesium.MeasureMode.Summary,
]
const unitList = [
  {value:'毫米',label:'毫米'},
  {value:'米',label:'米'}
]
const accuracyList = [
  {value:'1',label:'0.1'},
  {value:'2',label:'0.01'},
]
const dialogVisible = computed(()=>{
    return props.dialogVisible
})

let isAngleMeasure = Boolean(false)
const state = reactive({
  options: {
    mode: 0,
    unit: '米',
    snap:true,
    precision:'0.01'
  },
})
const {
  options
} = toRefs(state)

const emits = defineEmits(['change'])

//选择测量方式
function measureModechange(e:number){
  cesium.suitCim.activeMeasure(state.options)
  if(e===3){
    isAngleMeasure = true
    emits('change',true)
  }else{
    isAngleMeasure = false
    emits('change',false)
  }
}
//选择单位
function unitChange(value: string){
  cesium.suitCim.setMeasureUnit(value)
}
//吸附
function snapChange(value:boolean){
  cesium.suitCim.setMeasureSnapping(value)
}
//选择精度
function precisionChange(value:number){
  cesium.suitCim.setMeasurePrecision(value)

}

//清空
function removeAll(){
  cesium.suitCim.clearMeasure()
}

watch(
    () => props.dialogVisible,
    (val) => {
       val?cesium.suitCim.activeMeasure(state.options):cesium.suitCim.deactiveMeasure();
    },
    {
      deep: true,
      immediate: true
    }
  )
</script>

<style lang="scss" scoped>
.measureCL{
  .measureContent{
    width: 174px;
    height: 200px;
    border-radius: 4px;
    background-color: rgba(245,248,255,0.85);
    padding: 15px 12px;
    .item{
      display: flex;
      height: 35px;
      .name{
        display: block;
        width: 42px;
        font-size: 14px;
        line-height: 26px;

      }
    }
  }
  .AngleMeasure{
    height: 120px;
    display: flex;
    flex-direction: column;
    .item{
      display: flex;
      flex-direction: row;
    }
    .removeButton{
      margin-top: -9px;
    }
  }
  :deep(.selectCL){
    width: 107px;
    height: 26px !important;
  }
  :deep(.el-input--large){
    --el-input-height:26px;

  }
  :deep(.el-checkbox__input){
    height: 26px;
  }
  :deep(.el-button){
    height:26px;
    width:70px;
    margin-left:45px;
    margin-top:8px;
  }

}
</style>
