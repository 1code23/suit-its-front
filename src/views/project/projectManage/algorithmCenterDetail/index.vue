<template>
  <MyCard class="app-container algorithm-center-detail" title="">
    <div class="card-header">
      <div @click="router.back()" class="left-content">
        <img width="20" height="20" src="@/assets/icons/icon-back.svg" alt="" />
        <span>运行历史</span>
      </div>
    </div>

    <div class="desc-content">
      <div class="desc-item">
        <span>算法名称：</span>
        <span>{{ algorithmCenterDetails.name }}</span>
      </div>
      <div class="desc-item">
        <span>{{ type === 1 ? '算法用途' : '管控对象' }}：</span>
        <span>{{ algorithmCenterDetails.purpose }}</span>
      </div>
      <div class="desc-item">
        <span>算法描述：</span>
        <span>{{ algorithmCenterDetails.description }}</span>
      </div>
    </div>

    <div class="custom-content" style="height: 360px !important;"></div>


    <el-table :data="dataList" border stripe size="mini" class="table-content">
      <el-table-column label="序号">
        <template #default="scope">{{ scope.$index + 1 }}</template>
      </el-table-column>
      <el-table-column prop="duration" label="运行时间" />
<!--      <el-table-column prop="test" label="触发方式" />-->
      <el-table-column label="运行状态">
        <template #default="scope">
          <el-tag v-if="scope.row.state === 'SUCCESS'" type="success">计算成功</el-tag>
          <el-tag v-else type="danger">计算失败</el-tag>
        </template>
      </el-table-column>
    </el-table>

    <Pagination :total="paging.total" :limit="paging.pageSize" :page="paging.currPage" :pageSizes="[10, 15]" @pagination="currentChange"></Pagination>
  </MyCard>
</template>

<script setup lang="ts">
import { ref, getCurrentInstance, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage } from 'element-plus'

const { proxy }:any = getCurrentInstance();
const router = useRouter()
const route = useRoute()
const dataList = ref<Array<any>>([])
const id = ref<any>(null)
const type = ref<number>(1)
const algorithmCenterDetails = ref<any>({})
const paging = ref<any>({
  currPage: 1,
  pageSize: 10,
  total: 0
})

onMounted(() => {
  init()
})

const init = async () => {
  if (route.query.type) {
    type.value = Number(route.query.type)
  }
  if (route.query.id) {
    id.value = route.query.id
    await getDetails()
    getDetailsTableList()
  }
}

const getDetails = async () => {
  const api = await proxy.$api()
  const res = await api.api.algorithmProcessRest.get.request({ id: id.value })
  if(res && res.success) {
    algorithmCenterDetails.value = res.result || {}
  } else {
    if(res) ElMessage.error(res.message);
  }
}

const getDetailsTableList = async () => {
  dataList.value = []
  const { currPage, pageSize } = paging.value
  const api = await proxy.$api()
  const { dolphinProjectCode, dolphinProcessCode } = algorithmCenterDetails.value
  const res = await api.api.algorithmProcessRest.getProcessInstances.request({
    currPage,
    pageSize,
    params: {
      projectCode: dolphinProjectCode,
      processDefinitionCode: dolphinProcessCode
    }
  })
  if(res && res.success) {
    dataList.value = res.result.list || []
    paging.value.total = res.result.total;
  } else {
    if(res) ElMessage.error(res.message);
  }
}

const currentChange = (val: any) => {
  paging.value.currPage = val.page;
  paging.value.pageSize = val.limit;
  getDetailsTableList();
}
</script>

<style scoped lang="scss">
:deep(.el-card__body) {
  padding: 0 !important;
}
.algorithm-center-detail {
  .card-header {
    height: 49px;
    border-bottom: 1px solid #dfdfdf;
    padding: 0 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;

    .left-content {
      line-height: 49px;
      display: flex;
      align-items: center;
      cursor: pointer;

      span {
        padding-left: 8px;
        color: #262626;
        font-size: 14px;
        font-weight: 700;
      }
    }
  }
  .desc-content {
    margin: 20px 20px 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .desc-item {
      display: flex;
      align-items: center;
      line-height: 16px;
      font-size: 12px;
      font-weight: 400;
      width: 33.33%;
      span:nth-of-type(1) {
        color: #8c8c8c;
      }
      span:nth-of-type(2) {
        color: #262626;
      }
    }
  }
  .custom-content {
    margin: 30px 20px;
    background: #e9e9e9;
  }
  :deep(.el-table) {
    width: calc(100% - 40px);
    margin: auto;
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
  .table-content {
    height: calc(100% - 580px);
  }
}
</style>
