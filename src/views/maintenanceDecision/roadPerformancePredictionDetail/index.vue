<template>
    <div class="app-container"><MyCard title="性能预测详情" isAddBackIcon>
      <search-bar v-model="queryParams.params" :list="searchConfig" @search="search" @reset="resetSearch"></search-bar>
        <div>
    <div class="container">
      <div class="list-container">
        <div
          v-for="(item, index) in listData"
          :key="index"
          :class="['list-item', { active: selectedIndex === index }]"
          @click="selectItem(index)"
        >
          <span class="direction">{{ item.direction }}</span>
          <span class="direction">{{ item.range }}</span>
        </div>
      </div>
      <div class="chart-tabs">
          <div class="group-btn">
              <div @click="changeActiveIndex(0)" :class="[activeIndex === 0 ? 'active' : '']">柱状图</div>
              <div @click="changeActiveIndex(1)" :class="[activeIndex === 1 ? 'active' : '']">折线图</div>
          </div>
          <el-tabs v-model="activeTab">
              <div class="chart-container">
                  <el-tab-pane label="PQI" name="pqi"></el-tab-pane>
                  <el-tab-pane label="PCI" name="pci"></el-tab-pane>
                  <el-tab-pane label="RQI" name="rqi"></el-tab-pane>
                  <el-tab-pane label="RDI" name="rdi"></el-tab-pane>
                  <el-tab-pane label="PBI" name="pbi"></el-tab-pane>
                  <el-tab-pane label="PWI" name="pwi"></el-tab-pane>
                  <el-tab-pane label="SRI" name="sri"></el-tab-pane>
                  <el-tab-pane label="PSSI" name="pssi"></el-tab-pane>
<!--                  <HighCharts v-if="activeIndex === 0" :options="barChartOptions" class="hCharts" ref="charts" />-->
                  <pie-chart v-if="activeIndex === 0" ref="charts" class="hCharts" height="'100%'" width="1078px" :options="barChartOptions"></pie-chart>
                  <pie-chart v-if="activeIndex === 1" ref="charts" class="hCharts" height="100%" width="1078px" :options="chartOptions"></pie-chart>
              </div>
          </el-tabs>
      </div>
    </div>
  </div>
    </MyCard>
    </div>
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
  import Highcharts from 'highcharts'
  import PieChart from "@/views/dashboard/components/Chart/PieChart.vue";

  const listData = [{ direction: '上行', range: 'KS1253+000-KS1254+000' },
      { direction: '上行', range: 'KS1253+000-KS1254+000' },
      { direction: '上行', range: 'KS1253+000-KS1254+000' },
      { direction: '上行', range: 'KS1253+000-KS1254+000' },
      { direction: '上行', range: 'KS1253+000-KS1254+000' },
      { direction: '上行', range: 'KS1253+000-KS1254+000' },
      { direction: '上行', range: 'KS1253+000-KS1254+000' },
      { direction: '上行', range: 'KS1253+000-KS1254+000' },
      { direction: '上行', range: 'KS1253+000-KS1254+000' }];
  const charts = ref<any>(null);
  const selectedIndex = ref(0);
  const activeTab = ref('pqi')
  const activeIndex = ref(0)
  const selectItem = index => {
      selectedIndex.value = index;
    };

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
    columns: [
      {
        label: '序号',
        render(scope: any) {
          return h('span', {}, scope.$index+1)
        }
      },
      {
        label: '评价单元',
        prop: 'evaluationUnit',
      },
      {
        label: '道路宽度/m',
        prop: 'roadWidth',
      },
      {
        label: '技术等级',
        prop: 'skillLevel',
      },
      {
        label: 'PQI',
        prop: 'PQI',
      },
      {
        label: 'RQI',
        prop: 'RQI',
      },
      {
        label: 'RDI',
        prop: 'RDI',
      },
      {
        label: 'PCI',
        prop: 'PCI',
      },
      {
        label: 'PWI',
        prop: 'PWI',
      },
      {
        label: 'SRI',
        prop: 'SRI',
      },
      {
        label: 'PSSI',
        prop: 'PSSI',
      },
      {
        label: '操作',
        render(scope) {
        if (scope.$index>3) {
          return h('div', { onClick: () => openDrawer(scope.row),style: 'color: #4F7AFF;cursor: pointer;'}, '详情')
        }
        return h('div', { onClick: () => deleteDetail(scope.row), style: 'color: #4F7AFF;cursor: pointer;'}, '删除')
        }
     }
    ] as TableColumnsCtx,
    logList: [] as LogPageResult[],
    searchConfig: [
    {
        label: '路段范围',
        labelWidth: 65,
        tag: 's-select',
        prop: 'road',
        placeholder: '选择路段',
        width:'200px',
        maxlength: '255',
        clearable: true,
        options: [
          { label: '上行', value: '上行' },
          { label: '下行', value: '下行' },
        ]
      },
      {
        tag: 'el-date-picker',
        prop: 'startEndDate',
        type: 'datetimerange',
        rangeSeparator: '至',
        startPlaceholder: '开始时间',
        endPlaceholder: '结束时间'
      }
    ]
  })
  const {
    queryParams,
    searchConfig
  } = toRefs(state)
