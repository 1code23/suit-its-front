<template>
  <div class="app-container">
    <MyCard title="视频报警" class="mgt20">
      <search-bar v-model="queryParams.params" :list="searchConfig" @search="getTableList" @reset="resetSearch"
        class="">
      </search-bar>
      <table-list highlight-current-row :columns="columns" :data="tableData" :loading="loading"
        :tooltip-effect="'light'" stripe />
      <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="pageSizes"
        @pagination="currentChange">
      </Pagination>
    </MyCard>

    <HandleDrawer v-if='drawerVisible' v-model:drawerVisible="drawerVisible" :info="state.info" :type="state.type"
      :id="channelId" @refreshData="getTableList">
    </HandleDrawer>
    <div class="picture-video">
      <el-dialog v-model="state.lookImgVideoVisible" :title="state.lookType == 1 ? '查看图片' : '查看视频'" width="600">
        <el-image v-if="state.lookType == 1 && state.imageUrl" style="width: 228px; height: 200px;padding-bottom: 20px"
          :src="app.fileUrl + 'img/' + state.imageUrl" :zoom-rate="1.2" :max-scale="7" :min-scale="0.2"
          :preview-src-list="[app.fileUrl + 'img/' + state.imageUrl]" :initial-index="4" fit="cover" />
        <video v-if="state.lookType == 2 && state.videoUrl" controls width="228px;" height="200px" style="padding-bottom: 20px">
          <source :src="app.fileUrl + 'img/' + state.videoUrl" type="video/mp4" />
          您的浏览器不支持视频标签。
        </video>
        <div v-if="((state.lookType == 1 && !state.imageUrl) || (state.lookType == 2 && !state.videoUrl))">
          <img src="../../../../assets/6498.png" alt="" style="width:100%; height: 100%">
        </div>
      </el-dialog>
    </div>

  </div>
</template>

<script setup lang="ts">
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
import { onMounted, reactive, toRefs, getCurrentInstance, h, ref } from 'vue';
import {
  FormConfig,
  FormRef,
  paginationObject,
  TaskPageResult,
  TaskQueryParam
} from '@/types';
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
  lookImgVideoVisible: false, //查看图片视频
  lookType: 1, //1:图片 2:视频
  imageUrl: '',
  videoUrl: '',
  info: {},
  type: 'look', // look: 查看, handle: 处置
  loading: false,
  channelId: null,
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {},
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
        return h('span', {}, scope.$index + 1);
      }
    },
    {
      label: '报警类型',
      prop: 'alertType',
      render(scope) {
        return app.dictMap['video_alarm_type'].find(
          item => item.code == scope.row.alertType
        )?.name;
      }
    },
    {
      label: '所在位置',
      prop: 'alertLevelNo1',
      width: '260px',
      render(scope) {
        // return scope.row.structureName + scope.row.structureName;
        return scope.row.structureName;
      }
    },
    {
      label: '现场图片',
      prop: 'alertLevelNo',
      render(scope) {
        return h('div', { onClick: () => lookUrlBtn(scope.row, 1), class: 'm-op-btn' }, '查看');
      }
    },
    {
      label: '现场视频',
      prop: 'alertLevelNo',
      render(scope) {
        return h('div', { onClick: () => lookUrlBtn(scope.row, 2), class: 'm-op-btn' }, '查看');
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
        return scope.row.dealStatus
          ? app.dictMap['processing_state'].find(
            item => item.code == scope.row.dealStatus
          ).name
          : '--';
      }
    },
    {
      label: '报警是否属实',
      prop: 'alert',
      render(scope) {
        if (scope.row.alert) {
          return '是';
        } else if (scope.row.alert === undefined) {
          return '--';
        } else {
          return '否';
        }
      }
    },
    {
      label: '处置方式',
      prop: 'dealType', //
      render(scope) {
        return scope.row.dealType
          ? app.dictMap['alert_deal_type'].find(
            item => item.code == scope.row.dealType
          ).name
          : '--';
      }
    },
    {
      label: '操作',
      render(scope) {
        return h('div', {}, [
          h(
            'span',
            { onClick: () => viewTask(scope.row), class: 'm-op-btn' },
            '查看'
          ),
          scope.row.dealStatus != 'processed' ?
          [h('span', {}, ' | '),
          h(
            'span',
            { onClick: () => handleTask(scope.row), class: 'm-op-btn' },
            '处置'
          )]: null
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
      size: '3em'
    }
  ] as FormConfig,
  searchConfig: [
    {
      tag: 's-select',
      prop: 'alertType',
      placeholder: '请选择报警警类型',
      width: '200px',
      maxlength: '255',
      clearable: true,
      options: app.dictMap['video_alarm_type'].map((i: any) => ({
        label: i.name,
        value: i.code
      }))
    },
    // {
    //   tag: 's-select',
    //   prop: 'alertLevelNo',
    //   placeholder: '请选择气象预警等级',
    //   width:'200px',
    //   maxlength: '255',
    //   clearable: true,
    //   options: app.dictMap['meteorological_warning_level'].map((i: any) => ({ label: i.name, value: i.code})),
    // },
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
      options: app.dictMap['processing_state'].map((i: any) => ({
        label: i.name,
        value: i.code
      }))
    },
    {
      tag: 's-select',
      prop: 'dealType',
      placeholder: '请选择处置方式',
      width: '200px',
      maxlength: '255',
      clearable: true,
      options: app.dictMap['alert_deal_type'].map((i: any) => ({
        label: i.name,
        value: i.code
      }))
    }
  ] as FormConfig
});
const {
  drawerVisible,
  loading,
  channelId,
  queryParams,
  total,
  pageSizes,
  // EvaluationList,
  tableData,
  columns,
  topSearchConfig,
  searchConfig
} = toRefs(state);

