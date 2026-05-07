<script setup lang="ts">
import {computed, ref} from "vue";
import {FormConfig} from "@/types";
import PieChart from "@/views/dashboard/components/Chart/PieChart.vue";
import BMap from "@/components/positionSelect/BMap.vue";

const tabList = ['计数类', '计量类']
let currTab = ref<string>('计数类');
let queryParams = ref<any>({
  currPage: 1,
  pageSize: 10,
  params: {
    type: '全部',
    time: '全部'
  }
});

const typeList = [{label: '全部', value: 'all'}]
const timeList = [{label: '全部', value: 'all'}]

const searchConfig = [
  {
    // labelWidth: 65,
    // label: '分析月份',
    tag: 'el-date-picker',
    prop: 'dateRange',
    placeholder: '请选择时间范围',
    valueFormat: 'yyyy-MM-dd',
    type: 'daterange',
    rangeSeparator: '至',
    startPlaceholder: '开始时间',
    endPlaceholder: '结束时间',
    size: '3em',
    label: '分析月份'
  },
  {
    tag: 's-select',
    prop: 'type',
    label: '作业类型',
    // labelWidth: 65,
    placeholder: '请选择作业类型',
    options: typeList
  },
  {
    tag: 's-select',
    prop: 'time',
    label: '时段',
    // labelWidth: 65,
    placeholder: '请选择时段',
    options: timeList
  }
] as FormConfig

let totalJob = [
  {
    itemBackground: ['#fbfef9', '#d9fed9'],
    iconClass: 'icon-a-lujing20348',
    dataList: [
      {name: '累计作业数', value: 100, ratioList: [{name: '环比', value: +20}, {name: '同比', value: +20}]},
    ],
    width: '256px',
    height: '70px',
  }
]

let avgDelay = [
  {
    itemBackground: ['#fffaf0', '#fee181'],
    iconClass: 'icon-a-lujing20348',
    dataList: [
      {name: '平均处置延误', value: 100, ratioList: [{name: '环比', value: -10}, {name: '同比', value: +20}]},
    ],
    width: '256px',
    height: '70px',
  }
]

let avgJob = [
  {
    itemBackground: ['#f3faff', '#dbe4ff'],
    iconClass: 'icon-a-lujing20348',
    dataList: [
      {name: '日均作业数', value: 100, ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]},
    ],
    width: '170px',
    height: '70px',
  }
]
let avgAudit = [
  {
    itemBackground: ['#fff9f9', '#ffe2e2'],
    iconClass: 'icon-a-lujing20348',
    dataList: [
      {name: '平均审核时长', value: 100, ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]},
    ],
    width: '170px',
    height: '70px',
  }
]
let avgDistribute = [
  {
    itemBackground: ['#f1fcfe', '#c7f1fb'],
    iconClass: 'icon-a-lujing20348',
    dataList: [
      {name: '平均分配时长', value: 100, ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]},
    ],
    width: '170px',
    height: '70px',
  }
]


let jlTotalJob = [
  {
    itemBackground: ['#f8fef6', '#d9fed9'],
    iconClass: 'icon-a-lujing20348',
    dataList: [
      {name: '累计作业数', value: 100, ratioList: [{name: '环比', value: +20}, {name: '同比', value: +20}]},
    ],
    width: '300px',
    height: '82px',
  }
]

let jlAvgDelay = [
  {
    itemBackground: ['#f2f9ff', '#dbe4ff'],
    iconClass: 'icon-a-lujing20348',
    dataList: [
      {name: '日均作业数', value: 100, ratioList: [{name: '环比', value: -10}, {name: '同比', value: +20}]},
    ],
    width: '300px',
    height: '82px',
  }
]

let jlAvgJob = [
  {
    itemBackground: ['#f0fbfe', '#c8f1fb'],
    iconClass: 'icon-a-lujing20348',
    dataList: [
      {name: '平均分配时长', value: 100, ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]},
    ],
    width: '300px',
    height: '82px',
  }
]
let jlAvgAudit = [
  {
    itemBackground: ['#fff9ef', '#fee1b2'],
    iconClass: 'icon-a-lujing20348',
    dataList: [
      {name: '平均处置时长', value: 100, ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]},
    ],
    width: '300px',
    height: '82px',
  }
]
let jlAvgDistribute = [
  {
    itemBackground: ['#fff8f8', '#ffe3e3'],
    iconClass: 'icon-a-lujing20348',
    dataList: [
      {name: '平均审核时长', value: 100, ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]},
    ],
    width: '300px',
    height: '82px',
  }
]

