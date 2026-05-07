<template>
  <MyCard class="app-container operation-control-plan">
    <div class="title-content">
      <div class="title">运营管控预案</div>
      <div v-for="(item, index) in navList" :key="index" @click="navChange(index)" :class="[currentIndexNav === index ? 'active' : '']" class="nav-item">{{ item.label }}</div>
    </div>

    <div class="main-content">
      <div class="search-content">
        <el-form inline :model="searchForm" class="search-form">
          <el-form-item>
            <el-input v-model="searchForm.name" placeholder="预案名称" clearable  style="width: 200px !important;"  >
              <template #suffix>
                <i class="el-icon el-input__icon" style="cursor: pointer" @click="search">
                  <svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
                    <path fill="currentColor" d="m795.904 750.72 124.992 124.928a32 32 0 0 1-45.248 45.248L750.656 795.904a416 416 0 1 1 45.248-45.248zM480 832a352 352 0 1 0 0-704 352 352 0 0 0 0 704z"></path>
                  </svg>
                </i>
              </template>
            </el-input>
          </el-form-item>
        </el-form>
        <el-button @click="add" type="primary">新增预案</el-button>
      </div>
      <el-table :data="dataList" height="650" border stripe size="mini" class="table-content">
        <el-table-column prop="name" label="策略名称"/>
        <el-table-column prop="version" label="版本号"/>
        <el-table-column prop="description" label="预案描述"/>
        <el-table-column prop="validCount" label="有效操作次数"/>
        <el-table-column prop="controlCount" label="管控预案实施次数"/>
        <el-table-column prop="recordCreateDate" label="创建时间"/>
        <el-table-column prop="recordUpdateDate" label="最后更新时间"/>
        <el-table-column prop="enabled" label="是否启用">
          <template #default="scope">
            <el-link @click="changeEnabledState(scope.row)" v-if="scope.row.enabled" :underline="false" disabled>启用中</el-link>
            <el-link @click="changeEnabledState(scope.row)" v-else type="primary" :underline="false">启用</el-link>
          </template>
        </el-table-column>
        <el-table-column label="操作">
          <template #default="scope" >
            <div class="table-btns">
              <el-link class="custom-el-link" @click="update(scope.row, 'view')" type="primary" :underline="false">查看</el-link>
              <el-link class="custom-el-link" @click="update(scope.row, 'edit')" type="primary" :underline="false">编辑</el-link>
              <el-link class="custom-el-link" v-if="!scope.row.enabled" @click="update(scope.row, 'copy')" type="primary" :underline="false">复制</el-link>
              <el-link class="custom-el-link" @click="setConfig(scope.row)" type="primary" :underline="false">配置</el-link>
            </div>
          </template>
        </el-table-column>
      </el-table>
<!--      <Pagination :total="paging.total" :limit="paging.pageSize" :page="paging.currPage" :pageSizes="[10, 15, 50, 100]" @pagination="currentChange"></Pagination>-->
      <ControlPlanDialog ref="controlPlanDialogRef" @updateTableList="getTableList" />
    </div>
  </MyCard>
</template>

<script setup lang="ts">
import {getCurrentInstance, onMounted, ref, provide} from 'vue'
import ControlPlanDialog from './components/ControlPlanDialog.vue'
import { useRouter } from 'vue-router'
import useStore from "@/store";
import { ElMessage, ElMessageBox } from 'element-plus'

const { proxy }:any = getCurrentInstance();
const { app } = useStore();
const router = useRouter()
const navList = app.dictMap['template_type'].map((i: any) => ({ label: i.name, value: i.code }))
let currentIndexNav = ref<any>(0)
let paging = ref<any>({
  currPage: 1,
  pageSize: 10,
  total: 0
})
const searchForm = ref<any>({})
const dataList = ref<Array<any>>([])
const controlPlanDialogRef = ref<any>(null)
const isLoading = ref<boolean>(false)

provide('getCurrType', () => navList[currentIndexNav.value].value)

onMounted(() => {
  search()
})

const update = (row, type) => {
  if(!type) return
  if (controlPlanDialogRef.value) {
    controlPlanDialogRef.value.open(navList[currentIndexNav.value]?.value, type, row)
  }
}

const setConfig = (row: any) => {
  router.push(`/projectManage/operationControlConfig?id=${row.id}`)
}

const navChange = (index) => {
  currentIndexNav.value = index
  search()
}

const getTableList = async () => {
  dataList.value = []
  const api = await proxy.$api()
  // const { currPage, pageSize } = paging.value
  const { name} = searchForm.value
  const res = await api.api.opTemplateRest.listByType.request({
    // currPage,
    // pageSize,
    // params: {
      type: navList[currentIndexNav.value].value || undefined,
      projectId: app.projectId || undefined,
      name
    // }
  })

  if(res && res.success) {
    dataList.value = res.result
    // paging.value.total = res.result.total;
  } else {
    if(res) ElMessage.error(res.message);
  }
}

const search = () => {
  paging.value.currPage = 1
  paging.value.total = 0
  getTableList()
}

const add = () => {
  if (!navList[currentIndexNav.value].value) {
    return
  }
  controlPlanDialogRef.value.open(navList[currentIndexNav.value].value, 'add', null)
}

const changeEnabledState = (row: any) => {
  if (isLoading.value) {
    return
  }
  isLoading.value = true
  ElMessageBox.confirm(
    row.enabled ? '确定要停用该版本的预案吗？' : '确定启用该版本预案吗？', row.enabled ? '停用预案' : '启用预案',
    { confirmButtonText: '确定',  cancelButtonText: '取消',  type: 'warning', customClass: 'warning' }
  ).then(async () => {
    const typeMap = {0: 'road_event',1: 'alert_event',2: 'awarm_event'};
    const api = await proxy.$api()
    const res = await api.api.opTemplateRest.enable.request({ id: row.id, projectId: row.projectId, type: typeMap[currentIndexNav.value]})
    if(res && res.success) {
      ElMessage.success(res.message);
      getTableList()
    } else {
      if(res) ElMessage.error(res.message);
    }
    isLoading.value = false
  }).catch(() => {
    isLoading.value = false
  })
}
</script>

<style scoped lang="scss">
:deep(.el-card__body) {
  padding: 0!important;
  .el-tabs .el-tabs__header .el-tabs__nav-wrap .el-tabs__item {
    width: initial;
    padding-left: 20px;
    padding-right: 20px;
    margin-right: initial;
  }
  .title-content {
    height: 49px;
    display: flex;
    align-items: center;
    line-height: 49px;
    border-bottom: 1px solid #d9d9d9;
    .title {
      margin: 0 30px 0 20px;
      font-size: 14px;
      font-weight: 700;
      color: #262626;
    }
    .nav-item {
      margin: 0 30px 0 20px;
      font-size: 14px;
      font-weight: 400;
      color: #8c8c8c;
      cursor: pointer;
      &.active {
        cursor: initial;
        color: #4f7aff;
        position: relative;
        &::after {
          content: "";
          position: absolute;
          bottom: 12px;
          left: 0;
          width: 100%;
          height: 2px;
          background: #4f7aff;
        }
      }
    }
  }
}
.operation-control-plan {
  .search-content {
    margin: 0 20px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .table-content {
    width: calc(100% - 40px);
    margin: auto;
    .table-btns {
      display: flex;
      align-items: center;
      .custom-el-link{
        margin-right: 10px;
        cursor: pointer;
        &:last-of-type {
          margin-right: 0;
        }
      }
    }
  }
}
</style>
