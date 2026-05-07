<template>
  <div v-for="(item, index) in options" :key="index" class="checkbox-item">
    <img :src="item.image" alt="item.label" class="checkbox-image" />
    <el-checkbox
      v-model="checkedItems[item.value]"
      @change="handleCheckboxChange"
      :label="item.label"
    >
      {{ item.label }}
    </el-checkbox>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { ElCheckbox } from 'element-plus';

// 定义接收的props
interface CheckboxOption {
  image: string;
  label: string;
  value: string;
}

interface Props {
  label: string;
  options: CheckboxOption[];
}

// 初始化props
const props = defineProps<Props>();

// 定义返回给父组件的方法
const emit = defineEmits<{
  (e: 'update:checked', value: string[]): void;
}>();

// 定义勾选项的状态
const checkedItems = ref<{ [key: string]: boolean }>({});

// 监听options的改变，确保checkedItems的初始状态正确
watch(
  () => props.options,
  (newOptions) => {
    newOptions.forEach((option) => {
      if (!checkedItems.value[option.value]) {
        checkedItems.value[option.value] = false;
      }
    });
  },
  { immediate: true }
);

// 复选框状态改变时触发的方法
const handleCheckboxChange = () => {
  const checkedValues = Object.keys(checkedItems.value).filter(
    (key) => checkedItems.value[key]
  );
  emit('update:checked', checkedValues);
};
</script>

<style scoped lang="scss">
.checkbox-item {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}

.checkbox-image {
  width: 20px;
  height: 20px;
  margin-right: 10px;
}
</style>
