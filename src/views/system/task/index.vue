<template>
  <div class="task-container">
    <MyCard title="任务调度">
      <search-bar v-model="queryParams.params" :list="searchConfig" @search="getTaskList" @reset="resetSearch">
        <template #right>
          <div>
            <el-button type="primary" class="add" @click="addTask">
              添加
            </el-button>
          </div>
        </template>
      </search-bar>
      <table-list  highlight-current-row :columns="columns" :data="taskList" :loading="loading" @sort-change="changeTableSort" :tooltip-effect="'light'" stripe/>
      <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="pageSizes" @pagination="currentChange"></Pagination>
    </MyCard>
    <el-dialog :title="dialog.title" v-model="dialog.visible" :close-on-click-modal="false" draggable class="el-dialog_two">
      <template #header v-if="dialog.ico">
        <div class="my-header">
          <i class="icon iconfont" :class="dialog.ico"></i>
          <h4>{{ dialog.title }}</h4>
        </div>
      </template>
      <!-- <s-form
        :list="form.list"
        v-model="form.data"
        :isEdit="form.isEdit"
        :formRef="formRef"
        label-width="100px"
        label-position="top"
        requireAsteriskPosition="right"
      /> -->
      <el-form :model="form.data" label-position="top" label-width="100px" :rules="rules" ref="taskFormRef" requireAsteriskPosition="right">
        <el-row>
          <el-col :span="12">
            <el-form-item label="任务名称" prop="name">
              <el-input v-model="form.data.name" maxlength="255" placeholder="请输入任务名称"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="11.5" :offset="0.5">
            <el-form-item label="任务编码" prop="code">
              <el-input v-model="form.data.code" maxlength="255" placeholder="请输入任务编码"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="Bean" prop="bean">
              <el-input v-model="form.data.bean" maxlength="255" placeholder="请输入Bean"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="11.5" :offset="0.5">
            <el-form-item label="方法" prop="method">
              <el-input v-model="form.data.method" maxlength="255" placeholder="请输入方法"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="执行策略" prop="cron">
              <el-input v-model="form.data.cron" maxlength="255" placeholder="请输入执行策略"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="11.5" :offset="0.5">
            <el-form-item label="任务状态" prop="active" class="active">
              <el-switch v-model="form.data.active" inline-prompt active-text="激活" inactive-text="禁用"></el-switch>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="参数" prop="params">
              <!-- <el-button @click="jsonFormat" style="float: right;">格式化</el-button> -->
              <VAceEditor
                v-if="show"
                v-model:value="form.data.params"           
                lang="json"
                :theme="aceConfig.theme"
                :options="aceConfig.options"
                :readonly="aceConfig.readOnly"
                style="width: 28.6vw;height:270px"
                @init="jsonFormat"
                class="ace-editor"/>          
            </el-form-item>
          </el-col>
          <el-col :span="11.5" :offset="0.5">
            <el-form-item label="任务描述" prop="remark">
              <el-input v-model="form.data.remark" type="textarea" placeholder='请输入任务描述' maxlength="255"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <div class="dialog-footer dialog-footer_center">
          <el-button @click="dialog.visible=false;show = false;">取 消</el-button>
          <el-button type="primary" :loading="saveLoading" @click="save">保存</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>
<script lang="ts">
export default {
  name: 'task'
}
</script>
<script setup lang="ts">
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
import { onMounted, reactive, toRefs, getCurrentInstance, h, ref } from 'vue'
import { FormConfig, FormRef, paginationObject, TaskPageResult, TaskQueryParam } from '@/types';
import { api } from '@/api/api';
import { ElMessage, ElMessageBox } from 'element-plus';

const { proxy }:any = getCurrentInstance();

