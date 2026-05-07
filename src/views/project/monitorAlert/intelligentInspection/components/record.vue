<template>
  <div class="contentBox">
    <div class="disfr ac mb20" style="width: 500px">
      <span class="fz14 fw7 color26 mr20">巡检日期</span>
       <el-date-picker
        v-model="date"
        type="datetimerange"
        start-placeholder="开始时间"
        end-placeholder="结束时间"
        format="YYYY-MM-DD HH:mm:ss"
        date-format="YYYY-MM-DD"
        time-format="HH:mm:ss"
        @change="fetchData"
      />
    </div>
    <div>
      <el-table :data="rankingList" style="width: 100%">
      <el-table-column label="序号" width="80"> <template #default="scope">
        {{ scope.$index + 1 }}
      </template></el-table-column>
        <el-table-column label="巡检时间" prop="recordCreateDate" show-overflow-tooltip></el-table-column>
      <el-table-column label="空间范围" prop="name" show-overflow-tooltip></el-table-column>
      <el-table-column label="测控设备类型" prop="deviceTypeName" show-overflow-tooltip></el-table-column>
      <el-table-column label="设备总数" prop="totalCount" show-overflow-tooltip>
        <template #default="scope">
        <span style="color: #4F7AFF;">{{scope.row.totalCount}}</span>
      </template>
      </el-table-column>
      <el-table-column label="已检设备数" prop="successDeviceNum" show-overflow-tooltip>
        <template #default="scope">
        <span>{{scope.row.normalCount?scope.row.normalCount:0 + scope.row.faultCount?scope.row.faultCount:0 + scope.row.offlineCount?scope.row.offlineCount:0}}</span>
      </template>
      </el-table-column>
      <el-table-column label="巡检状态" prop="inspectState" show-overflow-tooltip>
          <template #default="scope">
        <span>巡检完成</span><!-- <span>{{scope.row.inspectState === 1? '巡检中止' : '巡检完成'}}</span> --><!-- 没有巡检状态这个值 很快就会巡检完成 -->
      </template>
      </el-table-column>
      <el-table-column label="正常设备" prop="normalCount" show-overflow-tooltip>
          <template #default="scope">
        <span style="color: #15AF15;">{{scope.row.normalCount}}</span>
      </template>
      </el-table-column>
      <el-table-column label="指标报警设备" prop="alertCount" show-overflow-tooltip>
        <template #default="scope">
        <span style="color: #e5870d;">{{scope.row.alertCount}}</span>
      </template>
      </el-table-column>
        <el-table-column label="故障设备" prop="faultCount" show-overflow-tooltip>
        <template #default="scope">
        <span style="color: #E50D0D;">{{scope.row.faultCount}}</span>
      </template>
      </el-table-column>
        <el-table-column label="离线设备" prop="offlineCount" show-overflow-tooltip>
        <template #default="scope">
        <span style="color: #848484;">{{scope.row.offlineCount}}</span>
      </template>
      </el-table-column>
      <el-table-column label="详情">
          <template #default="scope"><span class="color4f7 cursor" @click="lookBtn(scope.row)">详情</span></template>
      </el-table-column>
    </el-table>
        <Pagination
            :total="total"
            :limit="queryParams.pageSize"
            :page="queryParams.currPage"
            :pageSizes="pageSizes"
            @pagination="currentChange"
        ></Pagination>
    </div>
    <HandleDrawer
      v-model:drawerVisible="drawerVisible"
      :infoDetail="info"
    >
    </HandleDrawer>
  </div>
</template>

<script setup lang="ts">
import {ref,onMounted,reactive,getCurrentInstance,toRefs} from 'vue';
import {ElMessage, ElMessageBox, ElTable, FormRules} from 'element-plus';
import HandleDrawer from './HandleDrawer.vue';
import {
  FilePageResult,
  FormConfig,
  FormRef,
  modelMoveForm,
  paginationObject,
  Privilege,
  Project,
  ProjectItem,
  ProjectPageResult
} from '@/types';
import { api } from '@/api/api';
import useStore from '@/store';
// region 全局变量
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
const projectId = app.projectId;
import moment from 'moment';
const state=reactive({
  drawerVisible: false,
  info: {},
  date: [],
  
  rankingList: [],
  // 总条数
  total: 0,
  pageSizes: [10, 15, 50, 100],
   // 查询参数
  queryParams: {
    currPage: 1,
    pageSize: 10,
  }
});
const { queryParams,pageSizes,rankingList,total,drawerVisible,info,date } =toRefs(state);

function currentChange(val: paginationObject) {
  state.queryParams.currPage = val.page;
  state.queryParams.pageSize = val.limit;
  fetchData();
}
const fetchData = async () => {
  let obj={
    ...state.queryParams,
    params:{
      startTime:state.date&&state.date.length>0? moment(state.date[0]).format('YYYY-MM-DD HH:mm:ss'):'',
      endTime:state.date&&state.date.length>0?moment(state.date[1]).format('YYYY-MM-DD HH:mm:ss'):'',
      projectId:projectId
    }
  }
  const { api } = await proxy.$api();
  const res = await api.opInspectSmartRecordRest.list.request(obj);
  if (res && res.success) {
    state.rankingList = res.result.list;
    state.total = res.result.total;
  }else{ElMessage.error(res.message);}
};
const lookBtn = (scope: any) => {
  state.info = scope;
  state.drawerVisible = true;
}
onMounted(async() => {
  await fetchData()
})
</script>

<style scoped lang="scss">
@import 'src/styles/mods/common';
.contentBox{
 height: calc(100% - 49px) !important;
 padding: 20px;
}

</style>