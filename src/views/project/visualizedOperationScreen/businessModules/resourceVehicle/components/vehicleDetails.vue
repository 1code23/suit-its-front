<template>
  <div v-if="dialogVisible" :style="dialogStyle" class="video-alarm-dialog">
    <div class="my-header">
      <div class="my-header-left">
        <el-icon color="#ffffff" size="20"><Tickets /></el-icon>
        <span class="dialog-title">{{ dialogInfo.licensePlate }}</span>
      </div>
      <div class="my-header-right">
        <el-icon
          @click="closeDialog(false)"
          color="#ffffff"
          size="24"
          class="el-icon--left"
          ><Close
        /></el-icon>
      </div>
    </div>
    <!-- 中间内容 -->
    <div class="form-content">
      <div class="center-cont">
        <div class="staff-title">
          基本信息
          <el-tag
            :color="WORK_STATUS[dialogInfo.workStatus].color"
            style="color: #ffffff"
          >
            {{ WORK_STATUS[dialogInfo.workStatus].label }}
          </el-tag>
        </div>
        <div class="staff-head">
          <img
            class="staff-image"
            style="width: 120px; object-fit: contain"
            :src="getImg(dialogInfo.fileName)"
          />
          <div class="staff-head-info">
            <!-- <div class="staff-head-m">

                <div><span>性别:{{ dialogInfo.sex=='1'?'男':'女' }}</span></div>
                <div><span>年龄:{{ dialogInfo.age }}</span></div>
              </div> -->
            <div><span>车内人员：</span></div>
            <div>
              <span>车辆类型：{{ dialogInfo.vehicleType }}</span>
            </div>
            <div>
              <span>单位：{{ dialogInfo.orgName }}</span>
            </div>
            <div>
              <span>当前位置：{{ dialogInfo.orgName }}</span>
            </div>
          </div>
        </div>
        <el-divider></el-divider>
        <div class="dialog-info" style="font-weight: bold">基本信息</div>
        <div style="display: flex; gap: 1px">
          <div class="dialog-info-box-left">
            <div class="dialog-info-title">今日工单：</div>
            <div class="dialog-info-title">当前工单：</div>
            <div class="dialog-info-title">关联事件：</div>
            <div class="dialog-info-title">当前进度：</div>
            <div class="dialog-info-title">同行人员：</div>
            <div class="dialog-info-title">使用车辆：</div>
          </div>
          <div class="dialog-info-box-right">
            <div class="dialog-info">
              {{ workOrderLength}}
            </div>
            <div class="dialog-info">
              {{ currentWorkOrder?.name || '--' }}
            </div>
            <div class="dialog-info"> {{ currentWorkOrder?.emergencyStructureName }}{{ currentWorkOrder?.eventCategoryName||'--' }}</div>
             <div class="dialog-info">{{ typeFilterChange(opEmergencyNodeList,currentWorkOrder?.opEmergencyNode) }}</div>
            <div class="dialog-info">{{currentWorkOrder?.companionName|| '--' }}</div>
            <div class="dialog-info">{{currentWorkOrder?.licensePlate ||'--' }}</div>
          </div>
        </div>
        <div class="button-container">
          <el-button
            type="primary"
            @click="prevWorkOrder"
            :disabled="isPrevDisabled||vehicleOrders.length==0"
            >上一个</el-button
          >
          <el-button
            type="primary"
            @click="nextWorkOrder"
            :disabled="isNextDisabled||vehicleOrders.length==0"
            >下一个</el-button
          >
        </div>
      </div>
    </div>
  </div>
</template>
        <script setup lang="ts">
