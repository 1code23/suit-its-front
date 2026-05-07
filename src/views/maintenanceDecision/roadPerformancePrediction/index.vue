<template>
    <div class="app-container">
      <MyCard title="性能预测">
        <search-bar v-model="queryParams.params" :list="searchConfig" @search="getEvaluationList" @reset="resetSearch" class="roadEvaluationSearch">
          <template #right>
            <div>
              <el-button type="primary" class="btn" @click="addTask">发起预测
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
        <el-form :model="form.data" label-position="top" label-width="100px" requireAsteriskPosition="right" :rules="form.rules" ref="formRef">
        <el-row>
          <el-col :span="24">
            <el-form-item label="预测名称" prop="name">
              <el-input type="text" v-model="form.data.name" placeholder="请输入预测名称" maxlength="30"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="预测时长" prop="code">
              <el-select type="text" v-model="timeValue" placeholder="请输入预测时长" maxlength="30">
                <el-option
                  v-for="item in timeoptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"></el-option>
            </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="预测指标" prop="type">
              <el-select v-model="typeValue" placeholder="请输入预测指标">
                <el-option
                  v-for="item in typeoptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
    </el-form>
        <template #footer>
          <div class="dialog-footer">
            <el-button type="primary" :loading="saveLoading" @click="dialog.visible=false" id="blue-btn">提交</el-button>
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
  const timeValue = ref('')
  const timeoptions = [
    { value: '1', label: '一年' },
    { value: '2', label: '两年' },
    { value: '3', label: '三年' },
    { value: '4', label: '四年' },
]
  const typeValue = ref('')
  const typeoptions=[{ value: 'PCI', label: 'PCI' },
        { value: 'PQI', label: 'PQI' }]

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
        label: '预测名称',
        prop: 'remark',
        width: '200px'
      },
      {
        label: '预测时长',
        prop: 'interval',
      },
      {
        label: '预测指标',
        prop: 'indicator'
      },
      {
        label: '发起类型',
        prop: 'type'
      },
      {
        label: '发起时间',
        prop: 'startTime'
      },
      {
        label: '计算完成时间',
        prop: 'finishTime'
      },
      {
      label: '预测状态',
      prop: 'status',
      width: 108,
      render(scope: any) {
        if(scope.row.status === undefined) {
          return
        }
        let text = ""
        let divStyle = {
          width: '60px',
          'line-height': '23px',
          background: '#f1fbf1',
          color: '#15af15',
          fontSize: '12px',
          display: 'block',
          'border': '1px solid #a2dfa2',
          'text-align': 'center'
        }
        let iconStyle = {
          fontSize: '12px',
          color: '#61BD68 !important',
          'margin-right': '4px'
        }
        if(scope.row.status==="预测成功"){
          text = "预测成功"
          return h('div', {
            style: divStyle
          }, [
            text
          ])
        } else if(scope.row.status==="预测失败"){
          text = "预测失败"
          divStyle.background = '#ffefef'
          divStyle.color = iconStyle.color = '#ff3338'
          divStyle.border = '1px solid #ffadaf'
          return h('div', {
            style: divStyle
          }, [
            text
          ])
        }else{
          text = "进行中"
          divStyle.background = '#fffaf0'
          divStyle.color = iconStyle.color = '#ffa100'
          divStyle.width = '49px'
          divStyle.border = '1px solid #ffd999'
          return h('div', {
            style: divStyle
          }, [
            text
          ])
        }
      }
    },
      // todo 判断模拟页面
      {
        label: '操作',
        render(scope) {
        const operations = [
          h('span', { onClick: () => deleteTask(scope.row), style: 'color: #4F7AFF;cursor: pointer;'}, '删除')
        ];
        if (scope.$index<2) {
        }else if(scope.$index<8){
          return(h('span', { onClick: () => navigateToDetailPage(), style: 'color: #4F7AFF;cursor: pointer;'}, '详情'));
        }else{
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
        prop: 'dateRange',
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
      title: '发起预测',
      visible: false,
      type: 'create',
      size: 'small',
      ico: ''
    },
    form: {
    list: [{
      tag: 'el-input',
      prop: 'name',
      label: '预测名称',
      placeholder: '请输入预测名称',
      span: 24,
      maxlength: '255',
      rules: [{ required: true, message: '预测名称不能为空'}]
    }] as FormConfig,
    rules: {
      name:{ required: true, message: '预测名称不能为空', trigger: 'blur' },
      code:{ required: true, message: '预测时长不能为空', trigger: 'blur'},
      type:{ required: true, message: '预测指标不能为空', trigger: 'blur' }
    },
    data: {} as api.SysOrg,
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
        "remark": "前海湾大道路面评价",//预测名称
        "interval": '1年',//预测时长
        "indicator": "PCI、PQI",//预测指标
        "type":"自动",//发起类型
        "startTime": '2024-06-30 08:00:00',//发起时间
        "finishTime": '2024-07-01 08:00:00',//完成时间
        "status":"预测成功"

    },
    {
        "id": 2,
        "remark": "深南大道路面评价",
        "interval": '1年',//预测时长
        "indicator": "PCI",//预测指标
        "type":"自动",//发起类型
        "startTime": '2024-06-30 08:20:00',//发起时间
        "finishTime": '2024-07-02 08:20:00',//完成时间
        "status":"进行中"

    },
    {
        "id": 3,
        "remark": "前海路路面评价",
        "interval": '1年',//预测时长
        "indicator": "PQI",//预测指标
        "type":"人工",//发起类型
        "startTime": '2024-07-01 08:00:00',//发起时间
        "finishTime": '2024-07-03 08:00:00',//完成时间
        "status":"预测失败"
    },
    {
        "id": 4,
        "remark": "望海路路面评价",
        "interval": '1年',//预测时长
        "indicator": "RQI",//预测指标
        "type":"人工",//发起类型
        "startTime": '2024-07-02 08:20:00',//发起时间
        "finishTime": '2024-07-04 08:20:00',//完成时间
        "status":"预测成功"
    },
    {
        "id": 5,
        "remark": "前海科技创新园道路路面评价",
        "interval": '1年',//预测时长
        "indicator": "PSSI",//预测指标
        "type":"自动",//发起类型
        "startTime": '2024-07-02 08:20:00',//发起时间
        "finishTime": '2024-07-02 18:20:00',//完成时间
        "status":"预测成功"
    },
    {
        "id": 6,
        "remark": "前海自贸区大道路面评价",
        "interval": '1年',//预测时长
        "indicator": "PSSI、PQI",//预测指标
        "type":"自动",//发起类型
        "startTime": '2024-07-03 07:20:00',//发起时间
        "finishTime": '2024-07-04 11:20:00',//完成时间
        "status":"进行中"
    },
    {
        "id": 7,
        "remark": "前海创新路路面评价",
        "interval": '1年',//预测时长
        "indicator": "PSSI、PQI",//预测指标
        "type":"人工",//发起类型
        "startTime": '2024-07-04 08:20:00',//发起时间
        "finishTime": '2024-07-05 08:20:00',//完成时间
        "status":"预测成功"
    },
    {
        "id": 8,
        "remark": "临海大道路面评价",
        "interval": '1年',//预测时长
        "indicator": "PQI",//预测指标
        "type":"人工",//发起类型
        "startTime": '2024-07-05 08:20:00',//发起时间
        "finishTime": '2024-07-05 18:20:00',//完成时间
        "status":"预测成功"
    },
    {
        "id": 9,
        "remark": "前海综合服务路路面评价",
        "interval": '1年',//预测时长
        "indicator": "PSSI、PQI",//预测指标
        "type":"人工",//发起类型
        "startTime": '2024-07-06 08:40:00',//发起时间
        "finishTime": '2024-07-07 18:20:00',//完成时间
        "status":"预测成功"
    },
    {
        "id": 10,
        "remark": "前海梦工厂路路面评价",
        "interval": '1年',//预测时长
        "indicator": "PCI、PQI",//预测指标
        "type":"自动",//发起类型
        "startTime": '2024-07-07 08:20:00',//发起时间
        "finishTime": '2024-07-08 14:20:00',//完成时间
        "status":"预测成功"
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
      router.push('/maintenanceDecision/roadPerformancePredictionDetail');
    };
    function jsonFormat() {
      if(state.form.data.params) {
        state.form.data.params = JSON.stringify(JSON.parse(state.form.data.params),null,2)
      }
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
          title: '发起预测',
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
        commentTime: '一年',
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
          font-size: 14px !important;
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
  }

  #blue-btn {
    background-color: #4f7aff!important;
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
  }

  label {
    align-items: center!important;
  }
  </style>
