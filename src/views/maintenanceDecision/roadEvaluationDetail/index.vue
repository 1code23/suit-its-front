<template>
  <div class="app-container">
    <MyCard title="路面评价详情" isAddBackIcon>
      <search-bar v-model="queryParams.params" :list="searchConfig" @search="search" @reset="resetSearch">
      </search-bar>
      <table-list  highlight-current-row :columns="columns" :data="testdata" :loading="loading" :tooltip-effect="'light'" stripe></table-list>
      <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="pageSizes" @pagination="currentChange"></Pagination>
      <!-- 查看 -->
      <el-dialog :title="dialog.title" v-model="dialog.visible" :close-on-click-modal="false" draggable class="dialog_look dialog_see">
        <template #header v-if="dialog.ico">
        <div class="my-header">
          <i class="icon iconfont" :class="dialog.ico"></i>
          <h4>{{ dialog.title }}</h4>
        </div>
      </template>
        <s-form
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
          <el-button @click="dialog.visible=false">取 消</el-button>
        </div>
      </template>
      </el-dialog>
    </MyCard>
    <div class="overflow-y:auto">
    <el-drawer class="evaluationDetailDrawer customScroll" v-model:model-value="drawer.visible" size="50%">
    <template #header="{titleClass}">
      <h4 :class="titleClass" style="color: #333333; margin-bottom: 0;">评价指标详情</h4>
    </template>
    <div class="container">
    <div class="evaluation-row">
      <div class="evaluation-content">
        <span class="evaluation-row-title">评价对象</span><br>
        上行 KS1253+000-KS1254+000
      </div>
      <div class="evaluation-content">
        <span class="evaluation-row-title">评价时间</span><br>
        2024-03-25 18:25:17
      </div>
      <div class="evaluation-score">98.13</div>
    </div>
    </div>
    <table-list  highlight-current-row :columns="detailColumns" :data="detailtestdata" :loading="loading" :tooltip-effect="'light'" stripe></table-list>
    <h4 class="drawer-head">缺陷病害扣分</h4>
    <table-list  highlight-current-row :columns="defectColumns" :data=[] :loading="loading" :tooltip-effect="'light'" stripe></table-list>
  </el-drawer>
  </div>
  </div>
  
  
</template>
<script lang="ts">
export default {
  name: 'log'
}
</script>
<script setup lang="ts">
import { TableColumnsCtx } from '@suit/components-front/packages/Table/src/types'
import { getCurrentInstance, onMounted, reactive, toRefs, h } from 'vue'
import { FormConfig, LogPageResult, LogQueryParam, paginationObject, FormRef } from '@/types'
import { ElMessage ,ElMessageBox } from 'element-plus'
import { api } from '@/api/api'

const { proxy }:any = getCurrentInstance();

