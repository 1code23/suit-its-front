<template>
  <div v-if="dialogVisible" :style="dialogStyle" class="video-alarm-dialog">
   <div class="dialog-info">
      <div>{{dialogInfo.plateNo}}</div>
      <el-button style="width:50px;height:26px;padding:12px 0" type="primary" @click="closeDialog">追踪</el-button>
   </div>
   <div class="dialog-info-title">
    报警状态：{{dialogInfo.alertType?dialogInfo.alertType:'无'}}
   </div>
  </div>
</template>
  <script setup lang="ts">
import { Tickets } from '@element-plus/icons-vue';
import moment from 'moment';
import useStore from '@/store';
import { ElMessage } from 'element-plus';
import {parseTime } from '@/utils'
import { typeFilterChange } from '@/utils/filter.ts';
const { proxy }: any = getCurrentInstance();
const { app } = useStore();
const DEVICE_STATUS = {
  '1': { label: '正常', color: '#15af15' },
  '2': { label: '故障', color: '#ff0000' },
  '0': { label: '离线', color: '#c8c8c8' }
};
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
//故障缺陷弹框数据
//故障缺陷弹框展示
const dialogVisible = ref<boolean>(true);
const emit = defineEmits(['closeDialog']);
const closeDialog = (isRefresh = false) => {
  // dialogVisible.value = false;
  emit('closeDialog',{type:'close',trajectory:true,detailInfo:props.dialogInfo});
};
</script>
  <style scoped lang="scss">
.video-alarm-dialog {
  width: 260px;
  min-height: 91px;
  border: 1px solid #ebeef5;
  border-radius: 8px;
  box-shadow: 0px 3px 6px 0px rgba(0,0,0,0.16); 
  padding: 10px 15px 20px 15px !important;
  background-color: white;
  box-sizing: border-box;
}
.dialog-info {
  font-family: Microsoft YaHei, Microsoft YaHei-Regular;
  padding-left: 1px;
  padding: 0 6px;
  color: #000;
  font-weight: 800;
  margin: 10px 0px;
  font-size: 14px;
  display: flex;
  justify-content: space-between
}
.dialog-info-title {
  padding:  6px;
  font-size: 14px;
}

:deep(.el-divider--horizontal){
 margin:10px 0px !important;
}
</style>
  