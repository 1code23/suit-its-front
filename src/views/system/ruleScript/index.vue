<template>
  <MyCard title="规则脚本表">
    <search-bar v-model="queryParams.params" :list="searchConfig" @search="getRuleScriptList" @reset="resetSearch">
      <template #right>
        <div>
          <el-button type="primary" class="add" @click="addScript">              
            添加
          </el-button>
        </div>
      </template>
    </search-bar>
    <table-list  highlight-current-row :columns="columns" :data="ruleScriptList" :loading="saveLoading" :tooltip-effect="'light'" stripe></table-list>
    
    <!-- 分页 -->
    <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="pageSizes" @pagination="currentChange"></Pagination>
  </MyCard> 

  <!-- 添加弹框 -->
  <el-dialog :title="dialog.title" v-model="dialog.visible" :close-on-click-modal="false" draggable>
    <template #header>
      <div class="my-header">
        <h4>{{ dialog.title }}</h4>
      </div>
    </template>
    <s-form 
      :list="form.list"
      v-model="form.data"
      :isEdit="form.isEdit"
      label-width="300px"
      label-position="top"
      requireAsteriskPosition="right"
    />
    <div class="codemirrorTitle">脚本</div>
    <codemirror
      v-model="form.data.script"
      placeholder="Please enter the script..."
      :style="{ height: '200px' }"
      :autofocus="true"
      :indent-with-tab="true"
      :tabSize="2"
      :extensions="extensions"
    />
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialog.visible=false">取 消</el-button>
        <el-button type="primary" :loading="saveLoading" @click="save">保存</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script lang="ts">
export default {
  name: 'ruleScript'
}
</script>
<script setup lang="ts">
import { getCurrentInstance, onMounted, reactive, toRefs, h } from 'vue'
import useStore from '@/store';
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
import {  FormConfig, paginationObject, RuleScriptQueryParam, RuleScriptPageResult } from "@/types";
import { ElMessage, ElMessageBox } from 'element-plus';
import { Codemirror } from 'vue-codemirror'
import { javascript } from '@codemirror/lang-javascript'
import { java } from '@codemirror/lang-java'
import { python } from '@codemirror/lang-python'
import { oneDark } from '@codemirror/theme-one-dark'
import { api } from '@/api/api'
const { app } = useStore();
const { proxy }: any = getCurrentInstance()

const enabledList = [
  {label: "1", value: true},
  {label: "0", value: false}
]
const state = reactive({
  saveLoading: false,
  total: 0,
  pageSizes: [6, 12],
  queryParams: {
    currPage: 1,
    pageSize: 6,
    params:{
      ruleScriptId: undefined,
      type: '',
      language:''
    }
  } as RuleScriptQueryParam,
  ruleScriptList: [] as RuleScriptPageResult[],
  searchConfig: [
    {
      tag: 's-select',
      prop: 'type',
      placeholder: '请选择脚本类型',
      maxlength: '255',
      options: app.dictMap['script_type'].map((i: any) => ({ label: i.name, value: i.code })),
      clearable: true,
    },{
      tag: 's-select',
      prop: 'language',
      placeholder: '请选择脚本语言',
      maxlength: '255',
      options: app.dictMap['script_language'].map((i: any) => ({ label: i.name, value: i.code })),
      clearable: true
    },
  ] as FormConfig,
  columns: [
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    }, {
      label: '脚本ID',
      prop: 'code'
    }, {
      label: '脚本名称',
      prop: 'name'
    }, {
      label: '脚本',
      prop: 'script'
    }, {
      label: '脚本类型',
      prop: 'type'
    }, {
      label: '脚本语言',
      prop: 'language'
    }, {
      label: '是否生效',
      prop: 'enabled'
    }, {
      isOperate: true,
      label: '操作',
      fixed: 'right',
      width: 162,
      list: [
        {
          class: 'icon-wenbenshuru',
          label: '编辑',
          click(scope: any) {
            updateScript(scope)
          }
        }, {
          class: 'icon-shanchu1',
          label: '删除',
          click(scope: any) {
            deleteScript(scope)
          }
        }
      ]
    }
  ] as TableColumnCtx,
  params: {
    searchKey: ''
  },
  dialog: {
    title: '添加规则脚本',
    visible: false,
    type: 'create',
    ico: ''
  },
  form: {
    list: [{
      tag: 'el-input',
      prop: 'name',
      label: '脚本ID',
      span: 24,
      maxlength: '255',
      placeholder: '请输入脚本ID',
      rules: [{ required: true, message: '请填写脚本ID' }]
    },{
      tag: 'el-input',
      prop: 'code',
      label: '脚本名称',
      span: 24,
      maxlength: '255',
      placeholder: '请输入脚本名称',
      rules: [{ required: true, message: '请填写脚本名称' }]
    },{
      tag: 's-select',
      prop: 'type',
      label: '脚本类型',
      span: 24,
      maxlength: '255',
      options: app.dictMap['script_type'].map((i: any) => ({ label: i.name, value: i.code })),
      placeholder: '请选择脚本类型',
      rules: [{ required: true, message: '请填写脚本类型' }]
    },{
      tag: 's-select',
      prop: 'language',
      label: '脚本语言',
      span: 24,
      maxlength: '255',
      options: app.dictMap['script_language'].map((i: any) => ({ label: i.name, value: i.code })),
      placeholder: '请选择脚本语言',
      rules: [{ required: true, message: '请填写脚本语言' }],
      onChange: dataTypeChange
    },{
      tag: 's-select',
      prop: 'enabled',
      label: '是否生效',
      span: 24,
      maxlength: '255',
      options: enabledList,
      placeholder: '请选择是否生效',
      rules: [{ required: true, message: '请填写是否生效' }],
    },{
      tag: 'el-input',
      prop: 'remark',
      label: '备注',
      span: 24,
      placeholder: '请输入脚本备注',
      maxlength: '255',
      type: 'textarea'
    }
  ] as FormConfig,
    data: {} as api.RuleScript,
    isEdit: true
  },
  language:'js',
  script:''
})

