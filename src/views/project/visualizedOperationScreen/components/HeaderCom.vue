<template>
  <header class="header-com">
    <span class="header-title">{{ title }}</span>
  </header>
</template>
<script setup lang="ts">
const props = defineProps({
  title: {
    type: String,
    default: '交通事件'
  }
});
</script>
<style scoped lang="scss">
.header-com {
  width: 100%;
  height: 44px;
  padding: 0 20px;
  border-bottom: 2px solid #bfbfbf;
  .header-title {
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    font-size: 16px;
    font-weight: 400;
    text-align: left;
    color: #4f7aff;
    line-height: 47px;
    padding-bottom: 4px;
    border-bottom: 4px solid #4f7aff;
  }
}
</style>
