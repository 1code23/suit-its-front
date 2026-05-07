<script setup lang="ts">
import { getCurrentInstance, PropType } from 'vue';
import { ProjectDeviceItem } from '@/types';
import { parseTime } from '@/utils';
import useStore from '@/store';
import { formatEmergencyStartTime } from '@/utils/date';
import { ElMessage } from 'element-plus';
import WorkOrderDiseaseDetail
  from '@/views/project/visualizedOperationScreen/businessModules/operationOrder/diseaseDetail.vue';
import DeviceFaultDetail from '@/views/project/device/deviceFaultDetail.vue';
import moment from 'moment/moment';

const emits = defineEmits(['update:visible']);
const { app } = useStore();
const { proxy }: any = getCurrentInstance();

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  device: {
    type: Object as PropType<ProjectDeviceItem>,
    default: () => {}
  },
  type: {
    type: String,
    default: 'device'
  }
});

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

const diseaseDetailDialogVisible = ref(false);

//故障缺陷弹框数据
const diseaseDetailWorkOrder = ref<any>();

let recordProfessionTypeList = [] as Array<any>;
const { total, pageSizes, tableData, queryParams, loading } = toRefs(state);

function close() {
  emits('update:visible', false);
}

const getNameByType = (type, dict) => {
  if (!type) return;
  return app.dictMap[dict].find(item => item.code == type)?.name || '';
};

function handleDeviceMajorType() {
  // 设施类型数据
  const codes = props.device.code.split('-');
  const majorTypeCode = codes[1] || '';
  // 回显设施类型...
  const temp = recordProfessionTypeList.find(
    item => item.code === majorTypeCode
  );
  if (temp) {
    props.device.majorType = temp.name || '';
  }
}

const getAssetClassification = (id, type) => {
  // eslint-disable-next-line no-async-promise-executor
  return new Promise(async resolve => {
    const api = await proxy.$api();
    const res = await api.api.sysCategoryRest.subTree.request({ id, type });
    if (res && res.success) {
      res.result.forEach((item: any) => {
        (item.pid = item.parentId),
          (item.value = item.id),
          (item.label = item.name);
      });
      resolve(res.result || []);
    } else {
      ElMessage.error(res.message);
      resolve([]);
    }
  });
};

