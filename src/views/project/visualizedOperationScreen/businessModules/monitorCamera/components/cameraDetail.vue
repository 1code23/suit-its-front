<template>
  <div v-if="dialogVisible" :style="dialogStyle" class="video-alarm-dialog">
    <div class="my-header">
      <div class="my-header-left">
        <el-icon color="#ffffff" size="20">
          <Tickets />
        </el-icon>
        <span class="dialog-title">设备详情</span>
      </div>
      <div class="my-header-right">
        <div class="tag-box" @click="lookVideoBtn(dialogInfo,'RealVideo')">视频监控</div>
        <el-icon @click="closeDialog(false)" color="#ffffff" size="24" class="el-icon--left">
          <Close />
        </el-icon>
      </div>
      <!-- <div class="my-header-right">
          <div class="tag-box">离线</div>
          <el-icon
            @click="closeDialog"
            color="#ffffff"
            size="24"
            class="el-icon--left"
            ><Close
          /></el-icon>
        </div> -->
    </div>
    <!-- 中间内容 -->
    <div class="form-content">
      <div class="dialog-info" style="font-weight: bold">基本信息</div>
      <div style="display: flex; gap: 1px">
        <div class="dialog-info-box-left">
          <div class="dialog-info-title">设备类型：</div>
          <div class="dialog-info-title">设备名称：</div>
          <div class="dialog-info-title">所在空间：</div>
          <div class="dialog-info-title">里程号：</div>
          <div class="dialog-info-title">供应商：</div>
          <div class="dialog-info-title">设备状态：</div>
          <div class="dialog-info-title">服务时长：</div>
          <div class="dialog-info-title">健康度评分：</div>
        </div>
        <div class="dialog-info-box-right">
          <div class="dialog-info">
            <!-- {{typeFilterChange(typeList,dialogInfo.curDetailType)}} -->
            {{ dialogInfo.deviceCategoryName || '--' }}
          </div>
          <div class="dialog-info">
            {{ dialogInfo.name || '--' }}
          </div>
          <div class="dialog-info">{{ dialogInfo.space || '--' }}</div>
          <div class="dialog-info">{{ dialogInfo.startMileage }}~{{ dialogInfo.endMileage }}</div>
          <div class="dialog-info">{{ dialogInfo.manufacturer || '--' }}</div>
          <div class="dialog-info"> <el-tag :color="DEVICE_STATUS[dialogInfo.deviceState]?.color"
              style="color: #ffffff">
              {{ DEVICE_STATUS[dialogInfo.deviceState]?.label }}
            </el-tag></div>
          <div class="dialog-info">{{ getTimeData() }}天</div>
          <div class="dialog-info">--</div>
        </div>
      </div>
      <!-- <div class="center-cont">
        <div class="center-cont-info">
          <span>设备类型：</span><span>摄像头</span>
        </div>
        <div class="center-cont-info">
          <span>设备名称：</span><span>{{ dialogInfo.name }}</span>
        </div>
        <div>
          <span>所在空间：</span><span>{{ dialogInfo.space }}</span>
        </div>
        <div class="center-cont-info">
          <span>里程号：</span
          ><span
            >{{ dialogInfo.startMileage }}~{{ dialogInfo.endMileage }}</span
          >
        </div>
        <div class="center-cont-info">
          <span>供应商：</span><span>{{ dialogInfo.manufacturer }}</span>
        </div>
        <div class="center-cont-info">
          <span>设备状态：</span>

        </div>
      </div> -->
      <el-divider />
      <div class="dialog-info" style="font-weight: bold">业务信息</div>
      <div class="search-com">
        <div class="search-input-wrapper">
          <el-select v-model="queryParams.diseaseTypeId" placeholder="缺陷类型" style="width: 120px" clearable size="small"
            @change="getTableList">
            <el-option v-for="item in typeOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
          <el-select v-model="queryParams.sourceType" placeholder="缺陷来源" style="width: 120px" size="small" clearable
            @change="getTableList">
            <el-option v-for="item in sourceTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
          <el-date-picker v-model="queryParams.startTime" type="datetime" aria-label="上报开始时间" placeholder="上报开始时间"
            size="small" style="width: 120px" />
          <span style="margin-top: 2px;">-</span>
          <el-date-picker v-model="queryParams.endTime" type="datetime" aria-label="上报结束时间" placeholder="上报结束时间"
            size="small" style="width: 120px" @change="getTableList" />
        </div>
      </div>
      <el-table :data="tableData" size="small" style="width: 100%" :loading="loading">
        <el-table-column label="序号" type="index" width="60" />
        <el-table-column prop="name" label="缺陷单名称" width="100" />
        <el-table-column prop="opDiseaseTypeName" label="缺陷类型" width="80" />
        <el-table-column prop="recordCreateDate" label="缺陷上报时间" width="110">
          <template #default="scope">{{ parseTime(scope.row.recordCreateDate) }}</template>
        </el-table-column>
        <el-table-column prop="diseaseRepairEndTime" label="缺陷修复时间" width="110">
          <template #default="scope">{{ parseTime(scope.row.diseaseRepairEndTime) }}</template>
        </el-table-column>
        <el-table-column prop="sourceType" label="缺陷来源" width="80">
          <template #default="scope">{{
            getNameByType(scope.row.sourceType, 'order_source_type')
          }}</template>
        </el-table-column>
        <el-table-column fixed="right" label="操作" width="100">
          <template #default="scope">
            <el-button @click="handleWorkOrderDetail(scope.row)" icon="View" />
          </template>
        </el-table-column>
      </el-table>
      <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="pageSizes"
        @pagination="currentChange">
      </Pagination>
    </div>
    <!-- 查看 -->
    <WorkOrderDiseaseDetail v-if="diseaseDetailDialogVisible" :dialogVisible="diseaseDetailDialogVisible"
      :detailWorkOrder="diseaseDetailWorkOrder" @update:dialogVisible="handleClose"></WorkOrderDiseaseDetail>
  </div>
