<script setup lang="ts">
import {getCurrentInstance, h, reactive, ref, toRefs} from "vue";
import {FormConfig, FormRef} from "@/types";
import {TableColumnCtx} from "@suit/components-front/packages/Table/src/types";
import {api} from "@/api/api";
import {ElMessage, ElMessageBox} from "element-plus";
import router from "@/router";

const { proxy }:any = getCurrentInstance();
const typeList = ref([
  {label: '年报', value: '1'},
  {label: '月报', value: '2'},
  {label: '周报', value: '3'},
])
const state = reactive({
  show: false,
  loading: false,
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {
      commentName: null,
      commentTime: null
    },
    sortRule: ''
  } as any,
  total: 0,
  pageSizes: [10, 15, 50, 100],
  EvaluationList: [] as any,
  columns: [
    {
      type: 'selection',
      seletable: 'selectable',
      width: '130px',
    },
    {
      label: '序号',
      width:60,
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
    {
      label: '报告类型',
      prop: 'type'
    },
    {
      label: '报告周期',
      prop: 'interval',
    },
    {
      label: '报告结论',
      prop: 'conclusion'
    },
    {
      label: '报告生成时间',
      prop: 'reportTime',
      viewFilter: 'time|YYYY-MM-DD HH:MM:ss'
    },
    {
      label: '报告状态',
      prop: 'status',
      render(scope) {
        const className = scope.row.status == '已生成' ? 'm-status-ico m-status-ico-done' : 'm-status-ico m-status-ico-undo';
        return h('span', {class: className}, scope.row.status)
      }
    },
    {
      label: '操作',
      render(scope) {
        const operations = [h('span', { onClick: () => deleteTask(scope.row), class: 'm-op-btn'}, '删除')];
        if (scope.row.status =='已生成') {
          operations.unshift(h('span', {}, ' | '));
          operations.unshift(h('span', { onClick: () => download(scope.row), class: 'm-op-btn'}, '下载报告'));
        } else {
          operations.unshift(h('span', {}, ' | '));
          operations.unshift(h('span', { onClick: () => reGenerate(), class: 'm-op-btn'}, '重新生成'));
        }
        return h('div', {}, operations);
      }
    }
  ] as TableColumnCtx,
  searchConfig: [
    {
      labelWidth: 65,
      label: '报告类型',
      tag: 's-select',
      prop: 'elselect',
      placeholder: '请选择报告类型',
      // valueFormat: 'yyyy-MM-dd',
      type: 's-select',
      options: typeList,
      size: '3em',
      onChange: searchOnChange
    },
    {
      labelWidth: 65,
      label: '报告周期',
      tag: 'el-date-picker',
      prop: 'dateRange',
      placeholder: '请选择时间范围',
      // valueFormat: 'yyyy-MM-dd',
      type: 'year',
      rangeSeparator: '至',
      startPlaceholder: '开始时间',
      endPlaceholder: '结束时间',
      size: '3em',
    }
  ] as FormConfig,
  dialog: {
    title: '生成报告',
    visible: false,
    type: 'create',
    size: 'small',
    ico: ''
  },
  rules: {
    commentName: [{ required: true, message: '请填写评价名称', trigger: 'blur'}],
    commentTime: [{ required: true, message: '数据开始时间不能为空', trigger: 'blur'}],
    pqiMinScore: [{ required: true, message: '数据结束时间不能为空', trigger: 'blur'}],
  },
  form: {
    list: [{
      tag: 's-select',
      prop: 'commentName',
      label: '报告类型',
      span: 11.5,
      placeholder: '请选择',
      options: typeList,
      maxlength: '255',
      rules: [{ required: true, message: '报告类型不能为空'}],
      onChange:onChange
    }, {
      tag: 'el-date-picker',
      prop: 'commentTime',
      label: '报告周期',
      type: 'year',
      rangeSeparator: '至',
      startPlaceholder: '开始时间',
      endPlaceholder: '结束时间',
      span: 11.5,
      offset: 1,
      placeholder: '请选择',
      maxlength: '255',
      rules: [{ required: true, message: '报告周期不能为空'}]
    }
    ] as FormConfig,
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

const reportType = ref('')

function onChange(e){
  if(e === "1") {
    form.value.list[1].type = 'year'
  } else if(e === "2"){
    form.value.list[1].type = 'month'
  } else if(e === "3"){
    form.value.list[1].type = 'week'
  }
  reportType.value = e
}

function searchOnChange(e){
  if(e === "1") {
    searchConfig.value[1].type = 'year'
  } else if(e === "2"){
    searchConfig.value[1].type = 'month'
  } else if(e === "3"){
    searchConfig.value[1].type = 'week'
  }
}

const {loading,
  queryParams,
  total,
  pageSizes,
  EvaluationList,
  columns,
  searchConfig,
  dialog,
  rules,
  form,
  formRef,
  saveLoading} = toRefs(state)

const testData =ref([
  {
    "id": 1,
    "type": "月报",//评价类型
    "interval": "2024年1月",//评价周期
    "conclusion": "结构正常",//评价结论
    "reportTime": '2024/02/20',//发起时间
    "status":"已生成",//计算状态
  },
  {
    "id": 2,
    "type": "月报",//评价类型
    "interval": "2024年2月",//评价周期
    "conclusion": "结构正常",//评价结论
    "reportTime": '2024/03/20',//发起时间
    "status":"已生成",//计算状态
  },
  {
    "id": 3,
    "type": "年报",//评价类型
    "interval": "2023年",//评价周期
    "conclusion": "结构正常",//评价结论
    "reportTime": '2024/02/20',//发起时间
    "status":"已生成",//计算状态
  },
  {
    "id": 4,
    "type": "周报",//评价类型
    "interval": "2023年第20周",//评价周期
    "conclusion": "结构正常",//评价结论
    "reportTime": '2024/09/20',//发起时间
    "status":"已生成",//计算状态
  },
  {
    "id": 5,
    "type": "月报",//评价类型
    "interval": "2024年5月",//评价周期
    "conclusion": "结构正常",//评价结论
    "reportTime": '2024/06/20',//发起时间
    "status":"已生成",//计算状态
  },
  {
    "id": 6,
    "type": "月报",//评价类型
    "interval": "2024年6月",//评价周期
    "conclusion": "结构正常",//评价结论
    "reportTime": '2024/07/12',//发起时间
    "status":"已生成",//计算状态
  },
  {
    "id": 7,
    "type": "月报",//评价类型
    "interval": "2024年7月",//评价周期
    "conclusion": "一级报警",//评价结论
    "reportTime": '2024/08/15',//发起时间
    "status":"已生成",//计算状态
  },
  {
    "id": 8,
    "type": "月报",//评价类型
    "interval": "2024年7月",//评价周期
    "conclusion": "一级报警",//评价结论
    "reportTime": '2024/09/18',//发起时间
    "status":"已生成",//计算状态
  },
  {
    "id": 9,
    "type": "月报",//评价类型
    "interval": "2024年9月",//评价周期
    "conclusion": "一级报警",//评价结论
    "reportTime": '2024/10/18',//发起时间
    "status":"已生成",//计算状态
  }
])

// 删除
function deleteTask(val:any) {
  ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    customClass: 'warning',
  })
    .then(async () => {

    })
}

function getEvaluationList(){}
function resetSearch(){}
function changeTableSort(){}
function currentChange(){}

// 发起评价
function addTask() {
  state.form.data = {}
  setTimeout(() => {
    state.dialog = {
      title: '生成报告',
      visible: true,
      type: 'create',
      size: 'small',
      ico: ''
    }
    state.show = true
  }, 200)
}

// 保存
const taskFormRef = ref();
function save() {
  state.saveLoading = true;
  if(reportType.value === '1'){
    testData.value.unshift({
      "id": 10,
      "type": "年报",//评价类型
      "interval": "2022年",//评价周期
      "conclusion": "一级报警",//评价结论
      "reportTime": '2024/10/18',//发起时间
      "status":"已生成",//计算状态
    })
  } else if(reportType.value === '2'){
    testData.value.unshift({
      "id": 10,
      "type": "月报",//评价类型
      "interval": "2024年3月",//评价周期
      "conclusion": "结构正常",//评价结论
      "reportTime": '2024/04/18',//发起时间
      "status":"已生成",//计算状态
    })
  } else if(reportType.value === '3'){
    testData.value.unshift({
      "id": 10,
      "type": "周报",//评价类型
      "interval": "2024年第30",//评价周期
      "conclusion": "一级报警",//评价结论
      "reportTime": '2024/10/18',//发起时间
      "status":"已生成",//计算状态
    })
  }
  state.saveLoading = false;
  ElMessage.success('保存成功');
  state.dialog.visible = false;
}

function download(e){
  console.log(e)
  if(e.type === "年报") {
    window.location.href = 'docs/2023年分析年报.docx'
  } else if(e.type === "月报") {
    window.location.href = 'docs/2024-4月前海月报.docx'
  } else if(e.type === "周报") {
    window.location.href = 'docs/2023年前海周报.docx'
  }
}

function reGenerate(){

}


</script>

<template>
  <div class="app-container">
    <search-bar v-model="queryParams.params" :list="searchConfig" @search="getEvaluationList" @reset="resetSearch" class="indexEvaluationSearch">
      <template #right>
        <div>
          <el-button type="primary" class="btn" @click="addTask">生成报告
          </el-button>
        </div>
      </template>
    </search-bar>
    <table-list  highlight-current-row :columns="columns" :data="testData" :loading="loading" @sort-change="changeTableSort" :tooltip-effect="'light'" stripe/>
    <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="pageSizes" @pagination="currentChange"></Pagination>

    <el-dialog :title="dialog.title" v-model="dialog.visible" :close-on-click-modal="false" draggable>
      <template #header v-if="dialog.ico">
        <div class="my-header">
          <i class="icon iconfont" :class="dialog.ico"></i>
          <h4>{{ dialog.title }}</h4>
        </div>
      </template>
      <s-form
        v-if="dialog.visible"
        :list="form.list"
        v-model="form.data"
        :isEdit="form.isEdit"
        :formRef="formRef"
        label-width="100px"
        label-position="top"
        requireAsteriskPosition="right"
      />
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" :loading="saveLoading" @click="save" id="blue-btn">提交</el-button>
          <el-button @click="dialog.visible=false">取消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped lang="scss">
.app-container{
  #blue-btn {
    background-color: #4f7aff!important;
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
  }

  label {
    align-items: center!important;
  }
}
::v-deep .el-table .m-op-btn {
  color: var(--el-color-primary);
  cursor: pointer;
}
::v-deep .el-table .current-row .m-op-btn {
  color: #fff;
}
::v-deep .el-table .m-status-ico {
  padding: 3px;
  font-size: 12px;
  border-radius: 2px;
}
::v-deep .el-table .m-status-ico.m-status-ico-done {
  border: 1px solid #A2DFA2;
  color: #15AF15;
  background-color: #F1FBF1;
}
::v-deep .el-table .m-status-ico.m-status-ico-undo {
  border: 1px solid #FFADAF;
  color: #FF3338;
  background-color: #FFEFEF;
}
::v-deep .el-form .el-form-item__label {
  font-weight: bold;
}
</style>
