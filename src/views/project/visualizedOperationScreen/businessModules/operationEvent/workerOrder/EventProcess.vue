<template>
  <div>
  <!-- 预案处置 -->
  <div  class="detail-dialog-process-wrapper">
    <el-dialog v-model="dialogVisible" width="384"  center draggable :show-close="false" @close="closeDialog" :close-on-click-modal="false" :style="{ marginRight: marginRight, top: top }">
      <template #header>
        <div class="dialog-header">
          <div class="dialog-header-right" :class="{'active': curTabSelected === '待处置'}" @click="handleTabChange('待处置')">
             待处置
          </div>
          <div class="dialog-header-left" :class="{'active': curTabSelected === '事件进展'}" @click="handleTabChange('事件进展')">
             事件进展
          </div>
             <el-icon
              size="24"
              @click="closeDialog"
              class="close-icon"
              ><Close
            /></el-icon>
        </div>
      </template>
      <div class="dialog-body-content-custom infinite-list">
        <div v-if="curTabSelected === '待处置'" class="dialog-body-content-custom-item">
          <div class="event-process-item" v-if="eventCheckList.length>0">
            <EventProcessTitleComExt title="事件核实" :is-show-all-execution-text="isShowAllExecutionText(eventCheckList)" @singleClickExecution="singleClickExecution(eventCheckList)" />
            <div class="event-process-item-card" v-for="(item, index) in eventCheckList" :key="index">
              <div class="event-process-item-card-header">
                <div class="event-process-item-card-header-left">
                  <span class="event-process-item-card-header-left-title-label">{{item.name}}</span>
                  <!-- <span class="event-process-item-card-header-left-title-label">确认：</span>
                  <span class="event-process-item-card-header-left-title-value">事件情况</span> -->
                </div>
                <div class="event-process-item-card-header-right">
                  <template v-for="(btnIte, btnInd) in buttonShowList(item)" :key="btnInd">
                    <div class="button-text" v-if="btnIte.type=='text'">{{ btnIte.name }}</div>
                    <div class="button-custom" v-else @click="typeButtonClick(btnIte,item)">{{ btnIte.name }}</div>
                  </template>
                  <!-- <div class="button-custom reported" v-if="operationButtonControl.operationButtonControl1" @click="operationButtonClick(1)">完成</div>
                  <div class="button-custom" v-if="!operationButtonControl.operationButtonControl1" @click="operationButtonClick(1)">撤销</div> -->
                </div>
              </div>
              <div class="event-process-item-card-content ellipsis-line-3">
                <!-- 值班人员和值班组长通过监控确认事件 -->
                {{item.content}}
              </div>
            </div>
            <!-- 静态列表 -->
            <!-- <div class="event-process-item-card">
              <div class="event-process-item-card-header">
                <div class="event-process-item-card-header-left">
                  <span class="event-process-item-card-header-left-title-label">确认：</span>
                  <span class="event-process-item-card-header-left-title-value">事件情况</span>
                </div>
                <div class="event-process-item-card-header-right">
                  <div class="button-custom reported" v-if="operationButtonControl.operationButtonControl1" @click="operationButtonClick(1)">完成</div>
                  <div class="button-custom" v-if="!operationButtonControl.operationButtonControl1" @click="operationButtonClick(1)">撤销</div>
                </div>
              </div>
              <div class="event-process-item-card-content ellipsis-line-3">
                值班人员和值班组长通过监控确认事件
              </div>
            </div> -->
          </div>
          <div class="event-process-item" v-if="eventDispatchList.length>0">
            <EventProcessTitleComExt title="事件派遣" :is-show-all-execution-text="isShowAllExecutionText(eventDispatchList)" @singleClickExecution="singleClickExecution(eventDispatchList)"/>
            <div class="event-process-item-card" v-for="(item, index) in eventDispatchList" :key="index">
              <div class="event-process-item-card-header">
                <div class="event-process-item-card-header-left">
                  <span class="event-process-item-card-header-left-title-label">{{item.name}}</span>
                  <!-- <span class="event-process-item-card-header-left-title-label">确认：</span>
                  <span class="event-process-item-card-header-left-title-value">事件情况</span> -->
                </div>
                <div class="event-process-item-card-header-right">
                  <template v-for="(btnIte, btnInd) in buttonShowList(item)" :key="btnInd">
                    <div class="button-text" v-if="btnIte.type=='text'">{{ btnIte.name }}</div>
                    <div class="button-custom" v-else @click="typeButtonClick(btnIte,item)">{{ btnIte.name }}</div>
                  </template>
                  <!-- <div class="button-custom reported" v-if="operationButtonControl.operationButtonControl1" @click="operationButtonClick(1)">完成</div>
                  <div class="button-custom" v-if="!operationButtonControl.operationButtonControl1" @click="operationButtonClick(1)">撤销</div> -->
                </div>
              </div>
              <div class="event-process-item-card-content ellipsis-line-3">
                <!-- 值班人员和值班组长通过监控确认事件 -->
                {{item.content}}
              </div>
            </div>
            <!-- 静态列表 -->
            <!-- <div class="event-process-item-card">
              <div class="event-process-item-card-header">
                <div class="event-process-item-card-header-left">
                  <span class="event-process-item-card-header-left-title-label">操作：</span>
                  <span class="event-process-item-card-header-left-title-value">车道指示器</span>
                </div>
                <div class="event-process-item-card-header-right">
                  <div class="button-custom reported" @click="previewAndPublish(2)">预览发布</div>
                  <div class="button-custom reported" v-if="operationButtonControl.operationButtonControl2" @click="operationButtonClick(2)">一键执行</div>
                  <div class="button-custom reported" v-if="operationButtonControl.operationButtonControl2" @click="operationButtonClick(2)">完成</div>
                  <div class="button-custom " v-if="!operationButtonControl.operationButtonControl2" @click="operationButtonClick(2)">撤销</div>
                </div>
              </div>
              <div class="event-process-item-card-content ellipsis-line-3">
                将事故所在车道的车道指示器关闭
              </div>
            </div>
            <div class="event-process-item-card">
              <div class="event-process-item-card-header">
                <div class="event-process-item-card-header-left">
                  <span class="event-process-item-card-header-left-title-label">操作：</span>
                  <span class="event-process-item-card-header-left-title-value">射流风机</span>
                </div>
                <div class="event-process-item-card-header-right">
                  <div class="button-custom reported" v-if="operationButtonControl.operationButtonControl3" @click="operationButtonClick(3)">一键执行</div>
                  <div class="button-custom reported" v-if="operationButtonControl.operationButtonControl3" @click="operationButtonClick(3)">完成</div>
                  <div class="button-custom " v-if="!operationButtonControl.operationButtonControl3" @click="operationButtonClick(3)">撤销</div>
                </div>
              </div>
              <div class="event-process-item-card-content ellipsis-line-3">
                打开射流风机
              </div>
            </div>
            <div class="event-process-item-card">
              <div class="event-process-item-card-header">
                <div class="event-process-item-card-header-left">
                  <span class="event-process-item-card-header-left-title-label">处置：</span>
                  <span class="event-process-item-card-header-left-title-value">广播</span>
                </div>
                <div class="event-process-item-card-header-right">
                  <div class="button-custom reported" v-if="operationButtonControl.operationButtonControl4" @click="operationButtonClick(4)">完成</div>
                  <div class="button-custom" v-if="!operationButtonControl.operationButtonControl4" @click="operationButtonClick(4)">撤销</div>
                </div>
              </div>
              <div class="event-process-item-card-content ellipsis-line-3">
                手工播放交通事故的广播内容
              </div>
            </div>
            <div class="event-process-item-card">
              <div class="event-process-item-card-header">
                <div class="event-process-item-card-header-left">
                  <span class="event-process-item-card-header-left-title-label">操作：</span>
                  <span class="event-process-item-card-header-left-title-value">可变诱导板</span>
                </div>
                <div class="event-process-item-card-header-right">
                  <div class="button-custom reported" v-if="operationButtonControl.operationButtonControl5" @click="operationButtonClick(5)">一键执行</div>
                  <div class="button-custom reported" v-if="operationButtonControl.operationButtonControl5" @click="operationButtonClick(5)">完成</div>
                  <div class="button-custom " v-if="!operationButtonControl.operationButtonControl5" @click="operationButtonClick(5)">撤销</div>
                </div>
              </div>
              <div class="event-process-item-card-content ellipsis-line-3">
                切换诱导板内容 提醒来往车辆
              </div>
            </div> -->
          </div>
          <div class="event-process-item" v-if="eventDealList.length>0">
            <EventProcessTitleComExt title="事件处置" :is-show-all-execution-text="isShowAllExecutionText(eventDealList)" @singleClickExecution="singleClickExecution(eventDealList)" />
            <div class="event-process-item-card" v-for="(item, index) in eventDealList" :key="index">
              <div class="event-process-item-card-header">
                <div class="event-process-item-card-header-left">
                  <span class="event-process-item-card-header-left-title-label">{{item.name}}</span>
                  <!-- <span class="event-process-item-card-header-left-title-label">确认：</span>
                  <span class="event-process-item-card-header-left-title-value">事件情况</span> -->
                </div>
                <div class="event-process-item-card-header-right">
                  <template v-for="(btnIte, btnInd) in buttonShowList(item)" :key="btnInd">
                    <div class="button-text" v-if="btnIte.type=='text'">{{ btnIte.name }}</div>
                    <div class="button-custom" v-else @click="typeButtonClick(btnIte,item)">{{ btnIte.name }}</div>
                  </template>
                  <!-- <div class="button-custom reported" v-if="operationButtonControl.operationButtonControl1" @click="operationButtonClick(1)">完成</div>
                  <div class="button-custom" v-if="!operationButtonControl.operationButtonControl1" @click="operationButtonClick(1)">撤销</div> -->
                </div>
              </div>
              <div class="event-process-item-card-content ellipsis-line-3">
                <!-- 值班人员和值班组长通过监控确认事件 -->
                {{item.content}}
              </div>
            </div>
            <!-- 静态列表 -->
            <!-- <div class="event-process-item-card">
              <div class="event-process-item-card-header">
                <div class="event-process-item-card-header-left">
                  <span class="event-process-item-card-header-left-title-label">通知：</span>
                  <span class="event-process-item-card-header-left-title-value">交通局执法中队</span>
                </div>
                <div class="event-process-item-card-header-right">
                  <div class="button-custom reported" v-if="operationButtonControl.operationButtonControl6" @click="operationButtonClick(6)">完成</div>
                  <div class="button-custom" v-if="!operationButtonControl.operationButtonControl6" @click="operationButtonClick(6)">撤销</div>
                </div>
              </div>
              <div class="event-process-item-card-content ellipsis-line-3">
                微信群里通知交通执法中队
              </div>
            </div>
            <div class="event-process-item-card">
              <div class="event-process-item-card-header">
                <div class="event-process-item-card-header-left">
                  <span class="event-process-item-card-header-left-title-label">处置：</span>
                  <span class="event-process-item-card-header-left-title-value">现场车辆和环境</span>
                </div>
                <div class="event-process-item-card-header-right">
                  <div class="button-custom reported" v-if="operationButtonControl.operationButtonControl7" @click="operationButtonClick(7, 'inspection')">派巡视单</div>
                  <div class="button-custom reported" v-if="operationButtonControl.operationButtonControl7" @click="operationButtonClick(7)">完成</div>
                  <div class="button-custom " v-if="!operationButtonControl.operationButtonControl7" @click="operationButtonClick(7)">撤销</div>
                </div>
              </div>
              <div class="event-process-item-card-content ellipsis-line-3">
                现场人员去现场进行围挡和交通疏解
              </div>
            </div>
            <div class="event-process-item-card">
              <div class="event-process-item-card-header">
                <div class="event-process-item-card-header-left">
                  <span class="event-process-item-card-header-left-title-label">处置：</span>
                  <span class="event-process-item-card-header-left-title-value">事故车辆</span>
                </div>
                <div class="event-process-item-card-header-right">
                  <div class="button-custom reported" v-if="operationButtonControl.operationButtonControl8" @click="operationButtonClick(8,'rescue')">派救援单</div>
                  <div class="button-custom reported" v-if="operationButtonControl.operationButtonControl8" @click="operationButtonClick(8)">完成</div>
                  <div class="button-custom " v-if="!operationButtonControl.operationButtonControl8" @click="operationButtonClick(8)">撤销</div>
                </div>
              </div>
              <div class="event-process-item-card-content ellipsis-line-3">
                现场人员根据实际情况处理车辆：自离、内拖、外拖
              </div>
            </div>
            <div class="event-process-item-card">
              <div class="event-process-item-card-header">
                <div class="event-process-item-card-header-left">
                  <span class="event-process-item-card-header-left-title-label">处置：</span>
                  <span class="event-process-item-card-header-left-title-value">现场围挡</span>
                </div>
                <div class="event-process-item-card-header-right">
                  <div class="button-custom reported" v-if="operationButtonControl.operationButtonControl9" @click="operationButtonClick(9)">派养护单</div>
                  <div class="button-custom reported" v-if="operationButtonControl.operationButtonControl9" @click="operationButtonClick(9)">完成</div>
                  <div class="button-custom " v-if="!operationButtonControl.operationButtonControl9" @click="operationButtonClick(9)">撤销</div>
                </div>
              </div>
              <div class="event-process-item-card-content ellipsis-line-3">
                现场人员解除围挡并清理现场
              </div>
            </div> -->
          </div>
           <div class="event-process-item" v-if="eventEndList.length>0">
            <EventProcessTitleComExt title="事件结束" :is-show-all-execution-text="isShowAllExecutionText(eventEndList)" @singleClickExecution="singleClickExecution(eventEndList)" />
            <div class="event-process-item-card" v-for="(item, index) in eventEndList" :key="index">
              <div class="event-process-item-card-header">
                <div class="event-process-item-card-header-left">
                  <span class="event-process-item-card-header-left-title-label">{{item.name}}</span>
                </div>
                <div class="event-process-item-card-header-right">
                  <template v-for="(btnIte, btnInd) in buttonShowList(item)" :key="btnInd">
                    <div class="button-text" v-if="btnIte.type=='text'">{{ btnIte.name }}</div>
                    <div class="button-custom" v-else @click="typeButtonClick(btnIte,item)">{{ btnIte.name }}</div>
                  </template>
                </div>
              </div>
              <div class="event-process-item-card-content ellipsis-line-3">
                <!-- 值班人员和值班组长通过监控确认事件 -->
                {{item.content}}
              </div>
            </div>
           </div>
          <div class="empty" v-if="eventCheckList.length==0&&eventDealList.length==0&&eventEndList.length==0">
            <img src="@/assets/img/icon-null.png" alt="..." />
            <div>尚未数据</div>
          </div>
        </div>
        <div v-if="curTabSelected === '事件进展'" class="dialog-body-content-custom-item" style="padding:12px 0;">
          <div class="tip-wrap">
            <!-- <el-icon color="#4f7aff"><ArrowDown /></el-icon> -->
            <span class="tip-text">尚有{{progressList.length}}个待处理步骤</span>
            <span class="look-all-btn" v-if="false">查看全部</span>
          </div>
          <div class="el-timeline-box infinite-list">
            <div
              class="el-timeline-item-wrapper"
              v-for="(activity, index) in progressList"
              :key="index"
              :color="activity.isProgress ? '#4f7aff' : '#e8e8e8'"
              :class="{'active-timeline': activity.isProgress}"
            >
              <div class="el-timeline-item-custom">
                <div class="action-box" :style="{color: activity.name ? '#4f7aff' : '#9d9d9d'}"> {{activity.name}}</div>
                <div class="action-info-box"> {{activity.content}}</div>
                <div class="personName-time-box" v-if="activity.createUserName || activity.recordCreateDate"> <span>{{activity.createUserName}}</span> <span>{{formatEmergencyStartTime(activity.recordCreateDate)}}</span></div>
                <div class="img-box" v-if="activity.docId">
                  <img v-for="(item,index) in activity.imgList" :key="index" :src="item" alt="">
                </div>
              </div>
             <div class="button-custom" @click="progressItemClick(activity)">{{ activity.name }}</div>
            </div>
            <!-- <el-timeline class="el-timeline-custom">
              <el-timeline-item
                class="el-timeline-item-wrapper"
                v-for="(activity, index) in progressList"
                :key="index"
                :color="activity.isProgress ? '#4f7aff' : '#e8e8e8'"
                :class="{'active-timeline': activity.isProgress}"
              >
                <div class="el-timeline-item-custom">
                  <div class="action-box" :style="{color: activity.isProgress ? '#4f7aff' : '#9d9d9d'}"> {{activity.curAction}}：<span>{{activity.actionTitle}}</span> </div>
                  <div class="action-info-box"> {{activity.actionInfo}}</div>
                  <div class="personName-time-box" v-if="activity.personName || activity.timestamp"> <span>{{activity.personName}}</span> <span>{{activity.timestamp}}</span></div>
                  <div class="img-box" v-if="activity.imgUrl">
                    <img v-for="(item,index) in activity.imgUrl" :key="index" :src="item" alt="">
                  </div>
                </div>
              </el-timeline-item>
            </el-timeline> -->
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
  <component
      :is="activeDetailDialogComponent"
      :dialogVisible="activeDetailDialogVisible"
      :appendToBody="true"
    ></component>
    <OutsourcingOrder ref="emergencyRef"  @orderSubmit="(data) => handleSubmit(data, 'emergency')" />
    <DiseaseOrder ref="DiseaseRef" @orderSubmit="(data) => handleSubmit(data, 'disease')" />
    <RecordDialog :itemInfo="itemInfo" :dialogVisible="RecordVisible" @update:dialogVisible="updateRecord" />
    <CtrlViewDialog :itemInfo="itemInfo" @update:ctrlViewDialogVisible="updateCtrlViewDialog" :dialogVisible="PreviewVisible"></CtrlViewDialog>
    <CtrlAllViewDialog :itemInfos="allItemInfo" @update:ctrlAllViewDialogVisible="updateCtrlAllViewDialog" :dialogVisible="PreviewAllVisible"></CtrlAllViewDialog>
 </div>
 <event-dialog :itemInfo="itemInfo" :duplicateDeviceList="duplicateDeviceList" :title="eventTitle" v-model:dialogVisible="eventDialogVisible" @closeDialog="closeDialog"></event-dialog>