</template>
<script setup lang="ts">
import { Tickets } from '@element-plus/icons-vue';
import moment from 'moment';
import WorkOrderDiseaseDetail from '@/views/project/visualizedOperationScreen/businessModules/operationOrder/diseaseDetail.vue';
import useStore from '@/store';
import { ElMessage } from 'element-plus';
import { parseTime } from '@/utils'
const mapDialogTwo:any = inject('mapDialogTwo')
const { proxy }: any = getCurrentInstance();
const { app } = useStore();
const DEVICE_STATUS = {
  '1': { label: '正常', color: '#15af15' },
  '2': { label: '故障', color: '#ff0000' },
  '0': { label: '离线', color: '#c8c8c8' }
};
const typeList = [
  { code: 'camera', name: '摄像头' },
  { code: 'radar', name: '雷达' },
  { code: 'gantry', name: '门架' },
  { code: 'messageSign', name: '可变情报板' },
  { code: 'meatorlogMonitor', name: '气象监测点' },
  { code: 'lighting', name: '照明' },
  { code: 'fan', name: '风机' },
  { code: 'overheightMonitor', name: '超高检测器' },
]
const props = defineProps({
  dialogStyle: {
    type: Object,
    required: true
  },
  dialogInfo: {
    type: Object,
    required: true
  }
});
// 缺陷类型
const typeOptions = ref<any>(
  []
);
// 缺陷来源类型
const sourceTypeOptions = ref<any>(
  app.dictMap['order_source_type'].map(i => ({ label: i.name, value: i.code }))
);
const state = reactive({
  total: 0,
  loading: true,
  pageSizes: [10, 15, 50, 100],
  tableData: [] as any,
  queryParams: {
    currPage: 1,
    pageSize: 10
  } as any
});
// const dialogInfo = ref<any>({});
// watch(
//   props,
//   newValue => {
//     dialogInfo.value = newValue.dialogInfo;
//   },
//   { deep: true, immediate: true }
// )();
const getTimeData = () => {
  return moment().diff(moment(props.dialogInfo.useDate), 'days');

}
onMounted(() => {
  //   getTableList();
  //   getOpDiseaseTypeconst()
});
const getNameByType = (type, dict) => {
  if (!type) return
  return app.dictMap[dict].find(item => item.code == type)?.name || ''
}
//格式化时间
const formatDate = date => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  const milliseconds = String(date.getMilliseconds()).padStart(3, '0');
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}.${milliseconds}`;
}; //格式化时间
// 获取设备列表统计数据
const getTableList = async (page = 1) => {
  let obj = {
    currPage: 1,
    pageSize: 10,
    params: {
      projectId: app.projectId,
      deviceId: props.dialogInfo.id,
      startTime: state.queryParams.startTime ? formatDate(state.queryParams.startTime) : '',
      endTime: state.queryParams.endTime ? formatDate(state.queryParams.endTime) : '',
      ...state.queryParams
    }
  };
  const api = await proxy.$api();
  const res = await api.api.opDiseaseOrderRelateRest.getListByDevice.request(
    obj
  );
  if (res && res.success) {
    tableData.value = res.result.list;
    total.value = res.result.total;
  } else {
    ElMessage.error(res.message);
  }
};
const getOpDiseaseTypeconst = async (page = 1) => {
  let obj = {
    currPage: 1,
    pageSize: 10,
    params: {
      deviceCategoryId: props.dialogInfo.deviceCategoryId
    }
  };
  const api = await proxy.$api();
  const res = await api.api.opDiseaseTypeRest.list.request(
    obj
  );
  if (res && res.success) {
    typeOptions.value = res.result.list.map(it => {
      return { label: it.name, value: it.id }
    });

  } else {
    ElMessage.error(res.message);
  }
};
watch(
  () => props.dialogInfo.id,
  (newValue, oldValue) => {
    if (newValue) {
      getTableList();
      getOpDiseaseTypeconst()
    }
  },
  { immediate: true }
);
// 分页方法
function currentChange(val: any) {
  state.queryParams.currPage = val.page;
  state.queryParams.pageSize = val.limit;
  getTableList();
}
//详情
function detail(val: any) { }
//故障缺陷弹框数据
const diseaseDetailWorkOrder = ref<any>();
//故障缺陷弹框展示
const dialogVisible = ref<boolean>(true);
const diseaseDetailDialogVisible = ref(false);
//缺陷弹窗打开
const handleWorkOrderDetail = (item: any, type?: string) => {
  diseaseDetailDialogVisible.value = true;
  diseaseDetailWorkOrder.value = item;
};
//关闭缺陷弹窗
const handleClose = () => {
  diseaseDetailDialogVisible.value = false;
};
const { total, pageSizes, tableData, queryParams, loading } = toRefs(state);
const handleSearch = () => { };
const emit = defineEmits(['closeDialog']);
const closeDialog = (isRefresh = false) => {
  dialogVisible.value = false;
  emit('closeDialog', { type: 'close', isRefresh: isRefresh });
};

const lookVideoBtn=(data:any,ComponentTypeName:string)=>{
  mapDialogTwo({
    source: ComponentTypeName,
    data:data,
  });
}

onBeforeUnmount(()=>{
  // 关闭当前页面时关闭视频监控弹框
  mapDialogTwo({
    source: '',
    data:'',
  });
})
</script>
<style scoped lang="scss">
.video-alarm-dialog {
  width: 600px;
  min-height: 610px;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  padding: 20px;
  background-color: white;

  .my-header {
    height: 40px;
    width: 100%;
    line-height: 40px;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    padding-left: 26px;
    background: #4f7aff;
    border-radius: 4px 4px 0px 0px;

    .dialog-title {
      font-size: 16px;
      color: #ffffff;
      margin-left: 4px;
      line-height: 1px;
    }

    .el-icon--left {
      cursor: pointer;
    }

    .my-header-left {
      display: flex;
      align-items: center;
    }

    .my-header-right {
      display: flex;
      align-items: center;
    }

    .tag-box {
      background: #1e6ace;
      border-radius: 5px;
      color: #ffffff;
      font-size: 12px;
      width: 70px;
      height: 22px;
      line-height: 22px;
      text-align: center;
      margin-right: 10px;
      cursor: pointer;
    }
  }
}

.form-content {
  height: 520px !important;
  overflow-y: auto;
  padding: 0px 20px;
  font-size: 14px;

  .search-com {
    width: 100%;

    // height: 100%;
    .search-input-wrapper {
      margin-top: 16px;
      display: flex;
      justify-content: flex-start;
      gap: 10px;
    }

    .search-button {
      background: #4f7aff;
      color: #fff;
      width: 48px;
      padding: 0;
      border-top-left-radius: 0px;
      border-bottom-left-radius: 0px;

      :deep(.el-icon) {
        font-size: 20px;
      }
    }

    :deep(.el-icon.el-table--default .cell) {
      padding: 0 5px;
    }

    :deep(.el-table__empty-block) {
      min-height: 150px;
    }

    .other-button {
      background: #4f7aff;
      color: #fff;
      width: 48px;
      height: 32px;
      border-radius: 4px;
      margin-left: 8px;
      outline: none;
      border: none;
    }

    .horizontal-line {
      height: 1px;
      background: #bfbfbf;
      margin-top: 16px;
      margin-bottom: 14px;
    }
  }

  &::-webkit-scrollbar {
    width: 4px !important;
    /* 滚动条宽度 */
  }

  &::-webkit-scrollbar-track {
    background: #f1f1f1;
    /* 滚动条轨道背景颜色 */
  }

  &::-webkit-scrollbar-thumb {
    background: #c7c9cc !important;
    /* 滚动条滑块的颜色 */
    border-radius: 4px;
    /* 滑块圆角 */
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #c7c9cc !important;
    /* 滑块悬停时的颜色 */
  }

  /* Firefox */
  scrollbar-width: thin;
  /* 滚动条宽度 */
  scrollbar-color: #c7c9cc #f1f1f1 !important;

  /* 滑块颜色 轨道颜色 */
  .center-cont {
    width: 100%;
    // display: flex;
    padding: 10px;
    font-size: 14px;
    background: #fafbff;
    border-radius: 3px;

    .center-cont-info {
      margin: 5px 0;
    }

    // color:#9d9d9d;
  }
}

.dialog-info {
  font-family: Microsoft YaHei, Microsoft YaHei-Regular;
  padding-left: 1px;
  // padding-top: 6px;
  color: #262626;
  margin: 10px 0px;
  font-size: 12px;
  min-height: 30px;
}

.dialog-info-title {
  @extend .dialog-info;
  display: flex;
  justify-content: flex-end;
}

.dialog-info-box-left {
  width: 15%;
  background-color: #f5f8ff;
}

.dialog-info-box-right {
  width: 85%;
  background-color: #f5f8ff;
}

:deep(.el-divider--horizontal) {
  margin: 10px 0px !important;
}
</style>
