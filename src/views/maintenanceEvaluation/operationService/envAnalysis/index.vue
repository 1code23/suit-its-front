<script setup lang="ts">
import {computed, ref} from "vue";
import {FormConfig} from "@/types";
import PieChart from "@/views/dashboard/components/Chart/PieChart.vue";
import BMap from "@/components/positionSelect/BMap.vue";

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
  // {
  //   tag: 's-select',
  //   prop: 'type',
  //   label: '分析路网',
  //   // labelWidth: 65,
  //   placeholder: '请选择路网',
  //   options: typeList
  // },
  {
    // labelWidth: 65,
    label: '分析月份',
    tag: 'el-date-picker',
    prop: 'dateRange',
    placeholder: '请选择时间范围',
    valueFormat: 'yyyy-MM-dd',
    type: 'daterange',
    rangeSeparator: '至',
    startPlaceholder: '开始时间',
    endPlaceholder: '结束时间',
    size: '3em',
  },
  {
    tag: 's-select',
    prop: 'time',
    label: '环境报警类型',
    // labelWidth: 65,
    placeholder: '请选择环境报警类型',
    options: timeList
  },
  {
    tag: 's-select',
    prop: 'time',
    label: '报警等级',
    // labelWidth: 65,
    placeholder: '请选择报警等级',
    options: timeList
  }
] as FormConfig

let alarmCount = [
  {
    itemBackground: ['#fff9f9', '#ffe2e2'],
    iconClass: 'icon-a-lujing20348',
    dataList: [
      {name: '报警次数', value: 100, ratioList: [{name: '环比', value: +20}, {name: '同比', value: +20}]},
    ],
    width: '170px',
    height: '70px',
  }
]

let alarmTime = [
  {
    itemBackground: ['#fffaf0', '#fee181'],
    iconClass: 'icon-a-lujing20348',
    dataList: [
      {name: '累计报警时长', value: 100, ratioList: [{name: '环比', value: -10}, {name: '同比', value: +20}]},
    ],
    width: '170px',
    height: '70px',
  }
]

let durationTime = [
  {
    itemBackground: ['#f3faff', '#dbe4ff'],
    iconClass: 'icon-a-lujing20348',
    dataList: [
      {name: '平均持续时长', value: 100, ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]},
    ],
    width: '170px',
    height: '70px',
  }
]

