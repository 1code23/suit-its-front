<template>
  <!-- 工单详情 -->
  <div v-if="dialogVisible">
    <el-dialog
      :model-value="dialogVisible"
      @update:model-value="emit('update:dialogVisible', $event)"
      title="工单详情"
      :append-to-body="true"
      :before-close="handleClose"
      class="operation-order-detail-dialog"
    >
      <div class="dialog-content">
        <span class="dialog-title">基础信息</span>
        <el-form ref="ruleFormRef" label-width="auto" class="demo-ruleForm">
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="病害单名称：">
                <div class="item-content">{{detailWorkOrder.name}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="病害单号：">
                <div class="item-content">{{detailWorkOrder.sourceNum}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="病害类型：">
                <div class="item-content">{{detailWorkOrder.opDiseaseTypeName}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="紧急程度：">
                <div class="item-content">{{dictTypeChange('disease_level',detailWorkOrder.diseaseLevel)}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="病害描述：">
                <div class="item-content">{{detailWorkOrder.description}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="发生路段名称：">
                <div class="item-content">{{detailWorkOrder.structureName}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="构件类型：">
                <div class="item-content">{{detailWorkOrder.sysCategoryName}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="病害构件：">
                <div class="item-content">{{detailWorkOrder.deviceList?detailWorkOrder.deviceList.length:0}}</div>
              </el-form-item>
            </el-col>

            <el-col :span="24">
              <el-form-item label="位置描述：">
                <div class="item-content">{{detailWorkOrder.positionName}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="病害范围：">
                <div class="item-content">{{detailWorkOrder.defectRange}}{{dictTypeChange('disease_defect_range_unit',detailWorkOrder.defectRangeUnit)}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="评价等级：">
                <div class="item-content">{{detailWorkOrder.opDiseaseTypeLevelName}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="病害来源：">
                <div class="item-content">{{dictTypeChange('order_source_type',detailWorkOrder.sourceType)}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="实施班组：">
                <div class="item-content">{{detailWorkOrder.opWorkingTeamName}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="地图定位：">
                <div class="item-content">{{detailWorkOrder.mapPositionInfo}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="上报人：">
                <div class="item-content">{{detailWorkOrder.reporterName}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="上报时间：">
                <div class="item-content">{{formatEmergencyStartTime(detailWorkOrder.recordCreateDate)}}</div>
              </el-form-item>
            </el-col>

            <el-col :span="24">
              <el-form-item label="现场照片/视频：">
              <MediaComponent :mediaItems="sceneImgList"></MediaComponent>
                <!-- <div class="item-content">
                  <div class="img-video-box">
                    <div class="img-video-item">
                      <img
                        src="https://cube.elemecdn.com/6/94/4d3ea53c084bad6931a56d5158a48jpeg.jpeg"
                        alt=""
                      />
                    </div>
                    <div class="img-video-item">
                      <img
                        src="https://cube.elemecdn.com/6/94/4d3ea53c084bad6931a56d5158a48jpeg.jpeg"
                        alt=""
                      />
                    </div>
                    <div class="img-video-item">
                      <img
                        src="https://cube.elemecdn.com/6/94/4d3ea53c084bad6931a56d5158a48jpeg.jpeg"
                        alt=""
                      />
                    </div>
                    <div class="img-video-item">
                      <img
                        src="https://cube.elemecdn.com/6/94/4d3ea53c084bad6931a56d5158a48jpeg.jpeg"
                        alt=""
                      />
                    </div>
                  </div>
                </div> -->
              </el-form-item>
            </el-col>
            <!-- <el-col :span="24">
              <el-form-item label="处置过程："></el-form-item>
            </el-col> -->
          </el-row>
        </el-form>
        <span class="dialog-title">维修信息</span>
        <el-form ref="ruleFormRef" label-width="auto" class="demo-ruleForm">
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="维修状态：">
                <div class="item-content">{{dictTypeChange('disease_repair_status',detailWorkOrder.diseaseRepairStatus)}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="维修开始时间：">
                <div class="item-content">{{formatEmergencyStartTime(detailWorkOrder.diseaseRepairStartTime)}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="维修结束时间：">
                <div class="item-content">{{formatEmergencyStartTime(detailWorkOrder.diseaseRepairEndTime)}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="维修单位：">
                <div class="item-content">{{detailWorkOrder.diseaseRepairOrg}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="维修方式：">
                <div class="item-content">{{detailWorkOrder.diseaseRepairWay}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="维修措施：">
                <div class="item-content">{{detailWorkOrder.diseaseRepairMeasure}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="维修中照片：">
                <MediaComponent :mediaItems="maintenanceMiddleImgList"></MediaComponent>
                <!-- <div class="item-content">
                  <div class="img-video-box">
                    <div class="img-video-item">
                      <img
                        src="https://cube.elemecdn.com/6/94/4d3ea53c084bad6931a56d5158a48jpeg.jpeg"
                        alt=""
                      />
                    </div>
                    <div class="img-video-item">
                      <img
                        src="https://cube.elemecdn.com/6/94/4d3ea53c084bad6931a56d5158a48jpeg.jpeg"
                        alt=""
                      />
                    </div>
                    <div class="img-video-item">
                      <img
                        src="https://cube.elemecdn.com/6/94/4d3ea53c084bad6931a56d5158a48jpeg.jpeg"
                        alt=""
                      />
                    </div>
                  </div>
                </div> -->
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="维修后照片：">
                <MediaComponent :mediaItems="maintenanceEndImgList"></MediaComponent>
                <!-- <div class="item-content">
                  <div class="img-video-box">
                    <div class="img-video-item">
                      <img
                        src="https://cube.elemecdn.com/6/94/4d3ea53c084bad6931a56d5158a48jpeg.jpeg"
                        alt=""
                      />
                    </div>
                    <div class="img-video-item">
                      <img
                        src="https://cube.elemecdn.com/6/94/4d3ea53c084bad6931a56d5158a48jpeg.jpeg"
                        alt=""
                      />
                    </div>
                    <div class="img-video-item">
                      <img
                        src="https://cube.elemecdn.com/6/94/4d3ea53c084bad6931a56d5158a48jpeg.jpeg"
                        alt=""
                      />
                    </div>
                  </div>
                </div> -->
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
    </el-dialog>
  </div>
</template>
<script lang="ts" setup>
import type { TimelineItemProps } from 'element-plus';
import { ClickOutside as vClickOutside } from 'element-plus';
import HeaderCom from "@/views/project/visualizedOperationScreen/components/HeaderCom.vue";
import MediaComponent from '@/components/MediaComponent/index.vue';
import { formatEmergencyStartTime } from '@/utils/date'
import useStore from '@/store';
const { proxy }: any = getCurrentInstance();
const { app } = useStore();
interface ActivityType extends Partial<TimelineItemProps> {
  content: string;
  people: string;
}
const props = defineProps({
  dialogVisible: {
    type: Boolean,
    required: true,
    default: false
  },
  detailWorkOrder: {
    type: Object,
    required: true,
    default: () => {}
  }
});
const activities: ActivityType[] = [
  {
    content: '发起工单',
    timestamp: '2018-04-15',
    people: '张三',
    type: 'primary',
    hollow: true
  },
  {
    content: '接单',
    timestamp: '2018-04-13',
    people: '张三',
    type: 'primary',
    hollow: true
  },
  {
    content: '到达现场',
    timestamp: '2018-04-11',
    people: '张三',
    type: 'primary',
    hollow: true
  },
  {
    content: '处置结束',
    timestamp: '2018-04-11',
    people: '张三',
    type: 'primary',
    hollow: true
  }
];
const emit = defineEmits(['update:dialogVisible']);
const handleClose = () => {
  emit('update:dialogVisible', false);
};
const buttonRefs = ref<any[]>([]);
const popoverRefs = ref<any[]>([]);

const handleButtonClick = (index: number) => {
  // 关闭其他所有的 popover
  popoverRefs.value.forEach((popover, i) => {
    if (i !== index) {
      popover?.popperRef?.delayHide?.();
    }
  });
};

const onClickOutside = (index: number) => {
  popoverRefs.value[index]?.popperRef?.delayHide?.();
};
const dictTypeChange = (type:string,value: string) => {
  if (!value) return '';
  const foundItem = app.dictMap[type].find((item: any) => item.code === value);
  return foundItem ? foundItem.name : '';
};
const sceneImgList=ref<any[]>([]);//现场照片/视频列表
const maintenanceMiddleImgList=ref<any[]>([]);//维修中照片列表
const maintenanceEndImgList=ref<any[]>([]);//维修后照片列表
watch(
  () => props.dialogVisible,
  async (newVal) => {
    if (newVal) {
      if(props.detailWorkOrder.diseaseDocInfoId){
        sceneImgList.value=await getattachList(props.detailWorkOrder.diseaseDocInfoId)
      }
      if(props.detailWorkOrder.inRepairDocInfoId){
        maintenanceMiddleImgList.value=await getattachList(props.detailWorkOrder.inRepairDocInfoId)
      }
      if(props.detailWorkOrder.afterRepairDocInfoId){
        maintenanceEndImgList.value=await getattachList(props.detailWorkOrder.afterRepairDocInfoId)
      }
    }
  }
);
// 根据docId获取图片列表
async function getattachList(docId) {
  const api = await proxy.$api();
  const res = await api.api.docRest.attachList.request({docId: docId});
  if(res && res.success) {
    return res.result.map((item:any) => app.fileUrl + 'img/'+item.fileName);
  }
  return [];
}
</script>
<style lang="scss" scoped>
/* 移除 scoped，使样式全局生效 */
.operation-order-detail-dialog {
  width: 920px !important;
  max-height: 800px;
  background: #fff !important;
  .el-dialog__header {
    padding: 13px 30px 13px 30px !important;
    background: #fafafa;
    .el-dialog__headerbtn {
      top: 16px;
    }
  }

  .el-dialog__body {
    padding: 0px 30px 20px 30px !important;
    max-height: max-content;
    overflow-y: auto;
    .el-row .el-col:first-child {
      margin-top: 0px !important;
    }
    .el-form-item--default {
      margin-top: 10px !important;
      .el-form-item__label {
        font-family: Microsoft YaHei, Microsoft YaHei-Regular;
        color: #8c8c8c;
      }
    }
    .item-content {
      width: 100%;
      font-family: Microsoft YaHei, Microsoft YaHei-Regular;
      color: #262626;
    }
    .img-video-box {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      .img-video-item {
        width: 100px;
        height: 100px;
        overflow: hidden;
        border: 1px solid #e5e5e5;
        img {
          width: 100%;
          height: 100%; /* 添加高度 */
          object-fit: cover;
          display: block; /* 消除图片底部间隙 */
        }
      }
    }
  }

  .el-dialog__footer {
    padding: 10px 30px !important;
  }
}

/* 保持其他样式使用 scoped */
//.detail-dialog-wrapper {
  .dialog-content {
    width: 100%;
    height: 100%;
  }
  .dialog-title{
    font-size: 14px;
    margin-left: 8px;
    font-weight: bold;
  }

  .dialog-content {
    width: 100%;
    height: 600px !important;
    overflow-y: auto;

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

  .demo-ruleForm {
    :deep(.el-form-item) {
      .el-form-item__label {
        font-weight: 400;
      }
    }
  }
//}

.horizontal-timeline {
  display: flex;
  padding: 0;
  width: 100%;
  transform: translate(-65px, 10px);
  .el-timeline-item {
    flex: 1;
    padding-right: 20px;
    .el-timeline-item__wrapper {
      top: 10px;
    }
    // 修改时间戳位置
    .el-timeline-item__timestamp {
      width: 100%;
      position: absolute;
      bottom: 0px;
      left: 0;
      transform: translateX(33%);
    }

    // 修改内容区域样式
    .el-timeline-item__content {
      text-align: center;
      .activity-content {
        font-family: Microsoft YaHei, Microsoft YaHei-Regular;
        color: #262626;
        font-size: 12px;
        margin-top: 5px;
        line-height: 17px;
      }
    }

    // 修改节点样式
    .el-timeline-item__node {
      left: 50%;
      transform: translateX(-50%);
    }

    // 修改连接线样式
    .el-timeline-item__tail {
      position: absolute;
      left: 50%;
      top: 5px;
      width: calc(100% - 0px);
      height: 1px;
      transform: translateX(0);
      background: #4f7aff;
    }

    // 最后一个元素不显示连接线
    &:last-child {
      .el-timeline-item__tail {
        display: none;
      }
    }
  }
  .popover-content-intro {
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    color: #262626;
    font-size: 12px;
  }
}
.popover-img-video-box {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  max-width: 320px;
  .img-video-item {
    width: 100px;
    height: 100px;
    overflow: hidden;
    border: 1px solid #e5e5e5;
    img {
      width: 100%;
      height: 100%; /* 添加高度 */
      object-fit: cover;
      display: block; /* 消除图片底部间隙 */
    }
  }
}
.activity-content-item-btn {
  border: none !important;
  background: none !important;
  padding: 0 !important;
  margin: 0 !important;
  width: 16px !important;
  height: 16px !important;
}
</style>
