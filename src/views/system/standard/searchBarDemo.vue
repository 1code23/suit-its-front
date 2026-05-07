<template>
  <div class="app-container">
    <h3 id="7">7.多项目搜索框</h3>
    <div class="button-card">
      <div class="button-card-button-area">
        <search-bar
          v-model="queryParams.params"
          :list="searchConfig"
          @search="search"
          @reset="resetSearch"
        />
      </div>
      <div class="button-card-text-area">
        带有输入以及下拉选择搜索的多项目搜索框
      </div>
    </div>
  </div>
</template>
<script lang="ts">
export default {
  name: 'searchBarDemo'
};
</script>
<script setup lang="ts">
import { onMounted, reactive, toRefs } from 'vue';
import useStore from '@/store';
import { ElMessage } from 'element-plus';
const { app } = useStore();
const state = reactive({
  value: '',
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
  searchConfig: [
    {
      tag: 'el-input',
      prop: 'name',
      placeholder: '角色名称',
      maxlength: '30',
      clearable: true
    },
    {
      tag: 'el-input',
      prop: 'code',
      placeholder: '角色编码',
      maxlength: '30',
      clearable: true
    },
    {
      tag: 's-select',
      prop: 'roleType',
      placeholder: '角色类型',
    }
  ] as any,
  // 查询参数
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {
      name: '',
      code: '',
      roleType: ''
    }
  } as any
});
const { queryParams, searchConfig, options, value } = toRefs(state);
function search() {
  ElMessage.success('查询成功');
}
function resetSearch() {
  state.queryParams = {
    currPage: 1,
    pageSize: 10,
    params: {
      name: '',
      code: '',
      roleType: ''
    }
  };
  search();
}
onMounted(() => {});
</script>
<style rel="stylesheet/scss" lang="scss" scoped>
.button-card {
  width: 100%;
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
// 查询按钮图标错乱修正
:deep .searchBarWrapper > .flex:last-child > div {
  .el-button:first-child {
    span:before {
      content: '';
      display: block;
      width: 15px;
      height: 15px;
      background: url('@/assets/img/searchBar/search.png');
      background-size: cover;
      margin-right: 6px;
    }
  }
}



</style>