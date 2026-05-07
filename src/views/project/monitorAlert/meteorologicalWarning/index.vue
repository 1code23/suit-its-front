<template>
  <div>
    <MyCard title="" class="mgt20">
      <search-bar v-model="queryParams.params" :list="searchConfig" @search="getTableList" @reset="resetSearch"
        class="">
      </search-bar>
      <table-list highlight-current-row :columns="columns" :data="tableData" :loading="loading"
        :tooltip-effect="'light'" stripe />
      <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="pageSizes"
        @pagination="currentChange">
      </Pagination>
    </MyCard>

    <HandleDrawer v-if="drawerVisible" v-model:drawerVisible="drawerVisible" :info="state.info" :type="state.type"
      :id="channelId" @refreshData="getTableList">
    </HandleDrawer>
  </div>
</template>

<script setup lang="ts">
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
import { onMounted, reactive, toRefs, getCurrentInstance, h, ref } from 'vue'
import { FormConfig, FormRef, paginationObject, TaskPageResult, TaskQueryParam } from '@/types';
import { api } from '@/api/api';
import useStore from '@/store';
import { ElMessage, ElMessageBox } from 'element-plus';
import HandleDrawer from './HandleDrawer.vue';
import { useRouter } from 'vue-router';
import { getFormatSeconds } from '@/utils';
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
// console.log(app.dictMap,'公共数据字典');
const state = reactive({
  drawerVisible: false,
  info: {},
  type: 'look', // look: 查看, handle: 处置
  loading: false,
  channelId: null,
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {

    },
    sortRule: ''
  } as TaskQueryParam,
  total: 0,
  pageSizes: [10, 15, 50, 100],
  tableData: [] as any,
  columns: [
    {
      label: '序号',
      // width:60,
      render(scope: any) {
        return h('span', {}, scope.$index + 1)
      }
    },
    {
      label: '发布方',
      prop: 'name'
    },
    {
      label: '影响路段',
      prop: 'structureName',
      render(scope) {
        return scope.row.structureName ? scope.row.structureName + '(' + scope.row.structureStartMileage + '~' + scope.row.structureEndMileage + ')' : ''
      }
    },
    {
      label: '预警类型',
      prop: 'alertType',
      render(scope) {
        // console.log(scope.row.alertCategory,scope.row.alertLevel);
        return scope.row.alertType ? app.dictMap['meteorological_warning_type'].find(item => item.code == scope.row.alertType).name : '';
      }
    },
    {
      label: '预警等级',
      prop: 'alertLevel',//alertLevel
      // render(scope) {
      //   // return h('div', {}, [h('div', { class: ['alarm-level-' + scope.row.alertLevelNo,'alarm-level-box'] }, app.dictMap['meteorological_warning_level'].find(item => item.code.split('_')[1] == scope.row.alertLevelNo).name+'预警')])
      //   // return app.dictMap['meteorological_warning_level'].find(item => item.code == scope.row.alertLevelNo).name+'预警';
      // }
    },
    // {
    //   label: '预警推送时间',
    //   prop: 'startTime',
    //   viewFilter: 'time|YYYY-MM-DD HH:MM:ss'
    // },
    {
      label: '预警开始时间',
      prop: 'startDate',
      viewFilter: 'time|YYYY-MM-DD HH:MM:ss'
    },
    {
      label: '预警结束时间',
      prop: 'endDate',
      viewFilter: 'time|YYYY-MM-DD HH:MM:ss'
    },
    {
      label: '预警持续时长',
      prop: 'duration',
      render(scope) {
        return getFormatSeconds(scope.row.startDate, scope.row.endDate)
      }
    },
    {
      label: '预警处置状态',
      prop: 'dealStatus',
      render(scope) {
        return scope.row.dealStatus ? app.dictMap['processing_state'].find(item => item.code == scope.row.dealStatus).name : ''
      }
    },
    {
      label: '处置方式',
      prop: 'dealType', //
      render(scope) {
        return scope.row.dealType ? app.dictMap['alert_deal_type'].find(item => item.code == scope.row.dealType).name : '';
      }
    },
    {
      label: '操作',
      render(scope) {
        return h('div', {}, [
          h('span', { onClick: () => viewTask(scope.row), class: 'm-op-btn' }, '查看'),
          scope.row.dealStatus != 'processed' ?
          [h('span', {}, ' | '),
          h('span', { onClick: () => handleTask(scope.row), class: 'm-op-btn' }, '处置')]:null
        ]);
      }
    }
  ] as TableColumnCtx,
  topSearchConfig: [
    {
      // labelWidth: 65,
      width: '300',
      label: '',
      tag: 'el-date-picker',
      prop: 'datetRange',
      placeholder: '请选择时间范围',
      // valueFormat: 'yyyy-MM-dd',
      type: 'datetimerange',
      rangeSeparator: '至',
      startPlaceholder: '开始时间',
      endPlaceholder: '结束时间',
      size: '3em',
    }
  ] as FormConfig,
  searchConfig: [
    {
      tag: 's-select',
      prop: 'alertType',
      placeholder: '请选择气象预警类型',
      width: '200px',
      maxlength: '255',
      clearable: true,
      options: app.dictMap['meteorological_warning_type'].map((i: any) => ({ label: i.name, value: i.code })),
    },
    {
      tag: 's-select',
      prop: 'alertLevelNo',
      placeholder: '请选择气象预警等级',
      width: '200px',
      maxlength: '255',
      clearable: true,
      options: app.dictMap['meteorological_warning_level'].map((i: any) => ({ label: i.name, value: i.code })),
    },
    // {
    //   tag: 's-select',
    //   prop: 'indexName',
    //   placeholder: '请选择气象站指标',
    //   width:'200px',
    //   maxlength: '255',
    //   clearable: true,
    //   options:[],
    // },
    {
      tag: 's-select',
      prop: 'dealStatus',
      placeholder: '请选择处置状态',
      width: '200px',
      maxlength: '255',
      clearable: true,
      options: app.dictMap['processing_state'].map((i: any) => ({ label: i.name, value: i.code })),
    },
    {
      tag: 's-select',
      prop: 'dealType',
      placeholder: '请选择处置方式',
      width: '200px',
      maxlength: '255',
      clearable: true,
      options: app.dictMap['alert_deal_type'].map((i: any) => ({ label: i.name, value: i.code })),
    },
  ] as FormConfig
})
const {
  drawerVisible,
  loading,
  queryParams,
  total,
  channelId,
  pageSizes,
  // EvaluationList,
  tableData,
  columns,
  topSearchConfig,
  searchConfig,
} = toRefs(state)