</template>
<script lang="ts">
import EmergencyPatrol from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/EmergencyPatrolWorkOrder.vue'; // 应急巡视
import OutsourcingOrder  from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/orderForm.vue'; //应急外协工单(最新的)
import DiseaseOrder  from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/virusForm.vue'; //病害工单(最新的)
import RecordDialog  from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/record.vue'; //设备控制记录
// import ControlPreview  from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/controlPreview.vue'; //设备在线控制记录预览
import CtrlViewDialog  from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/ctrlViewDialog.vue'; //设备在线控制记录预览
import CtrlAllViewDialog  from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/CtrlAllViewDialog.vue'; //设备在线控制记录预览
import EmergencyRescue from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/EmergencyRescueWorkOrder.vue'; //应急救援
import EventDialog from "./eventDialog.vue"
export default {
  components: {
    EmergencyPatrol,
    OutsourcingOrder,
    DiseaseOrder,
    RecordDialog,
    // ControlPreview,
    CtrlViewDialog,
    CtrlAllViewDialog,
    EmergencyRescue
  }
}
</script>
<script lang="ts" setup>
import {watch,onMounted} from "vue";
import type { TabsPaneContext } from 'element-plus'
import { ElMessage, ElMessageBox } from 'element-plus'
import accidentImg1 from '@/assets/images/project/visualizedOperationScreen/accident-1.png';
import accidentImg2 from '@/assets/images/project/visualizedOperationScreen/accident-2.png';
import EventProcessTitleCom from "@/views/project/visualizedOperationScreen/components/EventProcessTitleCom.vue";
import EventProcessTitleComExt from "@/views/project/visualizedOperationScreen/components/EventProcessTitleComExt.vue";
import { formatEmergencyStartTime } from '@/utils/date'
import useStore from '@/store';
const { proxy }: any = getCurrentInstance();
const { app } = useStore();
const operationButtonControl = reactive({
  operationButtonControl1: true,
  operationButtonControl2: true,
  operationButtonControl3: true,
  operationButtonControl4: true,
  operationButtonControl5: true,
  operationButtonControl6: true,
  operationButtonControl7: true,
  operationButtonControl8: true,
  operationButtonControl9: true,
  operationButtonControl10: true,
  operationButtonControl11: true,
})
// const notifyVisualizedScreen:any = inject('notifyVisualizedScreen');
const activeDetailDialogComponent = ref<any>(null);
const activeDetailDialogVisible = ref(false);
// 立即派单弹窗模块
const emergencyRef = ref();
const DiseaseRef = ref();
// 工单弹窗弹出
const arrangeOrdersImmediately = (code) => {
  if (code === 'emergency') {//病害和故障维修工单
  const currentDate = new Date();
    currentDate.setHours(currentDate.getHours() + 5); // 增加5小时
    emergencyRef.value?.openDialog(
    {
      planEndTime: currentDate.getTime(),
      emergencyOrderClass: 'em_inspection'
    },
    { title: '立即派单' }//应急外协
    );
  }else if(code === 'disease'){
    DiseaseRef.value?.openDialog(
    { type: 'facility_disease', diseaseLevel: 'non_urgent_disease' },
    { title: '立即派单' }//病害联系单
    );
  }
}
// 工单提交
const handleSubmit = async(data,type) => {
  let obj={
    ...data,
    sourceId: props.info.id, // 事件id
    opStrategyBodyId: clickItemInfo.value.id, //预案策略id
    projectId: app.projectId
  }
  console.log('handleSubmit', obj);
  console.log('事件信息', clickItemInfo.value);
  const api = await proxy.$api();
  const method = type === 'emergency' ? 'saveEmergencyOrder' : 'saveDiseaseOrder';
  // const res = await api.api.opEmergencyRest[method].request(obj);
  const res = await api.api.opStrategyOrderRest[method].request(obj);
  if (res && res.success) {
    if(type === 'emergency'){
      emergencyRef.value?.handleClose();
    }else if(type === 'disease'){
      DiseaseRef.value?.handleClose();
    }
    getPendingDisposalList();
    getLogsList();
    ElMessage.success('操作成功');
  } else {
    ElMessage.error(res.message);
  }
}
const operationButtonClick = (index, flag?) => {
  // 派巡视单
  if(index === 7 && flag === 'inspection') {
    activeDetailDialogVisible.value = false;
    activeDetailDialogComponent.value = EmergencyPatrol;
    setTimeout(() => {
      activeDetailDialogVisible.value = true;
    }, 10);
    return
  }
  // 派救援单
  if(index === 8 && flag === 'rescue') {
    activeDetailDialogVisible.value = false;
    activeDetailDialogComponent.value = EmergencyRescue;
    setTimeout(() => {
      activeDetailDialogVisible.value = true;
    }, 10);
    return
  }
  operationButtonControl['operationButtonControl' + index] = !operationButtonControl['operationButtonControl' + index]
}


