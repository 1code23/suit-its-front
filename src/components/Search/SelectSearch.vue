<template>
  <div class="select_search">
    <el-select v-model="query" :style="{width: 'calc(100% - ' + (left + 80) + 'px)'}" :value-key="valueKey">
      <el-option
        v-for="(item, index) in optionsList"
        :key="index"
        :label="item.label"
        :value="item"
      />
    </el-select>
    <el-button class="bnt" @click="onQuery(query)" :style="{marginLeft: left + 'px'}">确定</el-button>
  </div>
</template>
<script lang="ts">
export default {
  name: 'Search'
}
</script>
<script setup lang="ts">
import { PropType, ref } from 'vue';

const props = defineProps({
  optionsList: {
    type: Array as PropType<any[]>,
    default: () => []
  },
  placeholder: {
    type: String,
    default: '请选择'
  },
  left: {
    type: Number,
    default: 0
  },
  valueKey: {
    type: String,
    default: 'id'
  }
})
const emits = defineEmits(['onQuery'])

  let query = ref<any>({});
  function onQuery(query: any) {
    emits('onQuery', query)
  }

  function resetQuery(val: any) {
    query.value = val;
  }

  defineExpose({
    resetQuery
  })
</script>
<style lang="scss" scoped>
.select_search {
  display: flex;
  .el-select {
    height: 32px;
    // width: calc(100% - 100px) !important;
    :deep(.el-input.el-input--default) {
      width: 100% !important;
    }
  }
  .bnt {
    position: relative;
    left: -4px;
    width: 80px !important;
    height: 32px;
    font-size: 12px;
    font-weight: 400;
    color: var(--el-text-color-base);
    background: var(--el-color-primary);
    border-radius: 4px 4px 4px 4px;
  }
  .search {
    width: 14px; 
    height: 14px; 
    margin-right: 9px;
  }
}
</style>