const roadIndexTrendOptions1 = ref<any>({
  grid: {containLabel: true, top: 60, right: 10, bottom: 15, left: 10},
  legend: [
    {
      show: true,
      data: ['累计作业数', '环比', '同比'],
      textStyle: {fontSize: 12, color: '#000000'},
      top: 0,
    }
  ],
  tooltip: {
    trigger: "axis",
    axisPointer: {
      lineStyle: {
        type: 'dashed',
        color: '#1890ff'
      }
    },
    formatter: function (params) {
      let content = `<div style='font-size: 12px;color: #000000;'>时间：${params[0].name}</div>`
      if (Array.isArray(params)) {
        for (let i = 0; i < params.length; i++) {
          content += `
                    <div style='font-size: 12px;color: #000000;'>${params[i].seriesName}:${params[i].value}</div>
                `
        }
      }
      return content
    },
  },
  xAxis: {
    type: "category",
    data: ['2024-1', '2024-3', '2024-5', '2024-7', '2024-9', '2024-11'],
    axisLine: {
      show: true,
      lineStyle: {color: "#000000", type: "solid"}
    },
    axisTick: {
      show: false
    },
    axisLabel: {
      interval: 0,
      show: true,
      fontSize: 12,
      color: "#000000",
    }
  },
  yAxis: [
    {
      axisLine: {show: false},
      axisTick: {show: false},
      name: '累计作业数',
      nameTextStyle: {
        color: "#000000",
        fontSize: 12,
        align: "center",
        padding: [0, 0, 0, 50],
      },
      axisLabel: {
        show: true,
        fontSize: 12,
        color: "#000000",
      },
      splitLine: {show: true},
      minInterval: 1
    },
    {
      axisLine: {show: false},
      axisTick: {show: false},
      name: '环比/同比(%)',
      nameTextStyle: {
        color: "#000000",
        fontSize: 12,
        align: "center",
        padding: [0, 20, 0, 0],
      },
      axisLabel: {
        show: true,
        fontSize: 12,
        color: "#000000",
      },
      splitLine: {show: true},
      minInterval: 1
    },
  ],
  series: [
    {
      name: '累计作业数',
      type: "line",
      barWidth: "30%",
      backgroundStyle: {
        color: "#ff3338"
      },
      itemStyle: {
        color: "#ff3338",
        borderRadius: 10
      },
      emphasis: {
        itemStyle: {
          color: "#ff3338"
        }
      },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [  // 渐变颜色
            {
              offset: 0,
              color: 'rgb(255, 51, 56, 0.2)',
            },
            {
              offset: 1,
              color: '#ffffff',
            },
          ],
          global: false,
        },
      },
      data: [2, 3, 3, 1, 1, 0]
    },
    {
      name: '环比',
      type: "line",
      barWidth: "30%",
      yAxisIndex: 1,
      backgroundStyle: {
        color: "#ffa100"
      },
      itemStyle: {
        color: "#ffa100",
        borderRadius: 10
      },
      emphasis: {
        itemStyle: {
          color: "#ffa100"
        }
      },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [  // 渐变颜色
            {
              offset: 0,
              color: 'rgb(255, 161, 0, 0.2)',
            },
            {
              offset: 1,
              color: '#ffffff',
            },
          ],
          global: false,
        },
      },
      data: [45, 60, 45, 40, 30, 20]
    },
    {
      name: "同比",
      type: "line",
      yAxisIndex: 1,
      itemStyle: {
        normal: {
          lineStyle: {
            color: "#1890ff", //改变折线颜色
          },
        },
      },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [  // 渐变颜色
            {
              offset: 0,
              color: 'rgb(24, 144, 255, 0.2)',
            },
            {
              offset: 1,
              color: '#ffffff',
            },
          ],
          global: false,
        },
      },
      smooth: false,
      showAllSymbol: true,
      symbol: "emptyCircle",
      symbolSize: 6,
      data: [30, 55, 40, 25, 10, 5]
    },
  ]
})
const roadIndexTrendOptions2 = ref<any>({
  grid: {containLabel: true, top: 60, right: 10, bottom: 15, left: 10},
  legend: [
    {
      show: true,
      data: ['平均分配时长', '环比', '同比'],
      textStyle: {fontSize: 12, color: '#000000'},
      top: 0,
    }
  ],
  tooltip: {
    trigger: "axis",
    axisPointer: {
      lineStyle: {
        type: 'dashed',
        color: '#1890ff'
      }
    },
    formatter: function (params) {
      let content = `<div style='font-size: 12px;color: #000000;'>时间：${params[0].name}</div>`
      if (Array.isArray(params)) {
        for (let i = 0; i < params.length; i++) {
          content += `
                    <div style='font-size: 12px;color: #000000;'>${params[i].seriesName}:${params[i].value}</div>
                `
        }
      }
      return content
    },
  },
  xAxis: {
    type: "category",
    data: ['2024-1', '2024-3', '2024-5', '2024-7', '2024-9', '2024-11'],
    axisLine: {
      show: true,
      lineStyle: {color: "#000000", type: "solid"}
    },
    axisTick: {
      show: false
    },
    axisLabel: {
      interval: 0,
      show: true,
      fontSize: 12,
      color: "#000000",
    }
  },
  yAxis: [
    {
      axisLine: {show: false},
      axisTick: {show: false},
      name: '平均分配时长(h)',
      nameTextStyle: {
        color: "#000000",
        fontSize: 12,
        align: "center",
        padding: [0, 0, 0, 50],
      },
      axisLabel: {
        show: true,
        fontSize: 12,
        color: "#000000",
      },
      splitLine: {show: true},
      minInterval: 1
    },
    {
      axisLine: {show: false},
      axisTick: {show: false},
      name: '环比/同比(%)',
      nameTextStyle: {
        color: "#000000",
        fontSize: 12,
        align: "center",
        padding: [0, 20, 0, 0],
      },
      axisLabel: {
        show: true,
        fontSize: 12,
        color: "#000000",
      },
      splitLine: {show: true},
      minInterval: 1
    },
  ],
  series: [
    {
      name: '平均分配时长',
      type: "line",
      barWidth: "30%",
      backgroundStyle: {
        color: "#ff3338"
      },
      itemStyle: {
        color: "#ff3338",
        borderRadius: 10
      },
      emphasis: {
        itemStyle: {
          color: "#ff3338"
        }
      },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [  // 渐变颜色
            {
              offset: 0,
              color: 'rgb(255, 51, 56, 0.2)',
            },
            {
              offset: 1,
              color: '#ffffff',
            },
          ],
          global: false,
        },
      },
      data: [2, 3, 3, 1, 1, 0]
    },
    {
      name: '环比',
      type: "line",
      barWidth: "30%",
      yAxisIndex: 1,
      backgroundStyle: {
        color: "#ffa100"
      },
      itemStyle: {
        color: "#ffa100",
        borderRadius: 10
      },
      emphasis: {
        itemStyle: {
          color: "#ffa100"
        }
      },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [  // 渐变颜色
            {
              offset: 0,
              color: 'rgb(255, 161, 0, 0.2)',
            },
            {
              offset: 1,
              color: '#ffffff',
            },
          ],
          global: false,
        },
      },
      data: [45, 60, 45, 40, 30, 20]
    },
    {
      name: "同比",
      type: "line",
      yAxisIndex: 1,
      itemStyle: {
        normal: {
          lineStyle: {
            color: "#1890ff", //改变折线颜色
          },
        },
      },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [  // 渐变颜色
            {
              offset: 0,
              color: 'rgb(24, 144, 255, 0.2)',
            },
            {
              offset: 1,
              color: '#ffffff',
            },
          ],
          global: false,
        },
      },
      smooth: false,
      showAllSymbol: true,
      symbol: "emptyCircle",
      symbolSize: 6,
      data: [30, 55, 40, 25, 10, 5]
    },
  ]
})
const ratioDataList = [
  {
    title: '巡检作业',
    titleIcon: 'icon-a-zu267101',
    name: '累计作业数',
    value: 10,
    unit: '辆',
    ratioL: [{name: '占比', value: 20}],
    ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
  },
  {
    title: '巡视作业',
    titleIcon: 'icon-a-lujing20368',
    name: '累计作业数',
    value: 30,
    unit: '辆',
    ratioL: [{name: '占比', value: 20}],
    ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
  },
  {
    title: '清扫作业',
    titleIcon: 'icon-a-zu26655',
    name: '累计作业数',
    value: 40,
    unit: '辆',
    ratioL: [{name: '占比', value: 20}],
    ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
  },
  {
    title: '维养作业',
    titleIcon: 'icon-a-zu26656',
    name: '累计作业数',
    value: 5,
    unit: '辆',
    ratioL: [{name: '占比', value: 20}],
    ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
  }
]as any[]

