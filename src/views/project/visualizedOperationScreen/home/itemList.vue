<template>
  <div class="import-area">
    <div
      class="import-area-item"
      v-for="item in dataSource"
      :key="item.name"
      @click="itemClick(item)"
    >
      {{ item.name }}
    </div>
  </div>
</template>
<script setup lang="ts">
const props = defineProps({
  dataSource: {
    type: Array as PropType<{name:string,code:string, route: string}[]>,
    default: () => [],
    required: true
  }
});
const emit = defineEmits(['itemClick']);
const itemClick = (item: any) => {
  emit('itemClick', item);
};
</script>
<style scoped lang="scss">
.import-area {
  position: absolute;
  top: 64px;
  right: 245px;
  z-index: 3;
  width: 86px;
  height: 127px;
  background: #ffffff;
  border-radius: 4px;
  padding: 4px 0;
  box-shadow: 0px 3px 6px 0px rgba(0, 0, 0, 0.16);
  .import-area-item {
    width: 100%;
    height: 30px;
    line-height: 30px;
    text-align: center;
    cursor: pointer;
    color: #262626;
    font-size: 12px;
    &:hover {
      background: #4f7aff;
      color: #fff;
      border-radius: 6px;
    }
  }
}
</style>
