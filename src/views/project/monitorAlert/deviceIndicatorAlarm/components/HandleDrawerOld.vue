<template>
  <div>
  <el-drawer
    v-model="visible"
    size="50%"
    :destroy-on-close="true"
    @close="close" 
    class="lx-device-drawer"
  >
    <template #header="{titleClass}">
      <h4 :class="titleClass">设备报警</h4>
    </template>
    <template #default>
      <div class="container">
        <div class="m-title">基础信息</div>
        <div class="baseInfo-row">
          <div class="baseInfo-item">
            <span class="baseInfo-item-title">报警设备</span><br>
            风机01
          </div>
          <div class="baseInfo-item">
            <span class="baseInfo-item-title">报警开始时间</span><br>
            2024-03-25 18:25:17
          </div>
          <div class="baseInfo-item">
            <span class="baseInfo-item-title">报警结束时间</span><br>
            2024-11-25 18:25:17
          </div>
        </div>
        <div class="m-title mgt20">监测数据</div>
        <div class="flex between">
          <el-tabs v-model="currentActive" class="m-card-tabs" @tab-click="handleClick">
            <el-tab-pane label="故障状态" name="1"></el-tab-pane>
          </el-tabs>
          <search-bar 
            v-model="queryParams" 
            :list="topSearchConfig" 
            @search="search" 
            @reset="resetSearch" 
            class="">
          </search-bar>
        </div>
        <pie-chart v-if="chartLoading" :id="'trend'" :height="'180px'" :width="'100%'" :options="trendOptions"></pie-chart>
        <div class="m-title mgt20">报警处置</div>
          <label class="alarmHandleLab">判断结果</label>
          <el-radio-group v-model="type">
            <el-radio :value="1">误报</el-radio>
            <el-radio :value="2">属实</el-radio>
          </el-radio-group>
        <div class="m-title mgt20 flex between">
          <span>管控推荐</span>
          <div class="m-title-r">报警指标：<span class="stat">故障状态</span></div>
        </div>
        <table-list 
          class="score-rank-table"
          :columns="columns" 
          :data="testdata" 
          :loading="loading"
          :tooltip-effect="'light'"/>
      </div>
    </template>
    <template #footer>
      <el-button type="primary">暂不处理</el-button>
      <el-button type="primary">上报事件</el-button>
      <el-button type="primary" style="width: auto;">上报缺陷</el-button>
      <el-button @click="close">取消</el-button>
    </template>
  </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, toRefs, getCurrentInstance, watch } from 'vue'
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
import { FormConfig } from '@/types';
import PieChart from "@/views/dashboard/components/Chart/PieChart.vue";
import { api } from '@/api/api';
import { getTimeFormat } from '@/utils';
import { ElMessage } from 'element-plus';

const { proxy }:any = getCurrentInstance();
const nowZero = (new Date()).setHours(0, 0, 0);
const nowLast = (new Date()).setHours(23, 59, 59);


const props = defineProps({
  drawerVisible: {
    type: Boolean,
    default: false
  },
  id: {
    type: Number,
    default: 0
  }
});