const props = defineProps({
  marginRight: {
    type: String,
    default: '500px' // 默认值
  },
  top: {
    type: String,
    default: '-27px' // 默认值
  },
  info:{
    type: Object,
    required: false,
    default: () => ({})
  },
});
const emits = defineEmits(['update:modelValue', 'closeDialog']);
const dialogVisible = ref<boolean>(true);
const handleAllProcess = () => {
  console.log('全过程一览');
}
const eventCheckList=ref([])//事件核实列表
const eventDispatchList=ref([])//事件派遣列表
const eventDealList=ref([])//事件处置列表
const eventEndList=ref([])//事件结束列表
// 计算属性来根据item.status返回按钮列表
const buttonShowList = computed(() => (item) => {
  if(!item.ruleConfig){
    return []
  }
  const ruleConfig = JSON.parse(item.ruleConfig);
  return item.status === 'undealed' ? ruleConfig.preExecution : ruleConfig.postExecution;
});
// 控制记录按钮
const RecordVisible=ref(false);//控制记录弹窗
const PreviewVisible=ref(false);//设备在线控制记录预览弹窗
const PreviewAllVisible=ref(false);//设备在线控制记录预览弹窗
const itemInfo=ref({});
const allItemInfo=ref<any[]>([]);
const duplicateDeviceList=ref({});
interface UpdateRecordValue {
  isRefresh: boolean;
  dialogVisible: boolean;
}
const updateRecord = (value: UpdateRecordValue) => {
  RecordVisible.value = value.dialogVisible;
  if(value.isRefresh){
    getPendingDisposalList();
    getLogsList();
  }
};
// 设备在线控制记录预览弹窗
const updateCtrlViewDialog = (data) => {
  PreviewVisible.value = data.ctrlViewDialogVisible;
   if(data.type=='update'){
    getPendingDisposalList();
    getLogsList();
  }
}

