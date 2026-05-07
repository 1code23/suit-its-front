<template>
  <el-dialog class="release-task" style="width: 920px;" v-model="dialogVisible" title="创建发布任务"
    :before-close="handleClose" :append-to-body="false">
    <el-form ref="taskFormRef" :model="taskForm" :rules="rules" class="task-form">
      <el-row>
        <el-col :span="12">
          <el-form-item label-position="top" label="发布任务名称" prop="name">
            <el-input v-model="taskForm.name" placeholder="请输入发布任务名称" :suffix-icon="Search"
              style="width: 400px !important;" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label-position="top" label="管控策略场景" style="margin-top: 0 !important;" prop="scene">
            <el-select v-model="taskForm.scene" placeholder="请选择管控策略场景" clearable style="width: 400px !important;">
              <el-option v-for="(item, index) in strategySceneList" :key="index" :label="item.name"
                :value="item.code" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-form-item label-position="top" label="关联对象类型" prop="businessType">
        <template v-if="!relevanceData">
          <el-radio-group @change="searchType" v-model="taskForm.businessType">
            <el-radio v-for="(item, index) in relevanceList" :key="index" :value="item.value">{{ item.label
            }}</el-radio>
          </el-radio-group>
        </template>
        <span v-else>{{ relevanceData._typeCode === 'event' ? '事件' : '作业' }}</span>
      </el-form-item>
      <el-form-item v-if="taskForm.businessType !== 1 || relevanceData" label-position="top" label="关联对象详情"
        prop="details">
        <div v-if="!relevanceData"
          style="display: flex; align-items: center; justify-content: space-between; width: 100%;">
          <el-date-picker @change="search" v-model="searchForm.date" type="daterange" range-separator="至"
            start-placeholder="开始时间" end-placeholder="结束时间" style="max-width: 260px !important;" />
          <el-tree-select v-if="taskForm.businessType === 'op_emergency'" @change="search" v-model="searchForm.type"
            lazy :load="getEventTypeList" placeholder="事件类型" :render-after-expand="false"
            :props="{ label: 'name', value: 'id', isLeaf: 'leaf' }" clearable style="width: 260px !important;" />
          <el-select v-else-if="taskForm.businessType === 'op_order'" @change="search" v-model="searchForm.type"
            placeholder="作业单类型" style="width: 260px !important;">
            <el-option v-for="(item, index) in orderTypeList" :key="index" :label="item.name" :value="item.code" />
          </el-select>
          <el-input v-model="searchForm.keyword"
            :placeholder="taskForm.businessType === 'op_emergency' ? '里程号' : '作业单名称/作业单号'"
            style="width: 260px !important;">
            <template #suffix>
              <i class="el-icon el-input__icon" style="cursor: pointer" @click="search">
                <svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
                  <path fill="currentColor"
                    d="m795.904 750.72 124.992 124.928a32 32 0 0 1-45.248 45.248L750.656 795.904a416 416 0 1 1 45.248-45.248zM480 832a352 352 0 1 0 0-704 352 352 0 0 0 0 704z">
                  </path>
                </svg>
              </i>
            </template>
          </el-input>
        </div>
        <span v-else>【{{ relevanceData.typeStr }}】{{ relevanceData._typeCode === 'event' ? `${relevanceData.mileage ||
          ''}${relevanceData.direction === "descending" ? '（上行）' : relevanceData.direction === 'descending' ? '（下行）' :
            ''}` :
          `${relevanceData.code || ''}` }}</span>
      </el-form-item>

      <el-table v-if="taskForm.businessType !== 1 && !relevanceData" :data="dataList" border stripe size="mini"
        height="220">
        <el-table-column label="序号">
          <template #default="scope">{{ scope.$index + 1 }} </template>
        </el-table-column>
        <template v-if="taskForm.businessType === 'op_emergency'">
          <el-table-column prop="emergencyStartTime" key="emergencyStartTime" label="事件发生时间" />
          <el-table-column prop="eventCategoryName" key="eventCategoryName" label="事件类型" />
          <el-table-column prop="mileage" key="mileage" label="里程号" />
          <el-table-column key="direction" label="方向">
            <template #default="scope">{{ scope.row.direction === 'ascending' ? '上行' : '下行' }}</template>
          </el-table-column>
        </template>
        <template v-else>
          <!-- <el-table-column prop="planStartDate" key="planStartDate" label="计划作业时间" /> -->
          <el-table-column prop="typeStr" key="typeStr" label="作业单类型" />
          <el-table-column prop="name" key="mileage" label="作业单名称" />
          <el-table-column prop="code" key="code" label="作业单号" />
        </template>
        <el-table-column label="选择">
          <template #default="scope">
            <svg @click="selectTableRow(scope.row)" v-if="scope.row.id === currRow.id" t="1733829287027"
              style="cursor: pointer" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
              p-id="22236" width="20" height="20">
              <path
                d="M510.194376 64.75584c-246.595304 0-447.24416 200.649879-447.24416 447.245184 0 246.629073 200.614064 447.243137 447.24416 447.243137s447.24416-200.614064 447.24416-447.243137C957.438537 265.405719 756.82345 64.75584 510.194376 64.75584L510.194376 64.75584zM726.02091 438.22781 469.091236 697.951109c-0.064468 0.064468-0.191358 0.098237-0.260943 0.195451-0.092098 0.064468-0.092098 0.190335-0.190335 0.25378-2.051729 1.988284-4.587482 3.208065-6.962575 4.558829-1.183965 0.669242-2.148943 1.698688-3.40147 2.178619-3.848655 1.543146-7.92346 2.344395-12.002358 2.344395-4.107551 0-8.244778-0.801249-12.127202-2.408863-1.283226-0.543376-2.311649-1.635243-3.53143-2.310625-2.37407-1.346671-4.842285-2.536776-6.89913-4.552689-0.062422-0.064468-0.097214-0.195451-0.161682-0.25992-0.062422-0.094144-0.190335-0.094144-0.254803-0.192382L296.937364 567.897078c-12.353352-12.707416-12.06478-33.015951 0.641613-45.37135 12.70537-12.322653 32.985252-12.097526 45.373397 0.64366l103.546308 106.400309 233.92268-236.489132c12.45159-12.608156 32.79594-12.735046 45.37442-0.254803C738.33947 405.306003 738.467383 425.620677 726.02091 438.22781L726.02091 438.22781zM726.02091 438.22781"
                fill="#15af15" p-id="22237"></path>
            </svg>
            <svg @click="selectTableRow(scope.row)" v-else t="1733829287027" style="cursor: pointer"
              viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="22236" width="20"
              height="20">
              <path
                d="M510.194376 64.75584c-246.595304 0-447.24416 200.649879-447.24416 447.245184 0 246.629073 200.614064 447.243137 447.24416 447.243137s447.24416-200.614064 447.24416-447.243137C957.438537 265.405719 756.82345 64.75584 510.194376 64.75584L510.194376 64.75584zM726.02091 438.22781 469.091236 697.951109c-0.064468 0.064468-0.191358 0.098237-0.260943 0.195451-0.092098 0.064468-0.092098 0.190335-0.190335 0.25378-2.051729 1.988284-4.587482 3.208065-6.962575 4.558829-1.183965 0.669242-2.148943 1.698688-3.40147 2.178619-3.848655 1.543146-7.92346 2.344395-12.002358 2.344395-4.107551 0-8.244778-0.801249-12.127202-2.408863-1.283226-0.543376-2.311649-1.635243-3.53143-2.310625-2.37407-1.346671-4.842285-2.536776-6.89913-4.552689-0.062422-0.064468-0.097214-0.195451-0.161682-0.25992-0.062422-0.094144-0.190335-0.094144-0.254803-0.192382L296.937364 567.897078c-12.353352-12.707416-12.06478-33.015951 0.641613-45.37135 12.70537-12.322653 32.985252-12.097526 45.373397 0.64366l103.546308 106.400309 233.92268-236.489132c12.45159-12.608156 32.79594-12.735046 45.37442-0.254803C738.33947 405.306003 738.467383 425.620677 726.02091 438.22781L726.02091 438.22781zM726.02091 438.22781"
                fill="#8c8c8c" p-id="22237"></path>
            </svg>
          </template>
        </el-table-column>
      </el-table>

      <Pagination v-if="taskForm.businessType !== 1 && !relevanceData" :total="paging.total" :limit="paging.pageSize"
        :page="paging.currPage" :pageSizes="[10, 15]" @pagination="currentChange"></Pagination>

      <el-form-item label-position="top" label="管控时长" prop="controlTime">
        <div style="display: flex; align-items: center; width: 100%;">
          <el-radio-group v-model="taskForm.controlType" style="width: auto !important; flex-shrink: 0;">
            <el-radio v-for="(item, index) in controlTypeList" :key="index" :value="item.value">{{ item.label
            }}</el-radio>
          </el-radio-group>
          <el-input v-if="taskForm.controlType === 3" v-model="taskForm.time" type="text" placeholder="请输入"
            style="width: 80px !important; margin-left: 10px;" />
          <el-select v-if="taskForm.controlType === 3" v-model="taskForm.timeType" placeholder="请选择" clearable
            style="width: 100px !important; margin-left: 10px;">
            <el-option v-for="(item, index) in timeTypeList" :key="index" :label="item.label" :value="item.value" />
          </el-select>
        </div>
      </el-form-item>
    </el-form>

    <template #footer>
      <div class="dialog-footer">
        <el-button type="primary" @click="submit">提交</el-button>
        <el-button @click="dialogVisible = false">取消</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, getCurrentInstance } from 'vue';
