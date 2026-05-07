<template>
   <div v-if="dialogVisible" :style="dialogStyle" class="map-hover-tip">
       {{ dialogInfo?.itemParams?.deviceName || '暂无数据' }}
   </div>
</template>
<script setup lang="ts">
import { defineProps } from 'vue';
const props = defineProps({
  dialogVisible: {
    type: Boolean,
    required: true,
    default: false
  },
  dialogStyle: {
    type: Object,
    required: true
  },
  dialogInfo: {
    type: Object,
    required: true
  }
});
const dialogVisible = ref<boolean>(false);
watch(props, (value: any) => {
  dialogVisible.value = value.dialogVisible;
  console.log('提示框数据',value.dialogInfo)
});
</script>
<style scoped lang="scss">
.map-hover-tip{ 
  width:200px;
  border-radius: 4px;
  text-align: center;
  font-size: 12px;
  color:#262626;
  padding: 5px 10px !important;
  background-color: white;
  border: 1px solid #ebeef5;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}
</style>