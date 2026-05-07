<template>
  <MyCard class="app-container" title="">
    <div class="card-header">
      <div @click="router.back()" class="left-content">
        <img width="20" height="20" src="@/assets/icons/icon-back.svg" alt="" />
        <span>任务详情</span>
      </div>
    </div>
    <div class="desc-content">
      <div class="left-desc">
        <div>
          <div class="desc-item">
            <span>发布任务名称：</span>
            <span>{{ detailData.name || '' }}</span>
          </div>
          <div class="desc-item">
            <span>管控策略场景：</span>
            <span>{{ detailData.sceneStr || '' }}</span>
          </div>
          <div class="desc-item">
            <span>流水号：</span>
            <span>{{ detailData.code || '' }}</span>
          </div>
        </div>
        <div>
          <div class="desc-item">
            <span>发布人：</span>
            <span>{{ detailData.createUserName || '' }}</span>
          </div>
          <div class="desc-item">
            <span>发布时间：</span>
            <span>{{ detailData.recordCreateDate || '' }}</span>
          </div>
        </div>
      </div>
      <div class="right-desc">
        <span>管控结束时间</span>
        <span>{{ detailData.endTime || '未设置期限' }}</span>
      </div>
    </div>

    <div class="tips-content">
      <div class="title">关联对象</div>
      <div>
        <div v-show="detailData.businessTypeStr"
          :class="[detailData.businessType === 'op_emergency' ? 'red' : 'yellow']" class="label">
          {{ detailData.businessTypeStr }}
        </div>
        <div class="text">{{ detailData.businessName || '' }}</div>
        <div v-show="detailData.businessTypeStr" class="button-text" @click.stop="viewFun(detailData.businessType)">
          <span> {{ detailData.businessTypeStr }}查看</span>
          <el-icon>
            <DArrowRight />
          </el-icon>
        </div>
      </div>
    </div>

    <h4 class="table-title">发布队列</h4>

    <el-table :data="elTableData" border stripe size="mini">
      <el-table-column label="序号">
        <template #default="scope">{{ scope.$index + 1 }}</template>
      </el-table-column>
      <!-- deviceTypeName -->
      <el-table-column prop="controlName" label="测控设备类型" />
      <el-table-column prop="deviceName" label="设备名称" />
      <el-table-column prop="deviceCode" label="设备编码" />
      <el-table-column prop="mileage" label="里程号" />
      <el-table-column prop="p5" label="方向">
        <template #default="scope">
          <div>{{ scope.row.direction === 'ascending' ? '上行' : '下行' }}</div>
        </template>
      </el-table-column>
      <el-table-column prop="name" label="新命令" />
      <el-table-column label="预览">
        <template #default="scope">
          <el-icon style="cursor: pointer" @click="handleView(scope.row)">
            <View />
          </el-icon>
        </template>
      </el-table-column>
      <el-table-column label="发布状态">
        <template #default="scope">
          <div v-if="scope.row.deploy !== undefined" :class="[scope.row.deploy === false ? 'red' : '']"
            class="color-label">{{ scope.row.deploy ? '成功' : '失败' }}</div>
        </template>
      </el-table-column>
    </el-table>
    <EventReporting v-if="dialog.show && dialog.type === 'op_emergency'" :info="dialog.info" :isView="true"
      @closeDialog="closeDialog" />
    <DetailDialog v-if="dialog.show && dialog.type === 'op_emergency_order'" :dialogVisibles="dialog.show"
      :detailWorkOrder="dialog.info" @closeDetailDialog="closeDialog" />
    <DiseaseDetailDialog v-if="dialog.show && dialog.type === 'op_disease_order'" :dialogVisibles="dialog.show"
      :detailWorkOrder="dialog.info" @closeDetailDialog="closeDialog" />
  </MyCard>
</template>

<script setup lang="ts">
import { useRouter, useRoute } from "vue-router";
import { ref, getCurrentInstance, onMounted } from 'vue';
import { ElMessage } from "element-plus";
import EventReporting from "@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/EventReporting.vue"; // 事件上报
import DetailDialog from "@/views/project/visualizedOperationScreen/businessModules/operationOrder/detailDialog.vue"; // 应急-救援/巡视/养护/外协-工单
import DiseaseDetailDialog from "@/views/project/visualizedOperationScreen/businessModules/operationOrder/diseaseDetailDialog.vue"; // 设施/设备故障联系单
const { proxy }: any = getCurrentInstance();
const router = useRouter()
const route = useRoute()
const elTableData = ref<Array<any>>([])
const detailData = ref<any>({})
const notifyVisualizedScreenWrap: any = inject('notifyVisualizedScreenWrap');
onMounted(() => {
  init()
  getDetail(Number(route.query.id))
})

