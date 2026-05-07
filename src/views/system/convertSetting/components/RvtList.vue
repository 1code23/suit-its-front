<template>
<div class="rvt" :class="fileConversion"> 
  <div class="title">基本设置</div>
  <div class="select1">
    <div class="row1">
      <el-row>
        <el-col :span="firstSpan">视觉样式</el-col>
        <el-col :span="secondSpan">
          <el-radio-group v-model="formData.style">
            <el-radio :value="1" size="large">真实</el-radio>
            <el-radio :value="2" size="large">着色</el-radio>
          </el-radio-group>
        </el-col>
      </el-row>
    </div>
    <div class="row2">
      <el-row>
        <el-col :span="firstSpan"> <span class="block">精细程度</span></el-col>
        <el-col :span="thirdSpan">
          <span class="block">粗略</span>
        <span class="block">
          <el-slider v-model="formData.lod" 
            :max="15"
            :min="0"
            :step="1"
            placement="bottom" 
            tooltip-class="slider-tooltip"/>   
        </span>
        <span class="block">精细</span>
        </el-col>
      </el-row>
    </div>
  </div>
  <div class="title">高级设置
    <i v-show="fileConversion !== ''" class="icon iconfont icon-a-zu24380" @click="spread"></i>
  </div>
  <div class="select2" v-show="fileConversion === '' || isSpread===true">
    <div class="row">
      <el-row>
        <el-col :span="firstSpan">方向</el-col>
        <el-col :span="secondSpan">
          <el-radio-group v-model="formData.north">
            <el-radio :value="1" size="large">正北</el-radio>
            <el-radio :value="0" size="large">项目北</el-radio>
          </el-radio-group>
        </el-col>
      </el-row>
    </div>
    <div class="row">
      <el-row>
        <el-col :span="firstSpan">对齐中心</el-col>
        <el-col :span="secondSpan">
          <el-radio-group v-model="formData.location">
            <el-radio :value="3" size="large">测量点</el-radio>
            <el-radio :value="2" size="large">项目基点</el-radio>
            <el-radio :value="0" size="large">内部原点</el-radio>
          </el-radio-group>
        </el-col>
      </el-row>
    </div>
    <div class="row">
      <el-row>
        <el-col :span="firstSpan"> 视图设置 </el-col>
        <el-col :span="secondSpan">
          <el-input v-model="formData.viewName" clearable></el-input>
        </el-col>
      </el-row>
    </div>
    <div class="row">
      <el-row>
        <el-col :span="firstSpan">包含</el-col>
        <el-col :span="secondSpan">
          <el-checkbox label="轴网" size="large" v-model="formData.grid"/>
          <el-checkbox label="房间" size="large" v-model="formData.room"/>
          <el-checkbox label="属性"  size="large" v-model="formData.property"/>
          <el-checkbox label="RPC族"  size="large" v-model="formData.rpc"/>
        </el-col>
      </el-row>
    </div>
  </div>
</div>
</template>
<script lang="ts">
export default {
  name: 'RvtList'
}
</script>
<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps({
  firstSpan: {
    type: Number,
    default: 3
  },
  secondSpan:{
    type: Number,
    default: 21
  },
  thirdSpan:{
    type: Number,
    default: 6
  },
  fileConversion:{
    type:String,
    default:""
  },
  convertParameter:{
    type: Object,
    default: () => {}
  }
})
const form = {
  style: 1, // 视觉样式
  north: 1, // 方向
  location: 3, // 对齐中心
  viewName: "3D/三维", // 视图设置
  lod: 7, // 精细程度
  grid: false, // 轴网
  property: true, // 属性
  room: false, // 房间
  rpc: false // RPC模型
}

let isSpread=ref<boolean>(false)

let formData = ref<any>({...form})
watch(
  ()=>props.convertParameter,
  (newVal)=>{
    formData.value = newVal? newVal : {...form}
  },{ 
    deep: true,
    immediate: true
  }
)

function spread() {
  isSpread.value=isSpread.value?false:true
  console.log(isSpread.value);
}

// 恢复设置
function restoreDefault() {
  formData.value = {...form}
}