const eventDataList = ratioDataList.map(item => {
  return {
    name: item.title,
    value: item.value
  }
})

const roadDistributeOptions = ref<any>({
  grid: {containLabel: true, top: 60, right: 10, bottom: 15, left: 10},
  legend: [
    {
      show: true,
      data: ['本期', '上一期', '去年同期'],
      textStyle: {fontSize: 12, color: '#000000'},
      top: 0,
    }
  ],
  tooltip: {
    trigger: "axis",
    axisPointer: {
      lineStyle: {
        type: 'dashed',
        color: '#1890ff'
      }
    },
    formatter: function (params) {
      let content = `<div style='font-size: 12px;color: #000000;'>路段：${params[0].name}</div>`
      if (Array.isArray(params)) {
        for (let i = 0; i < params.length; i++) {
          content += `
                    <div style='font-size: 12px;color: #000000;'>${params[i].seriesName}：${params[i].value}</div>
                `
        }
      }
      return content
    },
  },
  xAxis: {
    type: "category",
    data: ['路段1', '路段2', '路段3', '路段4', '路段5', '路段6', '路段7', '路段8', '路段9', '路段10', '路段11', '路段12', '路段13', '路段14'],
    axisLine: {
      show: true,
      lineStyle: {color: "#000000", type: "solid"}
    },
    axisTick: {
      show: false
    },
    axisLabel: {
      interval: 0,
      show: true,
      fontSize: 12,
      color: "#000000",
    }
  },
  yAxis: [
    {
      axisLine: {show: false},
      axisTick: {show: false},
      name: '报警次数(次)',
      nameTextStyle: {
        color: "#000000",
        fontSize: 12,
        align: "center",
        padding: [0, 0, 0, 20],
      },
      axisLabel: {
        show: true,
        fontSize: 12,
        color: "#000000",
      },
      splitLine: {show: true},
      minInterval: 1
    }
  ],
  series: [
    {
      name: '本期',
      type: "bar",
      barWidth: "15%",
      itemStyle: {
        color: "#4f7aff",
        borderRadius: 10
      },
      data: [21, 31, 31, 18, 19, 30, 31, 22, 31, 23, 22, 21, 32, 21]
    },
    {
      name: '上一期',
      type: "bar",
      barWidth: "15%",
      itemStyle: {
        color: "#47f6eb",
        borderRadius: 10
      },
      data: [24, 33, 34, 20, 21, 32, 33, 25, 34, 36, 25, 26, 23, 32]
    },
    {
      name: "去年同期",
      type: "bar",
      barWidth: "15%",
      itemStyle: {
        color: "#ffdd00",
        borderRadius: 10
      },
      smooth: false,
      showAllSymbol: true,
      symbol: "emptyCircle",
      symbolSize: 6,
      data: [26, 32, 33, 25, 27, 35, 35, 27, 38, 33, 27, 28, 25, 34]
    },
  ]
})


