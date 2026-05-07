<template>
  <div class="flex flex-middle item-wrapper">
    <label class="label" v-if="title">{{ title }}:</label>
    <div class="flex-space-between">
      <slot></slot>
      <div class="icon-wrapper" v-if="!noIcon">
        <slot name="icon"></slot>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
export default {
  name: "Item"
}
</script>
<script setup lang="ts">
const props = defineProps({
  noIcon: {
    type: Boolean,
    default: false
  },
  title: {
    type: String,
    default: ''
  }
})
</script>
<style lang="scss" scoped>
// @use 'sass:map';
// @use '@/styles/elementVar.scss' as *;

.item-wrapper {
  min-height: 45px;
  font-size: 14px;
  // justify-content: space-between;
  align-items: center;
  .label {
    color: var(--el-color-secondary);
    width: 95px;
  }
  .icon-wrapper {
    width: 15px;
    margin-left: 3.5px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    // color: map.get($icon-color, '');
    color:var(--icon-color-default);
    cursor: pointer;

    // i {
    //   margin-top: 2px;
    //   display: inline-block;

    
    //   &:first-child {
    //     margin-top: 0;
    //   }
    // }
  }
}

.flex-space-between { 
  display: flex;
  justify-content: space-between;
}
</style>