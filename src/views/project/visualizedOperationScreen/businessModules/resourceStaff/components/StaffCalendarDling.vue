<template>
  <div>
  <!-- 预案处置 -->
  <div  class="detail-dialog-wrapper">
    <el-dialog v-model="dialogVisible" width="384"  center draggable :show-close="false" @close="closeDialog" :close-on-click-modal="false" :style="{ marginRight: marginRight, top: top }">
       <template #header="{ close }">
        <div class="disfr jsb">
          <div class="disfr ac titleBox">人员工作日历</div>
          <img
            src="@/assets/img/closebtn.png"
            alt=""
            class="closeimg"
            @click="closeDialog"
          />
        </div>
      </template>
      <div>
        <div class="dateSelectBox disfr ac jsb">
          <el-date-picker
            v-model="dateRange"
            type="daterange"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            :clearable="false"
            style="width: 10px"
            @change="changeDate"
          />
          <el-radio-group
            v-model="dateType"
            @change="changeDateType"
            style="margin-left: 10px"
          >
            <el-radio-button label="today">今天</el-radio-button>
            <el-radio-button label="thisWeek">本周</el-radio-button>
            <el-radio-button label="thisMonth">本月</el-radio-button>
          </el-radio-group>
        </div>
        <div class="contentBox">
          <div class="dataBox" v-if="!empty">
            <!-- 时间轴 -->
            <div class="scrollable-row hour-row fz12 color8c">
              <div class="cell fixed-column1 w53h35"></div>
              <div
                v-for="(hour, index) in hours"
                :key="index"
                class="cell hour-cell"
              >
                {{ hour }}
              </div>
            </div>
            <!-- 列表数据 -->
            <div
              class="scrollable-row row"
              v-for="(person, personIndex) in workData"
              :key="personIndex"
            >
              <div class="cell person-cell fixed-column fz12 color8c w53h35">
                {{ person.name }}
              </div>
              <div class="progressOut">
                <div class="disfr jc ac progressIn">
                  <div
                    v-for="(task, taskIndex) in person.tasks"
                    :key="taskIndex"
                    class="cell task-cell"
                    :style="{
                      backgroundColor: task.content ? '#f44336' : '#4caf50'
                    }"
                  >
                    <el-tooltip :content="task.content" placement="top">
                      <div class="eventName">
                        {{ extractChineseText(task.content) }}
                      </div>
                    </el-tooltip>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="emptyBox disfr ac jc" v-if="empty">
            <img src="@/assets/img/icon-null.png" alt="..." />暂无人员排班计划
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
 </div>
</template>
<script lang="ts">
export default {
  components: {
  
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
import { formatEmergencyStartTime,formatTimeStandard } from '@/utils/date'
import useStore from '@/store';
const { proxy }: any = getCurrentInstance();
const { app } = useStore();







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
const emits = defineEmits(['closeDialog']);
const dialogVisible = ref<boolean>(true);
const currentDate = new Date();

const dateRange = ref([
  new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate(), 0, 0, 0, 0), // 定义格式 00:00:00.000
  new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate(), 23, 59, 59, 999) // 定义格式 23:59:59.999
]);
const dateType = ref('today');
const changeDateType = (val) => {
  const currentDate = new Date();
  let startDate, endDate;
  if (val === 'today') {
    startDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate(), 0, 0, 0, 0);
    endDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate(), 23, 59, 59, 999);
  } else if (val === 'thisWeek') {
    const firstDayOfWeek = new Date(currentDate);
    firstDayOfWeek.setDate(currentDate.getDate() - currentDate.getDay()); 
    startDate = new Date(firstDayOfWeek.getFullYear(), firstDayOfWeek.getMonth(), firstDayOfWeek.getDate(), 0, 0, 0, 0);
    
    const lastDayOfWeek = new Date(firstDayOfWeek);
    lastDayOfWeek.setDate(firstDayOfWeek.getDate() + 6);
    endDate = new Date(lastDayOfWeek.getFullYear(), lastDayOfWeek.getMonth(), lastDayOfWeek.getDate(), 23, 59, 59, 999);
  } else if (val === 'thisMonth') {
    startDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1, 0, 0, 0, 0);
    endDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0, 23, 59, 59, 999); 
  }
  dateRange.value = [startDate, endDate];
  getInit()
};