// 路段分布
const lastIssueDataList = [
  {
    name: '上一期',
    data: [[28, 40, 55, 62, 75], [28, 40, 55, 62, 75], [28, 40, 55, 62, 75], [28, 40, 55, 62, 75], [28, 40, 55, 62, 75]]
  },
  {
    name: '本期',
    data: [[17, 28, 43, 50, 61], [17, 28, 43, 50, 61], [17, 28, 43, 50, 61], [17, 28, 43, 50, 61], [17, 28, 43, 50, 61]]
  }
] as any[];
const lastYearDataList = [
  {
    name: '上一年',
    data: [[20, 40, 55, 62, 75], [20, 40, 55, 62, 75], [20, 40, 55, 62, 75], [20, 40, 55, 62, 75], [20, 40, 55, 62, 75]]
  },
  {
    name: '本期',
    data: [[17, 28, 43, 50, 61], [17, 28, 43, 50, 61], [17, 28, 43, 50, 61], [17, 28, 43, 50, 61], [17, 28, 43, 50, 61]]
  }
]

let currSelect = ref<string>('上一期');
const dataList = computed(() => {
  return currSelect.value === '上一期' ? lastIssueDataList : lastYearDataList
})

let alarmCurrSelect = ref<string>('上一期');

let xAxisDataList = ['路段一','路段二','路段三','路段四','路段五'] as string[]