import { Search } from '@element-plus/icons-vue'
import useStore from "@/store";
import { handleFormatDate } from '@/utils/date'
import { ElMessage } from "element-plus";

const emits = defineEmits(['updateDataList', 'handleSearch', 'handleRemoveEventWaves'])

let isLoading = false
const { proxy }: any = getCurrentInstance()
const { app } = useStore();
const dialogVisible = ref<boolean>(false)
const taskFormRef = ref<any>(null)
const taskForm = ref<any>({
  name: '',
  scene: null,
  businessType: 1,
  controlType: 1,
  time: '',
  timeType: 'h'
})
let typeData = reactive(["facility_disease", "device_disease"])
const searchForm = ref<any>({})
const currRow = ref<any>({})
const relevanceData = ref<any>(null)
const dataList = ref<Array<any>>([])
const strategySceneList = ref<Array<any>>(app.dictMap['strategy_scene'])
const orderTypeList = ref<Array<any>>(app.dictMap['order_type'])
const relevanceList = ref<Array<any>>([
  { label: '不关联', value: 1 },
  // { label: '关联事件', value: 'op_order' },
  // { label: '关联作业', value: 'op_emergency' }
  { label: '关联事件', value: 'op_emergency' },
  { label: '关联作业', value: 'op_order' }

])
const controlTypeList = ref<Array<any>>([
  { label: '不设置期限', value: 1 },
  { label: '事件结束后自动复位', value: 2 },
  { label: '固定时长', value: 3 }
])
const timeTypeList = ref<Array<any>>([
  { label: '小时', value: 'h' },
  { label: '分钟', value: 'm' },
  { label: '天', value: 'd' }
])
const paging = ref<any>({
  currPage: 1,
  pageSize: 10,
  total: 0
});
const rules = ref<any>({
  name: [{ required: true, message: '请输入发布任务名称', trigger: 'blur' }],
  scene: [{ required: true, message: '请选择管控策略场景', trigger: 'blur' }],
  businessType: [{ required: true, message: '请选择关联对象类型', trigger: 'blur' }],
  details: [{
    required: true,
    trigger: 'blur',
    validator: (rule: any, value: any, callback: any) => {
      if (!currRow.value.id) {
        callback("请选择关联对象详情！")
      } else {
        callback()
      }
    }
  }],
  controlTime: [{
    required: true,
    trigger: 'blur',
    validator: (rule: any, value: any, callback: any) => {
      if (!taskForm.value.controlType) {
        callback("请选择管控时长！")
      } else if (taskForm.value.controlType === 3 && (!taskForm.value.time || !taskForm.value.timeType)) {
        callback("请填写管控时长！")
      } else {
        callback()
      }
    }
  }]
})