const hours = ref([]);
// 模拟车辆工作数据
const empty=ref(true)
const workData = ref([]);
const changeDate=async ()=>{
  const startDate = dateRange.value[0];
  const endDate = dateRange.value[1];
  const currentDate = new Date();
  const startOfToday = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate(), 0, 0, 0, 0);
  const endOfToday = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate(), 23, 59, 59, 999);
  if (startDate.getTime() === startOfToday.getTime() && endDate.getTime() === endOfToday.getTime()) {
    dateType.value = 'today';
  } 
  else if (startDate.getDay() === 0 && endDate.getDay() === 6 && startDate.getTime() <= endDate.getTime()) {
    dateType.value = 'thisWeek';
  } 
  else if (startDate.getDate() === 1 && endDate.getMonth() === startDate.getMonth() + 1 && endDate.getDate() === 0) {
    dateType.value = 'thisMonth';
  } else {
    dateType.value = ''; 
  }
  getInit()
}
onMounted(() => {
   getInit()
  getTimeList()// 获取时间轴
})
const getInit=async()=>{
  let params={
    projectId: app.projectId,
    startTime:formatTimeStandard(dateRange.value[0]),
    endTime:formatTimeStandard(dateRange.value[1],true),
  }
    const api = await proxy.$api();
  const res = await api.api.operationsManagementRest.getOpStaffWorkOrderCalendar.request(
    params
  );
  if(res&&res.success){
    empty.value=res.result.length>0?false:true
    getTimeList()
    handleData(res.result)
  }else{
    ElMessage.error(res.message)
  }
}
// 获取时间轴
const getTimeList = () => {
  const start = new Date(dateRange.value[0]); 
  const end = new Date(dateRange.value[1]);
  end.setHours(23, 0, 0, 0); 
  const hoursArray = [];
  while (start <= end) {
    const formattedDate = `${start.getFullYear()}-${(start.getMonth() + 1).toString().padStart(2, '0')}-${start.getDate().toString().padStart(2, '0')} ${start.getHours().toString().padStart(2, '0')}:00:00`;
    hoursArray.push(formattedDate);
    start.setHours(start.getHours() + 1); 
  }
  hours.value = hoursArray; 
};
// 处理数据
const handleData = (dataList) => {
  const newWorkData = []; 
  dataList.forEach(user => {
    const userWorkData = {
      name: user.receiveUserName, 
      tasks: [] 
    };

    hours.value.forEach(hour => {
      let content = '';
      const [hourDate, hourTime] = hour.split(' '); 
      const hourComparison = `${hourDate} ${hourTime.split(':')[0]}`; 
      user.opEmergencyOrderList.forEach(order => {
        const orderReceiveTime = new Date(order.receiveTime);
        const orderPlanEndTime = new Date(order.planEndTime);

        if (orderPlanEndTime > orderReceiveTime) {
          const startHour = new Date(orderReceiveTime);
          const endHour = new Date(orderPlanEndTime);
          startHour.setMinutes(0, 0, 0); 
          endHour.setMinutes(0, 0, 0); 
          while (startHour <= endHour) {
            const formattedStartHour = `${startHour.getFullYear()}-${(startHour.getMonth() + 1).toString().padStart(2, '0')}-${startHour.getDate().toString().padStart(2, '0')} ${startHour.getHours().toString().padStart(2, '0')}:00:00`;
            if (formattedStartHour === hour) {
              content += `${order.receiveTime} ${order.eventCategoryName} ${order.planEndTime}, `;
            }
            startHour.setHours(startHour.getHours() + 1); 
          }
        }
      });
      if (content) {
        content = content.slice(0, -2); 
      }
      userWorkData.tasks.push({
        time: hour, 
        content: content 
      });
    });
    newWorkData.push(userWorkData);
  });

  workData.value = newWorkData; 
  console.log(newWorkData, '处理数据');
};
// 处理列表车辆任务显示
const extractChineseText=(data)=> {
  if(!data){
    return ''
  }
    let chineseTexts = [];
    if (data.includes(',')) {
        const segments = data.split(',');
        segments.forEach(segment => {
            const chineseTextMatch = segment.match(/[\u4e00-\u9fa5]+/g);
            if (chineseTextMatch) {
                chineseTexts.push(...chineseTextMatch); 
            }
        });
    } else {
        const chineseTextMatch = data.match(/[\u4e00-\u9fa5]+/g);
        if (chineseTextMatch) {
            chineseTexts.push(...chineseTextMatch); 
        }
    }
    return chineseTexts.join(' ');
}

