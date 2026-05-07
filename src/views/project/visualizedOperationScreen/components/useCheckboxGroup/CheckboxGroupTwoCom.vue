<template>
  <div class="CheckboxGroupTwoCom-box">
    <!-- 全选框 -->
    <el-checkbox
      v-if="showCheckAll"
      v-model="isCheckAll"
      :indeterminate="isIndeterminate"
      @change="handleCheckAllChange"
      class="checkAll-custom"
    >
      <span class="checkAll-text">{{ checkAllText }}</span>
    </el-checkbox>
    <!-- 选项组 -->
    <el-checkbox-group
        v-model="selectedValues"
        @change="handleCheckedChange"
        class="CheckboxGroupTwoCom-checkbox-group-custom"
      >
        <el-checkbox
          v-for="item in options"
          :key="item.value"
          :label="item.value"
          :disabled="item.disabled"
        >
          <div class="checkbox-label-box">
            <span class="checkbox-label-text">{{ item.label }}</span>
            <span v-if="item.spare||item.spare==0" class="spare-count">{{ item.spare }}&nbsp;</span>
            <span v-if="item.working||item.working==0" class="working-count">/&nbsp;{{ item.working }}&nbsp;</span>
            <span v-if="item.offline" class="offline-count">/&nbsp;{{ item.offline }}</span>
          </div>
        </el-checkbox>
    </el-checkbox-group>
  </div>
</template>

<script setup lang="ts">
import { withDefaults } from 'vue'; // 添加这行导入
import { useCheckboxGroup } from './useCheckboxGroup';
import type { CheckboxGroupProps } from './checkbox';
const props = withDefaults(defineProps<CheckboxGroupProps>(), {
  showCheckAll: true,
  checkAllText: '全选',
  maxSelect: Infinity,
  labelWidth: 'auto'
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
</script>
<style lang="scss" scoped>
.CheckboxGroupTwoCom-box {
  margin-top: 0px;
  ::v-deep .el-form-item__label-wrap {
    .el-form-item__label {
      font-weight: 400;
    }
  }
  .checkAll-custom {
    margin-right: 10px;
  }
  .checkAll-text {
    font-size: 14px;
    font-family: Microsoft YaHei, Microsoft YaHei-Bold;
    font-weight: 700;
    text-align: left;
    color: #262626;
  }
  .CheckboxGroupTwoCom-checkbox-group-custom {
    background: #f2f7ff;
    border-radius: 6px;
    padding: 10px 20px;
    box-shadow: 3px 3px 6px 0px rgba(0,0,0,0.07);
    ::v-deep .el-checkbox {
      margin-right: 8px;
      width: calc(50% - 8px);
      .el-checkbox__input{
        margin-top: -2px;
      }
      .checkbox-label-text{
        display: inline-block;
        width:75px;
      }
    }
  }
  .checkbox-label-box{
    .spare-count{
      color: #15AF15;
    }
    .working-count{
      color: #FF0000;
    }
    .offline-count{
      color: #858585;
    }
  }
}
</style>