const state = reactive({
  // 遮罩层
  loading: false,
  // 总条数
  total: 0,
  pageSizes: [10, 15, 50, 100],
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {
      name: '',
      startTime: '',
      endTime: ''
    }
  } as LogQueryParam,
  columns: [
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
    {
      label: '评价单元',
      prop: 'remark',
      width: 230,
    },
    {
      label: '道路宽度/m',
      prop: 'weighth',
    },
    {
      label: '技术等级',
      prop: 'rank',
    },
    {
      label: 'PQI',
      prop: 'PQI',
    },
    {
      label: 'RQI',
      prop: 'RQI',
    },
    {
      label: 'RDI',
      prop: 'RDI',
    },
    {
      label: 'PCI',
      prop: 'PCI',
    },
    {
      label: 'PWI',
      prop: 'PWI',
    },
    {
      label: 'SRI',
      prop: 'SRI',
    },
    {
      label: 'PSSI',
      prop: 'PSSI',
    },
    {
      label: 'PBI',
      prop: 'PBI',
    },
    {
      label: '操作',
      render(scope) {
      if (scope.$index>3) {
        return h('div', { onClick: () => openDrawer(scope.row),style: 'color: #4F7AFF;cursor: pointer;'}, '详情')
      }
      return h('div', { onClick: () => deleteDetail(scope.row), style: 'color: #4F7AFF;cursor: pointer;'}, '删除')
      }
   }
  ] as TableColumnsCtx,
  logList: [] as LogPageResult[],
  searchConfig: [{
      
    },
    {
      label: '评价时间',
      labelWidth: 65,
      tag: 'el-time-select',
      prop: 'name',
      placeholder: '开始时间',
      width:'200px',
      maxlength: '255',
      clearable: true
    },
    {
      tag: 'el-date-picker',
      prop: 'startEndDate',
      type: 'datetimerange',
      rangeSeparator: '至',
      startPlaceholder: '开始时间',
      endPlaceholder: '结束时间'
    }
  ] as FormConfig,
  // 查看弹窗
  drawer: {
    visible: false,
  },
  detailColumns: [
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
    {
      label: '评价指标',
      prop: 'evaluationIndex',
    },
    {
      label: '权重',
      prop: 'evaluationWeight',
    },
    {
     label: '评分',
     prop:'evaluationScore'
    },
    {
      label: '等级',
      prop: 'level'
    }
  ],
  defectColumns: [
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
    {
      label: '缺陷病害类型',
      prop: 'evaluationIndex',
    },
    {
      label: '位置',
      prop: 'evaluationWeight',
    },
    {
     label:'发现时间',
     prop:''
    },
    {
      label: '缺陷等级',
      prop:'evaluationScore'
    },
    {
      label: '扣分',
      prop: 'level'
    },
    {
      label: '权重',
      prop: 'weight'
    }
  ],
  // 查看弹框
  dialog: {
    title: '查看',
    visible: false,
    ico: ''
  },
  form: {
    list: [{
      prop: 'name',
      label: '用户'
    }, {
      prop: 'code',
      label: '用户名'
    }, {
      prop: 'logDate',
      label: '时间',
      viewFilter: 'time|YYYY-MM-DD HH:MM:ss'
    }, {
      prop: 'ip',
      label: 'IP地址'
    }, {
      prop: 'path',
      label: '访问路径',
      span: 24
    }, {
      prop: 'param',
      label: '参数',
      span: 24
    }, {
      prop: 'remark',
      label: '描述',
      span: 24
    }] as FormConfig,
    data: {} as api.AuditLog,
    isEdit: false
  },
  formRef: {} as FormRef
})

const {
  loading,
  total,
  pageSizes,
  queryParams,
  columns,
  logList,
  searchConfig,
  dialog,
  form,
  formRef,
  drawer,
  detailColumns,
  defectColumns
} = toRefs(state)