const closeDialog=() => {
  dialogVisible.value=false
  emits('closeDialog')
}
</script>
<style lang="scss" scoped>
.detail-dialog-wrapper {
  :deep(.el-dialog) {
    width: 486px !important;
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
      padding: 20px !important;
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
.titleBox {
  max-width: 270px;
  overflow: hidden !important;
  .title-text {
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    white-space: nowrap !important;
    width: 100% !important;
    display: block !important;
  }
}
.disfr {
  display: flex;
}
.ac {
  align-items: center;
}
.jsb {
  justify-content: space-between;
}
.jc {
  justify-content: center;
}
.closeimg {
  width: 28px;
  height: 28px;
  color: #ffffff;
  margin-right: 3px;
  margin-top: 5px;
}
.contentBox {
  margin-top: 20px;
  padding: 10px;
  border-radius: 4px;
  overflow: hidden;
}
.dataBox {
  width: 437px;
  height: 300px;
  overflow-x: auto;
  overflow-y: auto;
  position: relative;
}
.row {
  position: relative;
  align-content: center;
  border-radius: 14px;
  height: 35px;
}
.cell {
  padding: 5px;
  text-align: center;
  width: 53px;
  height: 30px;
  box-sizing: border-box;
  font-size: 12px;
}
.no-border {
  border: none;
}
.hour-cell {
  width: 77px;
  height: 34px;
  background-color: #f0f0f0;
}
.person-cell {
  background-color: #e0e0e0;
}
.task-cell {
  cursor: pointer;
  width: 77px; /* Set width for task cells */
  height: 28px; /* Set height for task cells */
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis; /* Add ellipsis for overflow */
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 14px;
  background: #4caf50; /* Background color for task cells */
  color: #ffffff; /* Text color */
  &:hover {
    background-color: #ccc; /* Change background on hover */
  }
}
.fixed-column {
  position: sticky;
  left: 0;
  top: 0;
  background: #ffffff;
  border: 1px solid #d9d9d9;
  z-index: 2000;
}
.hour-row {
  position: sticky;
  top: 0;
  background: #ffffff;
  z-index: 4000;
}
.fixed-column1 {
  position: sticky;
  top: 0;
  left: 0;
  background: #ffffff;
  z-index: 3000;
}
.scrollable-row {
  display: flex;
  width: fit-content;
}
.color8c {
  color: #8c8c8c;
}
.fz12 {
  font-size: 12px;
}
.w53h35 {
  width: 53px;
  height: 35px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.progressOut {
  background: #fff;
  height: 34px;
  display: flex;
  justify-content: center;
  align-items: center;
  .progressIn {
    background: #4caf50;
    height: 28x;
    border-radius: 14px;
    .eventName {
      width: 77px;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
  }
}
.emptyBox {
  height: 300px;
  flex-direction: column;
  img {
    margin-bottom: 10px;
    width: 56px;
  }
}
</style>
