<template>
  <div v-if="props.visible" :style="props.style" class="map-hover-tip">
    <!-- {{ props.info?.name || '暂无数据' }} -->
    <div class="flex-container">
      <div class="flex">
        <div class='labelClass'>时间：</div>
        <div class='valueClass'>
          {{
            props.info.captureTime
              ? moment(props.info.captureTime).format('YYYY-MM-DD HH:mm:ss')
              : ''
          }}
        </div>
      </div>
      <div class="flex">
        <div class='labelClass'>当前速度：</div>
        <div class='valueClass'>{{ props.info.currentSpeed || '' }} km/h</div>
      </div>
      <div class="flex">
        <div class='labelClass'>当前位置：</div>
        <div class='valueClass'>{{ getCurrentPositon() }}</div>
      </div>
      <div class="flex">
        <div class='labelClass'>报警状态：</div>
        <div class='valueClass'>{{ props.info.alertType || '无' }}</div>
      </div>
    </div>
    <div>
      <img
        v-if="true"
        src="@/assets/images/project/visualizedOperationScreen/accident-2.png"
        style="height: 120px;width: 120px;"
        alt=""
      />
      <div v-if="false" class="noimg" style="font-size:16px;color:#828282;height: 120px;width: 120px;display: flex; align-items: center;justify-content: center;">暂无图片</div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { defineProps } from 'vue';
import useStore from '@/store';
const { app } = useStore();
import moment from 'moment';
const laneTypeListMap = {};
const laneTypeList = ref<Array<any>>(app.dictMap['lane_type']);
laneTypeList.value.forEach((item: any) => {
  laneTypeListMap[item.code] = item.name;
});
const props = defineProps({
  visible: {
    type: Boolean,
    required: true,
    default: false
  },
  style: {
    type: Object,
    required: true
  },
  info: {
    type: Object,
    required: true
  }
});

const getCurrentPositon = () => {
  return (props.info.structureName || '') +' '+ (laneTypeListMap['lane_'+props.info.laneId] || '')
}

const visible = ref<boolean>(false);
watch(props, (value: any) => {
  visible.value = value.visible;
});
</script>
<style scoped lang="scss">
.map-hover-tip {
  width: 360px;
  border-radius: 4px;
  text-align: center;
  font-size: 12px;
  color: #262626;
  padding: 5px 10px !important;
  background-color: white;
  border: 1px solid #ebeef5;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  box-sizing: border-box;
}
.flex-container {
  display: flex;
  flex-direction: column; // 垂直方向排列
  height: 100%; // 继承父级高度（关键）
}
.flex{
  display: flex;
  align-items: center;
  margin: 5px;
   flex: 1; // 每个子项平均分配高度
  min-height: 0; // 解决内容溢出时高度分配异常的问题
}
.labelClass{
  width: 60px;
  font-size: 12px;
  font-weight: 600;
}
.valueClass{
  width: 150px;
  text-align: left;
}
</style>