// 初始化
onMounted(() => {
  // 模拟分页 拟删除
  // state.total = 3;
  getTableList();
});

function msToTime(milliseconds) {
  // let minutes = Math.floor(milliseconds / 60000); // 将毫秒转换为分钟
  // if (minutes < 1) {
  //   return '0分钟'; // 不足1分钟时返回 "0分钟"
  // } else {
  //   return minutes + '分钟'; // 否则返回具体的分钟数
  // }
  var hours = Math.floor(milliseconds / 3600000);
  var minutes = Math.floor((milliseconds % 3600000) / 60000);
  var seconds = Math.floor(((milliseconds % 3600000) % 60000) / 1000);
  return (
    hours +
    '小时' +
    (minutes < 10 ? '0' + minutes : minutes) +
    '分钟' +
    (seconds < 10 ? '0' + seconds : seconds) +
    '秒'
  );
}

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
  state.queryParams.params.sourceType = 'op_alert_camera'; //来源类型
  const api = await proxy.$api();
  const res = await api.api.opAlertRest.list.request(state.queryParams);
  if (res && res.success) {
    state.tableData = res.result.list;
    state.total = res.result.total;
    state.loading = false;
  } else {
    state.loading = false;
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
    params: {}
  };
  getTableList();
}

// 获取单条运营报警
async function getOpAlert(row) {
  console.log('获取单挑运营报警')
  const queryParams = { id: row.id }
  const api = await proxy.$api();
  const res = await api.api.opAlertRest.get.request(queryParams);
  if (res && res.success) {
    state.info = res.result;
  }
}

//查看
async function viewTask(row) {
  // 调用查看报警的接口
  await getOpAlert(row)

  state.type = 'look';
  state.drawerVisible = true;
  state.channelId = row.channelId;
}
function lookUrlBtn(row, type) {
  state.lookType = type;
  // state.info = row;
  state.videoUrl = row.videoUrl;
  state.imageUrl = row.imageUrl;
  state.lookImgVideoVisible = true;
}
//处置
async function handleTask(row) {
  // 调用查看报警的接口
  await getOpAlert(row)

  state.type = 'handle';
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

.picture-video {
  :deep(.el-dialog) {
    width: 300px !important;
  }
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
