<!--
 * @Author: wangteng wangteng@suitbim.com
 * @Date: 2023-04-10 10:15:04
 * @LastEditors: wangteng wangteng@suitbim.com
 * @LastEditTime: 2023-04-25 14:20:03
 * @FilePath: \suit-admin\src\views\system\standard\iconDemo.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
    <div class="app-container">
      <h3 id="19">19.消息提示</h3>
      <div class="button-card divide">
      <div class="button-card-button-area">
        <el-button :plain="true" @click="open2">成功</el-button>
        <el-button :plain="true" @click="open1" style="margin-left: 30px;">消息</el-button>
        <el-button :plain="true" @click="open3" style="margin-left: 30px;">警告</el-button>
        <el-button :plain="true" @click="open4" style="margin-left: 30px;">错误</el-button>
      </div>
      <div class="button-card-text-area">用来显示「成功、警告、消息、错误」类的操作反馈。</div>
    </div>
    </div>
  </template>
    <script lang="ts">
  export default {
    name: 'toastDemo'
  };
  </script>
  <script setup lang="ts">
  import {ref,reactive,toRefs} from 'vue'
  import { CirclePlus} from '@element-plus/icons-vue'
  import { ElMessage } from 'element-plus'

const open1 = () => {
  ElMessage('这是一条消息')
}
const open2 = () => {
  ElMessage({
    message: '这是一个成功信息',
    type: 'success',
  })
}
const open3 = () => {
  ElMessage({
    message: '这是一个警告信息',
    type: 'warning',
  })
}
const open4 = () => {
  ElMessage.error('这是一个错误提示')
}
  const state = reactive({
    value : true
  })
  const {value} = toRefs(state)
  </script>
  <style rel="stylesheet/scss" lang="scss" scoped>
  .button-card {
  width: calc((100% - 20px)/2);
  border-radius: 4px;
  background: white;
  border: 1px solid var(--el-border-color-lighter);
  display: inline-block;
  margin-bottom: 2%;
}
.button-card-button-area {
  border-bottom: 1px solid var(--el-border-color-lighter);
  padding: 30px 40px;
}
.button-card-text-area {
  padding: 20px 40px;
  font-size: 14px;
}

  </style>