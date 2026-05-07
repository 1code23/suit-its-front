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
      <h3 id="8">8.下拉框</h3>
      <!-- <h4>按钮尺寸一般为80*32px,高度固定,长度可根据页面情况适当调整。</h4> -->
      <div class="button-card">
      <div class="button-card-button-area">
        <p class="remindFont">角色类型</p>
        <el-select v-model="value" filterable placeholder="请选择" clearable>
          <el-option
            v-for="item in options"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </div>
      <div class="button-card-text-area">
        带有输入以及下拉选择搜索的多项目搜索框
      </div>
    </div>
       
    </div>
  </template>
    <script lang="ts">
  export default {
    name: 'dropMenuDemo'
  };
  </script>
  <script setup lang="ts">
  import {ref,reactive,toRefs} from 'vue'
  import { CirclePlus} from '@element-plus/icons-vue'
  const state = reactive({
  value: '特殊角色',
  options: [
    {
      value: '工程建设部',
      label: '工程建设部'
    },
    {
      value: '软件开发部',
      label: '软件开发部'
    },
    {
      value: '智能运管部',
      label: '智能运管部'
    },
    {
      value: '企业信息部',
      label: '企业信息部'
    },
    {
      value: '经营计划部',
      label: '经营计划部'
    }
  ] as any,
});
const {options, value } = toRefs(state);
  </script>
  <style rel="stylesheet/scss" lang="scss" scoped>
  .remindFont{
    font-size: 14px;
    font-weight: 400;
    color: var(--el-text-color-secondary);
    line-height: 19px;
    margin-bottom: 10px;
  }
  .button-card {
  width: 50%;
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

:deep .el-input{
  width: 420px;
}

  </style>