<template>
    <div class="app-container workerOrder-container">
      <MyCard title="工单重组">
        <search-bar v-model="queryParams.params" :list="searchConfig" @search="search" class="indexEvaluationSearch">
          <template #right>
            <el-button type="primary" class="btn" @click="merge" :disabled="!CanMerge">合并 </el-button>
            <el-button type="primary" class="btn" @click="deMerge" :disabled="!CanDeMerge">解除合并</el-button>
          </template>
        </search-bar>
        <table-list class="workerOrder-table"  highlight-current-row :columns="columns" :data="lists" :loading="state.loading" :tooltip-effect="'light'" stripe @selection-change="handleSelectionChange"/>
        <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="pageSizes" @pagination="currentChange"></Pagination>
      </MyCard>
    </div>
    <el-drawer class="mergeDrawer" v-model:model-value="mergeVisible" size="55%">
    <template #header="{titleClass}">
      <h4 :class="titleClass" style="color: #333333;font-size: 14px; margin-bottom: 0;">合并</h4>
    </template>
    <p>确定是否合并以下计划？</p>
    <table-list class="inner-table"  highlight-current-row :columns="mergeColumns" :data="mergeLists" :loading="loading" :tooltip-effect="'light'"></table-list>
    <el-form
    label-position="top"
    label-width="100px"
    class="form-container"
    ref="mergeRuleFormRef"
    :rules="rules"
    :model="formData"
  >
    <el-form-item label="合并新计划名称" prop="name">
      <el-input v-model="formData.name" placeholder="请输入名称" />
    </el-form-item>
    <el-form-item label="优先级" prop="priority">
      <el-select v-model="formData.priority" clearable placeholder="请选择优先级">
        <el-option
        v-for="item in prioritys"
        :key="item.value"
        :label="item.label"
        :value="item.value"
        />
    </el-select>
    </el-form-item>
    <el-form-item label="合计划作业时间" prop="time">
      <el-date-picker
        v-model="formData.time"
        type="datetime"
        placeholder="请选择计划作业时间"
        value-format="YYYY-MM-DD HH:mm:ss"
        format="YYYY-MM-DD HH:mm:ss"
      />
    </el-form-item>
  </el-form>
  <div class="drawer-footer">
    <el-button type="primary" class="btn" @click="confirm(mergeRuleFormRef)">确定 </el-button>
    <el-button class="btn" @click="mergeVisible = false">取消</el-button>
  </div>
  </el-drawer>
  <el-drawer class="mergeDrawer" v-model:model-value="deMergeVisible" size="55%">
    <template #header="{titleClass}">
      <h4 :class="titleClass" style="color: #333333;font-size: 14px; margin-bottom: 0;">解除合并</h4>
    </template>
    <p>确定是否解除以下合并计划？</p>
    <table-list class="inner-table"  highlight-current-row :columns="deMergeColumns" :data="deMergeLists" :loading="loading" :tooltip-effect="'light'"></table-list>
    <!-- <el-form
    label-position="top"
    label-width="100px"
    class="form-container"
    :rules="rules"
    :model="formData"
  >
    <el-form-item label="合并新计划名称" prop="name">
      <el-input v-model="formData.name" placeholder="请输入名称" />
    </el-form-item>
    <el-form-item label="优先级" prop="priority">
      <el-select v-model="formData.priority" clearable placeholder="请选择优先级">
        <el-option
        v-for="item in prioritys"
        :key="item.value"
        :label="item.label"
        :value="item.value"
        />
    </el-select>
    </el-form-item>
    <el-form-item label="合计划作业时间" prop="time">
      <el-date-picker
        v-model="formData.time"
        type="datetime"
        placeholder="请选择计划作业时间"
        value-format="YYYY-MM-DD HH:mm:ss"
        format="YYYY-MM-DD HH:mm:ss"
      />
    </el-form-item>
  </el-form> -->
  <div class="drawer-footer">
    <el-button type="primary" class="btn" @click="confirmDemerge">确定 </el-button>
    <el-button class="btn" @click="deMergeVisible = false">取消</el-button>
  </div>
  </el-drawer>
  </template>
<script setup lang="ts">
import {getCurrentInstance, h, reactive, ref, toRefs,computed, onMounted} from "vue";
import {FormConfig, FormRef} from "@/types";
import {TableColumnCtx} from "@suit/components-front/packages/Table/src/types";
import {ElMessage, ElMessageBox, FormRules, FormInstance} from "element-plus";
import {getTimeFormat} from "@/utils";

