<template>
  <div class="link_Device">
    <!-- 搜索 空间、设备类型(设备大类、小类)、设备名称 -->
    <search-bar v-model="queryParams.params" :list="searchConfig" @search="getDeviceList" @reset="resetSearch">
    </search-bar>
    <!-- 设备列表【默认为空，搜索之后才显示设备】 -->
    <table-list
      highlight-current-row
      :columns="columns"
      :data="deviceList"
      :loading="loading"
      :tooltip-effect="'light'"
      @selection-change="selectionChange"
      stripe>
    </table-list>
    <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="[10, 20]" @pagination="currentChange"></Pagination>
  </div>
</template>
<script lang="ts">
export default {
  name: 'Device'
}
</script>
<script setup lang="ts">
import { getCurrentInstance, h, onMounted, ref, inject } from 'vue';
import {FormConfig, paginationObject, ProjectDevicePageResult, ProjectDeviceQueryParam, ProjectItem} from '@/types';
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
import useStore from '@/store';
import { ElMessage } from 'element-plus';
import { api } from '@/api/api';
import { treeListUtil } from '@/utils';
const { proxy }: any = getCurrentInstance()
const { app } = useStore();

const getSearchForm = inject('getSearchForm') as any

  onMounted(() => {
    getDeviceTypeList();
    getDeviceList();
  })

  const total = ref<number>(0)
  const queryParams = ref<ProjectDeviceQueryParam>({
    currPage: 1,
    pageSize: 10,
    params: {
      projectId: undefined,
      structureId: undefined,
      deviceTypeId: undefined,
      deviceParentTypeId: undefined,
      name: '',
    }
  })
  const props = {
    label: 'name',
    children: 'children',
    isLeaf: 'leaf',
    value: 'id'
  }
  let searchConfig = ref<FormConfig>([{
      tag: 'el-tree-select',
      prop: 'structureId',
      placeholder: '请选择空间',
      lazy: true,
      props: props,
      load: loadNode,
      checkStrictly: true,
      clearable: true
    },{
      tag: 'el-tree-select',
      prop: 'deviceTypeId',
      placeholder: '请选择设备类型',
      data: [],
      props: props,
      checkStrictly: true,
      clearable: true
    },{
      tag: 'el-input',
      prop: 'name',
      placeholder: '设备名称',
      maxlength: '255',
      clearable: true
    }])



  let loading = ref<boolean>(false)
  let deviceList = ref<ProjectDevicePageResult>([])
  const columns = [{
      type: "selection",
      width: '50px',
      showOverflowTooltip: false
    },{
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },{
      label: '设备名称',
      prop: 'name'
    },{
      label: '设备编码',
      prop: 'code'
    },{
      label: '设备大类',
      prop: 'deviceParentType'
    },{
      label: '设备小类',
      prop: 'deviceType'
    }] as TableColumnCtx

  // 分页
  function currentChange(val: paginationObject) {
    queryParams.value.currPage = val.page;
    queryParams.value.pageSize = val.limit;
    getDeviceList();
  }

  // 获取设备列表
  async function getDeviceList() {
    // queryParams.value.params.projectId = app.projectId;
    // if(!queryParams.value.params.deviceParentTypeId && !queryParams.value.params.deviceTypeId
    //   && !queryParams.value.params.name && !queryParams.value.params.structureId) {
    //   deviceList.value = [];
    //   return
    // }
    // let queryP = { ...JSON.parse(JSON.stringify(queryParams.value)) };
    // // 区分是设备大类还是设备小类
    // if(queryParams.value.params.deviceTypeId) {
    //   // 获取当前设备类型
    //   const deviceType = deviceTypeMap[queryParams.value.params.deviceTypeId];
    //   // 有parentId的为设备小类，没有的是大类
    //   if(!deviceType.parentId) {
    //     queryP.params.deviceParentTypeId = queryParams.value.params.deviceTypeId;
    //     queryP.params.deviceTypeId = undefined;
    //   } else {
    //     queryP.params.deviceParentTypeId = undefined;
    //   }
    // }
    const queryP = getSearchForm()?.params || {}
    const { currPage, pageSize, params: { deviceTypeId, name } } = queryParams.value
    loading.value = true;
    const api = await proxy.$api();
    const res = await api.api.trafficDeviceRest.list.request({
    // const res = await api.api.deviceRest.list.request({
      currPage,
      pageSize,
      params: {
        projectId: queryP.projectId,
        // structureId: queryP.structureId,
        structureId: queryParams.value?.params?.structureId||null,
        monitor: true,
        deviceTypeId,
        name
      }
    });
    if(res && res.success) {
      deviceList.value = res.result.list;
      total.value = res.result.total
      loading.value = false;
    } else{
      loading.value = false;
      if(res) ElMessage.error(res.message);
    }
  }


  // 获取项目树
  let projectList = ref<ProjectItem[]>([])
  async function singleTreeData() {
    const api = await proxy.$api();
    const res = await api.api.projectRest.singleTreeData.request({projectId: app.projectId, type: 'Project'});
    if(res && res.success) {
      projectList.value = res.result.map((item: ProjectItem) => {
        return {
          ...item,
          disabled: true
        }
      });
    }
  }

  // 树懒加载的方法
  async function loadNode(node: any, resolve: any) {
    // if(node.level === 0) {
    //   await singleTreeData();
    //   // 当前项目的节点
    //   resolve(projectList.value.filter((item: ProjectItem) => item.treeLevel === 1))
    // } else {
      // 子项目节点 + structure节点
      let list = projectList.value.filter((item: ProjectItem) => item.treeLevel === node.level + 1)
      const projectId = node.data.projectId ? node.data.projectId : node.data.id;
      const id = node.data.projectId ? node.data.id : undefined;
      list = list.concat(await getTreeData(projectId, id))
      return resolve(list)
    // }
  }

  // 获取空间树数据
  async function getTreeData(projectId: number, id?: number) {
    let queryForm = {type: 'structure', projectId} as api.TreeCondition;
    id ? queryForm.id = id : 0;
    const api = await proxy.$api();
    const res = await api.api.structureRest.treeData.request(queryForm);
    if(res && res.success) {
      return res.result.map((item: { entity: any; parent: any; type: any; }) => ({
        ...item.entity,
        parent: item.parent,
        type: item.type,
        facility: Boolean(item.entity.facility)
      }));
    } else {
      if(res) ElMessage.error(res.message);
      return [];
    }
  }

  // 获取当前表格中选中的数据
  let currSelection = ref<ProjectDevicePageResult>([]);
  function selectionChange(newSelection: any[]) {
    currSelection.value = newSelection;
  }


  // 获取设备类型
  let deviceTypeMap = {} as Record<number, any>
  async function getDeviceTypeList() {
    const api = await proxy.$api();
    const res = await api.api.deviceTypeRest.list.request({currPage: 1, pageSize: 999, params: {projectId: app.projectId}});
    if(res && res.success) {
      deviceTypeMap = {}
      res.result.list.forEach((item: any) => {
        deviceTypeMap[item.id] = item;
      })
      searchConfig.value[1].data = treeListUtil(res.result.list);
    } else {
      ElMessage.error(res.message);
    }
  }

  function resetSearch() {
    deviceList.value = [];
  }

  function getLinkList() {
    return currSelection.value
  }

  defineExpose({
    getLinkList
  })
</script>
<style lang="scss" scoped>
// 调整多选框的位置
:deep(.el-table--border .el-table__inner-wrapper) {
  tr td:first-child .cell, tr:first-child th:first-child .cell {
    padding: 0 12px 0 25px !important;
  }
}

:deep(.searchBarWrapper > .flex:last-child > div .el-button:first-child span:before) {
  background: none;
}
</style>
