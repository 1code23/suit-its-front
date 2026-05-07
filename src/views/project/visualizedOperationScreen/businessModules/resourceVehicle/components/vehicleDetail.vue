<template>
  <div
    v-if="dialogVisible"
    style="
      width: 500px;
      border: 1px solid #ebeef5;
      border-radius: 4px;
      box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
      padding-bottom: 20px;
      background-color: white;
    "
    :style="dialogStyle"
  >
    <div class="my-header">
      <div class="my-header-left">
        <el-icon color="#ffffff" size="20"><Tickets /></el-icon>
        <span class="dialog-title">运营车辆</span>
        <el-tag
          :color="getColorByWarningLevel(dialogInfo.alertLevelNo)"
          style="color: #ffffff; margin-left: 10px"
        >
          <!-- {{ dialogInfo.alertLevel }} -->
        </el-tag>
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
    <div style="padding: 0px 20px 20px 20px">
      <p class="dialog-info" style="font-weight: bold">基础信息</p>
      <p class="dialog-info">
        车辆类型:{{ dialogInfo.vehicleType }}
      </p>
      <p class="dialog-info">
        所属单位:{{ dialogInfo.orgName }}
      </p>
      <p class="dialog-info">
        上次车人员:{{ dialogInfo.orgName }}
      </p>
      <p class="dialog-info">
        预计结束时间:{{ dialogInfo.orgName }}
      </p>
      <p class="dialog-info">
        今日行驶里程:{{ dialogInfo.orgName }}
      </p>
      <p class="dialog-info">
        当前速度:{{ dialogInfo.orgName }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { watch } from 'vue';
import { ElIcon, ElTag, ElButton, ElMessageBox, ElMessage,dayjs } from 'element-plus';

const props = defineProps({
  dialogInfo: {
    type: Object,
    required: true
  },
  dialogStyle: {
    type: Object,
    required: true
  },
});
const { proxy }: any = getCurrentInstance();
import useStore from '@/store';
const { app } = useStore();
//   const getName = value => {
//     return value
//       ? app.dictMap['risk_warning_level'].find(item => item.code == String(value))
//           .name
//       : '';
//   };

const dialogVisible = ref<boolean>(true);
const emit = defineEmits(['closeDialog']);
const closeDialog = (isRefresh = false) => {
  dialogVisible.value = false;
  emit('closeDialog',{type:'close',isRefresh:isRefresh});
};
// 根据状态返回对应颜色
const getColorByWarningLevel = level => {
  switch (level) {
    case 1:
      return 'red';
    case 2:
      return 'orange';
    case 3:
      return '#65bf6c'; //#65bf6c  e9e320
    case 4:
      return '#31b9ff';
  }
};

</script>

<style scoped lang="scss">
@import 'src/styles/mods/common';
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
    margin-left: 10px;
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
.dialog-info {
  margin-top: 10px;
  font-size: 12px;
}
.emergency-option {
  display: flex;
  justify-content: space-between;
  margin: 10px 10px;

  .emergency-order {
    cursor: pointer;
    padding: 3px 10px;
    background: #4f7aff;
    color: #ffffff;
    margin-left: 20px;
    // width: 100px;
  }
}
.dialog-footer {
  align-content: center;
  margin-top: 20px;
  width: 100%;
  display: flex;
  justify-content: center;
}
</style>
