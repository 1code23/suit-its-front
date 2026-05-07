<template>
  <div>
    <!-- 预案处置 -->
    <div class="detail-dialog-wrapper">
      <el-dialog v-model="dialogVisible" width="700px" center :show-close="false" @close="closeDialog"
        :close-on-click-modal="false" :style="{ marginRight: marginRight, top: top, width: '700px' }">
        <!-- 头部 -->
        <template #header="{ close }">
          <div class="my-header">
            <div class="my-header-left">
              <el-icon style="color: #fff; fontsize: 20px">
                <Tickets />
              </el-icon>
              <span class="dialog-title">{{ detailWorkOrder?.name || '--' }}</span>
            </div>
            <img src="@/assets/img/closebtn.png" alt="" class="closeimg" @click="closeDialog" />
          </div>
        </template>
        <div class="dialog-content">
          <span class="dialog-title">基础信息</span>
          <el-form ref="ruleFormRef" label-width="auto" class="demo-ruleForm" label-position="top">
            <el-row :gutter="20">
              <el-col :span="12">
                <el-form-item label="病害单名称：">
                  <div class="item-content">{{ detailWorkOrder?.name || '' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="病害单号：">
                  <div class="item-content">{{ detailWorkOrder?.code || '' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="病害类型：">
                  <div class="item-content" v-if="detailWorkOrder && detailWorkOrder.type">
                    {{ getDictName(detailWorkOrder.type, 'order_type') }}
                  </div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="紧急程度：">
                  <div class="item-content"
                    v-if="detailWorkOrder && (detailWorkOrder.diseaseLevel || detailWorkOrder.diseaseLevel >= 0)">
                    {{
                      getDictName(
                        detailWorkOrder.diseaseLevel,
                        'disease_level'
                      )
                    }}
                  </div>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="病害描述：">
                  <div class="item-content">
                    {{ detailWorkOrder?.description || '' }}
                  </div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="发生路段名称：">
                  <div class="item-content">
                    {{ detailWorkOrder?.structureName || '' }}
                  </div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="构件类型：">
                  <div class="item-content">
                    {{ detailWorkOrder?.sysCategoryName || '' }}
                  </div>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="病害构件：">
                  <div class="item-content" v-if="detailWorkOrder && detailWorkOrder.deviceList">
                    {{
                      detailWorkOrder.deviceList
                        ? detailWorkOrder.deviceList.length
                        : 0
                    }}
                  </div>
                </el-form-item>
              </el-col>

              <el-col :span="24">
                <el-form-item label="位置描述：">
                  <div class="item-content">
                    {{ detailWorkOrder?.positionName || '' }}
                  </div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="病害范围：">
                  <div class="item-content" v-if="detailWorkOrder && detailWorkOrder.defectRange">
                    {{ detailWorkOrder.defectRange
                    }}
                    {{
                      getDictName(detailWorkOrder.defectRangeUnit, 'disease_defect_range_unit')
                    }}
                  </div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="评价等级：">
                  <div class="item-content">{{ detailWorkOrder?.opDiseaseTypeLevelName || '' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="病害来源：">
                  <div class="item-content"
                    v-if="detailWorkOrder && (detailWorkOrder.sourceType || detailWorkOrder.sourceType >= 0)">
                    {{ getDictName(detailWorkOrder.sourceType, 'order_source_type') }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="实施班组：">
                  <div class="item-content">{{ detailWorkOrder?.opWorkingTeamName || '' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="地图定位：">
                  <div class="item-content">{{ detailWorkOrder?.mapPositionInfo || '' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="上报人：">
                  <div class="item-content">{{ detailWorkOrder?.reporterName || '' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="上报时间：">
                  <div class="item-content" v-if="detailWorkOrder && (detailWorkOrder.recordCreateDate)">
                    {{ formatEmergencyStartTime(detailWorkOrder.recordCreateDate) }}</div>
                </el-form-item>
              </el-col>

              <el-col :span="24">
                <el-form-item label="现场照片/视频：">
                  <MediaComponent :mediaItems="sceneImgList"></MediaComponent>
                </el-form-item>
              </el-col>
              <!-- <el-col :span="24">
              <el-form-item label="处置过程："></el-form-item>
            </el-col> -->
            </el-row>
          </el-form>
          <span class="dialog-title">维修信息</span>
          <el-form ref="ruleFormRef" label-width="auto" class="demo-ruleForm" label-position="top">
            <el-row :gutter="20">
              <el-col :span="12">
                <el-form-item label="维修状态：">
                  <div class="item-content" v-if="detailWorkOrder && detailWorkOrder.diseaseRepairStatus">{{
                    getDictName(detailWorkOrder.diseaseRepairStatus, 'disease_repair_status') }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="维修开始时间：">
                  <div class="item-content" v-if="detailWorkOrder && detailWorkOrder.diseaseRepairStartTime">
                    {{ formatEmergencyStartTime(detailWorkOrder.diseaseRepairStartTime) }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="维修结束时间：">
                  <div class="item-content" v-if="detailWorkOrder && detailWorkOrder.diseaseRepairEndTime">
                    {{ formatEmergencyStartTime(detailWorkOrder.diseaseRepairEndTime) }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="维修单位：">
                  <div class="item-content">{{ detailWorkOrder?.diseaseRepairOrg || '' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="维修方式：">
                  <div class="item-content">{{ detailWorkOrder?.diseaseRepairWay || '' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="维修措施：">
                  <div class="item-content">{{ detailWorkOrder?.diseaseRepairMeasure || '' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="维修中照片：">
                  <MediaComponent :mediaItems="maintenanceMiddleImgList"></MediaComponent>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="维修后照片：">
                  <MediaComponent :mediaItems="maintenanceEndImgList"></MediaComponent>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </el-dialog>
    </div>
  </div>
</template>
<script lang="ts">
export default {
  components: {}
};
</script>
<script lang="ts" setup>
import { Tickets, Close, CirclePlus } from '@element-plus/icons-vue';
import { watch, onMounted } from 'vue';
import type { TabsPaneContext } from 'element-plus';
import { ElMessage, ElMessageBox } from 'element-plus';
import { formatEmergencyStartTime } from '@/utils/date'
import useStore from '@/store';
const { proxy }: any = getCurrentInstance();
const { app } = useStore();
const props = defineProps({
  dialogStyle: {
    type: Object,
    required: true
  },
  detailWorkOrder: {
    type: Object,
    required: true,
    default: () => { }
  },
  dialogVisibles: {
    type: Boolean,
    required: true,
    default: false
  }
});
//根据字典code获取字典值
const getDictName = (value, dict) => {
  return value ? app.dictMap[dict].find(item => item.code == value)?.name : '';
};
const dialogVisible = ref(false);
watch(props.dialogVisibles, async (newVal) => {
  dialogVisible.value = props.dialogVisibles;
  if (newVal && props.detailWorkOrder) {
    if (props.detailWorkOrder.diseaseDocInfoId) {
      sceneImgList.value = await getattachList(props.detailWorkOrder.diseaseDocInfoId)
    }
    if (props.detailWorkOrder.inRepairDocInfoId) {
      maintenanceMiddleImgList.value = await getattachList(props.detailWorkOrder.inRepairDocInfoId)
    }
    if (props.detailWorkOrder.afterRepairDocInfoId) {
      maintenanceEndImgList.value = await getattachList(props.detailWorkOrder.afterRepairDocInfoId)
    }
  }
}, { immediate: true });
const dialogStyles = computed(() => ({
  ...props.dialogStyle,
  width: '700px'
  // minHeight: activeOperationAlarmComponent.value === 'CameraDialog' ? '200px' : '610px',
}));
const emits = defineEmits(['closeDetailDialog']);
const closeDialog = () => {
  dialogVisible.value = false;
  emits('closeDetailDialog');
};
const sceneImgList = ref<any[]>([]);//现场照片/视频列表
const maintenanceMiddleImgList = ref<any[]>([]);//维修中照片列表
const maintenanceEndImgList = ref<any[]>([]);//维修后照片列表
// 根据docId获取图片列表
async function getattachList(docId) {
  const api = await proxy.$api();
  const res = await api.api.docRest.attachList.request({ docId: docId });
  if (res && res.success) {
    return res.result.map((item: any) => app.fileUrl + 'img/' + item.fileName);
  }
  return [];
}
</script>
<style lang="scss" scoped>
.detail-dialog-wrapper {
  :deep(.el-dialog) {
    width: 700px !important;
    background: #fff !important;

    .el-dialog__header {
      padding: 4px 10px 4px 19px !important;
      background: #4f7aff;
      color: #fff;
      font-size: 16px;
      border-top-left-radius: 4px;
      border-top-right-radius: 4px;
    }

    .el-dialog__body {
      padding: 0px !important;
      max-height: max-content;
      overflow-y: auto;
      border-bottom-left-radius: 4px;
      border-bottom-right-radius: 4px;
    }
  }

  .dialog-content {
    width: 100%;
    height: 100%;
  }
}

.my-header {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  width: 100%;

  // height: 50px;
  // line-height:50px;
  .my-header-left {
    display: flex;
    align-items: center;
  }

  .dialog-title {
    font-size: 14px;
    font-family: Microsoft YaHei, Microsoft YaHei-Bold;
    font-weight: 700;
    text-align: left;
    color: #fff;
    letter-spacing: -0.08px;
    // padding-left: 30px;
  }

  .my-header-right {
    display: flex;
    align-items: center;
    background: #fff;

    .el-icon--left {
      cursor: pointer;
      margin-right: 30px;
      line-height: 50px;
    }
  }

  .closeimg {
    width: 28px;
    height: 28px;
    color: #ffffff;
    margin-right: 3px;
    margin-top: 5px;
  }
}

.dialog-content {
  padding: 30px 0px 30px 30px;
  height: 600px !important;
  overflow-y: auto;

  .dialog-title {
    font-weight: bold;
  }

  .demo-ruleForm {
    margin: 20px 0;

    :deep(.el-form-item) {
      &.el-form-item--default {
        margin-top: 20px;
      }

      .el-form-item__label {
        font-weight: 400;
        font-size: 12px;
        font-family: Microsoft YaHei, Microsoft YaHei-Regular;
        color: #8c8c8c;
        margin-bottom: 0px !important;
      }

      .el-form-item__content {
        font-size: 12px;
      }
    }
  }

  .el-row {
    margin-left: 0 !important;
    margin-right: 0 !important;
  }

  /* 滚动条样式 */
  &::-webkit-scrollbar {
    width: 4px !important;
  }

  &::-webkit-scrollbar-track {
    background: #f1f1f1;
  }

  &::-webkit-scrollbar-thumb {
    background: #c7c9cc !important;
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #c7c9cc !important;
  }

  scrollbar-width: thin;
  scrollbar-color: #c7c9cc #f1f1f1 !important;
}

//</style>