const {
  saveLoading,
  total,
  pageSizes,
  queryParams,
  ruleScriptList,
  searchConfig,
  columns,
  params,
  dialog,
  form,
  language,
  script
} = toRefs(state)

  const langu = {
    'java':java(),
    'js':javascript(),
    'python':python()
  }

  const extensions = [langu[language.value], oneDark]

  // 初始化
  onMounted(() => {
    getRuleScriptList();
    }
  )

  // 改变脚本编辑器
  function dataTypeChange(val:string) {
    language.value = val;  
  }
 
  // 添加
  function addScript(){
    state.form.data = {},
    state.dialog = {
      title: '添加规则脚本',
      visible: true,
      type: 'create',
      ico: 'icon-tianjia1'
    }
  }

  // 编辑
  function updateScript(val: any) {
    state.form.data = {...val.row},
    state.dialog = {
      title: '编辑',
      visible: true,
      type: 'update',
      ico: 'icon-wenbenshuru'
    }
  }

  // 删除
  async function deleteScript(val: any) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
    .then(async () => {
      const api = await proxy.$api();
      // const res = await api.api.ruleengineRest.deleteRuleScript.request({id: val.row.id});
      // if(res && res.success) {
      //   ElMessage.success(res.message);
      //   getRuleScriptList();
      // } else {
      //   ElMessage.error(res.message);
      // }
      })
  }


  // 保存
  async function save() {
    state.form.data={...state.form.data,...{script:script.value}}
    // state.form.data.script = "var a=3;\r\nvar b=2;\r\nvar c=1;\r\nvar d=5;\r\nfunction addByArray(values) {\r\n    var sum = 0;\r\n    for (var i = 0; i < values.length; i++) {\r\n        sum += values[i];\r\n    }\r\n    return sum;\r\n}\r\nvar result = addByArray([a,b,c,d]);\r\ndefaultContext.setData(\"s1\",parseInt(result));"
    const api = await proxy.$api();
    const response = await api.api.ruleengineRest.saveRuleScript.request(state.form.data);
    if(response && response.success) {
      state.dialog.visible = false;
    } else {
      ElMessage.error(response.message);
    }
  }

  // 查询
  async function getRuleScriptList() {
    state.saveLoading = true;
    if (state.queryParams.params.type === '') {delete state.queryParams.params.type }
    if (state.queryParams.params.language === '') {delete state.queryParams.params.language }
    const api = await proxy.$api();
    const res = await api.api.ruleengineRest.ruleScriptList.request(state.queryParams);
    if(res && res.success) {
      state.ruleScriptList = res.result.list;
      state.total = res.result.total;
      state.saveLoading = false;
    } else {
      state.saveLoading = false;
      if(res) ElMessage.error(res.message);
    }
  }

   // 分页
  async function currentChange(val:paginationObject) {
    state.queryParams.currPage = val.page;
    state.queryParams.pageSize = val.limit;
    getRuleScriptList();
  }

  // 重置
  function resetSearch() {
    state.queryParams = {
      currPage: 1,
      pageSize: 6,
      params: {
        ruleScriptId: undefined,
        type: '',
        language:''
      }
    }
    getRuleScriptList()
  }
</script>
<style rel="stylesheet/scss" lang="scss" scoped>
  .v-codemirror{
    margin-top: 12px;
    display: block !important; 
  }
  .codemirrorTitle{
    margin-top: 30px;
  }
</style>