const CanMerge = ref(false);
const CanDeMerge = ref(false);
const selectedRows = ref([]);
const mergeLists = ref([]);
const deMergeLists = ref([]);
const mergeRuleFormRef = ref<FormInstance>()
const { proxy }:any = getCurrentInstance();
const state = reactive({
searchConfig: [
    {
      labelWidth: 65,
      label: '作业单',
      tag: 'el-input',
      prop: 'name',
      placeholder: '请输入作业单名称',
      maxlength: "30",
      clearable: true
    },
    {
      tag: 's-select',
      prop: 'type',
      placeholder: '请选择作业单类型',
      options: [],
      clearable: true
    },
    {
      tag: 's-select',
      prop: 'content',
      placeholder: '请选择维修养护内容',
      options: [],
      clearable: true
    },
    {
      tag: 'el-date-picker',
      prop: 'dateRange',
      placeholder: '请选择时间范围',
      valueFormat: 'YYYY-MM-DD HH:mm:ss',
      type: 'datetimerange',
      rangeSeparator: '至',
      startPlaceholder: '开始时间',
      endPlaceholder: '结束时间',
      size: '3em',
    }
] as FormConfig,
  loading: false,
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {},
    sortRule: ''
  } as any,
  total: 0,
  pageSizes: [10, 15, 50, 100],
  columns: [
    {
      type: 'selection',
      seletable: 'selectable',
      width: '50px',
    },
    {
      label: '序号',
      width:60,
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
    {
      label: '作业单名称',
      prop: 'workname'
    },
    {
      width: 100,
      label: '作业单类型',
      prop: 'worktype',
    },
    {
      label: '维修养护内容',
      prop: 'content'
    },
    {
      width: 80,
      label: '专业类型',
      prop: 'professiontype'
    },
    {
      label: '设施/设备',
      prop: 'device'
    },
    {
      label: '计划作业时间',
      prop: 'planTime',
      viewFilter: 'time|YYYY-MM-DD'
    },
    {
      label: '建议作业时间',
      prop: 'startTime',
      viewFilter: 'time|YYYY-MM-DD HH:MM:ss'
    },
    {
      label: '合并记录',
      prop: 'combination',
      render(scope: any) {
        if(!scope.row.combination) {
            return h('div', {}, '')
        }
        if(scope.row.combination.length) {
            const doms: any = []
            const len = scope.row.combination.length
            for(let i = 0; i < len; i++) {
                doms.push(h('p', {
                    style: {
                        color: '#4F7AFF',
                        'text-decoration': 'underline',
                        cursor: 'pointer'
                    }
                }, scope.row.combination[i]))
            }
            return h('div', {}, doms)
        }
      }
    },
    {
      label: '优先级',
      prop: 'priority',
      width: 100,
      render(scope: any) {
        if(scope.row.priority === undefined) {
          return
        }
        let text = ""
        let lowStyle = {
            color: '#15AF15',
            'text-align': 'center',
            'padding-left': '15px'
        }
        let highStyle = {
            color: '#ff0000',
            'text-align': 'center',
            'padding-left': '15px'
        }
        if(scope.row.priority==="高"){
          text = "高"
          return h('div', {
            style: highStyle
          }, [
            text
          ])
        } else {
          text = "低"
          return h('div', {
            style: lowStyle
          }, [
            text
          ])
        }
      }

    }
  ] as TableColumnCtx,
  mergeVisible: false,
  deMergeVisible: false,
  mergeColumns: [] as TableColumnCtx,
  deMergeColumns: [] as TableColumnCtx,
  formData: {} as any,
  prioritys: [
    { value: 0, label: '低' },
    { value: 1, label: '高' }
  ],
  rules: {
  name: [
    {
      required: true,
      trigger: 'blur',
    },
    {
      max: 30,
      message: '字数不能超过30',
      trigger: 'blur',
      informType: 'warning',
    },
  ],
  priority: [
    {
      required: true,
      trigger: 'blur',
    }
  ],
  time: [
    {
      type: 'date',
      required: true,
      message: '请选择一个时间',
      trigger: 'change',
    },
  ],
} as FormRules
})