const handleClose = (done: () => void) => {
  done()
}

const open = (data) => {
  relevanceData.value = data || null
  currRow.value = data || {}
  console.log(relevanceData.value, 'SSSSSS')
  relevanceData.value && (currRow.value.name = currRow.value.name || `【${relevanceData.value.typeStr || ''}】${relevanceData.value._typeCode === 'event' ? (relevanceData.value.mileage || '') + (relevanceData.value.direction === "descending" ? '（上行）' : relevanceData.value.direction === 'descending' ? '（下行）' : '') : (relevanceData.value.code || '')}`)
  taskForm.value = {
    name: '',
    scene: null,
    businessType: data ? (data._typeCode === 'event' ? 'op_emergency' : data._typeCode === 'work' ? 'op_order' : 1) : 1,
    controlType: 1,
    time: '',
    timeType: 'h'
  }
  dialogVisible.value = true
}

const getEventTypeList = async (node, resolve) => {
  resolve(await getRootTreeData(node?.data?.id || app.rootSysCategoryMap.get('event_category')?.id, 'sys_category'))
}

const getRootTreeData = async (id: number, type: string) => {
  const api = await proxy.$api();
  const res = await api.api.sysCategoryRest.treeData.request({ projectId: 1, type, id });
  if (res && res.success) {
    return res.result.map(item => ({ ...item, label: item.name, value: item.id }))
  }
}
const searchType = () => {
  searchForm.value.type = null
  searchForm.value.keyword = null
  if (taskForm.value.businessType === 'op_order') {
    searchForm.value.type = orderTypeList.value.length ? orderTypeList.value[0].code : null
  }
  search()
}
const search = () => {
  currRow.value = {}
  paging.value.currPage = 1
  paging.value.total = 0
  getTableList()
}