import { Tickets } from '@element-plus/icons-vue';
import { typeFilterChange } from '@/utils/filter.ts';
import { ElMessage } from 'element-plus';
const { proxy }: any = getCurrentInstance();
import useStore from '@/store';
import { getImg } from '@/utils';
const { app } = useStore();
const WORK_STATUS = {
  '0': { color: '#15af15', label: '空闲中' },
  '1': { color: '#ff0000', label: '工作中' }
};
const opEmergencyNodeList=[
  {code:0,name:'生成'},
  {code:1,name:'接单'},
  {code:2,name:'到达'},
  {code:3,name:'处置'},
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

onMounted(() => {
  getVehicleOrders();
});
//根据code返回name
const getNameByCode = (val, dictType) => {
  if (!val) return;
  const findObj = app.dictMap[dictType].find(item => {
    return item.code == val;
  });
  return findObj?findObj.name:val;
};
const workOrderLength = computed(() => {
  return vehicleOrders.value.length || 0;
});
const vehicleOrders = ref([]);
const currentIndex = ref(0);
const currentWorkOrder = ref({});
const isPrevDisabled = ref(true);
const isNextDisabled = ref(false);
//获取人员统计
async function getVehicleOrders() {
  const currentDate = new Date() as any; //当前时间
  const startOfDay = new Date(currentDate) as any; // 创建当日0点时间对象
  startOfDay.setHours(0, 0, 0, 0); // 重置时分秒毫秒
  const elapsed = currentDate - startOfDay;
  const receiveEndTime = formatDate(currentDate);
  // 计算一天前的当前时间
  // const nextDayDate = new Date(
  //   currentDate.getTime() - 24 * 60 * 60 * 1000 - elapsed
  // );
  const nextDayDate = new Date(currentDate.getTime() - elapsed);
  const receiveStartTime = formatDate(nextDayDate);
  let params = {
    projectId: app.projectId,
    equipmentId: props.dialogInfo.id,
    // equipmentId:"21",
    receiveStartTime: '2024-01-02 15:04:05.000',
    receiveEndTime: '2025-03-29 15:04:05.000'
  };
  const api = await proxy.$api();
  const res = await api.api.operationsManagementRest.getVehicleOrders.request(
    params
  );
  if (res && res.success) {
    vehicleOrders.value = res.result.workOrderList||[];
    currentWorkOrder.value = vehicleOrders.value[currentIndex.value];
    console.log('工单', vehicleOrders.value);
  } else {
    if (res) ElMessage.error(res.message);
  }
}

const prevWorkOrder = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--;
    currentWorkOrder.value = vehicleOrders.value[currentIndex.value];
  }
  updateButtonStates();
};

const nextWorkOrder = () => {
  if (currentIndex.value < vehicleOrders.value.length - 1) {
    currentIndex.value++;
    currentWorkOrder.value = vehicleOrders.value[currentIndex.value];
  }
  updateButtonStates();
};

const updateButtonStates = () => {
  isPrevDisabled.value = currentIndex.value === 0;
  isNextDisabled.value = currentIndex.value === vehicleOrders.value.length - 1;
};

//故障缺陷弹框展示
const dialogVisible = ref<boolean>(true);
const handleSearch = () => {};
const emit = defineEmits(['closeDialog']);
const closeDialog = (isRefresh: boolean = false) => {
  dialogVisible.value = false;
  emit('closeDialog', { type: 'close', isRefresh: isRefresh });
};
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
</script>
        <style scoped lang="scss">
.video-alarm-dialog {
  width: 600px;
  min-height: 550px;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  padding: 20px;
  background-color: white;
  .staff-head {
    display: flex;
    justify-content: space-between;
    .staff-head-info {
      background: #fafbff;
      width: 80%;
      padding: 10px;
      margin-left: 5px;
      > :nth-child(1) {
        padding-bottom: 5px;
      }
      > :nth-child(2) {
        padding-bottom: 5px;
      }
      > :nth-child(3) {
        padding-bottom: 5px;
      }
      > :nth-child(4) {
        padding-bottom: 5px;
      }
      .staff-head-m {
        display: flex;
        justify-content: space-between;
      }
    }
  }
  .staff-title {
    font-weight: bold;
    margin: 5px 0;
  }
  .staff-bottom {
    background: #fafbff;
    width: 100%;
    padding: 10px;
    > :nth-child(1) {
      padding-bottom: 5px;
    }
    > :nth-child(2) {
      padding-bottom: 5px;
    }
    > :nth-child(3) {
      padding-bottom: 5px;
    }
    > :nth-child(4) {
      padding-bottom: 5px;
    }
  }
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
    }
  }
}
.form-content {
  height: 500px !important;
  overflow-y: auto;
  padding: 0px 20px;
  font-size: 14px;
  .content-title {
    margin: 10px 0px 5px 0px;
  }
  .center-cont {
    padding: 20px 0 0 0;
  }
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
    width: 4px !important; /* 滚动条宽度 */
  }

  &::-webkit-scrollbar-track {
    background: #f1f1f1; /* 滚动条轨道背景颜色 */
  }

  &::-webkit-scrollbar-thumb {
    background: #c7c9cc !important; /* 滚动条滑块的颜色 */
    border-radius: 4px; /* 滑块圆角 */
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #c7c9cc !important; /* 滑块悬停时的颜色 */
  }

  /* Firefox */
  scrollbar-width: thin; /* 滚动条宽度 */
  scrollbar-color: #c7c9cc #f1f1f1 !important; /* 滑块颜色 轨道颜色 */
}
.dialog-info {
  font-family: Microsoft YaHei, Microsoft YaHei-Regular;
  padding-left: 11px;
  // padding-top: 6px;
  color: #262626;
  margin: 10px 0px;
  font-size: 12px;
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
.button-container {
  text-align: center;
  margin-top: 10px;
}
</style>
