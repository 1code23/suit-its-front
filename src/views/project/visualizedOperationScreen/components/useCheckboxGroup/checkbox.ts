export interface CheckboxOptionInterface {
  label: string;
  value: string | number;
  disabled?: boolean;
  count: number;
}

export interface CheckboxGroupProps {
  // 选项数据
  options: CheckboxOptionInterface[];
  // 选中的值
  modelValue: (string | number)[];
  // 是否显示全选框
  showCheckAll?: boolean;
  // 全选框文本
  checkAllText?: string;
  // 全选框数量
  allCount?: number | null;
  // 最大可选数量
  maxSelect?: number;
  // 标签宽度
  labelWidth?: string | number;
  // 标签文本
  label?: string;
}
