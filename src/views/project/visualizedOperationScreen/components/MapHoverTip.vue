<template>
   <div v-if="props.visible" :style="props.style" class="map-hover-tip">
       {{ props.info?.name || '暂无数据' }}
   </div>
</template>
<script setup lang="ts">
import { defineProps } from 'vue';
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
const visible = ref<boolean>(false);
watch(props, (value: any) => {
  visible.value = value.visible;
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