const state = reactive({
  show: false,
  loading: false,
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {
      name: null,
      code: null
    },
    sortRule: '' 
  } as TaskQueryParam,
  total: 0,
  pageSizes: [10, 15, 50, 100],
  taskList: [] as TaskPageResult[],
  columns: [
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
    {
      label: '任务名称',
      prop: 'name',
      sortable: 'custom'
    },
    {
      label: '任务编码',
      prop: 'code'
    },
    {
      label: '任务状态',
      prop: 'active',
      render(scope:any) {
        return h('div', {}, scope.row.active? '激活' : '禁用')
      },
      // render(scope: any) {
      //   const elSwitch = resolveComponent('el-switch');
      //   return h(elSwitch, {
      //     modelValue: scope.row.active,
      //     'onUpdate:modelValue'(e: any) {
      //       scope.row.enabled = e;
      //       changeActive(scope);
      //     },
      //     'active-text': '激活',
      //     'inactive-text': '禁用',
      //   });
      // },
    },
    {
      label: 'Bean',
      prop: 'bean'
    },
    {
      label: '方法',
      prop: 'method'
    },
    {
      label: '参数',
      prop: 'params',
      width: '200px'
    },
    {
      label: '调度策略',
      prop: 'cron'
    },
    {
      label: '备注',
      prop: 'remark'
    },
    {
      isOperate: true,
      label: '操作',
      fixed: 'right',
      width: 130,
      list: [
        {
          class: 'icon-wenbenshuru',
          label: '编辑',
          click(scope: any) {
            editTask(scope)
          }
        },
        {
          class: 'icon-shanchu1',
          label: '删除',
          click(scope: any) {
            deleteTask(scope)
          }
        }
      ]
    }
  ] as TableColumnCtx,
  searchConfig: [
    {
      tag: 'el-input',
      prop: 'name',
      placeholder: '任务名称',
      maxlength: '255',
      clearable: true
    },
    {
      tag: 'el-input',
      prop: 'code',
      placeholder: '任务编码',
      maxlength: '255',
      clearable: true
    }
  ] as FormConfig,
  dialog: {
    title: '添加',
    visible: false,
    type: 'create',
    ico: ''
  },
  rules: {
    name: [{ required: true, message: '任务名称不能为空', trigger: 'blur'}],
    code: [{ required: true, message: '任务编码不能为空', trigger: 'blur'}],
    bean: [{ required: true, message: 'Bean不能为空', trigger: 'blur'}],
    method: [{ required: true, message: '方法不能为空', trigger: 'blur'}],
    cron: [{ required: true, message: '执行策略不能为空', trigger: 'blur'}]
  },
  form: {
    list: [{
      tag: 'el-input',
      prop: 'name',
      label: '任务名称',
      span: 11.5,
      placeholder: '请输入任务名称',
      maxlength: '255',
      rules: [{ required: true, message: '任务名称不能为空'}]
    }, {
      tag: 'el-input',
      prop: 'code',
      label: '任务编码',
      span: 11.5,
      offset: 1,
      placeholder: '请输入任务编码',
      maxlength: '255',
      rules: [{ required: true, message: '任务编码不能为空'}]
    }, {
      tag: 'el-input',
      prop: 'bean',
      label: 'Bean',
      span: 11.5,
      placeholder: '请输入Bean',
      maxlength: '255',
      rules: [{ required: true, message: 'Bean不能为空'}]
    }, {
      tag: 'el-input',
      prop: 'method',
      label: '方法',
      span: 11.5,
      offset: 1,
      placeholder: '请输入方法',
      maxlength: '255',
      rules: [{ required: true, message: '方法不能为空'}]
    }, {
      tag: 'el-input',
      prop: 'cron',
      label: '执行策略',
      span: 11.5,
      placeholder: '请输入执行策略',
      maxlength: '255',
      rules: [{ required: true, message: '执行策略不能为空'}]
    }, {
      tag: 'el-input',
      prop: 'params',
      label: '参数',
      span: 11.5,
      offset: 1,
      maxlength: '255',
      placeholder: '请输入参数'
    }, {
      tag: 'el-switch',
      prop: 'active',
      label: '任务状态',
      span: 11.5,
      inlinePrompt: true,
      activeText: '激活',
      inactiveText: '禁用'
    }, {
      tag: 'el-input',
      prop: 'remark',
      label: '任务描述',
      span: 11.5,
      offset: 1,
      type: "textarea",
      maxlength: '255',
      placeholder: '请输入任务描述'
    }] as FormConfig,
    data: {} as api.SysTask,
    isEdit: true
  },
  formRef: {} as FormRef,
  saveLoading: false,
  aceConfig: {
    lang: 'json', //解析json
    theme: 'chrome', //主题
    readOnly: false, //是否只读
    options: {
      enableBasicAutocompletion: true,
      enableSnippets: true,
      enableLiveAutocompletion: true,
      tabSize: 2,
      showPrintMargin: false,
      fontSize: 13
    }
  }
})
const {
  show,
  loading,
  queryParams,
  total,
  pageSizes,
  taskList,
  columns,
  searchConfig,
  dialog,
  rules,
  form,
  formRef,
  saveLoading,
  aceConfig
} = toRefs(state)

  // 初始化
  onMounted(() => {
    getTaskList();
  })

  function jsonFormat() {
    if(state.form.data.params) {
      state.form.data.params = JSON.stringify(JSON.parse(state.form.data.params),null,2)
    }
  }

  // 排序
  function changeTableSort(column: any) {
    const sort = column.order === 'ascending' ? 'asc' : 'desc';
    state.queryParams.sortRule = column.prop + ':' + sort;
    getTaskList();
  }

  /**
   * 分页方法
   */
  function currentChange(val: paginationObject) {
    state.queryParams.currPage = val.page;
    state.queryParams.pageSize = val.limit;
    getTaskList();
  }

  // 查询
  async function getTaskList() {
    if(state.queryParams.params.name === '') state.queryParams.params.name = null
    if(state.queryParams.params.code === '') state.queryParams.params.code = null
    state.loading = true;
    const api = await proxy.$api();
    const res = await api.api.sysTaskRest.list.request(state.queryParams);
    if(res && res.success) {
      state.taskList = res.result.list;
      state.total = res.result.total;
      state.loading = false
    } else {
      state.loading = false
      if(res) ElMessage.error(res.message);
    }
  }

  // 重置
  function resetSearch() {
    state.queryParams = {
      currPage: 1,
      pageSize: 10,
      params: {
        name: null,
        code: null
      }
    }
    getTaskList();
  }

  // 添加
  function addTask() {
    state.form.data = {}
    setTimeout(() => {
      state.dialog = {
        title: '添加',
        visible: true,
        type: 'create',
        ico: 'icon-tianjia1'
      }
      state.show = true
    }, 200)
  }

  // 保存
  const taskFormRef = ref();
  function save() {
    taskFormRef.value.validate!(async (valid:any) => {
    // state.formRef.validate!(async (valid:any) => {
      if(valid) {
        state.saveLoading = true;
        if(state.form.data.params) state.form.data.params = (state.form.data.params.replace(/\s+/g, ""));
        const api = await proxy.$api();
        const res = await api.api.sysTaskRest.save.request(state.form.data);
        if(res && res.success) {
          state.saveLoading = false;
          ElMessage.success(res.message);
          state.dialog.visible = false;
          getTaskList();
        } else {
          state.saveLoading = false;
          if(res) ElMessage.error(res.message);
          // state.dialog.visible = false;
        }
      }
    })
  }

  function changeActive(val: any) {

  }

  // 编辑
  function editTask(val: any) {
    state.form.data = { ...val.row };
    jsonFormat();
    state.dialog = {
      title: '编辑',
      visible: true,
      type: 'update',
      ico: 'icon-wenbenshuru'
    }
    setTimeout(() => {
      state.show = true
    },200);
  }

  // 删除
  function deleteTask(val:any) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async () => {
        const api = await proxy.$api();
        const res = await api.api.sysTaskRest.remove.request({ id: val.row.id });
        if(res && res.success) {
          ElMessage.success(res.message);
          getTaskList();
        } else {
          ElMessage.error(res.message);
        }
      })
  }
</script>
<style rel="stylesheet/scss" lang="scss" scoped>
.task-container {
  :deep(.active) {
    width: 420px;
  }
}
</style>