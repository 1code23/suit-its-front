<template>
  <!-- 工单详情 -->
  <div v-if="dialogVisible" :style="dialogStyles" class="order-detail">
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
          <el-row>
            <el-col :span="12">
              <el-form-item label="作业单名称：">
                <div class="item-content">{{ detailWorkOrder.name }}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="作业单号：">
                <div class="item-content">{{ detailWorkOrder.code }}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="作业位置：">
                <div class="item-content">
                  {{ detailWorkOrder.opEmergencyPosition }}
                </div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="实施班组：">
                <div class="item-content">{{detailWorkOrder.opWorkingTeamName}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="作业类型：">
                <div class="item-content">{{ getDictName(detailWorkOrder.opEmergencyType,'em_rescue_type') }}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="作业车辆：">
                <div class="item-content">{{ detailWorkOrder.licensePlate }}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="要求结束时间：">
                <div class="item-content">{{ formatEmergencyStartTime(detailWorkOrder.planEndTime) }}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="倒计时：">
                <div class="item-content">{{ countdown }}</div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="工单来源：">
                <div class="item-content">{{detailWorkOrder.sourceName}}</div>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="备注说明：">
                <div class="item-content">
                 {{ detailWorkOrder.remark }}
                </div>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="现场照片/视频：">
                <MediaComponent :mediaItems="sceneImgList"></MediaComponent>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <span class="dialog-title">处置过程</span>
        <el-form ref="ruleFormRef" label-width="auto" class="demo-ruleForm">
          <el-row>
            <el-col :span="24">
              <el-form-item label="处置过程：">
                <div class="item-content">
                  <el-timeline class="horizontal-timeline">
                    <el-timeline-item
                      v-for="(activity, index) in activities"
                      :key="index"
                      :hollow="activity.hollow"
                      :class="{ 'active-step': index < activeStep }"
                      :color="`${index < activeStep?'#4f7aff':''}`"
                    >
                      <div class="activity-content">
                        <!-- class="" -->
                        <div  class="activity-content-item" :class="{ 'step-dot-active': index < activeStep }">
                          {{ activity.content }}
                          <el-button
                            class="activity-content-item-btn"
                            :class="{ 'step-dot-active': index < activeStep }"
                            :ref="el => (buttonRefs[index] = el)"
                            v-if="index==1||(index==2&&activity.imgArr.length>0)||(index==3&&activity.imgArr.length>0)"
                            v-click-outside="() => onClickOutside(index)"
                          
                          >
                            <el-icon   @click="handleButtonClick(index)" color="#4F7AFF" size="16" v-if="false"
                            ><PictureFilled
                            /></el-icon>
                          </el-button>
                        </div>
                        <div class="activity-content-item" :class="{ 'step-dot-active': index < activeStep }" v-if="showActivity">
                          {{ formatEmergencyStartTime(activity.timestamp) }}
                        </div>
                        <div class="activity-content-item" :class="{ 'step-dot-active': index < activeStep }" v-if="showActivity">
                          {{ activity.people }}
                        </div>
                      </div>
                    </el-timeline-item>
                  </el-timeline>
                </div>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
      <el-popover
        v-for="(_, index) in activities"
        :key="index"
        :ref="el => (popoverRefs[index] = el)"
        :virtual-ref="buttonRefs[index]"
        trigger="click"
        title=""
       
        virtual-triggering
        placement="top"
        :width="240"
      >
      <!-- :type="getType" -->
        <div class="popover-content">
          <p class="popover-content-intro">
            {{ activities[index].content }}
          </p>
          <div class="popover-img-video-box">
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
        </div>
      </el-popover>
  </div>
</template>
<script lang="ts" setup>
import type { TimelineItemProps } from 'element-plus';
import { ClickOutside as vClickOutside } from 'element-plus';
import useStore from '@/store';
import { formatEmergencyStartTime } from '@/utils/date'
import MediaComponent from '@/components/MediaComponent/index.vue';
import { MoreFilled } from '@element-plus/icons-vue'
const { proxy }:any = getCurrentInstance();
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
let intervalId: number | null = null;
const { app } = useStore();
//步骤
const activeStep = ref(0);
//根据字典code获取字典值
const getDictName = (value, dict) => {
  return value ? app.dictMap[dict].find(item => item.code == value)?.name : '';
};
const detailWorkOrder=ref<any>({})
watch(
  () => props.dialogInfo,
  newValue => {
    if (newValue) {
      detailWorkOrder.value = newValue;
      console.log(detailWorkOrder.value.processNode,'步骤节点老的')
      activeStep.value=detailWorkOrder.value.processNode+1
      console.log(activeStep.value,'步骤节点')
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
const activities: any[] = [
  {
    content: '生成',
    timestamp: '',
    desc:'',
    imgArr:[],
    people: '',
    // type: 'primary',
    hollow: true
  },
  {
    content: '接单（实施班组成员）',
    timestamp: '',
    desc:'',
    imgArr:[],
    people: '',
    // type: 'primary',
    hollow: true
  },
  {
    content: '到达（工单负责人填报）',
    timestamp: '',
    desc:'',
    imgArr:[],
    people: '',
    // type: 'primary',
    hollow: true
  },
  {
    content: '处置（工单负责人填报）',
    timestamp: '',
    desc:'',
    imgArr:[],
    people: '',
    // type: 'primary',
    hollow: true
  },
  {
    content: '归档',
    timestamp: '',
    desc:'',
    imgArr:[],
    people: '',
    // type: 'primary',
    hollow: true
  }
];
const emit = defineEmits(['update:dialogVisible','closeDialog']);
// const handleClose = () => {
//   emit('update:dialogVisible', false);
// };
const showActivity=ref(false);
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
const sceneImgList=ref<any[]>([]);//现场照片/视频列表
const reachImgList=ref<any[]>([]);//到达照片/视频
const handleImgList=ref<any[]>([]);//处置照片/视频列表
const disposalData=(data, activities)=>{
  console.log(activities,'activities')
  // 检查 activities 数组是否为空或不存在
  if (!activities || activities.length === 0) {
    return;
  }
  // 更新第一个元素
  if (activities[0]) {
    activities[0].timestamp = data.dispatchTime;
    activities[0].people = data.dispatchUserName;
  }
  // 更新第二个元素
  if (activities[1]) {
    activities[1].timestamp = data.receiveTime; 
    activities[1].people = data.receiveUserName; 
    activities[1].desc = '作业车牌号： '+(data.licensePlate || '');
  }
  // 更新第三个元素
  if (activities[2]) {
    activities[2].timestamp = data.reachTime; 
    activities[2].people = data.receiveUserName;
    activities[2].desc = '现场图片'; 
    activities[2].imgArr = reachImgList.value; 
  }
   // 更新第三个元素
   if (activities[2]) {
    activities[3].timestamp = data.reachTime; 
    activities[3].people = data.receiveUserName;
  
  }
  // 更新最后一个元素
  if (activities[4]) {
    activities[4].timestamp = data.endTime; 
    activities[4].people = data.receiveUserName; 
    activities[4].desc = data.handleRemark; 
    activities[4].imgArr = handleImgList.value; 
  }
  showActivity.value=true;
}

// 倒计时处理
const countdown = ref('00:00:00');
const updateCountdown = () => {
  if(!props.dialogInfo.planEndTime){
    countdown.value='00:00:00';
    if (intervalId) clearInterval(intervalId);
    return;
  }
  const endTime = new Date(props.dialogInfo.planEndTime).getTime();
  const now = new Date().getTime();
  const diff = endTime - now;
  if (diff <= 0) {
    countdown.value = '00:00:00';
    if (intervalId) clearInterval(intervalId);
    return;
  }
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  countdown.value = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};
// 组件卸载时清除定时器
onUnmounted(() => {
  if (intervalId) clearInterval(intervalId);
});

// #region 关闭
watch(
  () => dialogVisible.value,
  async (newVal) => {
    if (newVal) {
       updateCountdown();
       intervalId = setInterval(updateCountdown, 1000);
      const promises: Promise<void>[] = []; // 显式声明为 Promise<void> 数组
      if (props.dialogInfo.opEmergencyDocId) {
        promises.push(getattachList(props.dialogInfo.opEmergencyDocId).then((res) => {
          sceneImgList.value = res;
        }));
      }
      if (props.dialogInfo.reachDocId) {
        promises.push(getattachList(props.dialogInfo.reachDocId).then((res) => {
          reachImgList.value = res;
        }));
      }
      if (props.dialogInfo.handleDocId) {
        promises.push(getattachList(props.dialogInfo.handleDocId).then((res) => {
          handleImgList.value = res;
        }));
      }
      await Promise.all(promises);      // 等待所有 getattachList 执行完成
      disposalData(props.dialogInfo, activities);// 确保所有 getattachList 执行后再执
    }
  },{
    immediate: true
  }
);
const closeDialog = (isRefresh=false)=>{
  dialogVisible.value = false;
  emit('closeDialog', {type:'close',isRefresh:isRefresh});
}
// #endregion 关闭
</script>
<style lang="scss" scoped>
.order-detail{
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
  .dialog-content{
    padding:30px 0px 30px 30px;
    height: 600px !important;
    overflow-y: auto;
    .dialog-title{
      // font-size: 12px;
      // margin-left: 8px;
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
}
// /* 移除 scoped，使样式全局生效 */
// .operation-order-detail-dialog {
//   width: 890px !important;
//   max-height: 800px;
//   background: #fff !important;
//   .el-dialog__header {
//     padding: 13px 30px 13px 30px !important;
//     background: #fafafa;
//     .el-dialog__headerbtn {
//       top: 16px;
//     }
//   }

//   .el-dialog__body {
//     padding: 0px 30px 20px 30px !important;
//     max-height: max-content;
//     overflow-y: auto;
//     .el-row .el-col:first-child {
//       margin-top: 0px !important;
//     }
//     .el-form-item--default {
//       margin-top: 10px !important;
//       .el-form-item__label {
//         font-family: Microsoft YaHei, Microsoft YaHei-Regular;
//         color: #8c8c8c;
//       }
//     }
    // .item-content {
    //   width: 100%;
    //   font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    //   color: #262626;
    // }
//     .img-video-box {
//       display: flex;
//       flex-wrap: wrap;
//       gap: 10px;
//       .img-video-item {
//         width: 100px;
//         height: 100px;
//         overflow: hidden;
//         border: 1px solid #e5e5e5;
//         img {
//           width: 100%;
//           height: 100%; /* 添加高度 */
//           object-fit: cover;
//           display: block; /* 消除图片底部间隙 */
//         }
//       }
//     }
//   }

//   .el-dialog__footer {
//     padding: 10px 30px !important;
//   }
// }

// /* 保持其他样式使用 scoped */
// .operation-order-detail-dialog {
//   .dialog-content {
//     width: 100%;
//     height: 100%;

//     .dialog-title{
//       font-size: 14px;
//       margin-left: 8px;
//       font-weight: bold;
//     }
//   }

  // .form-content {
  //   width: 100%;
  //   height: 600px;
  //   overflow-y: auto;
  //   .dialog-title{
  //     font-size: 14px;
  //     margin-left: 8px;
  //     font-weight: bold;
  //   }
  //   .el-row {
  //     margin-left: 0 !important;
  //     margin-right: 0 !important;
  //   }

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
// }

.horizontal-timeline {
  display: flex;
  padding: 0;
  width: 100%;
  transform: translate(-40px, 10px);
  :deep(.el-timeline-item) {
    flex: 1;
    padding-right: 20px;
    &.active-step {
    .el-timeline-item__tail {
      background-color: #409eff;
      transition: background-color 0.3s;
      }
    }
    :deep(.el-timeline-item__tail){
   background-color: #585a5c!important;
    }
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
    // .el-timeline-item__tail {
    //   position: absolute;
    //   left: 50%;
    //   top: 5px;
    //   width: calc(100% - 0px);
    //   height: 1px;
    //   transform: translateX(0);
    //   background-color: #ffffff;
    // }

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

.step-dot {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: #ccc;
  display: inline-block;
}

.step-dot-active {
  color: #409eff;
}

.step-content {
  margin-left: 20px;
}
</style>