let alarmXAxisDataList = ['单车事故','多车事故','危化品泄露','车辆抛锚', '路面异物'] as string[]
const alarmDataList = computed(() => {
  return currSelect.value === '上一期' ? lastIssueDataList : lastYearDataList
})

// 时段分布
const commonDataList = [[23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64],
  [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64],
  [23, 37, 50, 57, 64], [23, 37, 50, 57, 64]]

const lastIssueTimeDataList = [
  {
    name: '上一期',
    data: [[38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77],
      [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77],
      [38, 45, 60, 65, 77], [38, 45, 60, 65, 77]]
  },
  {
    name: '本期',
    data: commonDataList
  }
] as any[];
const lastYearTimeDataList = [
  {
    name: '上一年',
    data: [[33, 45, 60, 65, 80], [33, 45, 60, 65, 80], [33, 45, 60, 65, 80], [33, 45, 60, 65, 80], [33, 45, 60, 65, 80], [33, 45, 60, 65, 80], [33, 45, 60, 65, 80], [33, 45, 60, 65, 80],
      [33, 45, 60, 65, 80], [33, 45, 60, 65, 80], [33, 45, 60, 65, 80], [33, 45, 60, 65, 80], [33, 45, 60, 65, 80], [33, 45, 60, 65, 80], [33, 45, 60, 65, 80], [33, 45, 60, 65, 80],
      [33, 45, 60, 65, 80], [33, 45, 60, 65, 80]]
  },
  {
    name: '本期',
    data: commonDataList
  }
]

let currTimeSelect = ref<string>('上一期');
const dataTimeList = computed(() => {
  return currTimeSelect.value === '上一期' ? lastIssueTimeDataList : lastYearTimeDataList
})
let xAxisTimeDataList = ['01:00','02:00','03:00','04:00', '05:00','06:00','07:00','08:00', '09:00',
  '10:00','11:00','12:00', '13:00','14:00','15:00', '16:00','17:00','18:00'] as string[]
let timeChartData = ref<any[]>([
  {label: '车辆类型01', value: 60},
  {label: '车辆类型02', value: 70},
  {label: '车辆类型03', value: 50},
  {label: '车辆类型04', value: 90},
  {label: '车辆类型05', value: 60}
])

</script>

