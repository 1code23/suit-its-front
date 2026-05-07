<template>
  <div class="HistoricalDataAnalysis-box-con" :style="`height:${height}`">
    <div class="title-box-con">
      <span class="text-con">{{ title }}</span>
      <div class="box-con-right-con" v-show="isShowSort">
        <el-radio-group v-model="sort">
          <el-radio value="DESC">降序</el-radio>
          <el-radio label="ASC">升序</el-radio>
        </el-radio-group>
      </div>
    </div>
    <slot name="content"></slot>
  </div>
</template>

<script setup lang="ts">
import {defineModel} from 'vue'
defineProps({
  title:{
    type:String,
    default:''
  },
  height:{
    type:String,
    default:'100%'
  },
  isShowSort:{//排序按钮是否显示
    type:Boolean,
    default:false
  }
})
const sort= defineModel('sort')
</script>

<style scoped lang="scss">
.HistoricalDataAnalysis-box-con{
  background: #FFFFFF;
  border-radius: 2px 2px 2px 2px;
  // height: 100%;
  padding:15px 20px;
  .title-box-con{
    margin-bottom: 15px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .text-con{
      &::before{
        content:"";
        display: inline-block;
        vertical-align: middle;
        margin-right: 10px;
        width: 2px;
        height: 16px;
        background: #4F7AFF;
        border-radius: 0px 0px 0px 0px;
      } 
    }
    .box-con-right-con{
      float: right;
    }
  }
}
</style>
