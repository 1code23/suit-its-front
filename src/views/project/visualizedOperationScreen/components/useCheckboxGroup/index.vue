<template>
  <el-form-item
    :label="label"
    :label-width="labelWidth"
    class="traffic-event-form-item"
  >
    <!-- 全选框 -->
    <el-checkbox
      v-if="showCheckAll"
      v-model="isCheckAll"
      :indeterminate="isIndeterminate"
      @change="handleCheckAllChange"
       class="checkAll-custom"
    >
      {{ checkAllText }} &nbsp;{{ allCount }}
    </el-checkbox>

    <!-- 选项组 -->
    <el-checkbox-group
      v-model="selectedValues"
      @change="handleCheckedChange"
      class="traffic-event-checkbox-group-custom"
    >
      <el-checkbox
        v-for="item in options"
        :key="item.value"
        :label="item.value"
        :disabled="item.disabled"
      >
        {{ item.label }}  &nbsp;{{ item.count }}
      </el-checkbox>
    </el-checkbox-group>
  </el-form-item>
</template>

<script setup lang="ts">
import { withDefaults } from 'vue';  // 添加这行导入
import { useCheckboxGroup } from './useCheckboxGroup';
import type { CheckboxGroupProps } from './checkbox';
const props = withDefaults(defineProps<CheckboxGroupProps>(), {
  showCheckAll: true,
  checkAllText: '全选',
  maxSelect: Infinity,
  labelWidth: 'auto',
  allCount: null
});

const emit = defineEmits<{
  (e: 'update:modelValue', value: (string | number)[]): void;
  (e: 'change', value: (string | number)[]): void;
}>();
const {
  isCheckAll,
  isIndeterminate,
  selectedValues,
  handleCheckAllChange,
  handleCheckedChange
} = useCheckboxGroup(props, emit);
defineExpose({
  handleCheckAllChange
});
</script>
<style lang="scss" scoped>
.traffic-event-form-item {
  margin-top: 0px;
  ::v-deep .el-form-item__label-wrap {
    .el-form-item__label {
      font-weight: 400;
    }
  }
  .checkAll-custom {
    margin-right: 10px;
  }
  .traffic-event-checkbox-group-custom {
    ::v-deep .el-checkbox {
      margin-right: 8px;
    }
  }
}
</style>
