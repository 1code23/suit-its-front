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
    <h3 id="13">13.分页</h3>
    <!-- <h4>按钮尺寸一般为80*32px,高度固定,长度可根据页面情况适当调整。</h4> -->

    <div class="button-card divide">
      <div class="button-card-button-area">
        <Pagination
          :total="70"
          :limit="10"
          :page= "currentPage"
          :pageSizes="[10,15,20]"
          :layout="'prev, pager, next, sizes'"
          @pagination="currentChange1"
        ></Pagination>
        <div style="clear: both;"></div>
      </div>
      <div class="button-card-text-area">
        常规样式
      </div>
    </div>

    <div class="button-card">
      <div class="button-card-button-area">
        <Pagination
          :total="200"
          :limit="10"
          :page= "currentPage2"
          :pageSizes="[10,15,20]"
          @pagination="currentChange2"
        ></Pagination>
        <div style="clear: both;"></div>
      </div>
      <div class="button-card-text-area">
        长版样式
      </div>
    </div>
  
    <div class="button-card">
      <div class="button-card-button-area">
        <div class="simplePagination">
          <el-icon @click ="currentPage3 >1 ? currentPage3-- :currentPage3" size="small" style="cursor: pointer;" :style="{color:currentPage3 ===1 ?'#a8abb2':'black'}"><ArrowLeft /></el-icon>
          <div>{{ currentPage3 }}</div>
          <span>/</span>
          <span>99</span>
          <el-icon @click ="currentPage3<99?currentPage3++:currentPage3" size="small" style="margin-left: 12px; cursor: pointer;" :style="{color:currentPage3 ===99 ?'#a8abb2':'black'}" ><ArrowRight /></el-icon>
        </div>
      </div>
      <div class="button-card-text-area">
        简洁样式
      </div>
    </div>
  </div>
</template>
<script lang="ts">
export default {
  name: "paginationDemo",
  components: { ArrowRight }
};
</script>
<script setup lang="ts">
import {ref,reactive,toRefs} from 'vue'
import { ArrowRight, CirclePlus} from '@element-plus/icons-vue'
const state = reactive({
  value : true,
  currentPage : 1,
  currentPage2 : 1,
  currentPage3 : 1,
  color1 : ''
})
const {value,currentPage,currentPage2,currentPage3} = toRefs(state)

  function currentChange1(val: any) {
    currentPage.value = val.page;
  }
  function currentChange2(val: any) {
    currentPage2.value = val.page;
  }
</script>
<style rel="stylesheet/scss" lang="scss" scoped>
.button-card {
  width: calc((100% - 20px)/2);
  border-radius: 4px;
  background: white;
  border: 1px solid var(--el-border-color-lighter);
  display: inline-block;
  overflow: hidden !important;
  margin-bottom: 2%;
}

.button-card-button-area {
  border-bottom: 1px solid var(--el-border-color-lighter);
  padding:30px 40px;
}
.button-card-text-area {
  padding: 20px 40px;
  font-size: 14px;
}
.pagination-container{
  width: 100%;
  padding: 0;
}
.divide{
  margin-right: 20px;
}
// 简单分页样式
.simplePagination{
  display: flex;
  align-items: center;
  height: 32px;
  margin-left: 20px;
  font-size: 14px;
  div{
    width: 32px;
    height: 32px;
    margin-left: 12px;
    text-align: center;
    line-height: 32px;
    background-color: var(--el-color-primary);
    border-radius: 2px;
    font-size: 14px;
    font-weight: 700;
    color: var(--el-text-color-base);
  }
  span{
    margin-left: 5px;
  }
}
:deep .el-pagination{
  justify-content: flex-start;
}
</style>