const roadIndexTrendOptions = ref<any>({
  grid: {containLabel: true, top: 60, right: 10, bottom: 15, left: 10},
  legend: [
    {
      show: true,
      data: ['报警次数', '环比', '同比'],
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
                    <div style='font-size: 12px;color: #000000;'>${params[i].seriesName}：${params[i].value}`
          if (params[i].seriesName === '同比' || params[i].seriesName === '环比') content += `%`
            content+= `</div>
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
      name: '报警次数(次)',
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
      name: '报警次数',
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
      data: [25, 35, 32, 15, 13, 20]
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
const roadIndexTrendCXOptions = ref<any>({
  grid: {containLabel: true, top: 60, right: 10, bottom: 15, left: 10},
  legend: [
    {
      show: true,
      data: ['平均持续时长', '环比', '同比'],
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
                    <div style='font-size: 12px;color: #000000;'>${params[i].seriesName}：${params[i].value}`
          if (params[i].seriesName === '同比' || params[i].seriesName === '环比') content += `%`
          content+= `</div>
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
      name: '平均持续时长(h)',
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
      name: '报警次数',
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
const roadDistributeOptions = ref<any>({
  grid: {containLabel: true, top: 60, right: 10, bottom: 15, left: 10},
  legend: [
    {
      show: true,
      data: ['最新一期', '上一期', '去年同期'],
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
      name: '最新一期',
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
const roadDistributeCxOptions = ref<any>({
  grid: {containLabel: true, top: 60, right: 10, bottom: 15, left: 10},
  legend: [
    {
      show: true,
      data: ['最新一期', '上一期', '去年同期'],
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
      name: '持续时长(h)',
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
      minInterval: 0.2
    }
  ],
  series: [
    {
      name: '最新一期',
      type: "bar",
      barWidth: "15%",
      itemStyle: {
        color: "#4f7aff",
        borderRadius: 10
      },
      data: [1, 2, 1, 2, 1, 0.5, 1, 1, 1, 0.2, 2, 1, 0.5, 0.4]
    },
    {
      name: '上一期',
      type: "bar",
      barWidth: "15%",
      itemStyle: {
        color: "#47f6eb",
        borderRadius: 10
      },
      data: [1, 0.2, 1, 2, 1, 0.5, 1, 1, 1, 0.6, 2, 1, 1, 1]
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
      data: [1, 0.4, 1, 2, 0.2, 0.5, 1, 1, 1, 1, 2, 1, 0.5, 2]
    },
  ]
})

const ratioDataList = [
  {
    title: '台风',
    titleIcon: 'icon-a-zu267101',
    name: '报警次数',
    value: 95,
    unit: '起',
    ratioL: [{name: '占比', value: 20}],
    ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
  },
  {
    title: '寒潮',
    titleIcon: 'icon-a-lujing20368',
    name: '报警次数',
    value: 95,
    unit: '起',
    ratioL: [{name: '占比', value: 20}],
    ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
  },
  {
    title: '暴雨',
    titleIcon: 'icon-a-zu26655',
    name: '报警次数',
    value: 95,
    unit: '起',
    ratioL: [{name: '占比', value: 20}],
    ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
  },
  {
    title: '大风',
    titleIcon: 'icon-a-zu26656',
    name: '报警次数',
    value: 95,
    unit: '起',
    ratioL: [{name: '占比', value: 20}],
    ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
  },
  {
    title: '暴雪',
    titleIcon: 'icon-a-zu26656',
    name: '报警次数',
    value: 95,
    unit: '起',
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

// 事件类型分布
let currEventSelect = ref<string>('上一期');
let currTab = ref<string>('报警次数');
const boxEventDataList = computed(() => {
  return currEventSelect.value === '上一期' ? lastIssueEventDataList : lastYearEventDataList
})
const eventxAxisDataList = ['台风','寒潮','暴雨','大风', '暴雪'] as string[]

const commonEventData = [[17, 28, 43, 50, 61], [17, 28, 43, 50, 61], [17, 28, 43, 50, 61], [17, 28, 43, 50, 61], [17, 28, 43, 50, 61]]
const lastIssueEventDataList = [
  {
    name: '上一期',
    data: [[28, 40, 55, 62, 75], [28, 40, 55, 62, 75], [28, 40, 55, 62, 75], [28, 40, 55, 62, 75], [28, 40, 55, 62, 75]]
  },
  {
    name: '本期',
    data: commonEventData
  }
] as any[];
const lastYearEventDataList = [
  {
    name: '上一年',
    data: [[20, 40, 55, 62, 75], [20, 40, 55, 62, 75], [20, 40, 55, 62, 75], [20, 40, 55, 62, 75], [28, 40, 55, 62, 75]]
  },
  {
    name: '本期',
    data: commonEventData
  }
]
let chartData = ref<any[]>([
  {label: '路段01', value: 61},
  {label: '路段02', value: 493},
  {label: '路段03', value: 517},
  {label: '路段04', value: 1071},
  {label: '路段05', value: 571},
  {label: '路段06', value: 989},
  {label: '路段07', value: 496},
  {label: '路段08', value: 496},
  {label: '路段09', value: 496},
  {label: '路段10', value: 496},
  {label: '路段11', value: 496},
  {label: '路段12', value: 496},
  {label: '路段13', value: 496},
  {label: '路段14', value: 61}
])

let currSelect = ref<string>('上一期');

const dataList = computed(() => {
  return currSelect.value === '上一期' ? lastIssueDataList : lastYearDataList
})

// 路段分布
const lastIssueDataList = [
  {
    name: '上一期',
    data: [[28, 40, 55, 62, 75], [28, 40, 55, 62, 75], [28, 40, 55, 62, 75], [28, 40, 55, 62, 75]]
  },
  {
    name: '本期',
    data: [[17, 28, 43, 50, 61], [17, 28, 43, 50, 61], [17, 28, 43, 50, 61], [17, 28, 43, 50, 61]]
  }
] as any[];
const lastYearDataList = [
  {
    name: '上一年',
    data: [[20, 40, 55, 62, 75], [20, 40, 55, 62, 75], [20, 40, 55, 62, 75], [20, 40, 55, 62, 75]]
  },
  {
    name: '本期',
    data: [[17, 28, 43, 50, 61], [17, 28, 43, 50, 61], [17, 28, 43, 50, 61], [17, 28, 43, 50, 61]]
  }
]

let xAxisDataList = ['路段一','路段二','路段三','路段四'] as string[]

const tabList = ['报警次数', '持续时长']

</script>

<template>
  <div class="app-container">
    <MyCard title="环境特征分析" class="count-container" :tabList="tabList" v-model:currTab="currTab">
      <search-bar v-model="queryParams.params" :list="searchConfig"  class="roadEvaluationSearch">
      </search-bar>
    </MyCard>

    <div class="middle-container">
      <div class="left">
        <div class="top">
          <MyCard>
            <CardTitle :title="'路网指标趋势'"/>
            <div class="content">
              <OverView
                v-for="(item, index) in alarmCount"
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
                v-for="(item, index) in alarmTime"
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
                v-for="(item, index) in durationTime"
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
          <MyCard v-if="currTab==='报警次数'">
            <CardTitle :title="'路网指标趋势'"/>
            <div class="leftBottom">
              <pie-chart :id="'roadIndex'" :height="'100%'" :width="'100%'" :options="roadIndexTrendOptions"></pie-chart>
            </div>
          </MyCard>
          <MyCard v-else>
            <CardTitle :title="'路网指标趋势'"/>
            <div class="leftBottom">
              <pie-chart :id="'roadIndex'" :height="'100%'" :width="'100%'" :options="roadIndexTrendCXOptions"></pie-chart>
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

    <div class="bottom-container">
      <div class="left">
        <MyCard>
          <CardTitle v-if="currTab === '报警次数'" :title="'类型占比'"/>
          <CardTitle v-else :title="'类型对比'"/>
          <div class="leftBottom">
            <RatioChart v-if="currTab === '报警次数'" :ratioDataList="ratioDataList" :dataList="eventDataList"></RatioChart>
            <BoxplotChart
              v-else
              :id="'eventChart'"
              v-model:currSelect="currEventSelect"
              :yAxisName="'持续时长'"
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
            <pie-chart v-if="currTab==='报警次数'" :id="'roadDistribute'" :height="'100%'" :width="'100%'" :options="roadDistributeOptions"></pie-chart>
            <pie-chart v-else :id="'roadDistribute'" :height="'100%'" :width="'100%'" :options="roadDistributeCxOptions"></pie-chart>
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
  .count-container{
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
          }
        }

      }
      .bottom{
        margin-top: 20px;
        .leftBottom{
          padding-top:20px;
          height:391px;
        }
      }
    }
    .right{
      flex: 1;
      .bMap{
        height: 535px;
      }
    }
  }

  .bottom-container{
    display:flex;
    height:428px;
    margin-top:20px;
    :deep(.el-card__body) {
      padding: 16px 20px 16px 20px !important;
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
}
</style>
