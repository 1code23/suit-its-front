<template>
  <div class="prediction-algorithm">
    <el-form inline :model="searchForm" class="search-form">
      <el-form-item>
        <el-input @blur="search" v-model="searchForm.name" placeholder="算法名称" :suffix-icon="Search" />
      </el-form-item>
      <el-form-item>
        <el-select @change="search" v-model="searchForm.purpose" placeholder="算法用途" clearable>
          <el-option v-for="(item, index) in algorithmUseList" :key="index" :label="item.name" :value="item.code" />
        </el-select>
      </el-form-item>
    </el-form>

    <el-table :data="dataList" border stripe size="mini">
      <el-table-column label="序号">
        <template #default="scope">{{ scope.$index + 1 }} </template>
      </el-table-column>
      <el-table-column prop="purpose" label="算法用途"/>
      <el-table-column prop="name" label="算法名称"/>
      <el-table-column prop="description" label="算法描述"/>
      <el-table-column label="是否启用">
        <template #default="scope">
          <el-switch @change="beforeChange(scope.row)" v-model="scope.row.releaseState" :disabled="isLoading" size="small" />
        </template>
      </el-table-column>
      <el-table-column label="操作">
        <template #default="scope">
          <el-link @click="checkDetail(scope.row)" type="primary" :underline="false">查看</el-link>
        </template>
      </el-table-column>
    </el-table>

    <Pagination :total="paging.total" :limit="paging.pageSize" :page="paging.currPage" :pageSizes="[10, 15, 50, 100]" @pagination="currentChange"></Pagination>
  </div>
</template>

<script setup lang="ts">
import { ref, getCurrentInstance, onMounted, nextTick } from 'vue';
import { useRouter } from 'vue-router'
import useStore from "@/store";
import { ElMessage, ElMessageBox } from 'element-plus'
import { Search } from '@element-plus/icons-vue'

const { proxy }:any = getCurrentInstance();
const { app } = useStore();
const router = useRouter()
const searchForm = ref<any>({
  name: '',
  purpose: '',
  type: 'prediction_algorithm'
})
const dataList = ref<Array<any>>([])
const paging = ref<any>({
  currPage: 1,
  pageSize: 10,
  total: 0
})
const algorithmUseList = app.dictMap['algorithm_use'] || []
const isLoading = ref<boolean>(false)

onMounted(() => {
  search()
})

const search = () => {
  paging.value.currPage = 1
  paging.value.total = 0
  getTableList()
}

const getTableList = async () => {
  if (isLoading.value) {
    return
  }
  isLoading.value = true
  dataList.value = []
  const api = await proxy.$api()
  const { currPage, pageSize } = paging.value
  const { name, purpose, type } = searchForm.value
  const res = await api.api.algorithmProcessRest.list.request({
    currPage,
    pageSize,
    params: {
      name: name || undefined,
      purpose: purpose || undefined,
      type: type || undefined
    }
  })
  if(res && res.success) {
    dataList.value = (res.result.list || []).map(item => ({ ...item, releaseState: item.releaseState && item.releaseState === 'ONLINE' }))
    paging.value.total = res.result.total;
  } else {
    if(res) ElMessage.error(res.message);
  }
  nextTick(() => {
    isLoading.value = false
  })
}

const currentChange = (val: any) => {
  paging.value.currPage = val.page;
  paging.value.pageSize = val.limit;
  getTableList();
}

const checkDetail = (row: any) => {
  router.push(`/projectManage/algorithmCenterDetail?id=${row.id}`)
}

const beforeChange = (val: any) => {
  return new Promise((resolve, reject) => {
    ElMessageBox.confirm(
      `确定${val.releaseState ? '启用' : '停用'}该算法吗？`,
      `算法${val.releaseState ? '启用' : '停用'}`,
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      }
    ).then(() => {
      changeState(val)
    }).catch(() => {
      reject()
    })
  })
}

const changeState = async (row: any) => {
  if (isLoading.value) {
    return
  }
  isLoading.value = true
  const api = await proxy.$api()
  const res = await api.api.algorithmProcessRest.releaseProcessDefinition.request({
    projectCode: row.dolphinProjectCode,
    code: row.dolphinProcessCode,
    releaseState: row.releaseState ? 'ONLINE' :'OFFLINE'
})
  if(res && res.success) {
    ElMessage.success(res.message);
    isLoading.value = false
    getTableList();
  } else {
    if(res) ElMessage.error(res.message);
    isLoading.value = false
  }
}
</script>

<style scoped lang="scss">
.prediction-algorithm {
  margin: 0 20px;
  .search-form {
    :deep(.el-form-item .el-form-item__content .el-input) {
      width: 200px !important;
    }
    :deep(.el-form-item .el-form-item__content .el-select) {
      width: 200px !important;
    }
    :deep(.el-form-item) {
      margin-top: 20px;
      margin-right: 10px;
    }
  }
  :deep(.el-table) {
    // 背景样式
    .el-table__inner-wrapper .el-table__header-wrapper table thead > tr > th:nth-of-type(1) .cell {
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
}
</style>
