<template>
  <div class="panelTitle">
    <div></div>
    <span class="title">
      {{ title }}
    </span>
    <slot></slot>
  </div>
  
</template>
<script lang="ts">
export default {
  name: 'CardTitle'
}
</script>
<script setup lang="ts">
const props = defineProps({
  title: {
    type: String,
    default: ''
  }
})

</script>
<style lang="scss" scoped>
.panelTitle {
  font-size: 14px;
  font-weight: 400;
  color: #262626;
  display: flex;

  div {
    width: 2px;
    height: 16px;
    background: #4f7aff;
    margin-right: 7px;
  }

  .title {
    line-height: 19px;
  }
}
</style>