const {loading,
queryParams,
total,
pageSizes,
columns,
searchConfig,
mergeVisible,
deMergeVisible,
mergeColumns,
deMergeColumns,
formData,
prioritys,
rules,
} = toRefs(state)
mergeColumns.value = [
    columns.value[1],
    columns.value[2],
    columns.value[3],
    columns.value[4],
    columns.value[5],
    columns.value[6],
    columns.value[7],
    columns.value[8],
    columns.value[10],
]
deMergeColumns.value = [
    columns.value[1],
    columns.value[2],
    columns.value[3],
    columns.value[4],
    columns.value[5],
    columns.value[6],
    columns.value[7],
    columns.value[8],
    columns.value[9],
]
const lists = ref([]) as any
const recordMergeList = [] as Array<any>
const recordList = [
{
        "id": 1,//序列号
        "workname": "机动车道清扫",//作业单名称
        "worktype": "养护作业单",//作业单类型
        "content": "土建维护保洁",//维修养护内容
        "professiontype": '土建结构',//专业类型
        "device":"道路清扫车",//设施/设备
        "planTime":"2024-03-07",//计划作业时间
        "startTime": '2024-03-17 08:00:00',//建议作业时间
        "combination":"",//合并记录
        "priority":"低"//优先级
    },
    {
        "id": 2,
        "workname": "街道绿化清洁",//作业单名称
        "worktype": "养护作业单",//作业单类型
        "content": "设施维护保洁",//维修养护内容
        "professiontype": '土建结构',//专业类型
        "device":"街道扫洗机",//设施/设备
        "planTime":"2024-03-07",//计划作业时间
        "startTime": '2024-03-17 10:00:00',//建议作业时间
        "combination":"",//合并记录
        "priority":"低"//优先级
    },
    {
        "id": 3,
        "workname": "路面裂缝修复",//作业单名称
        "worktype": "修复作业单",//作业单类型
        "content": "土建维护保洁",//维修养护内容
        "professiontype": '土建结构',//专业类型
        "device":"沥青混凝土作业车",//设施/设备
        "planTime":"2024-03-07",//计划作业时间
        "startTime": '2024-03-17 13:00:00',//建议作业时间
        "combination":"",//合并记录
        "priority":"高"//优先级
    },
    {
        "id": 4,
        "workname": "非机动车道路清扫",//作业单名称
        "worktype": "清扫作业单",//作业单类型
        "content": "土建维护保洁",//维修养护内容
        "professiontype": '土建结构',//专业类型
        "device":"道路清扫车",//设施/设备
        "planTime":"2024-03-07",//计划作业时间
        "startTime": '2024-03-17 16:00:00',//建议作业时间
        "combination":"",//合并记录
        "priority":"低"//优先级
    },
    {
        "id": 5,
        "workname": "公共机械清扫",//作业单名称
        "worktype": "清洁作业单",//作业单类型
        "content": "设施维护保洁",//维修养护内容
        "professiontype": '土建结构',//专业类型
        "device":"公共机械清扫车",//设施/设备
        "planTime":"2024-03-07",//计划作业时间
        "startTime": '2024-03-17 17:00:00',//建议作业时间
        "combination":"",//合并记录
        "priority":"高"//优先级
    },
    {
        "id": 6,
        "workname": "混凝土铺装",//作业单名称
        "worktype": "实施作业单",//作业单类型
        "content": "土建铺装",//维修养护内容
        "professiontype": '土建结构',//专业类型
        "device":"沥青混凝土作业车",//设施/设备
        "planTime":"2024-03-07",//计划作业时间
        "startTime": '2024-03-17 10:00:00',//建议作业时间
        "combination":"",//合并记录
        "priority":"低"//优先级
    },
    {
        "id": 7,
        "workname": "沥青铺装",//作业单名称
        "worktype": "实施作业单",//作业单类型
        "content": "土建铺装",//维修养护内容
        "professiontype": '土建结构',//专业类型
        "device":"沥青混凝土作业车",//设施/设备
        "planTime":"2024-03-07",//计划作业时间
        "startTime": '2024-03-17 10:40:00',//建议作业时间
        "combination":"",//合并记录
        "priority":"低"//对应优先级
    },
    {
        "id": 8,
        "workname": "匝道深度清洁",//作业单名称
        "worktype": "养护作业单",//作业单类型
        "content": "设施维护保洁",//维修养护内容
        "professiontype": '土建结构',//专业类型
        "device":"匝道扫洗机",//设施/设备
        "planTime":"2024-03-07",//计划作业时间
        "startTime": '2024-03-17 14:00:00',//建议作业时间
        "combination":"",//合并记录
        "priority":"低"//优先级
    },
    {
        "id": 9,
        "workname": "人行道清扫",//作业单名称
        "worktype": "养护作业单",//作业单类型
        "content": "设施维护保洁",//维修养护内容
        "professiontype": '土建结构',//专业类型
        "device":"街道扫洗机",//设施/设备
        "planTime":"2024-03-07",//计划作业时间
        "startTime": '2024-03-17 15:00:00',//建议作业时间
        "combination":"",//合并记录
        "priority":"低"//优先级
    },
    {
        "id": 10,
        "workname": "行车道板维修",//作业单名称
        "worktype": "养护作业单",//作业单类型
        "content": "设施维护保洁",//维修养护内容
        "professiontype": '土建结构',//专业类型
        "device":"街道扫洗机",//设施/设备
        "planTime":"2024-03-07",//计划作业时间
        "startTime": '2024-03-17 16:00:00',//建议作业时间
        "combination":"",//合并记录
        "priority":"高"//优先级
    }
] as Array<any>
onMounted(() => {
    getTableList()
})
function search() {
    // handle search condition
    getList()
}
const handleSelectionChange = (rows) => {
      selectedRows.value = rows;
      CanMerge.value = rows.length > 1;
      CanDeMerge.value = rows.some(row => row.combination);
    };
