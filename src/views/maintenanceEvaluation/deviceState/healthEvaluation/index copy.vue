<template>
  <MyCard class="app-container constructionDetail-outer-container">
    <div class="health-container customScroll">
      <div class="background-title">
        <span class="title">健康度研判</span>
        <div style="float: right;padding: 10px;">
          <search-bar v-model="queryParams.params" :list="searchConfig" @search="getEvaluationList" @reset="resetSearch" class="roadEvaluationSearch">
      </search-bar>
        </div>
      </div>
      <div class="background-content">
        <h4 class="content-head">总体概览</h4>
        <el-row>
          <el-col :span="6">
            <div class="stats-item">
              <p>平均持续运行时长占比</p>
              <h3 class="stats-number1">80%</h3>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="stats-item">
              <p>平均设备报警时长占比</p>
              <h3 class="stats-number2">30%</h3>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="stats-item">
              <p>平均预估剩余寿命</p>
              <h3 class="stats-number3">35月</h3>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="stats-last-item">
              <p>平均备用备件更换次数</p>
              <h3 class="stats-number4">1.1次</h3>
            </div>
          </el-col>
        </el-row>
      </div>
      <div class="background-title">
        <h4 class="table-head">各类设备对比</h4>
      </div>
      <div class="devices" style="margin-top: 20px; display: flex;gap: 15px;width: 100%;">
        <ChartBar
          v-for="(item, index) in deviceDataList"
          :key="index"
          :chartTitle="item.chartTitle"
          :chartData="item.data"
          :barColor="item.barColor"
          :id="item.id"
        />
      </div>
      <div class="background-title">
        <h4 class="table-head">设备级对比</h4>
      </div>
      <div style="margin-top: 20px; display: flex;gap: 15px;width: 100%;">
        <ProgressBar
          chartTitle="持续运行时长占比(%)"
          :chartData="chartData1"
          />
        <ProgressBar
          chartTitle="设备报警时长占比(%)"
          :chartData="chartData1"
          />
        <ProgressBar
          chartTitle="预估剩余寿命(月)"
          :chartData="chartData1"
          />
        <ProgressBar
          chartTitle="备用备件更换次数"
          :chartData="chartData1"
          />
      </div>
    </div>
  </MyCard>

</template>
<script lang="ts">
export default {
  name: 'log'
}
</script>
<script setup lang="ts">
import { TableColumnsCtx } from '@suit/components-front/packages/Table/src/types'
import { getCurrentInstance, onMounted, reactive, toRefs, h, ref , watch} from 'vue'
import { FormConfig, LogPageResult, LogQueryParam, paginationObject, FormRef } from '@/types'
import { ElMessage ,ElMessageBox } from 'element-plus'

const activeTab = ref('pqi')
const chartData = ref([
        { label: '风机', value: 3 },
        { label: '摄像头', value: 6 },
        { label: '照明设备', value: 6 },
        { label: '水泵', value: 3 },
        { label: '可变情报板', value: 1 },
        ])
const chartData1 =ref(
  [
      { name: '风机01', value: [24, 29] },
      { name: '风机02', value: [33, 72] },
      { name: '风机03', value: [141, 167] },
      { name: '风机04', value: [64, 80] },
      { name: '风机05', value: [57, 95] },
      { name: '风机06', value: [215, 233] },
      { name: '风机07', value: [18, 29] }
  ])