defineExpose({
  formData,
  restoreDefault
})
</script>

<style lang="scss" scoped>
// 标题设置
.title {
    border-left: 4px solid var(--el-color-primary);
    padding-left: 6px;
    line-height: 24px;
    font-size: 20px;
    font-family: var(--el-font-family-bold);
    color: var(--el-text-color-primary);
    letter-spacing: 1px;
    margin-bottom: 22px;
    margin-top: 30.5px;
        }
// 基本设置
.select1 {
  width: 100%;
  padding: 12px 25px 58px 25px;
  background: var(--el-bg-color-list);
  border-radius: 8px;
  color: var(--el-text-color-secondary);
  .row1{
    align-items: center;
    padding-bottom: 22px;
    // 名称居中
    :deep(.el-col-3) {
        line-height: 40px;
    }
  } 
  .row2{
    position: relative;
    .block{
      position: absolute;
    }
    .block:nth-child(2) {
      margin-left: 46px;
      margin-top: -4px;
      width: 193px;
      display: flex;
      align-items: center;
        :deep(.el-slider__button-wrapper){
          cursor: grab;
          .el-slider__button{
          width: 14px;
          height: 14px;
          border: solid 1px var(--el-border-color);
          }
        }
    }
    .block:nth-child(3) {
      margin-left: 253px;
    }
  }
}
// 高级设置
.select2 {
  width: 100%;
  padding: 20px 25px;
  background: var(--el-bg-color-list);
  border-radius: 8px;
  color: var(--el-text-color-secondary); 
  // 名称居中
  :deep(.el-col-3) {
      line-height: 40px;
  }  
  .row{
    position: relative;
    margin-bottom: 30px;
  }
  .row:last-child{
    margin-bottom: 10px !important;
  }
  // 多选框设置
  :deep(.el-checkbox) {
      width: 200px;
      .el-checkbox__label{
          font-size: 16px;
    } 
  } 
  :deep(.el-input) {
    width: 200px;
  }
}
// 按钮间距设置
:deep(.el-radio-group) {
    width: 100%;
    .el-radio{
      width: 200px;
      .el-radio__label{
          font-size: 16px;
      }
    } 
}

// 转换设置----样式2
.fileConversion{
  font-size: 14px !important;
  font-weight: 400;
  color: var(--el-text-color-secondary) !important;
  .title {
      font-size: 14px !important;
      width: 84px;
      height: 14px;
      line-height: 14px;
      margin: 30px 0 14px 0;
      font-weight: 700;
      text-align: left;
      border-left: 0;
      padding-left: 0;
      color: var(--el-text-color-secondary) !important;
    }
    .title:first-child{
      margin: 10px 0 14px 0 !important; 
    }
  // 基本设置
  .select1 {
    padding: 8px 30px 41px 15px;
    border-radius: 4px;
  .row1{
    padding-bottom: 18px;  
    // 名称居中
    :deep(.el-col-7) {
        line-height: 40px;
    }
  } 
  .row2{
    position: relative;
    .block{
      position: absolute;
    }
    .block:nth-child(2) {
      margin-left: 38px;
      margin-top: -4px;
      width: 187px !important;
    }
    .block:nth-child(3) {
      margin-left: 235px;
      width: 40px;
    }
  }
  }
  // 高级设置
  .select2 {
    padding: 8px 30px 41px 15px;
    // 名称居中
    :deep(.el-col-7) {
        line-height: 40px;
    }  
    .row{
    margin-bottom: 18px;
  }
    // 多选框设置
    :deep(.el-checkbox:nth-child(odd)) {
        width: 141px;
        .el-checkbox__label{
            font-size: 14px;
        } 
    } 
    :deep(.el-checkbox:nth-child(even)) {
        width: 40px;
        .el-checkbox__label{
            font-size: 14px;
        } 
    } 
  }
  // 按钮间距设置
  :deep(.el-radio-group) {
      .el-radio:nth-child(odd){
        width: 141px;
      } 
      .el-radio:nth-child(2){
        width: 40px;
      }
  }
}

</style>
