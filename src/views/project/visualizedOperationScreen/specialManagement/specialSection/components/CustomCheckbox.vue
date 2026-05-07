<template>
  <div>
    <div class="disfr ac">
     <div style="margin-right: 16px;"> {{label}}</div>
      <div v-for="(item, index) in options" :key="index">
        <div class="disfr ac mr10">
<!--          <img :src="item.image" alt="item.label" class="checkbox-image" />-->
          <el-checkbox
            v-model="checkedItems[item.value]"
            @change="handleCheckboxChange"
            :label="item.value"
            style="margin-right: 64px;font-size: 12px;color: #262626;"
          >
            {{ item.label }}
          </el-checkbox>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import { ElCheckbox } from 'element-plus';

// 定义接收的props
const props = defineProps({
  label: {
    type: String,
    required: true
  },
  options: {
    type: Array,
    required: true
  },
  defaultChecked: {
    type: Array,
    default: () => []
  }
});

// 定义返回给父组件的方法
const emit = defineEmits(['update:checked']);

// 定义勾选项的状态
const checkedItems = ref({});

// 监听options的改变，确保checkedItems的初始状态正确
watch(
  () => props.options,
  newOptions => {
    newOptions.forEach(option => {
      if (!checkedItems.value[option.value]) {
        // checkedItems.value[option.value] = false;
        checkedItems.value[option.value] = props.defaultChecked.includes(option.value);
      }
    });
  },
  { immediate: true }
);

// 复选框状态改变时触发的方法
const handleCheckboxChange = () => {
  const checkedValues = Object.keys(checkedItems.value).filter(
    key => checkedItems.value[key]
  );
  emit('updateChecked', checkedValues);
};
</script>

<style scoped lang="scss">
.disfr {
  display: flex;
}
.ac {
  align-items: center;
}
.mr10{
  margin-right: 10px;
}
.checkbox-item {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}

.checkbox-image {
  width: 20px;
  height: 20px;
  margin-right: 5px;
}

.el-checkbox {
  margin-left: 10px;
}
</style>
