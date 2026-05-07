import { ElMessage } from 'element-plus';
export function useCheckboxGroup(
  props: {
    options: any[];
    modelValue: (string | number)[];
    maxSelect?: number;
    allCount?: number;
  },
  emit: {
    (e: 'update:modelValue', value: (string | number)[]): void;
    (e: 'change', value: (string | number)[]): void;
  }
) {
  const isCheckAll = ref(false);
  const isIndeterminate = ref(false);
  const selectedValues = ref<(string | number)[]>([]);

  // 计算所有可选的选项值
  const allValues = computed(() =>
    props.options
      .filter(item => !item.disabled)
      .map(item => item.value)
  );

  // 更新全选状态
  const updateCheckAllStatus = () => {
    const checkedCount = selectedValues.value.length;
    const totalCount = allValues.value.length;

    isCheckAll.value = checkedCount === totalCount && totalCount > 0;
    isIndeterminate.value = checkedCount > 0 && checkedCount < totalCount;
  };

  // 处理全选变化
  const handleCheckAllChange = (val: any) => {
    selectedValues.value = val ? [...allValues.value] : [];
    isIndeterminate.value = false;
    emitChange();
  };

  // 处理选项变化
  const handleCheckedChange = (value: (string | number)[]) => {
    if (props.maxSelect && value.length > props.maxSelect) {
      ElMessage.warning(`最多只能选择 ${props.maxSelect} 项`);
      return;
    }

    selectedValues.value = value;
    updateCheckAllStatus();
    emitChange();
  };

  // 触发变更事件
  const emitChange = () => {
    emit('update:modelValue', selectedValues.value);
    emit('change', selectedValues.value);
  };

  // 监听外部值变化
  watch(
    () => props.modelValue,
    (newVal) => {
      console.log('监听到了么',newVal);
      selectedValues.value = [...newVal];
      updateCheckAllStatus();
    },
    { immediate: true,deep: true }
  );

  return {
    isCheckAll,
    isIndeterminate,
    selectedValues,
    handleCheckAllChange,
    handleCheckedChange
  };
}
