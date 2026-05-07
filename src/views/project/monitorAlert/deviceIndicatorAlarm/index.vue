<template>
  <div class="device-indicator-alarm app-container">
    <MyCard title="设备指标报警" class="dev-alarm-container">
      <search-bar v-model="queryParams.params" :list="topSearchConfig" @search="searchAll" @reset="resetSearch"
                  class="">
        <template #right>
          <div>
            <el-button type="primary" class="btn" @click="queryByTime('week')">本周</el-button>
            <el-button type="primary" class="btn" @click="queryByTime('month')">本月</el-button>
          </div>
        </template>
      </search-bar>
    </MyCard>
    <div class="flex between mgt20">
      <MyCard title="报警统计" v-loading="loading" style="height: 392px; width: calc(50% - 10px);">
        <div class="flex between">
          <pie-chart width="50%" v-if="state.alarmOptions.series[0].data.length" :id="'alarmLevel'"
                     :options="alarmOptions"></pie-chart>
          <pie-chart width="50%" v-if="state.handleOptions.series[0].data.length" :id="'handle'"
                     :options="handleOptions"></pie-chart>
          <img v-if="!state.alarmOptions.series[0].data.length && !state.handleOptions.series[0].data.length"
               src="../../../../assets/6498.png" alt="" srcset="">
        </div>
      </MyCard>

      <MyCard title="Top5排名" style="height: 392px; width: calc(50% - 10px)">
        <table-list :columns="topRankColumns" :data="rankingList" :loading="loading" :tooltip-effect="'light'" stripe />
      </MyCard>
    </div>
    <MyCard title="" class="mgt20">
      <search-bar v-model="queryParams.params" :list="searchConfig" @search="search" @reset="resetSearch" class="">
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
import PieChart from "@/views/dashboard/components/Chart/PieChart.vue";
import HandleDrawer from './components/HandleDrawer.vue';
// import HandleDrawer from './components/HandleDrawer copy.vue';
import { useRouter } from 'vue-router';
import { request } from "@/api/mods/channelAlertRest/countAlertByDeviceType";
import { sessionStorage } from "@/utils/storage";
import { getCurrentDate } from "@/utils/date"
import moment from 'moment';
import { getFormatSeconds, listToTree } from '@/utils';
const { app } = useStore();