// 获取设备缺陷列表统计数据
const getTableList = async (page = 1) => {
  let obj = {
    currPage: 1,
    pageSize: 10,
    params: {
      ...state.queryParams,
      projectId: app.projectId,
      deviceId: props.device.id,
      startTime: state.queryParams.startTime ? moment(state.queryParams.startTime).format('YYYY-MM-DD HH:mm:ss') : '',
      endTime: state.queryParams.endTime ? moment(state.queryParams.endTime).format('YYYY-MM-DD HH:mm:ss') : '',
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

//关闭缺陷弹窗
const handleClose = () => {
  diseaseDetailDialogVisible.value = false;
};

const handleWorkOrderDetail = (item: any, type?: string) => {
  diseaseDetailDialogVisible.value = true;
  diseaseDetailWorkOrder.value = item;
};

onMounted(() => {
  getAssetClassification(250, 'facility_type').then(data => {
    recordProfessionTypeList = data as Array<any>;
    handleDeviceMajorType();
    getTableList()
  });
});
</script>

<template>
  <el-dialog
    title="设备详情"
    :modelValue="visible"
    append-to-body
    @close="close"
    class="el-dialog_view-device el-dialog-detail"
  >
    <template #header>
      <div class="my-header">
        <h4>设备详情</h4>
      </div>
    </template>
    <div class="detail-content">
      <div>
        <p class="dialog-info-title">基础信息</p>
        <div class="dialog-basic-info">
          <div class="property-info">
            <span class="color8c property-info">资产分类：</span>
            <span class="property-value" :title="device?.assetTypeFullStr">{{
              device?.assetTypeFullStr
            }}</span>
          </div>
          <div class="property-info">
            <span class="color8c property-info">设施类型：</span>
            <span class="property-value" :title="device?.majorType">{{
              device?.majorType
            }}</span>
          </div>
        </div>
        <div class="dialog-basic-info">
          <div class="property-info">
            <span class="color8c property-info">资产名称：</span>
            <span class="property-value" :title="device?.name">{{
              device?.name
            }}</span>
          </div>
          <div class="property-info">
            <span class="color8c property-info">编码：</span>
            <span class="property-value" :title="device?.code">{{
              device?.code
            }}</span>
          </div>
        </div>
        <div class="dialog-basic-info">
          <div class="property-info">
            <span class="color8c property-info">起始里程号：</span>
            <span class="property-value" :title="device?.startMileage">{{
              device?.startMileage
            }}</span>
          </div>
          <div class="property-info">
            <span class="color8c property-info">结束里程号：</span>
            <span class="property-value" :title="device?.endMileage">{{
              device?.endMileage
            }}</span>
          </div>
        </div>
        <div class="dialog-basic-info">
          <div class="property-info">
            <span class="color8c property-info">安装单位：</span>
            <span class="property-value" :title="device?.installCompany">{{
              device?.installCompany
            }}</span>
          </div>
          <div class="property-info">
            <span class="color8c">安装日期：</span>
            <span
              class="property-value"
              :title="formatEmergencyStartTime(device?.installDate)"
              >{{ formatEmergencyStartTime(device?.installDate) }}</span
            >
          </div>
        </div>
        <div class="dialog-basic-info">
          <div class="property-info">
            <span class="color8c">启用日期：</span>
            <span
              class="property-value"
              :title="formatEmergencyStartTime(device?.useDate)"
              >{{ formatEmergencyStartTime(device?.useDate) }}</span
            >
          </div>
          <div class="property-info">
            <span class="color8c">模型主ID：</span>
            <span class="property-value" :title="device?.ex7">{{
              device?.ex7
            }}</span>
          </div>
        </div>
        <div class="dialog-basic-info">
          <div class="property-info">
            <span class="color8c">模型集合ID：</span>
            <span class="property-value" :title="device?.ex8">{{
              device?.ex8
            }}</span>
          </div>
          <div class="property-info">
            <span class="color8c">模型编码：</span>
            <span class="property-value" :title="device?.modelId">{{
              device?.modelId
            }}</span>
          </div>
        </div>
        <div class="dialog-basic-info">
          <div class="property-info">
            <span class="color8c">物联测控设备：</span>
            <el-switch v-model="device.monitor" size="small" disabled />
          </div>
        </div>
        <div class="dialog-basic-info">
          <div class="property-info">
            <span class="color8c">测控设备类型：</span>
            <span class="property-value" :title="device?.deviceType">{{
              device?.deviceType
            }}</span>
          </div>
          <div class="property-info">
            <span class="color8c">协议编码：</span>
            <span class="property-value" :title="device?.protocolCode">{{
              device?.protocolCode
            }}</span>
          </div>
        </div>
        <div class="dialog-basic-info">
          <div class="property-info">
            <span class="color8c">协议序列号：</span>
            <span class="property-value" :title="device?.psn">{{
              device?.psn
            }}</span>
          </div>
          <div class="property-info">
            <span class="color8c">网关编号：</span>
            <span class="property-value" :title="device?.gatewayCode">{{
              device?.gatewayCode
            }}</span>
          </div>
        </div>
      </div>
      <div class="divider"></div>
      <div>
        <p class="dialog-info-title margin-left-title">缺陷记录</p>
        <div style="margin: 30px 0 0 30px">
          <div class="search-com">
            <div class="search-input-wrapper" style="font-size: 14px">
<!--              <el-select v-model="queryParams.diseaseTypeId" placeholder="缺陷类型" style="width: 120px" clearable @change="getTableList">-->
<!--                <el-option v-for="item in typeOptions" :key="item.value" :label="item.label" :value="item.value" />-->
<!--              </el-select>-->
<!--              <el-select v-model="queryParams.sourceType" placeholder="缺陷来源" style="width: 120px" clearable @change="getTableList">-->
<!--                <el-option v-for="item in sourceTypeOptions" :key="item.value" :label="item.label" :value="item.value" />-->
<!--              </el-select>-->
              上报日期：
              <el-date-picker v-model="queryParams.startTime" type="date" aria-label="开始时间" placeholder="开始时间" style="width: 150px" />
              <span style="margin-top: 2px">-</span>
              <el-date-picker v-model="queryParams.endTime" type="date" aria-label="结束时间" placeholder="结束时间" style="width: 150px" @change="getTableList" />
            </div>
          </div>
          <el-table :data="tableData" size="default" style="width: 100%" :loading="loading">
            <el-table-column label="序号" type="index" width="60" />
            <el-table-column prop="name" label="缺陷单名称" width="140" />
            <el-table-column prop="opDiseaseTypeName" label="缺陷类型" width="100" />
            <el-table-column prop="recordCreateDate" label="缺陷上报时间" width="120">
              <template #default="scope">{{
                parseTime(scope.row.recordCreateDate)
              }}</template>
            </el-table-column>
            <el-table-column prop="diseaseRepairEndTime" label="缺陷修复时间" width="130">
              <template #default="scope">{{
                parseTime(scope.row.diseaseRepairEndTime)
              }}</template>
            </el-table-column>
            <el-table-column prop="sourceType" label="缺陷来源" width="100">
              <template #default="scope">{{
                getNameByType(scope.row.sourceType, 'order_source_type')
              }}</template>
            </el-table-column>
            <el-table-column fixed="right" label="操作" width="90">
              <template #default="scope">
                <el-button style="width: 40px;"
                  @click="handleWorkOrderDetail(scope.row)"
                  icon="View"
                />
              </template>
            </el-table-column>
          </el-table>
          <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="pageSizes" @pagination="currentChange">
          </Pagination>
        </div>
      </div>
    </div>
    <!-- 查看 -->
    <device-fault-detail v-if="diseaseDetailDialogVisible" v-model:dialogVisible="diseaseDetailDialogVisible"
                            :detailWorkOrder="diseaseDetailWorkOrder"></device-fault-detail>
  </el-dialog>
</template>

<style lang="scss">
.el-dialog_view-device {
  // width: 94vw !important;
  // max-height: 1000px;
  width: 70% !important;
  max-height: 100%;
  overflow: hidden;
  .el-dialog__body {
    max-height: none;
    overflow-x: hidden;
  }
}
</style>

<style scoped lang="scss">
@import 'src/styles/mods/common';
.el-dialog-detail {
  .detail-content {
    display: flex;
    height: 750px;
    padding-bottom: 20px;

    > :first-child {
      width: 38%;
      margin-right: 20px;
    }
    > :last-child {
      width: 61%;
    }

    .divider {
      height: 100%;
      width: 0;
      border-left: solid 1px #d3d3d3;
    }

    .dialog-info-title {
      font-size: 14px;
      font-weight: bold !important;
    }

    .margin-left-title {
      margin-left: 30px;
    }

    .dialog-basic-info {
      display: flex;
      margin: 30px 0;
      > :first-child {
        width: 50%;
      }
      > :last-child {
        width: 50%;
      }

      .property-info {
        display: flex;
        .property {
          width: 120px;
        }
        .property-value {
          flex: 1;
          display: inline-block;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      }
    }
  }
}
</style>