<template>
<div class="app-container">
  <MyCard title="作业特征分析" class="count-container" :tabList="tabList" v-model:currTab="currTab">
    <search-bar v-model="queryParams.params" :list="searchConfig"  class="roadEvaluationSearch">
    </search-bar>
  </MyCard>

  <div v-if="currTab === '计数类'" class="middle-container">
    <div class="left">
      <div class="top">
        <MyCard>
          <CardTitle :title="'路网指标趋势'"/>
          <div class="content">
            <OverView
              v-for="(item, index) in totalJob"
              :key="index"
              :itemBackground="item.itemBackground"
              :iconClass="item.iconClass"
              :width="item.width"
              :height="item.height"
              :itemWidth="item.width"
              :itemHeight="item.height"
              :dataList="item.dataList"
            />
            <OverView
              v-for="(item, index) in avgDelay"
              :key="index"
              :itemBackground="item.itemBackground"
              :iconClass="item.iconClass"
              :width="item.width"
              :height="item.height"
              :itemWidth="item.width"
              :itemHeight="item.height"
              :dataList="item.dataList"
            />
          </div>
          <div class="content">
            <OverView
              v-for="(item, index) in avgJob"
              :key="index"
              :itemBackground="item.itemBackground"
              :iconClass="item.iconClass"
              :width="item.width"
              :height="item.height"
              :itemWidth="item.width"
              :itemHeight="item.height"
              :dataList="item.dataList"
            />
            <OverView
              v-for="(item, index) in avgAudit"
              :key="index"
              :itemBackground="item.itemBackground"
              :iconClass="item.iconClass"
              :width="item.width"
              :height="item.height"
              :itemWidth="item.width"
              :itemHeight="item.height"
              :dataList="item.dataList"
            />
            <OverView
              v-for="(item, index) in avgDistribute"
              :key="index"
              :itemBackground="item.itemBackground"
              :iconClass="item.iconClass"
              :width="item.width"
              :height="item.height"
              :itemWidth="item.width"
              :itemHeight="item.height"
              :dataList="item.dataList"
            />
          </div>
        </MyCard>
      </div>
      <div class="bottom">
        <MyCard>
          <CardTitle :title="'路网指标趋势'"/>
          <div class="leftBottom">
            <pie-chart :id="'roadIndex'" :height="'100%'" :width="'100%'" :options="roadIndexTrendOptions1"></pie-chart>
          </div>
        </MyCard>
      </div>
    </div>
    <div class="right">
      <MyCard>
        <CardTitle :title="'空间分布'"/>
        <div class="bMap">
          <AMap></AMap>
        </div>
      </MyCard>
    </div>
  </div>

  <div v-if="currTab === '计数类'" class="bottom-container">
    <div class="left">
      <MyCard>
        <CardTitle :title="'作业类型占比'"/>
        <div class="leftBottom">
          <RatioChart v-if="currTab === '计数类'" :ratioDataList="ratioDataList" :dataList="eventDataList"></RatioChart>
          <BoxplotChart
            v-else
            :id="'eventChart'"
            v-model:currSelect="currEventSelect"
            :yAxisName="'发现时长'"
            :unit="'h'"
            :dataList="boxEventDataList"
            :xAxisData="eventxAxisDataList"></BoxplotChart>
        </div>
      </MyCard>
    </div>
    <div class="right">
      <MyCard>
        <CardTitle :title="'路段分布'"/>
        <div class="leftBottom">
          <pie-chart :id="'roadDistribute'" :height="'100%'" :width="'100%'" :options="roadDistributeOptions"></pie-chart>
        </div>
      </MyCard>
    </div>
  </div>

  <div v-if="currTab === '计量类'" class="jl-top-container">

  </div>

  <div v-if="currTab === '计量类'" class="jl-middle-container">
    <div class="top">
      <MyCard>
        <CardTitle :title="'路网指标趋势'"/>
        <div class="topRoadIndex">
          <OverView
            v-for="(item, index) in jlTotalJob"
            :key="index"
            :itemBackground="item.itemBackground"
            :iconClass="item.iconClass"
            :width="item.width"
            :height="item.height"
            :itemWidth="item.width"
            :itemHeight="item.height"
            :dataList="item.dataList"
          />
          <OverView
            v-for="(item, index) in jlAvgDelay"
            :key="index"
            :itemBackground="item.itemBackground"
            :iconClass="item.iconClass"
            :width="item.width"
            :height="item.height"
            :itemWidth="item.width"
            :itemHeight="item.height"
            :dataList="item.dataList"
          />
          <OverView
            v-for="(item, index) in jlAvgJob"
            :key="index"
            :itemBackground="item.itemBackground"
            :iconClass="item.iconClass"
            :width="item.width"
            :height="item.height"
            :itemWidth="item.width"
            :itemHeight="item.height"
            :dataList="item.dataList"
          />
          <OverView
            v-for="(item, index) in jlAvgAudit"
            :key="index"
            :itemBackground="item.itemBackground"
            :iconClass="item.iconClass"
            :width="item.width"
            :height="item.height"
            :itemWidth="item.width"
            :itemHeight="item.height"
            :dataList="item.dataList"
          />
          <OverView
            v-for="(item, index) in jlAvgDistribute"
            :key="index"
            :itemBackground="item.itemBackground"
            :iconClass="item.iconClass"
            :width="item.width"
            :height="item.height"
            :itemWidth="item.width"
            :itemHeight="item.height"
            :dataList="item.dataList"
          />
        </div>
      </MyCard>
    </div>

    <div class="middle-container">
      <div class="left">
        <div class="top">
          <MyCard>
            <CardTitle :title="'路网指标趋势'"/>
            <div class="leftBottom">
              <pie-chart :id="'roadIndex2'" :height="'100%'" :width="'100%'" :options="roadIndexTrendOptions2"></pie-chart>
            </div>
          </MyCard>
        </div>
        <div class="bottom">
          <MyCard>
            <CardTitle :title="'路段分布'"/>
            <div class="leftBottom">
              <BoxplotChart
                :id="'roadChart'"
                v-model:currSelect="currSelect"
                :yAxisName="'发现时长'"
                :unit="'h'"
                :dataList="dataList"
                :xAxisData="xAxisDataList"></BoxplotChart>
            </div>
          </MyCard>
        </div>
      </div>
      <div class="right">
        <MyCard>
          <CardTitle :title="'空间分布'"/>
          <div class="bMap">
            <AMap></AMap>
          </div>
        </MyCard>
      </div>
    </div>
  </div>

  <div v-if="currTab === '计量类'" class="jl-bottom-container">
    <div class="left">
      <MyCard>
        <CardTitle :title="'报警类型对比'"/>
        <div class="leftBottom">
          <BoxplotChart
            :id="'roadChart2'"
            v-model:currSelect="alarmCurrSelect"
            :yAxisName="'发现时长'"
            :unit="'h'"
            :dataList="alarmDataList"
            :xAxisData="alarmXAxisDataList"></BoxplotChart>
        </div>
      </MyCard>
    </div>
    <div class="right">
      <MyCard>
        <CardTitle :title="'时段分布'"/>
        <div class="leftBottom">
          <BoxplotChart
            :id="'timeChart'"
            v-model:currSelect="currTimeSelect"
            :yAxisName="'发现时长'"
            :unit="'h'"
            :borderColorList="['#0080FF', '#23C1B1']"
            :backgroundColorList="['#6AC3FF', '#ABFFE0']"
            :dataList="dataTimeList"
            :xAxisData="xAxisTimeDataList">
          </BoxplotChart>
        </div>
      </MyCard>
    </div>
  </div>
