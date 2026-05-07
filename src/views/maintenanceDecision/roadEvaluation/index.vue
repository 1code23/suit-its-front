<template>
  <div class="app-container evaluation-container">
    <MyCard title="路面评价">
      <search-bar v-model="queryParams.params" :list="searchConfig" @search="getEvaluationList" @reset="resetSearch" class="roadEvaluationSearch">
        <template #right>
          <div>
            <el-button type="primary" class="btn" @click="goRoadPerformance">地图版</el-button>
            <el-button type="primary" class="btn" @click="addTask">发起评价
            </el-button>
          </div>
        </template>
      </search-bar>
      <table-list  highlight-current-row :columns="columns" :data="testdata" :loading="loading" @sort-change="changeTableSort" :tooltip-effect="'light'" stripe/>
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
          <el-button type="primary" :loading="saveLoading" @click="dialog.visible=false" id="blue-btn">发起</el-button>
          <el-button @click="dialog.visible=false">取消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
import { onMounted, reactive, toRefs, getCurrentInstance, h, ref } from 'vue'
import { FormConfig, FormRef, paginationObject, TaskPageResult, TaskQueryParam } from '@/types';
import { api } from '@/api/api';
import { ElMessage, ElMessageBox } from 'element-plus';
import { useRouter } from 'vue-router';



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
  } as TaskQueryParam,
  total: 0,
  pageSizes: [10, 15, 50, 100],
  EvaluationList: [] as any,
  columns: [
    {
        type: 'selection',
        seletable: 'selectable',
        width: 80
    },
    {
      label: '序号',
      width:60,
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
    {
      label: '评价名称',
      prop: 'commentName'
    },
    {
      label: '评价时间',
      prop: 'commentTime',
      viewFilter: 'time|YYYY-MM-DD HH:MM:ss'
    },
    {
      label: '评价状态',
      prop: 'commentState'
    },
    {
      label: 'PQI最低分',
      prop: 'pqiMinScore'
    },
    // {
    //     label: '操作',
    //     render(scope) {
    //     return h('div', {}, [
    //         h('span', { onClick: () => editTask(scope.row), style: 'color: #4F7AFF'}, '详情'),
    //         h('span', {}, ' | '),
    //         h('span', { onClick: () => deleteTask(scope.row), style: 'color: #4F7AFF'}, '删除')
    //     ]);
    //   }
    // }
    // todo 判断模拟页面
    {
      label: '操作',
      render(scope) {
      const operations = [
        h('span', { onClick: () => deleteTask(scope.row), style: 'color: #4F7AFF;cursor: pointer;'}, '删除')
      ];
      if (scope.row.pqiMinScore <'62') {
        return h('div', {}, operations);
      }else if(scope.row.pqiMinScore <= '85'){
        operations.unshift(h('span', {}, ' | '));
        operations.unshift(h('span', { onClick: () => navigateToDetailPage(), style: 'color: #4F7AFF;cursor: pointer;'}, '详情'));

      }else {
        operations.push(h('span', {}, ' | '));
        operations.push(h('span', { onClick: () => {}, style: 'color: #4F7AFF;cursor: pointer;'}, '重新计算'));
      }
      return h('div', {}, operations);

    }
  }
  ] as TableColumnCtx,
  searchConfig: [
    {
      labelWidth: 65,
      label: '评价时间',
      tag: 'el-date-picker',
      prop: 'datetRange',
      placeholder: '请选择时间范围',
      valueFormat: 'yyyy-MM-dd',
      type: 'datetimerange',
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
      tag: 'el-input',
      prop: 'commentName',
      label: '评价名称',
      span: 11.5,
      placeholder: '请输入评价名称',
      maxlength: '255',
      rules: [{ required: true, message: '评价名称不能为空'}]
    }, {
      tag: 'el-date-picker',
      prop: 'commentTime',
      label: '数据开始时间',
      span: 11.5,
      offset: 1,
      placeholder: '选择日期',
      maxlength: '255',
      rules: [{ required: true, message: '数据开始时间不能为空'}]
    }, {
      tag: 'el-date-picker',
      prop: 'commentState',
      label: '数据结束时间',
      span: 11.5,
      placeholder: '选择日期',
      maxlength: '255',
      rules: [{ required: true, message: '数据结束时间不能为空'}]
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
const {
  show,
  loading,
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
  saveLoading,
  aceConfig,
} = toRefs(state)
// todo 测试数据
const testdata = [
  {
    "id": 1,
    "commentName": "阳光路路面评价",//评价名称
    "commentTime": '2023-06-30 08:20:00',//评价时间
    "commentState":"评价成功",//评价状态
    "pqiMinScore":'65'//PQI最低分
  },
  {
    "id": 2,
    "commentName": "海滨大道路面评价",//评价名称
    "commentTime": '2023-06-30 08:20:00',//评价时间
    "commentState":"评价成功",//评价状态
    "pqiMinScore":'97'//PQI最低分

  },
  {
    "id": 3,
    "commentName": "阜宁路路面评价",//评价名称
    "commentTime": '2023-06-30 08:20:00',//评价时间
    "commentState":"评价成功",//评价状态
    "pqiMinScore":'95'//PQI最低分
  },
  {
    "id": 4,
    "commentName": "南京路路面评价",//评价名称
    "commentTime": '2023-06-30 08:20:00',//评价时间
    "commentState":"评价成功",//评价状态
    "pqiMinScore":'82'//PQI最低分
  },
  {
    "id": 5,
    "commentName": "朝阳路道路面评价",//评价名称
    "commentTime": '2023-06-30 08:20:00',//评价时间
    "commentState":"评价成功",//评价状态
    "pqiMinScore":'96'//PQI最低分
  },
  {
    "id": 6,
    "commentName": "新建路路面评价",//评价名称
    "commentTime": '2023-06-30 08:20:00',//评价时间
    "commentState":"评价失败",//评价状态
    "pqiMinScore":'-'//PQI最低分
  },
  {
    "id": 7,
    "commentName": "世纪大道路面评价",//评价名称
    "commentTime": '2023-06-30 08:20:00',//评价时间
    "commentState":"评价成功",//评价状态
    "pqiMinScore":'98'//PQI最低分
  },
  {
    "id": 8,
    "commentName": "常熟东路路面评价",//评价名称
    "commentTime": '2023-06-30 08:20:00',//评价时间
    "commentState":"评价成功",//评价状态
    "pqiMinScore":'100'//PQI最低分
  },
  {
    "id": 9,
    "commentName": "郭巷路路面评价",//评价名称
    "commentTime": '2023-06-30 08:20:00',//评价时间
    "commentState":"进行中",//评价状态
    "pqiMinScore":'-'//PQI最低分
  },
  {
    "id": 10,
    "commentName": "吴中路道路面评价",//评价名称
    "commentTime": '2023-06-30 08:20:00',//评价时间
    "commentState":"进行中",//评价状态
    "pqiMinScore":'-'//PQI最低分
  }
]
  // 初始化
  onMounted(() => {
    // getEvaluationList();
    // 模拟分页 拟删除
    state.total = 10;
  })
  // 路由
  const router = useRouter();
  const navigateToDetailPage = () => {
    router.push('/maintenanceDecision/roadEvaluationDetail');
  };
  function jsonFormat() {
    if(state.form.data.params) {
      state.form.data.params = JSON.stringify(JSON.parse(state.form.data.params),null,2)
    }
  }
  /** 前往路面性能全览页面 */
  const goRoadPerformance = () => {
    router.push('/maintenanceDecision/roadEvaluationNew');
  }
  // 排序
  function changeTableSort(column: any) {
    const sort = column.order === 'ascending' ? 'asc' : 'desc';
    state.queryParams.sortRule = column.prop + ':' + sort;
    getEvaluationList();
  }

  /**
   * 分页方法
   */
  function currentChange(val: paginationObject) {
    state.queryParams.currPage = val.page;
    state.queryParams.pageSize = val.limit;
    getEvaluationList();
  }

  // 查询接口
  async function getEvaluationList() {
    if(state.queryParams.params.commentName === '') state.queryParams.params.commentName = null
    if(state.queryParams.params.commentTime=== '') state.queryParams.params.commentTime= null
    state.loading = true;
    const api = await proxy.$api();
    const res = await api.api.sysTaskRest.list.request(state.queryParams);
    if(res && res.success) {
      state.EvaluationList = res.result.list;
      console.log('data',state.EvaluationList)
      state.total = res.result.total;
      state.loading = false
    } else {
      state.loading = false
      if(res) ElMessage.error(res.message);
    }
  }
  // 查询
  function search() {
    const startEndDate = state.queryParams.params.startEndDate;
    if (startEndDate) {
      state.queryParams.params.startTime = startEndDate[0];
      state.queryParams.params.endTime = startEndDate[1];
    } else {
      state.queryParams.params.startTime = '';
      state.queryParams.params.endTime = '';
    }
    getEvaluationList();
  }
  // 重置
  function resetSearch() {
    state.queryParams = {
      currPage: 1,
      pageSize: 10,
      params: {
        commentName: null,
        commentTime:null
      }
    }
    getEvaluationList();
  }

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

  function changeActive(val: any) {

  }

  // 详情
  function editTask(val: any) {
    state.form.data = {
      // {...val.row}
      // todo 展示数据
      commentName: 'XX路面评价',
      commentTime: '2024/06/30 00:00:00',
      commentState: '2024/07/09 00:00:00',
    };
    jsonFormat();
    state.dialog = {
      title: '详情',
      visible: true,
      type: 'update',
      ico: '',
      size: '50%'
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
          getEvaluationList();
        } else {
          ElMessage.error(res.message);
        }
      })
  }
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
.app-container {
  :deep(.el-table__header){
    tr:first-child>th:first-child{
      text-align: center;
    }
    tr:first-child>th:first-child>div.cell{
      padding: 1px!important;
    }
  }
  :deep(.el-table__body){
    tr>td:first-child>div.cell{
      display: block;
    }
    tr>td:first-child>div.cell.el-tooltip{
      padding: 1px!important;
      text-align: center;
    }
  }
  :deep(.roadEvaluationSearch) {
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
    }
    .flex .searchBarItem{
      font-size: 12px !important;
      margin-right: 10px !important;
      >label{
        display:flex;
        align-items: center;
        font-weight:100 !important;
        font-size: 14px !important;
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
}

#blue-btn {
  background-color: #4f7aff!important;
  font-family: Microsoft YaHei, Microsoft YaHei-Regular;
}

label {
  align-items: center!important;
}
</style>
