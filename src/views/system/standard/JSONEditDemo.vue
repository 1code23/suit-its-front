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
      <h3 id="11">11.json编辑器</h3>
      <!-- <h4>按钮尺寸一般为80*32px,高度固定,长度可根据页面情况适当调整。</h4> -->
      <div class="button-card">
      <div class="button-card-button-area">
        <el-form
        label-position="top"
      >
        <el-form-item label="参数" prop="innerParam">
          <VAceEditor
            lang="json"
            label-position:top
            class="ace-editor"/>
            <!-- style="width: 99.5%;height:270px" -->
        </el-form-item> 
      </el-form>
      </div>

      <div class="button-card-text-area">
       带有代码块组件
      </div>
    </div>


      

       
   </div>
  </template>
    <script lang="ts">
  export default {
    name: 'JSONEditDemo'
  };
  </script>
  <script setup lang="ts">
  import {ref,reactive,toRefs} from 'vue'
  import { CirclePlus} from '@element-plus/icons-vue'
  const state = reactive({
    value : true
  })
  const {value} = toRefs(state)
  </script>
  <style rel="stylesheet/scss" lang="scss" scoped>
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
:deep .el-form-item--default{
  margin-top: 0px;
}

  </style>