// 设备在线控制记录预览弹窗
const updateCtrlAllViewDialog = (data) => {
  PreviewAllVisible.value = data.ctrlAllViewDialogVisible;
  if(data.type=='update'){
    getPendingDisposalList();
    getLogsList();
  }
}

// 一键执行的功能（只考虑机电设备的情况）
const singleClickExecution = async (strategyBodyData: any[]) => {
  allItemInfo.value = []
  const api = await proxy.$api();
  if(!strategyBodyData || strategyBodyData.length === 0) return

  let deviceStrategyMap = new Map()
  let deviceQueuePromises:any[] = []
  strategyBodyData.forEach((body:any,index) => {
    const ruleConfig = JSON.parse(body.ruleConfig);
    // 预案的状态为未处理，且预案的内容里有预览和发布，认为是需要一键执行的内容
    if(body.status === 'undealed' && ruleConfig.preExecution && ruleConfig.preExecution.map(item =>item.code).includes('publishQueue')) {
      deviceStrategyMap.set(body.id, ruleConfig.controlStrategyList.map(item=> item.id))
      let obj={
        direction:props.info.direction,
        controlStrategyIdList: ruleConfig.controlStrategyList.map((item:any) => item.id),
        projectId: app.projectId,
        sourceType: 'op_strategy_control',
        businessId: body.id // 策略opStrategyBody.id
      }
      deviceQueuePromises.push(api.api.opControlQueueRest.addByStrategy.request(obj));
      allItemInfo.value.push(body);
    }
  })

  const result = await Promise.all(deviceQueuePromises)
  let isPreview = false;
  if(result.length > 0){
    result.forEach(item => {
      if(item.result && item.result.deviceAdded) isPreview = true;
    })
  }
  if(isPreview){
    PreviewAllVisible.value = true;
  } else {
    ElMessage.warning('该过程无机电设备需要下控');
  }
}

