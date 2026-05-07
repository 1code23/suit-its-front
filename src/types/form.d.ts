import {Fn} from "@suit/components-front/typings/types/utils";

export interface FormItemConfig {
  tag?: string;
  prop?: string;
  span?: number;
  width?: string | number;
  labelWidth?: string | number;
  placeholder?: string;
  clearable?: boolean;
  size?: number | string;
  onInput?: Fn;
  onChange?: Fn;
  onSelect?: Fn;
  onFocus?: Fn;
  "onUpdate:modelValue"?: Fn;
  options?: Array<{
    label: string;
    value: number | string | boolean;
  } & any>;
  rules?: Rule[];
  error?: string;
  showMessage?: boolean;
  inlineMessage?: boolean;
  render?: RenderFn;
  viewRender?: RenderFn1;
  editRender?: RenderFn1;
  viewFilter?: FilterType;
  editFilter?: FilterType;
  [__: string]: any;
}
export declare type FormConfig = Array<FormItemConfig>;
export declare type FormRef = {
  update?: (prop: string, val: any) => void;
  noShow?: (prop: string) => void;
  show?: (prop: string) => void;
  refresh?: (prop: string) => void;
  validate?: Fn<any>;
};