//   const chartOptions = reactive({
//     chart: {
//         type: 'area',
//         borderColor: '#d9d9d9',
//         borderWidth: 1,
//         marginTop: 60,
//         marginLeft:70
//     },
//     title: {
//         text: ''
//     },
//     xAxis: {
//         // type: 'datetime',
//         title: {
//             text: ''
//         },
//         // min: Date.UTC(2023, 7, 14, 4, 0), // 设置 X 轴最小值为 2023年8月14日12:00
//         // max: Date.UTC(2023, 7, 14, 13, 0), // 设置 X 轴最大值为 2023年8月14日21:00
//         // tickInterval: 3600 * 1000,
//         categories: ['2023年12月', '2024年1月', '2024年2月', '2024年3月', '2024年4月', '2024年5月', '2024年6月', '2024年7月', '2024年8月', '2024年9月']
//     },
//     tooltip: {
//         formatter: function() {
//           const localDate = new Date(this.x + 8 * 60 * 60 * 1000);
//           return Highcharts.dateFormat('%Y-%m-%d %H:%M', localDate.getTime())+'<br>' +'<span style="color: #1890ff; font-size: 15px;">●&nbsp</span>' + this.y;
//         }
//     },
//     yAxis: {
//         min: 0,
//         // max: 70,
//         tickInterval: 10,
//         title: {
//             text: ''
//         }
//     },
//     // plotOptions: {
//     //     area: {
//     //         marker: {
//     //             enabled: false
//     //         }
//     //     }
//     // },
//     series: [{
//         name: '本期',
//         color: '#339dff',
//         zones: [
//             {
//                 fillColor: {
//                     linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
//                     stops: [[0, '#bacbff'], [1, '#fff']]
//                 }
//             },
//             {
//                 fillColor: {
//                     linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
//                     stops: [[0, '#bacbff'], [1, '#fff']]
//                 }
//             }
//         ],
//         data: [10, 13, 21, 6, 77, 32, 44, 50, 38, 44]
//     },
//         {
//             name: '上一期',
//             color: '#3feafe',
//             zones: [
//                 {
//                     fillColor: {
//                         linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
//                         stops: [[0, '#acf2fa'], [1, '#fff']]
//                     }
//                 },
//                 {
//                     fillColor: {
//                         linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
//                         stops: [[0, '#acf2fa'], [1, '#fff']]
//                     }
//                 }
//             ],
//             data: [84, 72, 45, 1, 27, 21, 31, 64, 33, 73]
//         }
//     ]
// });
  const chartOptions = reactive({
    grid: {containLabel: true, top: 60, right: 0, bottom: 50, left: 30},
    legend: [
      {
        show: true,
        data: ['本期', '上一期'],
        textStyle: {fontSize: 12, color: '#000000'},
        top: 25,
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
    },
    xAxis: {
      type: "category",
      data: ['2023年12月', '2024年1月', '2024年2月', '2024年3月', '2024年4月', '2024年5月', '2024年6月', '2024年7月', '2024年8月', '2024年9月'],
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
    yAxis: {
      axisLine: {show: false},
      axisTick: {show: false},
      axisLabel: {
        show: true,
        fontSize: 12,
        color: "#000000",
      },
      splitLine: {show: true},
      minInterval: 1
    },
    series: [
      {
        name: '本期',
        type: "line",
        barWidth: "30%",
        backgroundStyle: {
          color: "#2f9bff"
        },
        itemStyle: {
          color: "#2f9bff",
          borderRadius: 10
        },
        emphasis: {
          itemStyle: {
            color: "#2f9bff"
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
                color: 'rgb(186, 203, 255, 0.2)',
              },
              {
                offset: 1,
                color: '#ffffff',
              },
            ],
            global: false,
          },
        },
        data: [10, 13, 21, 6, 77, 32, 44, 50, 38, 44]
      },
      {
        name: '上一期',
        type: "line",
        barWidth: "30%",
        backgroundStyle: {
          color: "#18e7ff"
        },
        itemStyle: {
          color: "#18e7ff",
          borderRadius: 10
        },
        emphasis: {
          itemStyle: {
            color: "#18e7ff"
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
                color: 'rgb(174, 242, 250, 0.2)',
              },
              {
                offset: 1,
                color: '#ffffff',
              },
            ],
            global: false,
          },
        },
        data: [84, 72, 45, 1, 27, 21, 31, 64, 33, 73]
      }
    ]
  })
  const barChartOptions = reactive({
    grid: {containLabel: true, top: 60, right: 0, bottom: 0, left: 30},
    legend: [
      {
        show: true,
        data: ['本期', '上一期'],
        textStyle: {fontSize: 12, color: '#000000'},
        top: 25,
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
    },
    xAxis: {
      type: "category",
      data: ['2023年12月', '2024年1月', '2024年2月', '2024年3月', '2024年4月', '2024年5月', '2024年6月', '2024年7月', '2024年8月', '2024年9月'],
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
        data: [10, 13, 21, 6, 77, 32, 44, 50, 38, 44]
      },
      {
        name: '上一期',
        type: "bar",
        barWidth: "15%",
        itemStyle: {
          color: "#47f6eb",
          borderRadius: 10
        },
        data: [84, 72, 45, 1, 27, 21, 31, 64, 33, 73]
      }
    ]
  })
