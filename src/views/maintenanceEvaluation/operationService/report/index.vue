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
      label: '评价周期',
      prop: 'interval'
    },
    {
      label: '总评分',
      prop: 'score',
    },
    {
      label: '评定等级',
      prop: 'rank',
    },
    {
      label: '发起时间',
      prop: 'startTime',
      viewFilter: 'time|YYYY-MM-DD HH:MM:ss'
    },
    {
      label: '计划完成时间',
      prop: 'finishTime',
      viewFilter: 'time|YYYY-MM-DD HH:MM:ss'
    },
    {
      label: '预测状态',
      prop: 'status',
    },
    {
      label: '操作',
      render(scope) {
        const operations = [];
        if (scope.row.score >='90') {
          operations.unshift(h('span', { onClick: () => navigateToDetailPage(scope.row), style: 'color: #4F7AFF;cursor: pointer;'}, '详情'));
          operations.unshift(h('span', {}, ' | '));
          operations.unshift(h('span', { onClick: () => download(), style: 'color: #4F7AFF;cursor: pointer;'}, '重新计算'));
        } else {
          operations.unshift(h('span', { onClick: () => deleteTask(scope.row), style: 'color: #4F7AFF;cursor: pointer;'}, '删除'));
        }
        return h('div', {}, operations);
      }
    }
  ] as TableColumnCtx,
  searchConfig: [
    {
      labelWidth: 65,
      label: '评价周期',
      tag: 'el-select',
      prop: 'elselect',
      placeholder: '请选择评价类型',
      valueFormat: 'yyyy-MM-dd',
      type: 'elselect',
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
        "interval": "月报",//评价周期
        "score": "90",//总评分
        "rank": "1类",//评定等级
        "startTime": '2024-06-30 08:00:00',//发起时间
        "finishTime": '2024-07-30 16:00:00',//完成时间
        "status":"评价成功",//完成状态
    },
    {
        "id": 2,
        "interval": "年报",//评价周期
        "score": "92",//总评分
        "rank": "1类",//评定等级
        "startTime": '2024-07-01 09:30:00',//发起时间
        "finishTime": '2024-08-01 16:30:00',//完成时间
        "status":"进行中",//完成状态
    },
    {
        "id": 3,
        "interval": "月报",//评价周期
        "score": "77",//总评分
        "rank": "3类",//评定等级
        "startTime": '2024-07-02 08:00:00',//发起时间
        "finishTime": '2024-08-03 07:00:00',//完成时间
        "status":"评价失败",//完成状态
    },
    {
        "id": 4,
        "interval": "年报",//评价周期
        "score": "94",//总评分
        "rank": "1类",//评定等级
        "startTime": '2024-07-04 08:00:00',//发起时间
        "finishTime": '2024-08-04 17:44:00',//完成时间
        "status":"评价成功",//完成状态
    },
    {
        "id": 5,
        "interval": "月报",//评价周期
        "score": "92",//总评分
        "rank": "1类",//评定等级
        "startTime": '2024-07-05 08:00:00',//发起时间
        "finishTime": '2024-08-05 18:22:00',//完成时间
        "status":"评价成功",//完成状态
    },
    {
        "id": 6,
        "interval": "月报",//评价周期
        "score": "92",//总评分
        "rank": "1类",//评定等级
        "startTime": '2024-07-06 08:00:00',//发起时间
        "finishTime": '2024-08-06 19:25:00',//完成时间
        "status":"评价成功",//完成状态
    },
    {
        "id": 7,
        "interval": "月报",//评价周期
        "score": "88",//总评分
        "rank": "2类",//评定等级
        "startTime": '2024-07-07 08:00:00',//发起时间
        "finishTime": '2024-08-07 14:14:00',//完成时间
        "status":"评价成功",//完成状态
    },
    {
        "id": 8,
        "interval": "月报",//评价周期
        "score": "90",//总评分
        "rank": "1类",//评定等级
        "startTime": '2024-07-08 08:00:00',//发起时间
        "finishTime": '2024-08-08 16:00:00',//完成时间
        "status":"评价成功",//完成状态
    },
    {
        "id": 9,
        "interval": "月报",//评价周期
        "score": "92",//总评分
        "rank": "1类",//评定等级
        "startTime": '2024-07-09 08:00:00',//发起时间
        "finishTime": '2024-08-09 19:33:00',//完成时间
        "status":"评价失败",//完成状态
    },
    {
        "id": 10,
        "interval": "月报",//评价周期
        "score": "90",//总评分
        "rank": "1类",//评定等级
        "startTime": '2024-07-10 08:00:00',//发起时间
        "finishTime": '2024-08-10 18:44:00',//完成时间
        "status":"进行中",//完成状态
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
  router.push('/operationService/reportDetail');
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
    <MyCard title="运行服务综合评价报告">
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
    </MyCard>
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
  :deep(.indexEvaluationSearch) {
    .btn span:before {
      background: none!important;
      display: none;
      position: absolute;
      top: 0;
      left: 0;
      width: 0;
      height: 0;
    }
    .searchBarItem {
      display: flex;
      align-items: center;
      &:nth-child(2) {
        margin-left:10px;
      }
    }
    .flex .searchBarItem{
      font-size: 12px !important;
      margin-right: 10px !important;
      >label{
        display:flex;
        align-items: center;
        font-size: 14px!important;
        font-weight:100 !important;
        font-family: Microsoft YaHei, Microsoft YaHei-Regular;
      }
      input{
        font-size: 12px !important;
      }
      span{
        font-size: 12px !important;
      }
    }
  }

  #blue-btn {
    background-color: #4f7aff!important;
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
  }

  label {
    align-items: center!important;
  }
}
</style>