const { proxy }: any = getCurrentInstance();
// console.log(app.dictMap,'公共数据字典');
const propsTree = {
  label: 'name',
  children: 'children',
  isLeaf: 'leaf',
  value: 'id'
};
let deviceArrayList = reactive([]);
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
  } as any,
  // } as TaskQueryParam,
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
      label: '报警设备',
      prop: 'deviceName'
    },
    // {
    //   label: '设备类型',
    //   prop: 'deviceTypeId',
    //   render(scope) {
    //     const device = deviceArrayList.find((item:any) => item.id === scope.row.deviceTypeId)
    //     return device ? device['name']:''
    //   }
    // },
    {
      label: '报警指标',
      prop: 'indexName' //channelName
    },
    {
      label: '报警等级',
      prop: 'alertLevelNo',
      render(scope) {
        return h('div', {}, [h('div', { class: ['alarm-level-' + scope.row.alertLevelNo, 'alarm-level-box'] }, scope.row.alertLevel ? scope.row.alertLevel : '')])
        // return h('div', {}, [h('div', { class: ['alarm-level-' + scope.row.alertLevelNo, 'alarm-level-box'] }, app.dictMap['device_alarm_level'].find(item => item.code.split('_')[1] == scope.row.alertLevelNo).name + '报警')])
        // return app.dictMap['device_operation_alarm_level'].find(item => item.code == scope.row.alertLevelNo).name+'报警';
      }
    },
    {
      label: '报警开始时间',
      prop: 'startDate',
      viewFilter: 'time|YYYY-MM-DD HH:MM:ss'
    },
    {
      label: '报警结束时间',
      prop: 'endDate',
      viewFilter: 'time|YYYY-MM-DD HH:MM:ss'
    },
    {
      label: '报警持续时长',
      prop: 'duration',
      render(scope) {
        return getFormatSeconds(scope.row.startDate, scope.row.endDate)
      }
    },
    {
      label: '报警处置状态',
      prop: 'dealStatus',
      render(scope) {
        const dictDetail = app.dictMap['processing_state'].find(item => item.code.trim() === scope.row.dealStatus)
        const name = scope.row.dealStatus && dictDetail ? dictDetail.name : '--'
        return name
      }
    },
    {
      label: '报警是否属实',
      prop: 'alert',
      render(scope) {
        if (scope.row.alert) {
          return '是'
        } else {
          return '否'
        }
      }
    },
    {
      label: '处置方式',
      prop: 'dealType', //
      render(scope) {
        if (!scope.row.dealType) return '--';
        const dealType = app.dictMap['alert_deal_type'].find(item => item.code == scope.row.dealType);
        return dealType ? dealType.name : '--';
      }
    },
    {
      label: '操作',
      render(scope) {
        const actions = [
          h('span', { onClick: () => viewTask(scope.row), class: 'm-op-btn' }, '查看'),
          // 根据 dealStatus 判断是否展示 处置按钮和 |
          scope.row.dealStatus != 'processed' ? [
            h('span', {}, ' | '),
            h('span', { onClick: () => handleTask(scope.row), class: 'm-op-btn' }, '处置')
          ] : null
        ];
        return h('div', {}, actions);
      }
    }
  ] as TableColumnCtx,
  topSearchConfig: [
    {
      labelWidth: 65,
      label: '',
      tag: 'el-date-picker',
      prop: 'datetRange',
      placeholder: '请选择时间范围',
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
      prop: 'alertLevelNo',
      placeholder: '请选择报警等级',
      width: '200px',
      maxlength: '255',
      clearable: true,
      options: app.dictMap['threshold_alarm_level'].map((i: any) => ({ label: i.name, value: i.code })),
    },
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
      tag: 'el-tree-select',
      prop: 'deviceTypeId',//传给后端的字段 deviceTypeId  deviceTypeName
      placeholder: '请选择设备类型',
      data: [],//树形结构数据
      props: propsTree,
      checkStrictly: true,
      clearable: true
    },
  ] as FormConfig,
  topRankColumns: [
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index + 1)
      }
    },
    {
      label: '设备名称',
      prop: 'name'
    },
    {
      label: '报警次数',
      prop: 'alertCount'
    },
  ],
  alarmOptions: {
    title: {
      // text: '100%',
      left: 'center',
      top: '42%',
      textStyle: {
        color: 'rgba(38,38,38, 1)',
        fontSize: 14,
        fontWeight: 'normal'
      },
      // subtext: '总指标',
      subtextStyle: {
        color: 'rgba(38,38,38, 1)',
        fontSize: 14
      }
    },
    tooltip: {
      trigger: 'item'
    },
    legend: {
      bottom: '1%',
      left: 'center'
    },
    series: [
      {
        type: 'pie',
        // radius: ['60%', '80%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 2,
          borderColor: '#fff',
          borderWidth: 2,
          // color: function (params: any) {
          //   //自定义颜色
          //   const colorList = ['#ffea65', '#ffaf68', '#ff6b6b'];
          //   return colorList[params.dataIndex];
          // }
        },
        label: {
          show: false,
          position: 'center'
        },
        emphasis: {
          label: {
            show: false,
            fontSize: 40,
            fontWeight: 'bold'
          }
        },
        labelLine: {
          show: false
        },
        data: [
          // { value: 80, name: '一级报警' },
          // { value: 14, name: '二级报警' },
          // { value: 6, name: '三级报警' }
        ]
      }
    ]
  },
  handleOptions: {
    color: ['#61b5ff', '#b9dfff', '#0b5fa9'],
    tooltip: {
      trigger: 'item',
      axisPointer: {
        type: "cross",
      },
      triggerOn: "mousemove",
      confine: false,
      position: function (point) {
        // 自定义 tooltip 的位置
        return { top: point[1], left: point[0] };
      }
    },
    legend: {
      bottom: '1%',
      left: 'center'
    },
    series: [
      {
        type: 'pie',
        radius: '80%',
        center: ['40%', '50%'],
        avoidLabelOverlap: false,
        label: {
          show: false,
          position: 'center'
        },
        labelLine: {
          show: false
        },
        selectedMode: 'single',
        selectedOffset: 5,
        itemStyle: {
          borderColor: '#ffffff',
          borderWidth: 3,
        },
        data: [] as Array<any>
        // { name: '已处理', value: 60},
        // { name: '未处理', value: 36},
        // { name: '已消警', value: 4}]
      }
    ]
  },
  rankingList: []
})
const {
  rankingList,
  drawerVisible,
  loading,
  channelId,
  queryParams,
  total,
  pageSizes,
  tableData,
  columns,
  topSearchConfig,
  searchConfig,
  topRankColumns,
  alarmOptions,
  handleOptions,
} = toRefs(state)