// 判断是否显示‘全部一键执行’
const isShowAllExecutionText=(data: any[])=>{
  let isShow = false;
  if(data && data.length > 0){
    data.forEach(item => {
      const ruleConfig = JSON.parse(item.ruleConfig);
      if(item.status === 'undealed' && ruleConfig.preExecution && ruleConfig.preExecution.map(item =>item.code).includes('publishQueue')) {
        isShow = true;
      }
    })
  }
  return isShow;
}

const clickItemInfo=ref({})
const typeButtonClick = (btnIte, item) => {
  clickItemInfo.value=item
  if(btnIte.type==='button'&&btnIte.code==='completement'){//name==='完成'
    successMessage(item)
  }else if(btnIte.type==='button'&&(btnIte.code==='publishQueue')){//name==='预览和发布'
    previewAndPublish(item)
  }else if(btnIte.type==='button'&&(btnIte.code==='goPublish')){//去发布
    // previewAndPublish(true)
    itemInfo.value=item
    PreviewVisible.value=true
  }else if(btnIte.type==='button'&&(btnIte.code==='emergency'||btnIte.code==='disease')){//name==='立即派单' emergency外协工单弹窗  disease病害工单弹窗
    arrangeOrdersImmediately(btnIte.code)
  }
};
// 事件进展中的按钮事件
const progressItemClick=(item)=>{
  if((item)){//控制记录弹窗
    itemInfo.value=item
    RecordVisible.value=true
  }else if((item.code==='emergency2')){//设备在线控制预览弹窗
    itemInfo.value=item
    PreviewVisible.value=true
  }
}
// 点击完成调用的接口
const successMessage = async (item) => {
  try {
    const confirm = await ElMessageBox.confirm(
      '确认完成?',
      '提示',
      {
        confirmButtonText: '确认',
        cancelButtonText: '取消',
        type: 'warning',
      }
    );
    if (confirm) {
      const api = await proxy.$api();
      const res = await api.api.opStrategyBodyRest.updateStatus.request({ id: item.id });
      if (res && res.success) {
        getPendingDisposalList();
        getLogsList();
        ElMessage.success('操作成功');
      } else {
        ElMessage.error(res.message);
      }
    }
  } catch (error) {
    console.error('操作被取消或发生错误', error);
  }
};
onMounted(() => {
  getPendingDisposalList();
  getLogsList();
})
// 获取待处置列表
const getPendingDisposalList = async() => {
  let obj={
    id:props.info.id,
    eventCategoryId: props.info.eventCategoryId, // 事件分类
    type: "road_event",
    params: {
      attachedFactor: props.info.attachedFactor||'',
      occupiedLane: props.info.occupiedLane,
      useSide: props.info.useSide,
      structureId: props.info.structureId
    }
  }
  const api = await proxy.$api();
  const res = await api.api.opStrategyBodyRest.execute.request(obj);
  if (res && res.success) {
    eventCheckList.value = res.result.event_check ?? [];
    eventDispatchList.value = res.result.event_dispatch ?? [];
    eventDealList.value = res.result.event_deal ?? [];
    eventEndList.value = res.result.event_end ?? [];
  } else {
    if (res) ElMessage.error(res.message);
  }
}
// 获取事件进展列表
const getLogsList = async() => {
  const api = await proxy.$api();
  const res = await api.api.opEmergencyRest.getLogs.request({id:props.info.id});
  // const res = await api.api.opEmergencyRest.getLogs.request({id:2});//测试数据
  if (res && res.success) {
    // progressList.value = res.result
    // 为每个活动项添加图片列表
    progressList.value = await Promise.all(res.result.map(async (activity) => {
      if (activity.docId) {
        activity.imgList = await getattachList(activity.docId);
      } else {
        activity.imgList = [];
      }
      return activity;
    }));
  } else {
    if (res) ElMessage.error(res.message);
  }
}
// 获取图片列表
async function getattachList(docId) {
  const api = await proxy.$api();
  const res = await api.api.docRest.attachList.request({docId: docId});
  if(res && res.success) {
    return res.result.map((item:any) => app.fileUrl + 'img/'+item.fileName);
  }
  return [];
}
const handleImmediateProcessing = () => {
  ElMessageBox.confirm(
    '确定立即处置？',
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }
  )
    .then(() => {
      ElMessage({
        type: 'success',
        message: '立即处置成功!',
      })
      dialogVisible.value = false;
    })
};
const activeName = ref('queueLength')
const handleClick = (tab: TabsPaneContext) => {
  console.log(tab)
}
const curTabSelected = ref('待处置');
const handleTabChange = (tab: string) => {
  curTabSelected.value = tab;
}
const eventTitle=ref("弹出框")
const eventDialogVisible=ref(false)
const closeDialog=() => {
  dialogVisible.value=false
  emits('closeDialog')
}
const previewAndPublish = async(item) => {
  let obj={
    direction:props.info.direction,
    controlStrategyIdList: item.ruleConfig? (JSON.parse(item.ruleConfig).controlStrategyList).map((item:any) => item.id) : [],
    projectId: app.projectId,
    sourceType: 'op_strategy_control',
    businessId: item.id // 策略opStrategyBody.id
  }
  const api = await proxy.$api();
  const res = await api.api.opControlQueueRest.addByStrategy.request(obj);
    if (res && res.success) {
    if(!res.result.deviceAdded){
      ElMessage.warning('未选择设备，请选择设备后再发布');
    }else if(res.result.deviceAdded){
      itemInfo.value=item
      // if(res.result.duplicateDeviceList.length>0){
      //   duplicateDeviceList.value=res.result.duplicateDeviceList
      //   eventDialogVisible.value=true
      // }else{
       PreviewVisible.value=true
      // }
    }
  } else {
    ElMessage.error(res.message);
  }
}
interface Activity {
  docId?: string;
  imgList?: string[];
}

