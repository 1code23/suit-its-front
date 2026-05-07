<template>
  <el-dialog
    :title="title"
    v-model="visible"
    :close-on-click-modal="false"
    :destroy-on-close="true"
    draggable
  >
    <template #header v-if="dialog.ico">
      <div class="my-header">
        <i class="icon iconfont" :class="dialog.ico"></i>
        <h4>{{ title }}</h4>
      </div>
    </template>
    <s-form 
      :list="formList"
      v-model="formData"
      :formRef="formRef"
      label-width="100px"
      label-position="top"
      requireAsteriskPosition="right"
    />
    <template #footer>
      <div class="dialog-footer dialog-footer_center" >
        <el-button @click="closeHandle">取 消</el-button>
        <el-button type="primary" :loading="saveLoading" @click="save">保存</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script lang="ts">
export default {
  name: 'ProcessTypeDialog'
}
</script>
<script setup lang="ts">
import { PropType, computed, getCurrentInstance, ref } from 'vue';
import useStore from '@/store';
import { Dialog, FormConfig, FormRef, ProcessType } from '@/types';
import { ElMessage } from 'element-plus';

const { proxy }: any = getCurrentInstance();
const { app } = useStore();

const props = defineProps({
  title: {
    type: String,
    default: '类型编辑'
  },
  visible: {
    type: Boolean,
    default: false
  },
  isAdd: {
    type: Boolean,
    default: true
  },
  form: {
    type: Object as PropType<ProcessType>,
    default: () => {}
  }
})
const emits = defineEmits(['update:visible', 'close'])

  let visible = computed(() => {
    return props.visible
  })

  function closeHandle() {
    emits('update:visible', false)
  }

  let saveLoading = ref<boolean>(false);
  let dialog = ref<Dialog>({
    title: props.title,
    visible: props.visible,
    type: props.isAdd ? 'create' : 'update',
    ico: props.isAdd ? 'icon-tianjia1' : 'icon-wenbenshuru'
  })
  const formList = [
    {
      tag: 'el-input',
      prop: 'name',
      label: '类型名称',
      span: 24,
      placeholder: '请输入类型名称',
      maxlength: '255',
      rules: [{ required: true, message: '类型名称不能为空'}]
    },{
      tag: 'el-input',
      prop: 'code',
      label: '类型编码',
      span: 24,
      offset: 1,
      placeholder: '请输入类型编码',
      maxlength: '255',
      disabled: !props.isAdd,
      rules: [{ required: true, message: '类型编码不能为空'}]
    }
  ] as FormConfig;
  let formData = ref<ProcessType>(props.form);
  let formRef = ref<FormRef>({});

  /** 关闭函数
   * @function closeFun
   */
  function closeFun(fresh) {
    closeHandle();
    emits('close', fresh)
  }

  // 保存
  function save() {
    formRef.value.validate?.(async(valid: boolean) => {
      if(valid) {
        saveLoading.value = true;
        const api = await proxy.$api();
        const res = await api.api.processTypeRest.save.request({
          ...formData.value,
          id: formData.value.realId
        });
        if(res && res.success) {
          saveLoading.value = false;
          closeFun(true);
          ElMessage.success(res.message);
        } else {
          saveLoading.value = false;
          ElMessage.error(res.message);
        }
      }
    })
  }
</script>
<style lang="scss" scoped>

</style>