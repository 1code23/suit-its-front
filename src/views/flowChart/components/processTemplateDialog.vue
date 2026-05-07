<template>
  <el-dialog
    :title="title"
    v-model="visible"
    @close="closeHandle"
    :close-on-click-modal="false"
    :destroy-on-close="true"
    draggable
  >
    <template #header v-if="dialog.ico">
      <div class="my-header">
        <i class="icon iconfont" :class="dialog.ico"></i>
        <h4>{{ dialog.title }}</h4>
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
import { Dialog, FormConfig, FormRef, ProcessTemplate, Project } from '@/types';
import { ElMessage } from 'element-plus';
import { PropType, computed, getCurrentInstance, onMounted, ref } from 'vue';

const { proxy }: any = getCurrentInstance();

const props = defineProps({
  data: {
    type: Array,
    default: () => []
  },
  dataList: {
    type: Array,
    default: () => []
  },
  title: {
    type: String,
    default: '流程编辑'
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
    type: Object as PropType<ProcessTemplate>,
    default: () => {}
  }
})
const emits = defineEmits(['update:visible', 'close', 'showNewProcess'])

  onMounted(() => {
    getProjectList()
  })

  let visible = computed(() => {
    return props.visible
  })

  const treeData = computed(() => {
    if(props.data.length > 0) {
      return props.data.map((item: any) => {
        return {
          ...item,
          label: item.name,
          value: item.id,
          disabled: item.id && item.id.includes('type_'),
          children: !item.children ? [] : item.children.map(itm => {
            return {
              ...itm,
              label: itm.name,
              value: itm.id,
            }
          })
        }
      })
    } else {
      return []
    }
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
  let projectList = ref<Project[]>([]);
  let formList = [
    {
      tag: 'el-input',
      prop: 'typeName',
      label: '流程类型',
      span: 24,
      placeholder: '请输入流程类型',
      maxlength: '255',
      disabled: true
    }, {
      tag: 'el-input',
      prop: 'name',
      label: '流程名称',
      span: 24,
      placeholder: '请输入流程名称',
      maxlength: '255',
      rules: [{ required: true, message: '流程名称不能为空'}]
    },{
      tag: 'el-input',
      prop: 'code',
      label: '流程编码',
      span: 24,
      offset: 1,
      placeholder: '请输入流程编码',
      maxlength: '255',
      rules: [{ required: true, message: '流程编码不能为空'}]
    },{
      tag: 'el-tree-select',
      prop: 'templateId',
      label: '继承模板',
      placeholder: '请选择模板',
      data: treeData.value,
      clearable: true,
      onChange: selectTemplate,
    },{
      tag: 's-select',
      prop: 'projectId',
      label: '选择项目',
      span: 24,
      placeholder: '请选择项目',
      options: projectList.value,
    }
  ] as FormConfig;
  let formData = ref<ProcessTemplate>(props.form);
  let formRef = ref<FormRef>({});
  let XmlStr = ref<string>('new');
  // 保存
  function save() {
    formRef.value.validate?.(async(valid: boolean) => {
      if(valid) {
        if (!formData.value.templateId) {
          // 当不存在templateId时
          XmlStr.value = 'new'
        }
        saveLoading.value = true;
        const api = await proxy.$api();
        const res = await api.api.processTemplateRest.save.request({
          ...formData.value,
          processXml: XmlStr.value
        });
        if(res && res.success) {
          saveLoading.value = false;
          ElMessage.success(res.message);
          closeFun(true);
          emits('showNewProcess', {
            ...formData.value,
            processXml: XmlStr.value
          })
        } else {
          saveLoading.value = false;
          ElMessage.error(res.message);
        }
      }
    })
  }

  /** 关闭函数
   * @function closeFun
   */
   function closeFun(fresh) {
    closeHandle();
    emits('close', fresh)
  }

  /**
   * 获取项目列表
   */
  async function getProjectList() {
    const api = await proxy.$api();
    const res = await api.api.projectRest.list.request({});
    if(res && res.success) {
      projectList.value = res.result.list.map((i: any) => ({ label: i.name, value: i.id}));
    }
  }

  /** 继承模板的选择
   * @function selectTemplate
   */
  function selectTemplate(templateId: any) {
    // 此处清除并不触发
    if (templateId) {
      const data = props.dataList.find((item: any) => item.id === templateId) as any
      XmlStr.value = data ? data.processXml : ''
    } else {
      XmlStr.value = 'new'
    }
  }
</script>
<style lang="scss" scoped>

</style>