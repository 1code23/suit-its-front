<template>
  <div class="header-card">{{ props.title }}</div>
</template>

<script setup lang="ts">
const props = defineProps({
  title: {
    type: String,
    default: ''
  }
})
</script>

<style scoped lang="scss">
  .header-card {
    padding:18px 20px;
    line-height: 14px;
    font-size: 14px;
    color: #262626;
    font-weight: bold;
    border-radius: 2px;
    background: #fff;
  }
</style>
