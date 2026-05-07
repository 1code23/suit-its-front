<!--
 * @Author: wangteng wangteng@suitbim.com
 * @Date: 2023-04-11 14:16:58
 * @LastEditors: wangteng wangteng@suitbim.com
 * @LastEditTime: 2023-04-25 14:21:05
 * @FilePath: \suit-admin\src\views\system\standard\treeDemo.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="app-container">
    <h3 id="14">14.树</h3>
    <h4>用清晰的层级结构展示信息，可展开或折叠。</h4>
    <div class="button-card divide">
      <div class="button-card-button-area" style="background-color: var(--el-bg-color-list);">
        <h4 class="title">结构树</h4>
        <addModelTree :addTreeData = state.addTreeData></addModelTree>
      </div> 
        <div class="button-card-text-area">结构树</div>
    </div>
    <div class="button-card model divide">
      <div class="button-card-button-area" style="background-color: var(--el-bg-color-list);">
        <SceneTree
        :height="555"
          :sceneList="sceneList"
          v-if="sceneList.length > 0"
          :viewPointVisible="true"
        ></SceneTree>
      </div>
      <div class="button-card-text-area">模型树</div>
    </div>

    <div class="button-card">
      <div class="button-card-button-area">
        <h4 class="title">选择模型</h4>
        <modelTree :setAutoHeight="true" :isExpandAll="true" :modelTreeData = state.modelTreeData />
      </div>
      <div class="button-card-text-area">选择模型</div>
    </div>

  </div>
</template>
    <script lang="ts">
export default {
  name: 'treeDemo'
};
</script>
<script setup lang="ts">
import { onMounted, reactive, toRefs } from 'vue';
import addModelTree from '@/views/project/bim/model/components/modelTree.vue';
import modelTree from '@/views/project/components/modelTree/index.vue';
import jsonData from './Data/data.json'
const state = reactive({
  sceneList: [] as any,
  addTreeData : [] as any,
  modelTreeData : []as any
});
const { sceneList } = toRefs(state);
//获取JSON中的数据
state.sceneList = jsonData.sceneList
state.addTreeData = jsonData.addModelTreeData
state.modelTreeData = jsonData.modelTreeData

</script>
<style rel="stylesheet/scss" lang="scss" scoped>
.divide {
  margin-right:20px;
}
.button-card {
  width: calc((100% - 40px)/3);
  border-radius: 4px;
  background: white;
  border: 1px solid var(--el-border-color-lighter);
  display: inline-block;
  margin-bottom: 2%;
  .title {
    font-size: 16px;
    font-weight: bold;
    letter-spacing: 1px;
    color: var(--el-text-color-primary);
    margin: 0 0 20px 0;
  }
}
.button-card-button-area {
  border-bottom: 1px solid var(--el-border-color-lighter);
  padding: 30px 40px 0px 40px;
  height: 690px;
  overflow: auto;
  &::-webkit-scrollbar {
    width: 0px;
    height: 0px;
  }
  &::-webkit-scrollbar-thumb {
    border-radius: 10px;
    background: rgba(0,0,0,0.1);
  }
  &::-webkit-scrollbar-track {
    border-radius: 0;
    background: rgba(0,0,0,0);
  }
}
.model .button-card-button-area {
  padding: 10px 20px;
}
.button-card-text-area {
  padding: 20px 40px;
  font-size: 14px;
  font-weight: 400;
  color: var(--el-text-color-primary);

}
.el-tree {
  height: auto !important;
}

:deep .el-vl__wrapper {
  :first-child{
    height: auto;
  }
}
</style>