const getTableList = async () => {
  dataList.value = []
  let res: any
  const { currPage, pageSize } = paging.value
  const { type, date, keyword } = searchForm.value
  const params = {
    currPage,
    pageSize,
    params: {
      projectId: 1,
      startTime: Array.isArray(date) && date.length ? new Date(date[0]).getTime() : undefined,
      endTime: Array.isArray(date) && date.length ? new Date(date[1]).getTime() : undefined
    }
  } as any
  const api = await proxy.$api();
  if (taskForm.value.businessType === 'op_emergency') {
    params.params.eventCategoryId = type
    params.params.mileage = keyword || undefined
    res = await api.api.opEmergencyRest.list.request(params)
  }
  else if (taskForm.value.businessType === 'op_order') {
    let apiName = ''
    // opEmergencyOrder opDiseaseOrderRelate
    if (typeData.includes(type)) {
      params.params.type = type
      apiName = 'opDiseaseOrderRelateRest'

    } else {
      apiName = 'opEmergencyOrderRest'
      params.params.emergencyOrderClass = type
    }
    params.params.vague = keyword
    res = await api.api[apiName].list.request(params)
  }
  if (!res || !res.success) {
    res && ElMessage.error(res.message);
    return
  }
  paging.value.total = res.result.total || 0
  dataList.value = res.result.list.map(item => {
    let temp: any
    if (item.orderType) {
      temp = orderTypeList.value.find(item1 => item1.code === item.orderType)
    }
    return {
      ...item,
      emergencyStartTime: item.emergencyStartTime ? handleFormatDate(item.emergencyStartTime, 3) : '',
      planStartDate: item.planStartDate ? handleFormatDate(item.planStartDate, 3) : '',
      typeStr: orderTypeList.value.find(v => v.code === type)?.name || ''
    }
  })
}

const currentChange = (val: any) => {
  paging.value.currPage = val.page;
  paging.value.pageSize = val.limit;
  getTableList();
};

const selectTableRow = (data: any) => {
  currRow.value = data
}

const submit = () => {
  if (isLoading) {
    return
  }
  isLoading = true
  taskFormRef.value.validate(async (valid: any) => {
    if (valid) {
      const { name, scene, businessType, controlType, time, timeType } = taskForm.value
      let type = businessType !== 1 ? businessType : undefined
      if (businessType === 'op_order') {
        // op_disease_order   op_emergency_order
        type = typeData.includes(searchForm.value.type) ? 'op_disease_order' : 'op_emergency_order'
      }
      const api = await proxy.$api();
      const res = await api.api.opControlTaskRest.save.request({
        projectId: 1,
        name,
        scene,
        source_type: "op_dynamic_control",
        businessType: type,
        businessId: businessType !== 1 && currRow.value.id ? currRow.value.id : undefined,
        businessName: businessType !== 1 && currRow.value.name ? currRow.value.name : undefined,
        autoRestate: controlType === 2,
        restateTime: controlType === 3 ? `${time}${timeType}` : undefined
      });
      if (res && res.success) {
        currRow.value = {}
        relevanceData.value = null
        emits('updateDataList')
        dialogVisible.value = false
        ElMessage.success(res.message)
        emits('handleRemoveEventWaves')
        emits('handleSearch')
      } else {
        res && ElMessage.error(res.message)
      }
      isLoading = false
    } else {
      isLoading = false
    }
  })
}

defineExpose({
  open,
})
</script>

<style lang="scss">
.release-task {
  .el-dialog__header {
    height: 50px;
    line-height: 50px;
    background-color: #fafafa;
    padding: 0 16px 0 19px !important;
    display: flex;
    align-items: center;
    justify-content: space-between;

    >button {
      position: static;
    }
  }

  .el-dialog__body {
    background: #fff;
    padding: 0 !important;
  }

  .el-dialog__footer {
    border-top: 1px solid #d9d9d9;
  }

  .el-dialog__footer .dialog-footer .el-button--primary {
    background-color: var(--el-button-bg-color) !important;

    &:hover {
      background-color: var(--el-button-hover-bg-color) !important;
    }
  }

  .el-table--border .el-table__inner-wrapper .cell {
    padding: 0 12px !important;
  }

  .pagination-container {
    float: initial !important;
    padding-bottom: 0 !important;
  }
}
</style>
<style scoped lang="scss">
.release-task {
  .task-form {
    padding: 30px;
  }
}

:deep(.el-table) {
  .el-table__empty-block {
    min-height: initial !important;
    height: 100% !important;
    background-size: 35% 100%;
  }

  // 背景样式
  .el-table__inner-wrapper .el-table__header-wrapper table thead>tr>th:nth-of-type(1) .cell {
    padding: 0 12px !important;
  }

  .el-table__header-wrapper .el-table__cell {
    background-color: #e1e1e1 !important;
  }

  .el-table__row:hover .el-table__cell {
    background-color: #eaeaea !important;
  }

  .el-table__cell {
    background-color: #fff !important;
  }

  .el-table__row--level-0 .el-table__cell {
    background-color: #fafafa !important;
  }
}
</style>