function merge() {
    formData.value = { name: '', priority: '', time: '' }
    mergeLists.value = selectedRows.value
    mergeVisible.value = !mergeVisible.value
}
function deMerge() {
    deMergeLists.value = selectedRows.value
    deMergeVisible.value = !deMergeVisible.value
}
function getList(){}
function currentChange(){}
const confirm = async (formEl: FormInstance | undefined) => {
    if (!formEl) return
    await formEl.validate((valid) => {
        if (valid) {
            addMerge()
            getTableList()
            mergeVisible.value = false
        }
    })
}
function confirmDemerge() {
    removeMerge()
    getTableList()
    deMergeVisible.value = false
}
const addMerge = () => {
    let tempIds = [] as Array<any>
    let temp = null
    if (mergeLists.value && mergeLists.value.length) {
        for (const item of (mergeLists.value as Array<any>)) {
            if (!temp) {
                temp = item
            }
            if (item.tempIds) {
                tempIds = tempIds.concat(item.tempIds)
                for (const item1 of item.tempIds) {
                    removeMerge(item1.id)
                }
            }
            tempIds.push(item.id)
        }
    }
    tempIds = [...new Set(tempIds)]
    const { name, priority, time } = formData.value
    const priorityIndex = prioritys.value.findIndex(item => item.value === priority)
    recordMergeList.push({
        ...(temp || {}),
        tempIds,
        workname: name,
        priority: priorityIndex !== -1 ? prioritys.value[priorityIndex].label : '',
        planTime: getTimeFormat('timestr', time, 'YYYY-MM-DD'),
        combination: tempIds.map(() => '道路机械清扫')
    })
    mergeLists.value = []
}
const removeMerge = (id = undefined) => {
    if (!id) {
        for (const item of selectedRows.value) {
            const index = recordMergeList.findIndex(item1 => item1.id === item.id)
            if (index !== -1) {
                recordMergeList.splice(index, 1)
            }
        }
    }
    else {
        const index = recordMergeList.findIndex(item => item.id === id)
        if (index !== -1) {
            recordMergeList.splice(index, 1)
        }
    }
}
const getTableList = () => {
    selectedRows.value = []
    let filterIds = recordMergeList.map(item => item.tempIds ? item.tempIds : []).flat()
    lists.value = recordList.map(item => {
        const temp = recordMergeList.find(item1 => item1.id === item.id)
        if (temp) {
            return temp
        }
        else if (filterIds.includes(item.id)) {
            return null
        }
        return item
    }).filter(item => item)
    total.value = lists.value.length
}
</script>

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
    .searchBarItem label {
      font-weight: 400;
      font-size: 14px;
      line-height: 17px;
      font-family: Microsoft YaHei, Microsoft YaHei-Regular;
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
.form-container {
    display: flex;
    .el-form-item {
        width: 296px;
        margin-right: 30px;
    }
}
.workerOrder-container {
  :deep(.workerOrder-table) {
    .el-table--border .el-table__inner-wrapper tr:first-child th:first-child .cell {
      padding: 0 20px!important;
    }
    .el-table--border .el-table__inner-wrapper tr td:first-child .cell {
      padding: 0 20px!important;
    }
  }
}
</style>
<style lang="scss">
.mergeDrawer {
  .el-drawer__header {
    margin-bottom: 0px!important;
    padding: 15px;
    background-color: #fafafa;
  }
  p {
    padding: 30px auto 20px 30px;
  }
  .inner-table {
    .el-table--border .el-table__inner-wrapper tr:first-child th:first-child .cell {
    padding: 0 10px!important;
    }
    .el-table--border .el-table__inner-wrapper tr td:first-child .cell {
    padding: 0 10px!important;
    }
    margin-bottom: 30px;
  }
  .drawer-footer {
    position: absolute;
    bottom: 0;
    right: 0;
    padding: 0 20px 20px 0;
  }
}
</style>