const progressList = ref<Activity[]>([]);
// const progressList = [
//   {
//     curAction:'处置',
//     actionTitle:'事故车辆',
//     actionInfo:'根据现场实际情况处理车辆：自离、内托、外托',
//   },
//   {
//     curAction:'处置',
//     actionTitle:'现场交通和环境',
//     actionInfo:'现场围挡和交通疏解',
//   },
//   {
//     curAction:'现场反馈',
//     actionTitle:'交警已到达',
//     actionInfo:'交警正在处理事故',
//     personName:'张三三',
//     timestamp: '2024-07-10 11:10:12',
//     imgUrl:[accidentImg1,accidentImg2,accidentImg1],
//     isProgress:true
//   },
//   {
//     curAction:'通知',
//     actionTitle:'交警执法',
//     actionInfo:'拨打交警电话通知交警',
//     personName:'张三三',
//     timestamp: '2024-07-10 11:07:12',
//     isProgress:true
//   },
//   {
//     curAction:'操作',
//     actionTitle:'射流风机',
//     actionInfo:'打开射流风机',
//     personName:'张三三',
//     timestamp: '2024-07-10 11:06:12',
//     isProgress:true
//   },
//   {
//     curAction:'操作',
//     actionTitle:'可变情报板',
//     actionInfo:'切换情报板内容 提醒来往车辆。节目播放内容为【前方交通事故 谨悄驾驶】',
//     personName:'张三三',
//     timestamp: '2024-07-10 11:05:12',
//     isProgress:true
//   },
//   {
//     curAction:'操作',
//     actionTitle:'车道指示器',
//     actionInfo:'将事故所在车道指示器关闭',
//     personName:'张三三',
//     timestamp: '2024-07-10 11:04:12',
//     isProgress:true
//   },
//   {
//     curAction:'确认',
//     actionTitle:'事件情况',
//     actionInfo:'值班人员和值班长通过监控确认事件',
//     personName:'张三三',
//     timestamp: '2024-07-10 11:03:12',
//     isProgress:true
//   },
// ]
</script>
<style lang="scss" scoped>
.detail-dialog-process-wrapper {
  :deep(.el-dialog) {
    width: 384px!important;
    max-height: max-content;
    background: #fff!important;
    // top:-27px !important;
    // margin-right: 500px !important;
    .el-dialog__header {
      padding: 0 !important;
    }
    .el-dialog__body {
      padding: 0 !important;
      max-height: max-content;
    }
    .el-dialog__footer {
      padding: 0 !important;
    }
    .dialog-header {
      position: relative;
      height: 40px;
      display: flex;
      align-items: end;
      justify-content: space-between;
      background: #4f7aff;
      border-radius: 4px 4px 0 0;
      padding: 0 4px;
      .dialog-header-left ,.dialog-header-right{
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        height: calc(100% - 5px);
        font-size: 16px;
        font-family: Microsoft YaHei, Microsoft YaHei-Regular;
        text-align: center;
        color: #ffffff;
        cursor: pointer;
        &.active{
          color: #1e6ace;
          background: #fff;
          border-radius: 4px 4px 0 0;
        }
      }
      .close-icon {
        cursor: pointer;
        position: absolute;
        right: -10px;
        top: -10px;
        width: 38px;
        height: 38px;
        background: #ffffff;
        border-radius: 19px;
      }
    }
    pointer-events: auto;
  }
  .dialog-body-content-custom {
    height: 650px;
    padding: 12px;
    padding-top: 0px;
    background: #fff;
    .el-form-item-custom {
      margin-top: -10px;
    }
  }
  .el-form-item-custom-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    .el-form-item-custom-button {
      font-family: Microsoft YaHei, Microsoft YaHei-Regular;
      font-weight: 400;
      text-align: left;
      color: #ffffff;
      text-align: center;
      font-size: 12px;
      width: 84px;
      height: 22px;
      line-height: 22px;
      background: #4f7aff;
      border-radius: 5px;
      cursor: pointer;
      &:hover {
        background: #1e6ace;
      }
    }
  }
  .detail-info-content{
    .detail-card{
      width: 100%;
      height: 110px;
      background: #f3f8ff;
      border-radius: 7px;
      .detail-card-header{
        font-size: 14px;
        font-family: Microsoft YaHei, Microsoft YaHei-Bold;
        font-weight: 700;
        color: #262626;
        width: 100%;
        height: 31px;
        background: #deebfe;
        border-radius: 7px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .detail-card-content{
        display: flex;
        align-items: center;
        justify-content: space-around;
        height: 80px;
        .detail-card-content-item{
          text-align: center;
          .detail-card-content-item-value{
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 16px;
            color: #44C6FF;
          }
          .detail-card-content-item-label{
            font-size: 12px;
            color: #262626;
          }
        }
      }
    }
  }
  .congestion-risk{
    height: 44px;
    width: 100%;
    background: #e6e6e6;
    border-radius: 7px;
    margin-top: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    color: #63a103;
    font-family: Microsoft YaHei, Microsoft YaHei-Bold;
    font-weight: 700;
  }
  .traffic-situation{
    margin-top: 14px;
    .traffic-situation-header{
      font-size: 16px;
      font-family: Microsoft YaHei, Microsoft YaHei-Bold;
      font-weight: 700;
      text-align: left;
      color: #262626;
      line-height: 24px;
    }
  }
  .demo-tabs{
    :deep(.el-tabs__item){
       width: auto;
    }
  }
  .traffic-situation-content-item{
    width: 100%;
    height: 180px;
    background: #f3f8ff;
    border-radius: 7px;
  }
  .dialog-footer{
    text-align: center;
    margin-bottom: 15px;
  }
  .middle-color{
    color:#f59a23 !important;
  }
  .bad-color{
    color:#FF4A4A !important;
  }
  .event-process-item-card{
    width: 100%;
    padding: 12px;
    margin-top: 6px;
    background: linear-gradient(114deg,#f2f7ff 8%, #e0ecfc 91%);
    border-radius: 6px;
    box-shadow: 3px 3px 6px 0px rgba(0,0,0,0.07);
    .event-process-item-card-header{
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 10px;
      .event-process-item-card-header-left{
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: Microsoft YaHei, Microsoft YaHei-Regular;
        .event-process-item-card-header-left-title-label{
          font-size: 14px;
          font-weight: 700;
          color: #262626;
        }
        .event-process-item-card-header-left-title-value{
          font-size: 14px;
          font-weight: 700;
          color: #4B4B4B;
          margin-left: 10px;
        }
      }
      .event-process-item-card-header-right{
        display: flex;
      }
      .button-custom{
        // width: 56px;
        width: 62px;
        height: 20px;
        background: #4f7aff;
        border-radius: 6px;
        font-size: 12px;
        font-family: Microsoft YaHei, Microsoft YaHei-Regular;
        font-weight: 400;
        text-align: center;
        line-height: 19px;
        color: #ffffff;
        margin-left: 6px;
        cursor: pointer;
        &:hover{
          color: #ffffff;
          border-color: rgb(121.3,187.1,255);
          background-color: rgb(121.3,187.1,255);
          outline: none;
        }
      }
      .button-text{
        width: 62px;
        height: 20px;
        border-radius: 6px;
        font-size: 12px;
        font-family: Microsoft YaHei, Microsoft YaHei-Regular;
        font-weight: 400;
        text-align: center;
        line-height: 19px;
        margin-left: 6px;
       background: #e4efe3;
      border: 1px solid #45cf36;
      color: #45cf36;
      }
      .reported{
        background: #e4efe3;
        border: 1px solid #45cf36;
        color: #45cf36;
        &:hover{
          color: rgba(69,207,54,0.6);
          border-color: rgba(69,207,54,0.6);
          background-color: rgba(228,239,227,0.6);
          outline: none;
        }
      }
      .link-custom{
        margin-left: 6px;
        &:after {
            content: "";
            position: absolute;
            left: 0;
            right: 0;
            height: 0;
            bottom: 2px;
            border-bottom: 1px solid var(--el-link-hover-text-color);
        }
      }
    }
    .event-process-item-card-content{
      font-size: 12px;
      font-family: Microsoft YaHei, Microsoft YaHei-Regular;
      font-weight: 400;
      text-align: left;
      color: #979797;
    }
  }
  .ellipsis-line-3{
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
    overflow: hidden;
  }
  .infinite-list {
    overflow-x: hidden;
    overflow-y: auto;
    padding-right: 5px;
    // 自定义滚动条样式
    &::-webkit-scrollbar {
      width: 6px;
      background-color: transparent;
    }

    &::-webkit-scrollbar-thumb {
      background-color: #c7c9cc;
      border-radius: 3px;
    }

    &::-webkit-scrollbar-track {
      background-color: transparent;
      border-radius: 3px;
    }
  }
  .tip-wrap{
    display: flex;
    align-items: center;
    .tip-text{
      font-size: 14px;
      font-family: Microsoft YaHei, Microsoft YaHei-Regular;
      font-weight: 400;
      color: #4f7aff;
    }
    .look-all-btn{
      width: 66px;
      height: 20px;
      font-size: 12px;
      font-family: Microsoft YaHei, Microsoft YaHei-Regular;
      font-weight: 400;
      text-align: center;
      line-height: 20px;
      color: #ffffff;
      background: #4f7aff;
      border-radius: 6px;
      margin-left: 10px;
    }
  }
  .el-timeline-box{
    height: 590px;
    padding-top: 10px;
  }
  .el-timeline-custom{
    padding-left: 2px;
  }
  .el-timeline-item-custom{
    font-family: Microsoft YaHei, Microsoft YaHei-Bold;
    color: #9d9d9d;
  }
  .action-box{
    font-weight: 700;
    font-size: 14px;
    margin-top: 5px;
  }
  .action-info-box{
    font-size: 12px;
    margin-top: 5px;
  }
  .personName-time-box{
    font-size: 12px;
    margin-top: 5px;
  }
  .img-box{
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    margin-top: 10px;
    img{
      margin-right: 10px;
      margin-bottom: 10px;
      object-fit: cover;
      max-width: calc(50% - 10px);
    }
  }
  .active-timeline{
    :deep(.el-timeline-item__tail){
      border-left-color: #4f7aff;
    }
  }
  :deep .el-overlay {
    pointer-events: none; /* 使蒙版不影响鼠标事件 */
    background-color: transparent;
  }
}
.el-timeline-item-wrapper{
  margin-bottom: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  .button-custom{
    width: 62px;
    height: 20px;
    background: #4f7aff;
    border-radius: 6px;
    font-size: 12px;
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    font-weight: 400;
    text-align: center;
    line-height: 19px;
    color: #ffffff;
    margin-left: 6px;
    cursor: pointer;
    &:hover{
      color: #ffffff;
      border-color: rgb(121.3,187.1,255);
      background-color: rgb(121.3,187.1,255);
      outline: none;
    }
  }
}
 .empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  margin-top: 49%;
  div {
    margin-top: 5px;
    font-size: 12px;
    font-weight: 400;
    color: #262626;
    line-height: 17px;
  }
  img {
    width: 56px;
  }
}
</style>