// 初始化
onMounted(() => {
  // 模拟分页 拟删除
  // state.total = 3;
  getTableList()
})

// 分页方法
function currentChange(val: paginationObject) {
  state.queryParams.currPage = val.page;
  state.queryParams.pageSize = val.limit;
  getTableList();
}

// 查询接口
async function getTableList() {
  state.loading = true;
  state.queryParams.params.projectId = app.projectId;
  state.queryParams.params.sourceType = "channel:future_weather";//来源类型
  const api = await proxy.$api();
  const res = await api.api.opAlertRest.list.request(state.queryParams);
  if (res && res.success) {
    state.tableData = res.result.list;
    state.total = res.result.total;
    state.loading = false
  } else {
    state.loading = false
    if (res) ElMessage.error(res.message);
  }
}
// 查询
function search() {
  // const startEndDate = state.queryParams.params.startEndDate;
  // if (startEndDate) {
  //   state.queryParams.params.startTime = startEndDate[0];
  //   state.queryParams.params.endTime = startEndDate[1];
  // } else {
  //   state.queryParams.params.startTime = '';
  //   state.queryParams.params.endTime = '';
  // }
  getTableList();
}
// 重置
function resetSearch() {
  state.queryParams = {
    currPage: 1,
    pageSize: 10,
    params: {

    }
  }
  getTableList();
}

//查看
function viewTask(row) {
  state.type = 'look';
  state.info = row;
  state.drawerVisible = true;
  state.channelId = row.channelId;
}

//处置
function handleTask(row) {
  state.type = 'handle';
  state.info = row;
  state.drawerVisible = true;
  state.channelId = row.channelId;
}

</script>

<style scoped lang="scss">
.mgt20 {
  margin-top: 20px;
}

.between {
  justify-content: space-between;
}

.app-container {
  :deep(.mxCard) {
    height: 100% !important;
  }

  .dev-alarm-container {
    :deep(.el-card__body) {
      display: flex;
      justify-content: space-between;
      padding: 8px 30px 0px 30px !important;
    }

    :deep(.table) {
      margin-bottom: 0px;
      margin-top: 8px;
    }
  }
}

:deep(.m-card-tabs) {
  .el-tabs__header {
    margin: 0;
  }

  .el-tabs__header .el-tabs__nav-wrap .el-tabs__item {
    width: auto;
  }

  .el-tabs__nav-wrap::after {
    display: none;
  }

  .el-tabs__active-bar {
    bottom: 7px;
  }
}

::v-deep .el-table .m-op-btn {
  color: var(--el-color-primary);
  cursor: pointer;
}

::v-deep .el-table .current-row .m-op-btn {
  color: #fff;
}
</style>
