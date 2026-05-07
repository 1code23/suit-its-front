<template>
  <div class="event-process-title">
    <div class="title">{{ props.title }}</div>
    <div class="button-custom" v-if="isShowAllExecutionText" @click="singleClickExecution">全部一键执行</div>
  </div>
</template>
<script setup lang="ts">
const emits = defineEmits(['singleClickExecution']);

const props = defineProps<{
  data: any
  title: string
  buttonText: string,
  isShowAllExecutionText: boolean
}>()

const singleClickExecution = (): void => {
  emits('singleClickExecution', props.data);
}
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
  position: relative;
  .button-custom{
    // width: 56px;
    position: absolute;
    right: 10px;
    width: 82px;
    height: 20px;
    background: #4f7aff;
    border-radius: 6px;
    font-size: 12px;
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    font-weight: 400;
    text-align: center;
    line-height: 19px;
    color: #ffffff;
    //margin-left: 6px;
    cursor: pointer;
    &:hover{
      color: #ffffff;
      border-color: rgb(121.3,187.1,255);
      background-color: rgb(121.3,187.1,255);
      outline: none;
    }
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