const testdata = [
    {
        "id": 1,
        "remark": "上行 KS1253+000-KS1254+000",//评价单元
        "weighth": "3.75",//道路宽度
        "rank": "1类",//技术等级
        "PQI": '99.00',
        "RQI": '99.02',
        "RDI": '97.82',
        "PCI": '96.72',
        "PWI": '97.68',
        "SRI": '98.76',
        "PSSI": '98.86',
        "PBI": '98.86',
    },
    {
        "id": 2,
        "remark": "上行 KS1256+000-KS1257+000",//评价单元
        "weighth": "3.82",//道路宽度
        "rank": "1类",//技术等级
        "PQI": '98.00',
        "RQI": '99.04',
        "RDI": '96.28',
        "PCI": '96.72',
        "PWI": '97.86',
        "SRI": '98.76',
        "PSSI": '97.68',
        "PBI": '97.68',
    },
    {
        "id": 3,
        "remark": "上行 KS1260+000-KS1261+000",//评价单元
        "weighth": "3.69",//道路宽度
        "rank": "1类",//技术等级
        "PQI": '96.70',
        "RQI": '98.04',
        "RDI": '96.78',
        "PCI": '96.74',
        "PWI": '97.99',
        "SRI": '98.00',
        "PSSI": '97.92',
        "PBI": '97.92',
    },
    {
        "id": 4,
        "remark": "上行 KS1263+000-KS1264+000",//评价单元
        "weighth": "3.77",//道路宽度
        "rank": "1类",//技术等级
        "PQI": '97.77',
        "RQI": '98.02',
        "RDI": '96.22',
        "PCI": '96.35',
        "PWI": '98.11',
        "SRI": '98.11',
        "PSSI": '98.02',
        "PBI": '98.02',
    },
    {
        "id": 5,
        "remark": "上行 KS1265+000-KS1266+000",//评价单元
        "weighth": "3.73",//道路宽度
        "rank": "1类",//技术等级
        "PQI": '96.57',
        "RQI": '98.43',
        "RDI": '97.52',
        "PCI": '98.53',
        "PWI": '96.12',
        "SRI": '97.23',
        "PSSI": '98.43',
        "PBI": '98.43',
    },
    {
        "id": 6,
        "remark": "上行 KS1270+000-KS1271+000",//评价单元
        "weighth": "3.75",//道路宽度
        "rank": "1类",//技术等级
        "PQI": '97.83',
        "RQI": '98.34',
        "RDI": '96.82',
        "PCI": '97.35',
        "PWI": '96.78',
        "SRI": '99.02',
        "PSSI": '98.21',
        "PBI": '98.21',
    },
    {
        "id": 7,
        "remark": "上行 KS1272+000-KS1273+000",//评价单元
        "weighth": "3.73",//道路宽度
        "rank": "1类",//技术等级
        "PQI": '96.38',
        "RQI": '98.73',
        "RDI": '98.62',
        "PCI": '96.53',
        "PWI": '97.88',
        "SRI": '98.92',
        "PSSI": '97.68',
        "PBI": '97.68',
    },
    {
        "id": 8,
        "remark": "上行 KS1265+000-KS1266+000",//评价单元
        "weighth": "3.79",//道路宽度
        "rank": "1类",//技术等级
        "PQI": '97.83',
        "RQI": '98.34',
        "RDI": '96.82',
        "PCI": '97.35',
        "PWI": '96.78',
        "SRI": '99.02',
        "PSSI": '98.21',
        "PBI": '98.21',
    },
    {
        "id": 9,
        "remark": "上行 KS1283+000-KS1284+000",//评价单元
        "weighth": "3.72",//道路宽度
        "rank": "1类",//技术等级
        "PQI": '97.38',
        "RQI": '98.46',
        "RDI": '96.99',
        "PCI": '97.59',
        "PWI": '96.97',
        "SRI": '99.00',
        "PSSI": '98.56',
        "PBI": '98.56',
    },
    {
        "id": 10,
        "remark": "上行 KS1280+000-KS1281+000",//评价单元
        "weighth": "3.78",//道路宽度
        "rank": "1类",//技术等级
        "PQI": '98.12',
        "RQI": '98.44',
        "RDI": '96.99',
        "PCI": '97.42',
        "PWI": '96.92',
        "SRI": '99.30',
        "PSSI": '98.79',
        "PBI": '98.79',
     },
    ]