const state = reactive({
  // 遮罩层
  loading: false,
  // 总条数
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {
      name: '',
      startTime: '',
      endTime: ''
    }
  } as LogQueryParam,
  searchConfig: [
  {
      label: '选择分析月份',
      labelWidth: 85,
      tag: 'el-date-picker',
      prop: 'startEndDate',
      type: 'monthrange',
      rangeSeparator: '至',
      startPlaceholder: '开始时间',
      endPlaceholder: '结束时间'
    },
  {
      tag: 's-select',
      prop: 'road',
      placeholder: '设备类型',
      width:'200px',
      maxlength: '255',
      clearable: true,
      options: [
        {label:'风机01',value:'风机01'},
        {label:'风机02',value:'风机01'},
        {label:'风机03',value:'风机01'},
        {label:'风机04',value:'风机01'},
        {label:'风机05',value:'风机01'},
        {label:'风机06',value:'风机01'},
        {label:'风机07',value:'风机01'},
      ]
    }
  ]
})
const {
  queryParams,
  searchConfig
} = toRefs(state)
  // 初始化
  onMounted(() => {
  })

  const deviceDataList = [
    {chartTitle: '平均持续运行时长占比', data: chartData.value, barColor: '#4f7aff', id: 'runChart'},
    {chartTitle: '平均设备报警时长占比', data: chartData.value, barColor: '#0ef3fb', id: 'alarmChart'},
    {chartTitle: '平均预估剩余寿命', data: chartData.value, barColor: '#0ebafb', id: 'predictChart'},
    {chartTitle: '平均备用备件更换次数', data: chartData.value, barColor: '#8d98ff', id: 'replaceChart'}
  ]

  // 查询接口
  // async function getLogList() {
  // state.loading = true;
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
  watch(activeTab, (newName) => {
          if (tabData[newName]) {
              chartOptions.series[0].data = tabData[newName];
          }
      });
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
</script>
<style lang="scss" scoped>
.constructionDetail-outer-container{
  :deep(.el-card__body) {
    background-color: #EDF0F5;
    padding: 0!important;
  }
}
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
.health-container {
  height: 100%;
  overflow: hidden;
  overflow-y: auto;
  :deep(.justify-between) {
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
        font-size: 14px!important;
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
.background-title{
  min-height: 50px;
  background-color: #fff;
  border-radius: 2px;
  position: relative;
}
.devices {
  &>div {
    width: 389px;
    height: 369px;
  }
}
.title {
  position: absolute;
  margin-top: 15px;
  margin-left: 20px;
  width: 98px;
  height: 19px;
  font-size: 14px;
  font-family: Microsoft YaHei, Microsoft YaHei-Bold;
  font-weight: 700;
  text-align: left;
  color: #262626;
  line-height: 17px;
}
.background-content {
  margin-top: 20px;
  min-height: 170px;
  background-color: #fff;
  border-radius: 2px;
  position: relative;
}
.content-head {
  width: 200px;
  height: 19px;
  font-family: Microsoft YaHei, Microsoft YaHei-Bold;
  font-weight: 700;
  text-align: left;
  color: #333333;
  letter-spacing: -0.08px;
  position: relative;
  padding-left: 2em;
  padding-top: 0.5em;
}
.content-head::before {
  content: "";
  position: absolute;
  top: 0.7em;
  left: 1.2em;
  width: 2px;
  height: 16px;
  background: #4f7aff;
}
.table-head {
  width: 200px;
  height: 19px;
  font-family: Microsoft YaHei, Microsoft YaHei-Bold;
  font-weight: 700;
  text-align: left;
  color: #333333;
  letter-spacing: -0.08px;
  position: relative;
  padding-left: 2em;
  padding-top: 0.8em;
}
.table-head::before {
  content: "";
  position: absolute;
  top: 1em;
  left: 1.2em;
  width: 2px;
  height: 16px;
  background: #4f7aff;
}
.stats-item {
  text-align: center;
  position: relative;
  padding: 30px;
  width: 100%;
  border-top: 1px solid #d9d9d9;
  height: 16px;
  font-size: 12px;
  font-family: Microsoft YaHei, Microsoft YaHei-Regular;
  font-weight: 400;
  color: #8c8c8c;
  line-height: 17px;
}
.stats-number1{
  height: 22px;
  font-size: 20px;
  font-family: Arial, Arial-Regular;
  font-weight: 400;
  color: #4f7aff;
  line-height: 17px;
}
.stats-number2{
  height: 22px;
  font-size: 20px;
  font-family: Arial, Arial-Regular;
  font-weight: 400;
  color: #FFA100;
  line-height: 17px;
}
.stats-number3{
  height: 22px;
  font-size: 20px;
  font-family: Arial, Arial-Regular;
  font-weight: 400;
  color: #262626;
  line-height: 17px;
}
.stats-number4{
  height: 22px;
  font-size: 20px;
  font-family: Arial, Arial-Regular;
  font-weight: 400;
  color: #FF3338;
  line-height: 17px;
}
.stats-last-item {
  text-align: center;
  position: relative;
  padding: 30px;
  width: 100%;
  border-top: 1px solid #d9d9d9;
  height: 16px;
  font-size: 12px;
  font-family: Microsoft YaHei, Microsoft YaHei-Regular;
  font-weight: 400;
  color: #8c8c8c;
  line-height: 17px;
}
.stats-item::after {
  content: "";
  position: absolute;
  top: 42%;
  right: 0;
  width: 1px;
  height: 80px;
  background-color: #d9d9d9;
}
</style>
<style lang="scss">
</style>
