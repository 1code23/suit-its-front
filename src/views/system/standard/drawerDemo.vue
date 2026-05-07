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
      <h3 id="18">18.抽屉展示</h3>
      <!-- <h4>按钮尺寸一般为80*32px,高度固定,长度可根据页面情况适当调整。</h4> -->
      <div class="button-card divide">
      <div class="button-card-button-area">
        <bottomButton 
          class="btnButton"
          :passExpend="true"
          :btnList="btnList"
          v-model:lefttoolBarSelectType="leftcurrentType"
          v-drag
        ></bottomButton>
      </div>
      <div class="button-card-text-area">工具栏可收缩，可展开；适用于模型界面</div>
    </div>
    </div>
  </template>
    <script lang="ts">
  export default {
    name: 'drawerDemo'
  };
  </script>
  <script setup lang="ts">
  import {ref,reactive,toRefs} from 'vue'
  import bottomButton from '../../project/components/bottomButton/index.vue';
  import { CirclePlus} from '@element-plus/icons-vue'
  const state = reactive({
    value : true,
    btnList: [
    'sk',
    'mxs',
    'sx',
    'my',
    'dtlk'
  ],
  leftcurrentType: 'mxs',
  })
  const {value,btnList,leftcurrentType} = toRefs(state)
  </script>
  <style rel="stylesheet/scss" lang="scss" scoped>
  .btnButton {
    width: fit-content;
    position: static !important;
    bottom: 20px;
    left: calc(50% - 24px);
    cursor: move;
  }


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