</div>
</template>

<style scoped lang="scss">
.app-container{
  :deep(.mxCard) {
    height: 100% !important;
  }

  .count-container {
    height: 50px;
    :deep(.el-card__body) {
      display: flex;
      justify-content: space-between;
      // align-items: center;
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

  .middle-container{
    margin-top: 20px;
    background-color: transparent;
    height:589px;
    display:flex;
    :deep(.el-card__body) {
      padding: 16px 20px 16px 20px !important;
      height: 100%;
    }
    .left{
      margin-right: 20px;
      width:560px;
      .top{
        .content{
          display: flex;
          justify-content: space-around;
          >div{
            margin-right: 5px;
            margin-top:5px;
          }
        }

      }
      .bottom{
        margin-top: 20px;
        .leftBottom{
          padding-top:20px;
          height:316px;
        }
      }
    }
    .right{
      flex: 1;
      .bMap{
        height: 538px;
      }
    }
  }

  .bottom-container{
    display:flex;
    height:428px;
    margin-top:20px;
    :deep(.el-card__body) {
      padding: 8px 20px 0px 20px !important;
      height: 100%;
    }
    .left{
      width: 560px;
      margin-right: 20px;
      .leftBottom{
        height:391px;
        :deep(.ratioList){
          .item{
            height: 47px !important;
            .content{
              height: 47px !important;
            }
          }

        }
      }
    }
    .right{
      flex: 1;
      .leftBottom{
        padding-top:20px;
        height:391px;
      }
    }
  }

  .jl-middle-container{
    :deep(.el-card__body) {
      padding: 16px 20px 16px 20px !important;
      height: 100%;
    }
    margin-top: 20px;
    height:785px;
    .topRoadIndex{
      display: flex;
      justify-content: space-around;
    }
    .left{
      margin-right: 20px;
      width:560px;
      .top{
        .leftBottom{
          height:252px;
        }

      }
      .bottom{
        margin-top: 20px;
        .leftBottom{
          padding-top:20px;
          height:252px;
        }
      }
    }
    .right{
      flex: 1;
      .bMap{
        height: 579px;
      }
    }
  }

  .jl-bottom-container{
    display:flex;
    height:403px;
    margin-top:20px;
    :deep(.el-card__body) {
      padding: 8px 20px 0px 20px !important;
      height: 100%;
    }
    .left{
      width: 560px;
      margin-right: 20px;
      .leftBottom{
        height:374px;
        :deep(.ratioList){
          .item{
            height: 47px !important;
            .content{
              height: 47px !important;
            }
          }

        }
      }
    }
    .right{
      flex: 1;
      .leftBottom{
        padding-top:20px;
        height:374px;
      }
    }
  }
}
</style>
