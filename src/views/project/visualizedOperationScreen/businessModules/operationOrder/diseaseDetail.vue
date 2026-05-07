<template>
  <!-- 工单详情 -->
  <div v-if='dialogVisible' :style="dialogStyles" class="disease-detail">
 
    <!-- 头部 -->
    <div class="my-header">
      <div class="my-header-left">
        <el-icon color="#ffffff" size="20"><Tickets /></el-icon>
        <span  class="dialog-title">{{dialogInfo?.name||'--'}}</span>
      </div>
      <div class="my-header-right">
        <el-icon
          @click="closeDialog(false)"
          color="#8A969C"
          size="24"
          class="el-icon--left"
          ><Close
        /></el-icon>
      </div>
    </div>
      <div class="dialog-content">
        <span class="dialog-title">基础信息</span>
        <el-form ref="ruleFormRef" label-width="auto" class="demo-ruleForm" label-position="top">
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="病害单名称：">
                <div class="item-content">{{ detailWorkOrder?.name||'' }}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="病害单号：">
                <div class="item-content">{{ detailWorkOrder?.code||'' }}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="病害类型：">
                <div class="item-content" v-if="detailWorkOrder&&detailWorkOrder.type">
                  {{ getDictName(detailWorkOrder.type, 'order_type') }}
                </div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="紧急程度：">
                <div class="item-content" v-if="detailWorkOrder&&(detailWorkOrder.diseaseLevel||detailWorkOrder.diseaseLevel>=0)">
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
                  {{ detailWorkOrder?.description||'' }}
                </div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="发生路段名称：">
                <div class="item-content">
                  {{ detailWorkOrder?.structureName||'' }}
                </div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="构件类型：">
                <div class="item-content">
                  {{ detailWorkOrder?.sysCategoryName||'' }}
                </div>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="病害构件：">
                <div class="item-content" v-if="detailWorkOrder&&detailWorkOrder.deviceList">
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
                  {{ detailWorkOrder?.positionName||'' }}
                </div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="病害范围：">
                <div class="item-content" v-if="detailWorkOrder&&detailWorkOrder.defectRange">
                  {{ detailWorkOrder.defectRange
                  }}
                  {{
                    getDictName(detailWorkOrder.defectRangeUnit,'disease_defect_range_unit')
                  }}
                </div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="评价等级：">
                <div class="item-content">{{detailWorkOrder?.opDiseaseTypeLevelName||''}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="病害来源：">
                <div class="item-content" v-if="detailWorkOrder&&(detailWorkOrder.sourceType||detailWorkOrder.sourceType>=0)">{{getDictName(detailWorkOrder.sourceType,'order_source_type')}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="实施班组：">
                <div class="item-content">{{detailWorkOrder?.opWorkingTeamName||''}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="地图定位：">
                <div class="item-content">{{detailWorkOrder?.mapPositionInfo||''}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="上报人：">
                <div class="item-content">{{detailWorkOrder?.reporterName||''}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="上报时间：">
                <div class="item-content" v-if="detailWorkOrder&&(detailWorkOrder.recordCreateDate)">{{formatEmergencyStartTime(detailWorkOrder.recordCreateDate)}}</div>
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
                <div class="item-content" v-if="detailWorkOrder&&detailWorkOrder.diseaseRepairStatus">{{ getDictName(detailWorkOrder.diseaseRepairStatus,'disease_repair_status') }}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="维修开始时间：">
                <div class="item-content" v-if="detailWorkOrder&&detailWorkOrder.diseaseRepairStartTime">{{formatEmergencyStartTime(detailWorkOrder.diseaseRepairStartTime)}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="维修结束时间：">
                <div class="item-content" v-if="detailWorkOrder&&detailWorkOrder.diseaseRepairEndTime">{{formatEmergencyStartTime(detailWorkOrder.diseaseRepairEndTime)}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="维修单位：">
                <div class="item-content">{{detailWorkOrder?.diseaseRepairOrg||''}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="维修方式：">
                <div class="item-content">{{detailWorkOrder?.diseaseRepairWay||''}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="维修措施：">
                <div class="item-content">{{detailWorkOrder?.diseaseRepairMeasure||''}}</div>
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
  </div>
</template>
<script lang="ts" setup>
import type { TimelineItemProps } from 'element-plus';
import { ClickOutside as vClickOutside } from 'element-plus';
import HeaderCom from '@/views/project/visualizedOperationScreen/components/HeaderCom.vue';
import useStore from '@/store';
const { app } = useStore();
const { proxy }:any = getCurrentInstance();
import { formatEmergencyStartTime } from '@/utils/date'
import MediaComponent from '@/components/MediaComponent/index.vue';
//根据字典code获取字典值
const getDictName = (value, dict) => {
  return value ? app.dictMap[dict].find(item => item.code == value)?.name : '';
};
interface ActivityType extends Partial<TimelineItemProps> {
  content: string;
  people: string;
}
const props = defineProps({
  // dialogVisible: {
  //   type: Boolean,
  //   required: true,
  //   default: true
  // },
  dialogStyle: {
    type: Object,
    required: true
  },
  dialogInfo: {
    type: Object,
    required: true,
    default: () => {}
  }
});
const dialogVisible = ref(true)
const dialogStyles = computed(() => ({
  ...props.dialogStyle,
  // minHeight: activeOperationAlarmComponent.value === 'CameraDialog' ? '200px' : '610px',
}));
const detailWorkOrder = ref();
watch(
  () => props.dialogInfo,
  newValue => {
    if (newValue) {
      detailWorkOrder.value = newValue;
    }
  },
  { immediate: true }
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
const sceneImgList=ref<any[]>([]);//现场照片/视频列表
const maintenanceMiddleImgList=ref<any[]>([]);//维修中照片列表
const maintenanceEndImgList=ref<any[]>([]);//维修后照片列表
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
const emit = defineEmits(['update:dialogVisible','closeDialog']);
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

// #region 关闭

const closeDialog = (isRefresh=false)=>{
  dialogVisible.value = false;
  emit('closeDialog', {type:'close',isRefresh:isRefresh});
}
// #endregion 关闭
watch(
  () => dialogVisible.value,
  async (newVal) => {
    if (newVal&&props.dialogInfo) {
      if(props.dialogInfo.diseaseDocInfoId){
        sceneImgList.value=await getattachList(props.dialogInfo.diseaseDocInfoId)
      }
      if(props.dialogInfo.inRepairDocInfoId){
        maintenanceMiddleImgList.value=await getattachList(props.dialogInfo.inRepairDocInfoId)
      }
      if(props.dialogInfo.afterRepairDocInfoId){
        maintenanceEndImgList.value=await getattachList(props.dialogInfo.afterRepairDocInfoId)
      }
    }
  },{ immediate: true }
);
</script>
<style lang="scss" scoped>
.disease-detail{
  background: #fff;
  width:650px;
  font-size:12px;
  color:#262626;
  .my-header {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    width: 100%;
    height: 50px;
    line-height:50px;
    background: #fafafa;
    .dialog-title {
      font-size: 14px;
      font-family: Microsoft YaHei, Microsoft YaHei-Bold;
      font-weight: 700;
      text-align: left;
      color: #333333;
      letter-spacing: -0.08px;
      // padding-left: 30px;
    }
    .my-header-right {
      display: flex;
      align-items: center;
      .el-icon--left {
        cursor: pointer;
        margin-right:30px;
        line-height:50px;
      }
    }
  }
  .dialog-content {
    padding:30px 0px 30px 30px;
    height: 600px !important;
    overflow-y: auto;
    .dialog-title{
      font-weight: bold;
    }
    .demo-ruleForm {
      :deep(.el-form-item) {
        &.el-form-item--default{
          margin-top:20px;
        }
        .el-form-item__label {
          font-weight: 400;
          font-size:12px;
          font-family: Microsoft YaHei, Microsoft YaHei-Regular;
          color: #8c8c8c;
          margin-bottom:0px!important;
        }
        .el-form-item__content{
          font-size:12px;
        }
      }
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
  // .dialog-title {
  //   font-size: 14px;
  //   margin-left: 8px;
  //   font-weight: bold;
  // }

  // .dialog-content {
  //   // width: 100%;
  //   height: 600px !important;
  //   overflow-y: auto;

    .el-row {
      margin-left: 0 !important;
      margin-right: 0 !important;
    }

  //   /* 滚动条样式 */
  //   &::-webkit-scrollbar {
  //     width: 4px !important;
  //   }

  //   &::-webkit-scrollbar-track {
  //     background: #f1f1f1;
  //   }

  //   &::-webkit-scrollbar-thumb {
  //     background: #c7c9cc !important;
  //     border-radius: 4px;
  //   }

  //   &::-webkit-scrollbar-thumb:hover {
  //     background: #c7c9cc !important;
  //   }

  //   scrollbar-width: thin;
  //   scrollbar-color: #c7c9cc #f1f1f1 !important;
  // }

  // .demo-ruleForm {
  //   :deep(.el-form-item) {
  //     .el-form-item__label {
  //       font-weight: 400;
  //     }
  //   }
  // }
  // //}

  // .horizontal-timeline {
  //   display: flex;
  //   padding: 0;
  //   width: 100%;
  //   transform: translate(-65px, 10px);
  //   .el-timeline-item {
  //     flex: 1;
  //     padding-right: 20px;
  //     .el-timeline-item__wrapper {
  //       top: 10px;
  //     }
  //     // 修改时间戳位置
  //     .el-timeline-item__timestamp {
  //       width: 100%;
  //       position: absolute;
  //       bottom: 0px;
  //       left: 0;
  //       transform: translateX(33%);
  //     }

  //     // 修改内容区域样式
  //     .el-timeline-item__content {
  //       text-align: center;
  //       .activity-content {
  //         font-family: Microsoft YaHei, Microsoft YaHei-Regular;
  //         color: #262626;
  //         font-size: 12px;
  //         margin-top: 5px;
  //         line-height: 17px;
  //       }
  //     }

  //     // 修改节点样式
  //     .el-timeline-item__node {
  //       left: 50%;
  //       transform: translateX(-50%);
  //     }

  //     // 修改连接线样式
  //     .el-timeline-item__tail {
  //       position: absolute;
  //       left: 50%;
  //       top: 5px;
  //       width: calc(100% - 0px);
  //       height: 1px;
  //       transform: translateX(0);
  //       background: #4f7aff;
  //     }

  //     // 最后一个元素不显示连接线
  //     &:last-child {
  //       .el-timeline-item__tail {
  //         display: none;
  //       }
  //     }
  //   }
  //   .popover-content-intro {
  //     font-family: Microsoft YaHei, Microsoft YaHei-Regular;
  //     color: #262626;
  //     font-size: 12px;
  //   }
  // }
  // .popover-img-video-box {
  //   display: flex;
  //   flex-wrap: wrap;
  //   gap: 10px;
  //   max-width: 320px;
  //   .img-video-item {
  //     width: 100px;
  //     height: 100px;
  //     overflow: hidden;
  //     border: 1px solid #e5e5e5;
  //     img {
  //       width: 100%;
  //       height: 100%; /* 添加高度 */
  //       object-fit: cover;
  //       display: block; /* 消除图片底部间隙 */
  //     }
  //   }
  // }
  // .activity-content-item-btn {
  //   border: none !important;
  //   background: none !important;
  //   padding: 0 !important;
  //   margin: 0 !important;
  //   width: 16px !important;
  //   height: 16px !important;
  // }
}
</style>