const detailtestdata = [
  {
    evaluationIndex: 'RQI',
    evaluationWeight: '0.35',
    evaluationScore: '100',
    level: ''
  },
  {
    evaluationIndex: 'PQI',
    evaluationWeight: '0.35',
    evaluationScore: '100',
    level: ''
  },
  {
    evaluationIndex: 'RDI',
    evaluationWeight: '0.35',
    evaluationScore: '100',
    level: ''
  },
  {
    evaluationIndex: 'PCI',
    evaluationWeight: '0.35',
    evaluationScore: '100',
    level: ''
  },
  {
    evaluationIndex: 'PWI',
    evaluationWeight: '0.35',
    evaluationScore: '100',
    level: ''
  },
  {
    evaluationIndex: 'SRI',
    evaluationWeight: '0.35',
    evaluationScore: '100',
    level: ''
  },
  {
    evaluationIndex: 'PSSI',
    evaluationWeight: '0.35',
    evaluationScore: '100',
    level: ''
  },
  {
    evaluationIndex: 'PBI',
    evaluationWeight: '0.35',
    evaluationScore: '100',
    level: ''
  },
]
  // 初始化
  onMounted(() => {
    // getLogList();
    // 模拟分页 拟删除
    state.total = 10;
  })

  // 查询接口
  // async function getLogList() {
  //   state.loading = true;
  //   const api = await proxy.$api();
  //   const res = await api.api.logRest.list.request(state.queryParams);
  //   if(res && res.success) {
  //     state.logList= res.result.list;
  //     state.total = res.result.total;
  //     state.loading = false;
  //   } else {
  //     state.loading = false;
  //     if(res) ElMessage.error(res.message);
  //   }
  // }

  // 分页方法
  function currentChange(val: paginationObject) {
    state.queryParams.currPage = val.page;
    state.queryParams.pageSize = val.limit;
    // getLogList();
  }

  // 重置
  function resetSearch() {
    state.queryParams = {
      currPage: 1,
      pageSize: 10,
      params: {
        name: '',
        startTime: '',
        endTime: ''
      }
    }
    // getLogList();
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
    // getLogList();
  }
  // 删除 
  function deleteDetail(val:any) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      // .then(async () => {
      //   const api = await proxy.$api();
      //   const res = await api.api.sysTaskRest.remove.request({ id: val.row.id });
      //   if(res && res.success) {
      //     ElMessage.success(res.message);
      //     getEvaluationList();
      //   } else {
      //     ElMessage.error(res.message);
      //   }
      // })
  }
  // 打开抽屉
  function openDrawer(val:any) {
      state.drawer.visible = true;
    }
</script>
<style lang="scss" scoped>
// 查询按钮图标错乱修正
:deep(.searchBarWrapper > .flex:last-child > div) {
  .el-button:first-child {
    span:before {
      content: '';
      display: block;
      width: 15px;
      height: 15px;
      background: url('@/assets/img/searchBar/search.png');
      background-size: cover;
      margin-right: 6px;
    }
  }
}
:deep(.el-table__header){
    tr:first-child>th:first-child>div.cell{
      padding: 1px!important;
      text-align: center;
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
.app-container {
  :deep(.justify-between) {
    .searchBarItem {
      display: flex;
      align-items: center;
    }
    .searchBarItem label {
      font-weight: 400;
      font-size: 14px;
      line-height: 17px;
      font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    }
  }
}
.drawer-head {
  width: 200px;
  height: 19px;
  font-family: Microsoft YaHei, Microsoft YaHei-Bold;
  font-weight: 700;
  text-align: left;
  color: #333333;
  letter-spacing: -0.08px;
  position: relative;
  padding-left: 15px;
}
.drawer-head::before {
  content: "";
  position: absolute;
  left: 2px;
  width: 2px;
  height: 19px;
  background: #4f7aff;
}
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.evaluation-row {
  display: flex;
  justify-content: space-between;
  width: 100%;
  padding: 10px;
}
.evaluation-content {
  height: 16px;
  font-size: 12px;
  font-family: Microsoft YaHei, Microsoft YaHei-Regular;
  font-weight: 400;
  line-height: 19px;
  width: 34%;
  padding-left: 10px;
  position: relative;
}
.evaluation-content::after {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  width: 1px;
  height: 34px;
  background-color: #d9d9d9;
}
.evaluation-score {
  width: 34%;
  height: 33px;
  font-size: 30px;
  font-family: Arial, Arial-Bold;
  font-weight: 700;
  color: #15af15;
  text-align: center;
  line-height: 34px;
}
.evaluation-row-title {
  width: 48px;
  height: 16px;
  font-size: 12px;
  font-family: Microsoft YaHei, Microsoft YaHei-Regular;
  font-weight: 400;
  text-align: left;
  color: #8c8c8c;
  line-height: 19px;
}
</style>
<style lang="scss">
.evaluationDetailDrawer {
  .el-drawer__header {
    margin-bottom: 0px!important;
    padding: 15px;
    background-color: #fafafa;
  }
}
</style>
