<script setup lang="ts">
import {h, reactive, toRefs} from "vue";
import PieChart from "@/views/dashboard/components/Chart/PieChart.vue";
import router from "@/router";

const state = reactive({
  options: {
    backgroundColor: "transparent",
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    grid: {
      top: '10%',
      left: '2%',
      right: '2%',
      bottom: '8%',
      containLabel: true
    },
    legend: {
      show: true,
      right: "50%",
      bottom: '0',
      itemWidth: 7, // 设置宽度
      itemHeight: 7, // 设置高度
      itemGap: 15, // 设置间距
      textStyle: { //图例文字的样式
        color: "rgba(0, 0, 0, 1)",
        fontSize: 12
      },
      data: [{
        name: '错台累计值',
        icon: 'circle',
      }]
    },
    xAxis: {
      boundaryGap: true,
      data: ["12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00", "23:00", "24:00", "1:00", "2:00", "3:00"],
      axisLine: {
        lineStyle: {
          color: "rgba(117, 168, 202, 0.4)",
          type:'solid'
        }
      },
      axisTick: {
        show: true
      },
      axisLabel: {
        color: '#000'
      }
    },
    yAxis: [{
      name: '',
      type: "value",
      inverse: false,
      splitLine: {
        show: true,
        lineStyle: {
          color: 'rgba(0, 0, 0, 0.1)',
          type: 'solid'
        }
      },
      axisLabel: {
        formatter: "{value}",
        textStyle: {
          color: 'rgba(0, 0, 0, 1)',
          fontSize: 12
        }
      },
      axisTick: {
        show: false
      },
      interval: 0.05,
      max:-0.15
    }],
    series: {
      name: "错台累计值",
      type: "line",
      symbol: 'circle', //设定为实心点
      showAllSymbol: true,
      symbolSize: 7,
      smooth: false,
      itemStyle: {
        normal: {
          color: 'rgba(0, 134, 255, 1)',
          lineStyle: { //线的颜色
            color: 'rgba(31, 134, 255, 1)',
            width: 1
          },
          shadowColor: 'rgba(31, 134, 255, 1)',
          shadowBlur: 0,
        }
      },
      data: [-0.2, -0.25, -0.3, -0.36, -0.40, -0.42, -0.42, -0.42, -0.40, -0.38, -0.35, -0.30, -0.30, -0.25, -0.23, -0.23]
    }
  },
  alarmDetail:[
    {
      label: '时间',
      prop: 'param1'
    },
    {
      label: '处理人员',
      prop: 'param2'
    },
    {
      label: '报警判断',
      prop: 'param3'
    },
    {
      label: '问题来源',
      prop: 'param4'
    },
    {
      label: '问题描述',
      prop: 'param5'
    },
    {
      label: '处理意见',
      prop: 'param6'
    },
    {
      label: '图片',
      prop: 'param7'
    },
  ],
  rankData: {},
  loading: false,
  total: 0,
  pageSizes: [10, 15, 50, 100],
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {
      commentName: null,
      commentTime: null
    },
    sortRule: ''
  } as any,
})
const {options, alarmDetail, loading, total, pageSizes, queryParams } = toRefs(state)
const detailData = [
  {
    param1:'2024-08-09 16:00:00',
    param2:'赵恩卫',
    param3:'误报',
    param4:'',
    param5:'',
    param6:'温度高伸长量变大了',
    param7:'',
  }
]

function currentChange(){}

function goBack() {
  router.push('/structureSafety/safetyClassification')
}
</script>

<template>
  <div class="app-container">
    <MyCard title="安全分级查看" isAddBackIcon class="view-container" >
<!--      <div class="detail-header">-->
<!--        <i class="icon iconfont icon-zuo"></i>-->
<!--        <span class="titleSpan" @click="goBack">报警查看</span>-->
<!--      </div>-->
      <div style="display: flex;justify-content: space-between;margin-top: 20px;">
        <label>嘉西跨线桥-单向位移监测-JL-I-DWY04</label>
        <div style="width: 350px">
          <el-date-picker type="daterange" start-placeholder="开始时间" end-placeholder="结束时间" range-separator="至"
                          value-format="yyyy-MM-dd" size="small"></el-date-picker>
        </div>
      </div>

      <div style="height: 350px!important;margin-top: 20px;">
        <PieChart :options="options" :width="'100%'" height="350px"></PieChart>
      </div>
      <label>处理记录</label>
      <table-list highlight-current-row :columns="alarmDetail" :data="detailData" :loading="loading"  :tooltip-effect="'light'" stripe/>
      <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="pageSizes" @pagination="currentChange"></Pagination>
    </MyCard>
  </div>
</template>

<style scoped lang="scss">
.app-container{
  .view-container {
    .detail-header{
      cursor: pointer;
      i{
        font-size: 14px;
        font-weight: 100;
        color:#8c8c8c;
      }
    }
    label{
      font-size: 14px!important;
    }
    :deep(.el-card) {
      overflow-y: auto;
      &::-webkit-scrollbar {
        display: none;
      }
    }
  }
}
</style>