// 初始化
onMounted(async () => {
  await getDeviceList()
  init()
  getTableList()//列表
})
async function getDeviceList() {
  state.loading = true;
  const api = await proxy.$api();
  const res = await api.api.deviceTypeRest.list.request({
    currPage: 1,
    pageSize: 1000,
    params: {}
  });
  if (res.result) {
    const flatData = res.result.list.map((i: any) => ({
      ...i,
      pid: i.parentId,
      label: i.name,
      value: i.id + '-' + i.name
    }));
    deviceArrayList = flatData
    searchConfig.value[2].data = listToTree(flatData);
  }
  state.loading = false;
}
// 分页方法
function currentChange(val: paginationObject) {
  state.queryParams.currPage = val.page;
  state.queryParams.pageSize = val.limit;
  getTableList();
}

// 查询接口
async function getTableList() {
  const { datetRange } = state.queryParams.params
  state.loading = true;
  state.queryParams.params.projectId = app.projectId;
  // state.queryParams.params.sourceType = "channel:fault";
  state.queryParams.params.startDate = datetRange ? moment(datetRange[0]).format('YYYY-MM-DD HH:mm:ss') : undefined;
  state.queryParams.params.endDate = datetRange ? moment(datetRange[1]).format('YYYY-MM-DD HH:mm:ss') : undefined;
  // state.queryParams.params.sourceTypeCode = 'channel'
  state.queryParams.params.sourceType = 'channel'
  state.queryParams.params.alertCategory = 'now'
  state.queryParams.params.exclSourceTypes = ['channel:fault','channel:BDS','channel:BP','channel:QXZ']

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
function searchAll() {
  state.queryParams.currPage = 1;
  init()
  getTableList();//列表
}
// 查询表格
function search() {
  state.queryParams.currPage = 1;
  getTableList();
}
// 重置
function resetSearch() {
  state.queryParams = {
    currPage: 1,
    pageSize: 10,
    params: {}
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

function queryByTime(type) {
  const { start, end } = getCurrentDate(type === 'month' ? 1 : 0)
  state.queryParams.params.datetRange = [start, end] as Array<any>
}

function msToTime(milliseconds) {
  var hours = Math.floor(milliseconds / 3600000);
  var minutes = Math.floor((milliseconds % 3600000) / 60000);
  var seconds = Math.floor(((milliseconds % 3600000) % 60000) / 1000);
  return hours + ":" + (minutes < 10 ? "0" + minutes : minutes) + ":" + (seconds < 10 ? "0" + seconds : seconds);
}
const init = () => {
  getEarlyWarningStatistics()//// 预警统计
  getAlarmStatistics()//预警统计
  getRankingList()//top5排名
}
// 预警统计
const getEarlyWarningStatistics = async () => {
  const api = await proxy.$api();
  const { datetRange } = state.queryParams.params
  const res = await api.api.opAlertRest.countAlertByDeviceType.request({
    // params: {
    // sourceType : "channel:fault",
    exclSourceTypes: ['channel:fault','channel:BDS','channel:BP','channel:QXZ'],
    sourceType: 'channel',
    alertCategory: 'now',
    startDate: datetRange ? moment(datetRange[0]).format('YYYY-MM-DD HH:mm:ss') : undefined,
    endDate: datetRange ? moment(datetRange[1]).format('YYYY-MM-DD HH:mm:ss') : undefined,
    projectId: sessionStorage.get('project').id || undefined
    // }
  })
  if (res && res.success) {
    if (res.result && res.result.length > 0) {
      state.alarmOptions.series[0].data = res.result.map(item => ({ name: item.deviceTypeName, value: item.alertCount }))
    } else {
      state.alarmOptions.series[0].data = []
    }
  } else {
    if (res) ElMessage.error(res.message);
  }
}
// 预警统计
const getAlarmStatistics = async () => {
  const api = await proxy.$api();
  const { datetRange } = state.queryParams.params
  const res = await api.api.opAlertRest.countAlertStatus.request({
    currPage: 1,
    pageSize: 999999,
    // sourceType : "channel:fault",
    // params: {
    // sourceTypeCode:'channel',
    exclSourceTypes: ['channel:fault','channel:BDS','channel:BP','channel:QXZ'],
    sourceType: 'channel',
    alertCategory: 'now',
    startDate: datetRange ? moment(datetRange[0]).format('YYYY-MM-DD HH:mm:ss') : undefined,
    endDate: datetRange ? moment(datetRange[1]).format('YYYY-MM-DD HH:mm:ss') : undefined,
    projectId: sessionStorage.get('project').id || undefined
    // }
  })
  if (res && res.success) {
    if (res.result) {
      const { processedCount, unprocessedCount } = res.result
      state.handleOptions.series[0].data = [
        { name: '已处理', value: processedCount },
        { name: '未处理', value: unprocessedCount }
      ]
    } else {
      state.handleOptions.series[0].data = []
    }
  } else {
    if (res) ElMessage.error(res.message);
  }
}
// top5 排名
const getRankingList = async () => {
  const api = await proxy.$api();
  const { datetRange } = state.queryParams.params
  const res = await api.api.opAlertRest.countAlertDeviceTop.request({
    // params: {
    startDate: datetRange ? moment(datetRange[0]).format('YYYY-MM-DD HH:mm:ss') : undefined,
    endDate: datetRange ? moment(datetRange[1]).format('YYYY-MM-DD HH:mm:ss') : undefined,
    projectId: sessionStorage.get('project').id || undefined,
    sourceType: 'channel',
    alertCategory: 'now',
    exclSourceTypes: ['channel:fault','channel:BDS','channel:BP','channel:QXZ'],
    // }
  })
  if (res && res.success) {
    state.rankingList = res.result.map(item => ({ ...item, name: item.deviceName, count: item.channelAlertCount }))
  } else {
    state.loading = false
    if (res) ElMessage.error(res.message);
  }
}
</script>

<style scoped lang="scss">
.device-indicator-alarm {
  .mgt20 {
    margin-top: 20px;
  }

  .between {
    justify-content: space-between;
  }

  &.app-container {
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
}

::v-deep .el-table .m-op-btn {
  color: var(--el-color-primary);
  cursor: pointer;
}

::v-deep .el-table .current-row .m-op-btn {
  color: #fff;
}
</style>
<style>
.alarm-level-1 {
  background-color: #FF0000;
}

.alarm-level-2 {
  background: #ffb94f;
}

.alarm-level-3 {
  background-color: #edca94;
}

.alarm-level-5 {
  background-color: #00FFFF;
}

.alarm-level-6 {
  background-color: #0000FF;
}

.alarm-level-7 {
  background-color: #800080;
}

.alarm-level-box {
  color: #fff;
  border-radius: 2px;
  width: 60px;
  height: 18px;
  font-size: 12px;
  font-weight: 400;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
