<template>
  <div class="event-process-title">
    <div class="count" v-if="false">{{ props.count }}</div>
    <div class="title">{{ props.title }}</div>
  </div>
</template>
<script setup lang="ts">
const props = defineProps<{
  count: number
  title: string
}>()
</script>
<style lang="scss" scoped>
.event-process-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
  margin-bottom: 6px;
  width: 100%;
  height: 100%;
  .count {
    width: 28px;
    height: 28px;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-right: 10px;
    background: #4f7aff;
    border-radius: 50%;
    font-size: 14px;
    font-weight: 700;
    text-align: center;
    color: #ffffff;
  }
  .title {
    flex: 1;
    height: 28px;
    line-height: 28px;
    padding: 0 14px;
    background: linear-gradient(270deg,rgba(79,122,255,0.00), #4f7aff);
    border-radius: 14px;
    font-size: 14px;
    font-weight: 700;
    text-align: left;
    color: #ffffff;
  }
}
</style>