const tabData = {
    pqi: [
        [Date.UTC(2023, 7, 14, 4, 0), 25],
        [Date.UTC(2023, 7, 14, 4, 40), 9],
        [Date.UTC(2023, 7, 14, 5, 0), 42],
        [Date.UTC(2023, 7, 14, 5, 20), 33],
        [Date.UTC(2023, 7, 14, 5, 30), 40],
        [Date.UTC(2023, 7, 14, 5, 40), 29],
        [Date.UTC(2023, 7, 14, 5, 50), 50],
        [Date.UTC(2023, 7, 14, 5, 55), 13],
        [Date.UTC(2023, 7, 14, 6, 0), 30],
        [Date.UTC(2023, 7, 14, 6, 25), 45],
        [Date.UTC(2023, 7, 14, 6, 30), 18],
        [Date.UTC(2023, 7, 14, 6, 40), 37],
        [Date.UTC(2023, 7, 14, 6, 50), 22],
        [Date.UTC(2023, 7, 14, 7, 0), 36],
        [Date.UTC(2023, 7, 14, 7, 15), 42],
        [Date.UTC(2023, 7, 14, 7, 25), 13],
        [Date.UTC(2023, 7, 14, 7, 45), 41],
        [Date.UTC(2023, 7, 14, 8, 0), 19],
        [Date.UTC(2023, 7, 14, 8, 30), 15],
        [Date.UTC(2023, 7, 14, 9, 0), 20],
        [Date.UTC(2023, 7, 14, 10, 0), 16],
        [Date.UTC(2023, 7, 14, 11, 0), 30],
        [Date.UTC(2023, 7, 14, 11, 45), 38],
        [Date.UTC(2023, 7, 14, 12, 0), 4],
        [Date.UTC(2023, 7, 14, 12, 30), 28],
        [Date.UTC(2023, 7, 14, 13, 0), 19]
    ],
    pci: [
        // PCI 数据点
        [Date.UTC(2023, 7, 14, 4, 0),17],
        [Date.UTC(2023, 7, 14, 4, 40),25],
        [Date.UTC(2023, 7, 14, 5, 0),33],
        [Date.UTC(2023, 7, 14, 5, 20),11],
        [Date.UTC(2023, 7, 14, 5, 30),20],
        [Date.UTC(2023, 7, 14, 5, 40),38],
        [Date.UTC(2023, 7, 14, 5, 50),13],
        [Date.UTC(2023, 7, 14, 5, 55),30],
        [Date.UTC(2023, 7, 14, 6, 0),8],
        [Date.UTC(2023, 7, 14, 6, 25),27],
        [Date.UTC(2023, 7, 14, 6, 30),35],
        [Date.UTC(2023, 7, 14, 6, 40),16],
        [Date.UTC(2023, 7, 14, 6, 50),24],
        [Date.UTC(2023, 7, 14, 7, 0),32],
        [Date.UTC(2023, 7, 14, 7, 15),10],
        [Date.UTC(2023, 7, 14, 7, 25),19],
        [Date.UTC(2023, 7, 14, 7, 45),37],
        [Date.UTC(2023, 7, 14, 8, 0),14],
        [Date.UTC(2023, 7, 14, 8, 30),29],
        [Date.UTC(2023, 7, 14, 9, 0),7],
        [Date.UTC(2023, 7, 14, 10, 0),26],
        [Date.UTC(2023, 7, 14, 11, 0),34],
        [Date.UTC(2023, 7, 14, 11, 45),12],
        [Date.UTC(2023, 7, 14, 12, 0),22],
        [Date.UTC(2023, 7, 14, 12, 30),31],
        [Date.UTC(2023, 7, 14, 13, 0),9]
    ],
    rqi: [
        // RQI 数据点
        [Date.UTC(2023, 7, 14, 4, 0), 25],
        [Date.UTC(2023, 7, 14, 4, 40), 9],
        [Date.UTC(2023, 7, 14, 5, 0), 42],
        [Date.UTC(2023, 7, 14, 5, 20), 33],
        [Date.UTC(2023, 7, 14, 5, 30), 40],
        [Date.UTC(2023, 7, 14, 5, 40), 29],
        [Date.UTC(2023, 7, 14, 5, 50), 50],
        [Date.UTC(2023, 7, 14, 5, 55), 13],
        [Date.UTC(2023, 7, 14, 6, 0), 30],
        [Date.UTC(2023, 7, 14, 6, 25), 45],
        [Date.UTC(2023, 7, 14, 6, 30), 18],
        [Date.UTC(2023, 7, 14, 6, 40), 37],
        [Date.UTC(2023, 7, 14, 6, 50), 22],
        [Date.UTC(2023, 7, 14, 7, 0), 36],
        [Date.UTC(2023, 7, 14, 7, 15), 42],
        [Date.UTC(2023, 7, 14, 7, 25), 13],
        [Date.UTC(2023, 7, 14, 7, 45), 41],
        [Date.UTC(2023, 7, 14, 8, 0), 19],
        [Date.UTC(2023, 7, 14, 8, 30), 15],
        [Date.UTC(2023, 7, 14, 9, 0), 20],
        [Date.UTC(2023, 7, 14, 10, 0), 16],
        [Date.UTC(2023, 7, 14, 11, 0), 30],
        [Date.UTC(2023, 7, 14, 11, 45), 38],
        [Date.UTC(2023, 7, 14, 12, 0), 4],
        [Date.UTC(2023, 7, 14, 12, 30), 28],
        [Date.UTC(2023, 7, 14, 13, 0), 19]

    ],
    rdi: [
        // RDI 数据点
        [Date.UTC(2023, 7, 14, 4, 0),17],
        [Date.UTC(2023, 7, 14, 4, 40),25],
        [Date.UTC(2023, 7, 14, 5, 0),33],
        [Date.UTC(2023, 7, 14, 5, 20),11],
        [Date.UTC(2023, 7, 14, 5, 30),20],
        [Date.UTC(2023, 7, 14, 5, 40),38],
        [Date.UTC(2023, 7, 14, 5, 50),13],
        [Date.UTC(2023, 7, 14, 5, 55),30],
        [Date.UTC(2023, 7, 14, 6, 0),8],
        [Date.UTC(2023, 7, 14, 6, 25),27],
        [Date.UTC(2023, 7, 14, 6, 30),35],
        [Date.UTC(2023, 7, 14, 6, 40),16],
        [Date.UTC(2023, 7, 14, 6, 50),24],
        [Date.UTC(2023, 7, 14, 7, 0),32],
        [Date.UTC(2023, 7, 14, 7, 15),10],
        [Date.UTC(2023, 7, 14, 7, 25),19],
        [Date.UTC(2023, 7, 14, 7, 45),37],
        [Date.UTC(2023, 7, 14, 8, 0),14],
        [Date.UTC(2023, 7, 14, 8, 30),29],
        [Date.UTC(2023, 7, 14, 9, 0),7],
        [Date.UTC(2023, 7, 14, 10, 0),26],
        [Date.UTC(2023, 7, 14, 11, 0),34],
        [Date.UTC(2023, 7, 14, 11, 45),12],
        [Date.UTC(2023, 7, 14, 12, 0),22],
        [Date.UTC(2023, 7, 14, 12, 30),31],
        [Date.UTC(2023, 7, 14, 13, 0),9]
    ],
    pbi: [
        // PBI 数据点
        [Date.UTC(2023, 7, 14, 4, 0), 25],
        [Date.UTC(2023, 7, 14, 4, 40), 9],
        [Date.UTC(2023, 7, 14, 5, 0), 42],
        [Date.UTC(2023, 7, 14, 5, 20), 33],
        [Date.UTC(2023, 7, 14, 5, 30), 40],
        [Date.UTC(2023, 7, 14, 5, 40), 29],
        [Date.UTC(2023, 7, 14, 5, 50), 50],
        [Date.UTC(2023, 7, 14, 5, 55), 13],
        [Date.UTC(2023, 7, 14, 6, 0), 30],
        [Date.UTC(2023, 7, 14, 6, 25), 45],
        [Date.UTC(2023, 7, 14, 6, 30), 18],
        [Date.UTC(2023, 7, 14, 6, 40), 37],
        [Date.UTC(2023, 7, 14, 6, 50), 22],
        [Date.UTC(2023, 7, 14, 7, 0), 36],
        [Date.UTC(2023, 7, 14, 7, 15), 42],
        [Date.UTC(2023, 7, 14, 7, 25), 13],
        [Date.UTC(2023, 7, 14, 7, 45), 41],
        [Date.UTC(2023, 7, 14, 8, 0), 19],
        [Date.UTC(2023, 7, 14, 8, 30), 15],
        [Date.UTC(2023, 7, 14, 9, 0), 20],
        [Date.UTC(2023, 7, 14, 10, 0), 16],
        [Date.UTC(2023, 7, 14, 11, 0), 30],
        [Date.UTC(2023, 7, 14, 11, 45), 38],
        [Date.UTC(2023, 7, 14, 12, 0), 4],
        [Date.UTC(2023, 7, 14, 12, 30), 28],
        [Date.UTC(2023, 7, 14, 13, 0), 19]
    ],
    pwi: [
        // PWI 数据点
        [Date.UTC(2023, 7, 14, 4, 0),17],
        [Date.UTC(2023, 7, 14, 4, 40),25],
        [Date.UTC(2023, 7, 14, 5, 0),33],
        [Date.UTC(2023, 7, 14, 5, 20),11],
        [Date.UTC(2023, 7, 14, 5, 30),20],
        [Date.UTC(2023, 7, 14, 5, 40),38],
        [Date.UTC(2023, 7, 14, 5, 50),13],
        [Date.UTC(2023, 7, 14, 5, 55),30],
        [Date.UTC(2023, 7, 14, 6, 0),8],
        [Date.UTC(2023, 7, 14, 6, 25),27],
        [Date.UTC(2023, 7, 14, 6, 30),35],
        [Date.UTC(2023, 7, 14, 6, 40),16],
        [Date.UTC(2023, 7, 14, 6, 50),24],
        [Date.UTC(2023, 7, 14, 7, 0),32],
        [Date.UTC(2023, 7, 14, 7, 15),10],
        [Date.UTC(2023, 7, 14, 7, 25),19],
        [Date.UTC(2023, 7, 14, 7, 45),37],
        [Date.UTC(2023, 7, 14, 8, 0),14],
        [Date.UTC(2023, 7, 14, 8, 30),29],
        [Date.UTC(2023, 7, 14, 9, 0),7],
        [Date.UTC(2023, 7, 14, 10, 0),26],
        [Date.UTC(2023, 7, 14, 11, 0),34],
        [Date.UTC(2023, 7, 14, 11, 45),12],
        [Date.UTC(2023, 7, 14, 12, 0),22],
        [Date.UTC(2023, 7, 14, 12, 30),31],
        [Date.UTC(2023, 7, 14, 13, 0),9]
    ],
    sri: [
        // SRI 数据点
        [Date.UTC(2023, 7, 14, 4, 0), 25],
        [Date.UTC(2023, 7, 14, 4, 40), 9],
        [Date.UTC(2023, 7, 14, 5, 0), 42],
        [Date.UTC(2023, 7, 14, 5, 20), 33],
        [Date.UTC(2023, 7, 14, 5, 30), 40],
        [Date.UTC(2023, 7, 14, 5, 40), 29],
        [Date.UTC(2023, 7, 14, 5, 50), 50],
        [Date.UTC(2023, 7, 14, 5, 55), 13],
        [Date.UTC(2023, 7, 14, 6, 0), 30],
        [Date.UTC(2023, 7, 14, 6, 25), 45],
        [Date.UTC(2023, 7, 14, 6, 30), 18],
        [Date.UTC(2023, 7, 14, 6, 40), 37],
        [Date.UTC(2023, 7, 14, 6, 50), 22],
        [Date.UTC(2023, 7, 14, 7, 0), 36],
        [Date.UTC(2023, 7, 14, 7, 15), 42],
        [Date.UTC(2023, 7, 14, 7, 25), 13],
        [Date.UTC(2023, 7, 14, 7, 45), 41],
        [Date.UTC(2023, 7, 14, 8, 0), 19],
        [Date.UTC(2023, 7, 14, 8, 30), 15],
        [Date.UTC(2023, 7, 14, 9, 0), 20],
        [Date.UTC(2023, 7, 14, 10, 0), 16],
        [Date.UTC(2023, 7, 14, 11, 0), 30],
        [Date.UTC(2023, 7, 14, 11, 45), 38],
        [Date.UTC(2023, 7, 14, 12, 0), 4],
        [Date.UTC(2023, 7, 14, 12, 30), 28],
        [Date.UTC(2023, 7, 14, 13, 0), 19]
    ],
    pssi: [
        // PSSI 数据点
        [Date.UTC(2023, 7, 14, 4, 0),17],
        [Date.UTC(2023, 7, 14, 4, 40),25],
        [Date.UTC(2023, 7, 14, 5, 0),33],
        [Date.UTC(2023, 7, 14, 5, 20),11],
        [Date.UTC(2023, 7, 14, 5, 30),20],
        [Date.UTC(2023, 7, 14, 5, 40),38],
        [Date.UTC(2023, 7, 14, 5, 50),13],
        [Date.UTC(2023, 7, 14, 5, 55),30],
        [Date.UTC(2023, 7, 14, 6, 0),8],
        [Date.UTC(2023, 7, 14, 6, 25),27],
        [Date.UTC(2023, 7, 14, 6, 30),35],
        [Date.UTC(2023, 7, 14, 6, 40),16],
        [Date.UTC(2023, 7, 14, 6, 50),24],
        [Date.UTC(2023, 7, 14, 7, 0),32],
        [Date.UTC(2023, 7, 14, 7, 15),10],
        [Date.UTC(2023, 7, 14, 7, 25),19],
        [Date.UTC(2023, 7, 14, 7, 45),37],
        [Date.UTC(2023, 7, 14, 8, 0),14],
        [Date.UTC(2023, 7, 14, 8, 30),29],
        [Date.UTC(2023, 7, 14, 9, 0),7],
        [Date.UTC(2023, 7, 14, 10, 0),26],
        [Date.UTC(2023, 7, 14, 11, 0),34],
        [Date.UTC(2023, 7, 14, 11, 45),12],
        [Date.UTC(2023, 7, 14, 12, 0),22],
        [Date.UTC(2023, 7, 14, 12, 30),31],
        [Date.UTC(2023, 7, 14, 13, 0),9]
    ]
};
    const barChartData = {
        'pqi': {
            prev: [10, 13, 21, 6, 77, 32, 44, 50, 38, 44],
            curr: [84, 72, 45, 1, 27, 21, 31, 64, 33, 73]
        },
        'pci': {
            prev: [52, 54, 36, 11, 36, 29, 85, 29, 68, 54],
            curr: [2, 6, 19, 14, 60, 48, 78, 86, 21, 90]
        },
        'rqi': {
            prev: [55, 38, 58, 87, 37, 99, 36, 76, 73, 52],
            curr: [53, 49, 28, 12, 99, 43, 83, 8, 46, 27]
        },
        'rdi': {
            prev: [62, 84, 49, 77, 28, 34, 7, 30, 17, 88],
            curr: [42, 85, 29, 68, 28, 16, 64, 90, 29, 30]
        },
        'pbi': {
            prev: [2, 6, 19, 14, 60, 48, 78, 86, 21, 90],
            curr: [52, 54, 36, 11, 36, 29, 85, 29, 68, 54]
        },
        'pwi': {
            prev: [84, 72, 45, 1, 27, 21, 31, 64, 33, 73],
            curr: [10, 13, 21, 6, 77, 32, 44, 50, 38, 44]
        },
        'sri': {
            prev: [42, 85, 29, 68, 28, 16, 64, 90, 29, 30],
            curr: [84, 72, 45, 1, 27, 21, 31, 64, 33, 73]
        },
        'pssi': {
            prev: [53, 49, 28, 12, 99, 43, 83, 8, 46, 27],
            curr: [2, 6, 19, 14, 60, 48, 78, 86, 21, 90]
        }
    } as any
    // 初始化
    onMounted(() => {
    })


    // 查询接口
    // async function getLogList() {
    //   state.loading = true;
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
                // chartOptions.series[0].data = tabData[newName];
                chartOptions.series[0].data = barChartData[newName].curr;
                chartOptions.series[1].data = barChartData[newName].prev;
                charts.value.initChart()
            }
            if (barChartData[newName]) {
                barChartOptions.series[0].data = barChartData[newName].curr;
                barChartOptions.series[1].data = barChartData[newName].prev;
                charts.value.initChart()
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
    const changeActiveIndex = index => {
        activeIndex.value = index
    }
  </script>
  <style lang="scss" scoped>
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
  :deep(.el-table__header){
      tr:first-child>th:first-child>div.cell{
        padding: 1px!important;
        text-align: center;
      }
    }
    :deep(.el-table__body){
      tr>td:first-child>div.cell{
        display: block;
      }
      tr>td:first-child>div.cell.el-tooltip{
        padding: 1px!important;
        text-align: center;
      }
  }
  :deep(.el-tabs__header.is-top) {
      margin-bottom: 0;
      margin-left: 12px;
      border-top: 1px solid #d9d9d9;
      border-right: 1px solid #d9d9d9;
      border-bottom: none;
      border-left: 1px solid #d9d9d9;
      .el-tabs__nav.is-top {
        width: 50%;
        margin-left: 30px;
        font-size: 14px;
        font-family: Microsoft YaHei, Microsoft YaHei-Regular;
      }
  }
  .app-container {
    :deep(.justify-between) {
      .searchBarItem {
        display: flex;
        align-items: center;
      }
      .searchBarItem label {
        font-weight: 400;
        font-size: 14px;
        line-height: 17px;
        font-family: Microsoft YaHei, Microsoft YaHei-Regular;
      }
    }
  }

  </style>
  <style lang="scss">
  .evaluationDetailDrawer {
    .el-drawer__header {
      margin-bottom: 0px!important;
      padding: 15px;
      background-color: #fafafa;
    }
  }
  .hCharts {
    height: 500px;
    width: 1080px;
    }
    .container {
  display: flex;
  flex-direction: row;
}
.list-container {
  display: flex;
  flex-direction: column;
  width: 20%;
  margin-top: 20px
}
.chart-tabs {
  margin-left: 12px;
  margin-top: 20px;
  position: relative;
}
.chart-container {
  margin-left: 12px;
  height: 60vh;
}
.group-btn {
  position: absolute;
  right: 14px;
  top: 5px;
  display: flex;
  align-items: center;
  text-align: center;
  z-index: 1;
  div {
      width: 74px;
      height: 30px;
      line-height: 30px;
      border: 1px solid #d9d9d9;
      box-sizing: border-box;
      margin-left: 10px;
      color: #262626;
      font-size: 12px;
      cursor: pointer;
      &.active {
          background: #4f7aff;
          border-color: #d9d9d9;
          color: #fff;
      }
  }
}
  .list-item {
  padding: 10px;
  cursor: pointer;
  margin-bottom: 17px;
  border-bottom: 1px solid #f0f0f0;
  transition: background-color 0.3s;
}

.list-item .direction {
  font-size: 14px;
  color: #333;
}

.list-item .range {
  font-size: 12px;
  color: #999;
}

.list-item.active {
  background-color: #e6f7ff;
  color: #1890ff;
}

.list-item.active .direction {
  font-weight: bold;
  color: #1890ff;
}

.list-item.active .range {
  color: #1890ff;
}
  </style>
