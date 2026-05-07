<template>
  <div class="dialog-info-box">
    <div v-if="dialogInfo.cardType=='运营人员'">
      <div class="info-item">
        <strong>姓名：</strong> {{ dialogInfo.name }}
      </div>
      <div class="info-item">
        <strong>工作状态：</strong> {{ dialogInfo.status }}
      </div>
    </div>
    <div v-else>
      <div class="info-item">
        <strong
          >{{ dialogInfo.title == '摄像头' ? '摄像头' : '设备' }}名称：</strong
        >{{ dialogInfo.name }}
      </div>
      <div class="info-item">
        <strong>所在位置：</strong>{{processedCameraName}}
      </div>
      <div class="info-item">
        <strong>距离事件位置：</strong>
        <span v-if="dialogInfo.content && dialogInfo.content.length > 0"
          >{{ dialogInfo.content[0].label
          }}{{ dialogInfo.content[0].value }}</span
        >
      </div>
      <div class="info-item">
        <strong>设备状态：</strong> {{ dialogInfo.status }}
      </div>
      <!-- <div class="info-item" v-if="dialogInfo.title != '摄像头'">
        <strong>工作状态：</strong> {{ dialogInfo.status }}
      </div> -->
    </div>
  </div>
</template>
<script setup lang="ts">
import useStore from '@/store';
import moment from 'moment';
const { app } = useStore();
const props = defineProps({
  dialogInfo: {
    type: Object,
    default: () => {}
  },
  dialogStyle: {
    type: Object,
    default: () => {}
  }
});
// 计算属性处理摄像头名称
const processedCameraName = computed(() => {
  const name = props.dialogInfo.name;
   return name ? name.split('-')[0] : ''; // 返回默认值
});

console.log(props.dialogInfo, 'dialogInfo');
</script>
<style lang="scss" scoped>
.dialog-info-box {
  font-family: Microsoft YaHei, Microsoft YaHei-Regular;
  padding: 10px;
  // background-color: #f9f9f9;
  // border: 1px solid #ccc;
  // border-radius: 5px;
}

.info-item {
  margin-bottom: 8px;
  font-size: 14px;
}
</style>
