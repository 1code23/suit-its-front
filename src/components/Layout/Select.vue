<template>
  <div class="select_Div">
    <Search @onQuery="onQueryChanged"/>
    <el-divider border-style="double" v-show="isShowDivider" />
    <slot name="content"></slot>
  </div>
</template>
<script lang="ts">
export default {
  name: 'Select'
}
</script>
<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps({
  placeholder: {
    type: String,
    default: '请输入'
  },
  isShowDivider: {
    type: Boolean,
    default: true
  }
})
const emits = defineEmits(['onQuery'])

  function onQueryChanged(query: string) {
    emits('onQuery', query)
  }
</script>
<style lang="scss" scoped>
.select_Div {
  height: 100%;

  :deep(.el-divider--horizontal) {
    margin: 15px 0 30px 0;
  }
}
</style>