const state = reactive({
  type: 1,
  currentActive: '1',
  queryParams: {
    beginTime: getTimeFormat('timestr', nowZero, 'YYYY-MM-DD HH:mm:ss'),
    endTime: getTimeFormat('timestr', nowLast, 'YYYY-MM-DD HH:mm:ss')
  },
  topSearchConfig: [
    {
      width: '300',
      label: '',
      tag: 'el-date-picker',
      prop: 'datetRange',
      placeholder: '请选择时间范围',
      type: 'datetimerange',
      rangeSeparator: '至',
      startPlaceholder: '开始时间',
      endPlaceholder: '结束时间'
    }
  ] as FormConfig,
  columns: [
    {
      label: '执行阶段',
      prop: 'device'
    },
    {
      label: '策略类型',
      prop: 'remark'
    },
    {
      label: '说明',
      prop: 'level'
    },
    {
      label: '完成时限',
      prop: 'duration'
    },
    {
      label: '状态',
      prop: 'status'
    },
    // {
    //     label: '操作',
    //     render(scope) {
    //     return h('div', {}, [
        
    //     ]);
    //   }
    // }
  ] as TableColumnCtx,
  tableData: [] as any,
  loading: false,
  chartLoading: false,
  trendOptions:{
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
      show: false,
      right: "50%",
      bottom: '0',
      itemWidth: 7, // 设置宽度
      itemHeight: 7, // 设置高度
      itemGap: 15, // 设置间距
      textStyle: { //图例文字的样式
        color: "#262626",
        fontSize: 12
      },
      data: [{
        name: '能耗趋势',
        icon: 'circle',
      }]
    },
    xAxis: {
      boundaryGap: true,
      // data: ["2024-1", "2024-3", "2024-5", "2024-7", "2024-9", "2024-11"],
      data: [],
      axisLine: {
        lineStyle: {
          color: "#262626",
          type:'solid'
        }
      },
      axisTick: {
        show: true
      },
      axisLabel: {
        color: '#262626'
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
          color: '#262626',
          fontSize: 12
        }
      },
      axisTick: {
        show: false
      },
      minInterval: 1,
    }],
    series: {
      name: "能耗趋势",
      type: "line",
      symbol: 'circle', //设定为实心点
      showAllSymbol: true,
      symbolSize: 7,
      smooth: false,
      areaStyle:{
        color: '#DBE4FF'
      },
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
      // data: [2.8, 5, 3.9, 2.6, 1.1, 0.8]
      data: []
    }
  },
})

const {
  type,
  currentActive,
  queryParams,
  topSearchConfig,
  columns,
  tableData,
  loading,
  chartLoading,
  trendOptions,
} = toRefs(state)

// todo 测试数据
const testdata = [
    {
        "id": 1,
        "device": "风机001",
        "remark": "故障状态",
        "level": "一级",
        "startTime": '2023-06-30 08:20:00',
        "endTime": '2023-06-30 08:20:00',
        "duration": "1小时24分钟56秒",
        "status": "未处置",
        "isTrue": '是',
        "type": "暂不处置"
    },
    {
        "id": 2,
        "device": "风机002",
        "remark": "故障状态",
        "level": "一级",
        "startTime": '2023-06-30 08:20:00',
        "endTime": '2023-06-30 08:20:00',
        "duration": "1小时24分钟56秒",
        "status": "未处置",
        "isTrue": '是',
        "type": "暂不处置"
    },
    {
        "id": 3,
        "device": "风机003",
        "remark": "故障状态",
        "level": "一级",
        "startTime": '2023-06-30 08:20:00',
        "endTime": '2023-06-30 08:20:00',
        "duration": "1小时24分钟56秒",
        "status": "未处置",
        "isTrue": '是',
        "type": "暂不处置"
    }
]

const emits = defineEmits(['update:drawerVisible'])

const visible = computed(() => {
  return props.drawerVisible
})

watch(
  () => props.id,
  (newVal:number) => {
    if(newVal) {
      getMonitorData()
    }
  }
)

function close() {
  emits('update:drawerVisible', false)
}

async function getMonitorData() {
  const api = await proxy.$api();
  const res = await api.api.roadMonitor.get.request({
    id: props.id,
    ...state.queryParams
  });
  state.chartLoading = true;
  if(res && res.success) {
    const xData = res.result.datas.map((item) => item.time)
    const yData = res.result.datas.map((item) => item.value)
    state.trendOptions.xAxis.data = xData;
    state.trendOptions.series.data = yData;
  } else {
    if(res) ElMessage.error(res.message);
  }
}

function search() {
  const datetRange = state.queryParams.datetRange;
  if (datetRange) {
    state.queryParams.beginTime = getTimeFormat('timestr', datetRange[0], 'YYYY-MM-DD HH:mm:ss');
    state.queryParams.endTime = getTimeFormat('timestr', datetRange[1], 'YYYY-MM-DD HH:mm:ss');
  } else {
    state.queryParams.beginTime = '';
    state.queryParams.endTime = '';
  }
  getMonitorData();
}

function resetSearch() {
  state.queryParams.beginTime = getTimeFormat('timestr', nowZero, 'YYYY-MM-DD HH:mm:ss');
  state.queryParams.endTime = getTimeFormat('timestr', nowLast, 'YYYY-MM-DD HH:mm:ss');
  getMonitorData();
}

</script>

<style scoped lang="scss">
@import 'src/styles/mods/roadMonitor';
</style>
