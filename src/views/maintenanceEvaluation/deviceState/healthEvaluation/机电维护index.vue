<template>
  <div class="app-container">
    <MyCard title="机电维护特征分析" class="alarm-container">
      <div>
        <el-date-picker
          v-model="date"
          type="monthrange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          @change="init"
        />
        <el-button type="primary" @click="quick" class="ml10">近一年</el-button>
      </div>
    </MyCard>
    <div class="statistics-contianer">
      <MyCard title="" style="height: 392px; width: calc(50% - 10px)">
        <CardTitle title="设备类型维护次数对比"/>
        <ChartBar height="350px" id="deviceTypeMaintenance" seriesName='维护次数' :chartTitle="''" v-model:chartData="chartDataMaintenance" yAxisName="维护次数"></ChartBar>
      </MyCard>

      <MyCard title="" style="height: 392px; width: calc(50% - 10px)">
        <CardTitle title="供应商维护次数对比"/>
        <ChartBar height="350px" id="supplier" seriesName='维护次数' :chartTitle="''" v-model:chartData="chartDataSupplier" yAxisName="维护次数"></ChartBar>
      </MyCard>
    </div>
    <div class="statistics-contianer">
     <MyCard title="" style="height: 392px; width: calc(50% - 10px)">
        <CardTitle title="设备类型平均修复时长对比"/>
        <ChartBar height="350px" id="deviceTypeRepair" seriesName='平均修复时长' :chartTitle="''" v-model:chartData="chartDataRepair" yAxisName="平均修复时长（h）"></ChartBar>
      </MyCard>

     <MyCard title="" style="height: 392px; width: calc(50% - 10px)">
        <CardTitle title="设备类型养护成本对比"/>
        <ChartBar height="350px" id="deviceTypeMaintain" seriesName='平均养护成本' :chartTitle="''" v-model:chartData="chartDataMaintain" yAxisName="平均养护成本（元）"></ChartBar>
      </MyCard>
    </div>
  </div>
</template>
<script setup lang="ts">
import {getCurrentInstance, h, reactive, toRefs} from "vue";
import {FormConfig, paginationObject, TaskQueryParam} from "@/types";
// import ChartBar from "@/views/dashboard/components/Chart/ChartBar.vue";
import ChartBar from "@/views/dashboard/components/AnalyzeAndJudgeChart/ChartBar.vue";
import router from "@/router";
const { proxy }:any = getCurrentInstance();
import moment from "moment";
const date=ref('')
const quick=()=>{
  console.log(date.value);
}
const init=async()=>{
  console.log(date.value);
}
const chartDataMaintenance = ref<any[]>([
  {label: '设备类型01', value: 61},
  {label: '设备类型02', value: 493},
  {label: '设备类型03', value: 517},
  {label: '设备类型04', value: 1071},
  {label: '设备类型05', value: 571},
  {label: '设备类型06', value: 989},
  {label: '设备类型07', value: 496},
  {label: '设备类型08', value: 61}
])
const chartDataSupplier = ref<any[]>([
  {label: '供应商01', value: 61},
  {label: '供应商02', value: 493},
  {label: '供应商03', value: 517},
  {label: '供应商04', value: 1071},
  {label: '供应商05', value: 571},
  {label: '供应商06', value: 989},
  {label: '供应商07', value: 496},
  {label: '供应商08', value: 61}
])
const chartDataRepair = ref<any[]>([
  {label: '设备类型01', value: 61},
  {label: '设备类型02', value: 493},
  {label: '设备类型03', value: 517},
  {label: '设备类型04', value: 1071},
  {label: '设备类型05', value: 571},
  {label: '设备类型06', value: 989},
  {label: '设备类型07', value: 496},
  {label: '设备类型08', value: 61}
])
const chartDataMaintain = ref<any[]>([
  {label: '设备类型01', value: 61},
  {label: '设备类型02', value: 493},
  {label: '设备类型03', value: 517},
  {label: '设备类型04', value: 1071},
  {label: '设备类型05', value: 571},
  {label: '设备类型06', value: 989},
  {label: '设备类型07', value: 496},
  {label: '设备类型08', value: 61}
])
</script>

<style scoped lang="scss">
.app-container{
  :deep(.mxCard) {
    height: 100% !important;
  }
  .alarm-container{
    height: 50px;
    :deep(.el-card__body){
      display: flex;
      justify-content: space-between;
      padding: 8px 30px 0px 30px !important;
      height: 100%;
      .flex .searchBarItem{
        font-size: 12px !important;
        margin-right: 10px !important;
        >label{
          display:flex;
          align-items: center;
          font-size: 14px!important;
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
    :deep(.table){
      margin-top: 8px;
    }

  }
  .statistics-contianer{
    display: flex;
    justify-content: space-between;
    margin-top: 20px
  }
}
.ml10{
  margin-left: 10px;
}
</style>
