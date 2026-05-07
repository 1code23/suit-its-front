<script setup lang="ts">
import {getCurrentInstance, h, reactive, ref, toRefs} from "vue";
import {FormConfig, FormRef} from "@/types";
import {TableColumnCtx} from "@suit/components-front/packages/Table/src/types";
import {api} from "@/api/api";
import {ElMessage, ElMessageBox} from "element-plus";
import router from "@/router";

const { proxy }:any = getCurrentInstance();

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
      label: '评价类型',
      prop: 'type'
    },
    {
      label: '评价周期',
      prop: 'interval',
    },
    {
      label: '健康度评分',
      prop: 'score'
    },
    {
      label: '评价结论',
      prop: 'conclusion'
    },
    {
      label: '发起时间',
      prop: 'startTime',
      viewFilter: 'time|YYYY-MM-DD HH:MM:ss'
    },
    {
      label: '计算完成时间',
      prop: 'finishTime',
      viewFilter: 'time|YYYY-MM-DD HH:MM:ss'
    },
    {
      label: '计算状态',
      prop: 'status',
    },
    {
      label: '操作',
      render(scope) {
        const operations = [];
        if (scope.row.score >='90') {
          operations.unshift(h('span', { onClick: () => navigateToDetailPage(scope.row), class: 'm-op-btn'}, '详情'));
          // operations.unshift(h('span', {}, ' | '));
          // operations.unshift(h('span', { onClick: () => download(), class: 'm-op-btn'}, '下载报告'));
        } else {
          operations.unshift(h('span', { onClick: () => deleteTask(scope.row), class: 'm-op-btn'}, '删除'));
        }
        return h('div', {}, operations);
      }
    }
  ] as TableColumnCtx,
  searchConfig: [
    {
      labelWidth: 65,
      label: '评价类型',
      tag: 'el-select',
      prop: 'elselect',
      placeholder: '请选择评价类型',
      valueFormat: 'yyyy-MM-dd',
      type: 'elselect',
      rangeSeparator: '至',
      startPlaceholder: '开始时间',
      endPlaceholder: '结束时间',
      size: '3em',
    },
    {
      labelWidth: 65,
      label: '评价周期',
      tag: 'el-date-picker',
      prop: 'dateRange',
      placeholder: '请选择时间范围',
      valueFormat: 'yyyy-MM-dd',
      type: 'daterange',
      rangeSeparator: '至',
      startPlaceholder: '开始时间',
      endPlaceholder: '结束时间',
      size: '3em',
    }
  ] as FormConfig,
  dialog: {
    title: '发起评价',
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
      tag: 'el-select',
      prop: 'commentName',
      label: '评价类型',
      span: 11.5,
      placeholder: '请选择',
      maxlength: '255',
      rules: [{ required: true, message: '评价类型不能为空'}]
    }, {
      tag: 'el-select',
      prop: 'commentTime',
      label: '评价周期',
      span: 11.5,
      offset: 1,
      placeholder: '请选择',
      maxlength: '255',
      rules: [{ required: true, message: '评价周期不能为空'}]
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

const testData =[
{
        "id": 1,
        "type": "月报",//评价类型
        "interval": "2024年7月",//评价周期
        "score": "90",//健康度评分
        "conclusion": "结构正常",//评价结论
        "startTime": '2024-07-01 08:00:00',//发起时间
        "finishTime": '2024-07-31 20:00:00',//计算完成时间
        "status":"计算成功",//计算状态
    },
    {
        "id": 2,
        "type": "月报",//评价类型
        "interval": "2024年7月",//评价周期
        "score": "92",//健康度评分
        "conclusion": "结构正常",//评价结论
        "startTime": '2024-07-01 08:00:00',//发起时间
        "finishTime": '2024-07-31 16:00:00',//计算完成时间
        "status":"计算成功",
    },
    {
        "id": 3,
            "type": "月报",//评价类型
            "interval": "2024年7月",//评价周期
            "score": "95",//健康度评分
            "conclusion": "结构正常",//评价结论
            "startTime": '2024-07-01 08:30:00',//发起时间
            "finishTime": '2024-07-31 12:00:00',//计算完成时间
            "status":"计算成功",
    },
    {
        "id": 4,
            "type": "月报",//评价类型
            "interval": "2024年7月",//评价周期
            "score": "93",//健康度评分
            "conclusion": "结构正常",//评价结论
            "startTime": '2024-07-01 08:30:00',//发起时间
            "finishTime": '2024-07-31 16:30:00',//计算完成时间
            "status":"进行中",
    },
    {
        "id": 5,
            "type": "月报",//评价类型
            "interval": "2024年8月",//评价周期
            "score": "91",//健康度评分
            "conclusion": "结构正常",//评价结论
            "startTime": '2024-08-01 08:00:00',//发起时间
            "finishTime": '2024-08-31 17:00:00',//计算完成时间
            "status":"计算成功",
    },
    {
        "id": 6,
            "type": "月报",//评价类型
            "interval": "2024年8月",//评价周期
            "score": "90",//健康度评分
            "conclusion": "结构正常",//评价结论
            "startTime": '2024-08-01 08:20:00',//发起时间
            "finishTime": '2024-08-31 12:00:00',//计算完成时间
            "status":"计算成功",
    },
    {
        "id": 7,
            "type": "月报",//评价类型
            "interval": "2024年8月",//评价周期
            "score": "90",//健康度评分
            "conclusion": "结构正常",//评价结论
            "startTime": '2024-08-01 08:00:00',//发起时间
            "finishTime": '2024-08-31 19:00:00',//计算完成时间
            "status":"计算成功",
    },

]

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

const navigateToDetailPage = () => {
  router.push('/structureSafety/indexEvaluationDetail');
};

function getEvaluationList(){}
function resetSearch(){}
function changeTableSort(){}
function currentChange(){}

// 发起评价
function addTask() {
  state.form.data = {}
  setTimeout(() => {
    state.dialog = {
      title: '发起评价',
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
        getEvaluationList();
      } else {
        state.saveLoading = false;
        if(res) ElMessage.error(res.message);
        // state.dialog.visible = false;
      }
    }
  })
}

function download(){

}


</script>

<template>
  <div class="app-container">
    <search-bar v-model="queryParams.params" :list="searchConfig" @search="getEvaluationList" @reset="resetSearch" class="indexEvaluationSearch">
      <template #right>
        <div>
          <el-button type="primary" class="btn" @click="addTask">发起评价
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
</style>