const init = () => {
  const data = JSON.parse(localStorage.getItem("_temp_row_data") as any)
  if (data) {
    detailData.value = data || {}
    if (data.businessId && data.businessTypeStr) {
      getOrder(data)

    }
  }
  localStorage.removeItem("_temp_row_data")
}
const getOrder = async (data) => {
  let apiName = data.businessType === 'op_emergency' ? 'opEmergencyRest' : data.businessType === 'op_disease_order' ? 'opDiseaseOrderRelateRest' : 'opEmergencyOrderRest'
  const api = await proxy.$api()
  const res: any = await api.api[apiName].getInfo.request({ id: detailData.value.businessId })
  const order: any = res.result
  if (order) {
    detailData.value.order = order
  }
}
const getDetail = async (id: number) => {
  const api = await proxy.$api()
  const res = await api.api.opControlTaskRest.getDetail.request({ id })
  if (res && res.success) {
    elTableData.value = res.result || []
  } else {
    if (res) ElMessage.error(res.message);
  }
}
// 预览
function handleView(row: any) {
  row.deviceId && batchQueryDeviceLatestDataApi([row.deviceId], row)
}
// 获取情报板 缩略图列表
async function batchQueryDeviceLatestDataApi(ids: any[], pointer: any) {

  if (!ids.length) {
    return
  }
  const api = await proxy.$api();
  const res = await api.api.opControlQueueRest.batchQueryDeviceLatestData.request(ids);
  if (res.success) {
    if (res.result.length && res.result[0]?.publishedTemplateInfo?.id) {
      const itemId = res.result[0]?.publishedTemplateInfo?.id
      notifyVisualizedScreenWrap('CommandPlate', {
        ...res.result[0],
        isShowTopText: true,
        isView: true,
        topTitle: "预览",
        clickItem: {
          controlValue: itemId
        },
      })
    } else {
      alert('暂无数据')
    }
  }
}
const dialog = ref<any>({
  show: false,
  type: '',
  info: {} as any
})
const closeDialog = () => {
  dialog.value = {
    show: false,
    type: '',
    info: {} as any
  }
}

const viewFun = (type) => {
  dialog.value.type = type;
  dialog.value.info = { ...detailData.value.order, dialogTitle: detailData.value.businessName }
  dialog.value.show = true;
}
</script>

<style scoped lang="scss">
:deep(.el-card .el-card__body .tips-content) {
  height: 45px !important;
}

.app-container {
  :deep(.el-card__body) {
    padding: 0 !important;
  }

  //:deep(.el-table__header thead th) {
  //  text-align: center;
  //}
  .card-header {
    height: 49px;
    border-bottom: 1px solid #dfdfdf;
    padding: 0 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;

    .left-content {
      line-height: 49px;
      display: flex;
      align-items: center;
      cursor: pointer;

      span {
        padding-left: 8px;
        color: #262626;
        font-size: 14px;
        font-weight: 700;
      }
    }
  }

  .desc-content {
    margin: 30px 20px;
    border: 1px solid #d9d9d9;
    border-radius: 4px;
    display: flex;
    align-items: stretch;
    height: 100px;

    .left-desc {
      padding: 20px;
      flex: 1;

      >div {
        display: flex;

        &:nth-of-type(1) {
          .desc-item {
            margin-top: 0;
          }
        }

        .desc-item {
          width: 33.33%;
          margin-top: 20px;
          font-size: 12px;

          span:nth-of-type(1) {
            font-weight: 400;
            color: #8c8c8c;
            line-height: 19px;
          }

          span:nth-of-type(2) {
            padding-left: 10px;
            font-weight: 400;
            color: #262626;
            line-height: 19px;
          }
        }
      }
    }

    .right-desc {
      flex-shrink: 0;
      background: #e9e9e9;
      width: 209px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-direction: column;
      height: 100%;

      span:nth-of-type(1) {
        font-size: 12px;
        font-weight: 400;
        color: #8c8c8c;
        line-height: 19px;
      }

      span:nth-of-type(2) {
        padding-top: 10px;
        font-size: 20px;
        font-weight: 700;
        text-align: left;
        color: #15af15;
        line-height: 19px;
      }
    }
  }

  .tips-content {
    display: flex;
    align-items: stretch;
    height: 45px !important;
    margin: 20px;

    .title {
      background: #e9e9e9;
      width: 74px;
      font-weight: 400;
      font-size: 12px;
      color: #262626;
      line-height: 15px;
      padding: 0 20px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .title+div {
      flex: 1;
      padding: 0 22px;
      display: flex;
      align-items: center;
      border: 1px solid #e9e9e9;

      .label {
        width: 40px;
        height: 18px;
        border-radius: 3px;
        color: #fff;
        font-weight: 400;
        line-height: 18px;
        text-align: center;
        font-size: 12px;

        &.red {
          background: #fb5555;
        }

        &.yellow {
          background: #ee9f18;
        }
      }

      .text {
        font-weight: 400;
        color: #262626;
        line-height: 19px;
        font-size: 12px;
        margin-left: 21px;
        width: 300px;
      }

      .button-text {
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        font-weight: 400;
        color: #1156be;
        line-height: 19px;
      }
    }
  }

  .table-title {
    margin: 30px 20px 10px;
    font-size: 14px;
    font-weight: 700;
    color: #262626;
    line-height: 17px;
  }
}

.color-label {
  font-size: 12px;
  font-weight: 400;
  color: #15af15;
  line-height: 18px;
  background: rgba(21, 175, 21, 0.25);
  border: 1px solid #15af15;
  border-radius: 3px;
  padding: 0 3.5px;

  &.red {
    color: red;
    border-color: red;
    background: rgba(255, 0, 0, 0.25);
  }
}

:deep(.el-table) {
  width: calc(100% - 24px);
  margin: auto;
  margin-bottom: 24px;

  // 背景样式
  .el-table__header-wrapper .el-table__cell {
    background-color: #e1e1e1 !important;
  }

  .el-table__row:hover .el-table__cell {
    background-color: #eaeaea !important;
  }

  .el-table__cell {
    background-color: #fff !important;
  }

  .el-table__row--level-0 .el-table__cell {
    background-color: #fafafa !important;
  }
}
</style>
