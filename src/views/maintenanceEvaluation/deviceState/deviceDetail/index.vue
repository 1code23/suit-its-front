<script setup lang="ts">
import {h, reactive, ref, toRefs} from "vue";
import {paginationObject} from "@/types";
import PieChart from "@/views/dashboard/components/Chart/PieChart.vue";
import router from "@/router";
import deviceImgSrc from '@/assets/qh/fengji.png';

const deviceSrcList = [deviceImgSrc]
const state = reactive({
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {
      commentName: null,
      commentTime: null
    },
    sortRule: ''
  },
  searchConfig: [
    [
      {
        labelWidth: 65,
        tag: 'el-select',
        prop: 'elselect',
        placeholder: '请选择缺陷来源',
        type: 'elselect',
        size: '3em'
      },
      {
        labelWidth: 65,
        tag: 'el-select',
        prop: 'elselect',
        placeholder: '请选择养护策略',
        type: 'elselect',
        size: '3em'
      }
    ],
    [
      {
        labelWidth: 65,
        tag: 'el-select',
        prop: 'elselect',
        placeholder: '请选择计划类型',
        type: 'elselect',
        size: '3em'
      },
      {
        labelWidth: 65,
        tag: 'el-select',
        prop: 'elselect',
        placeholder: '请选择维修养护内容',
        type: 'elselect',
        size: '3em'
      },
      {
        labelWidth: 65,
        tag: 'el-select',
        prop: 'elselect',
        placeholder: '请选择频次单位',
        type: 'elselect',
        size: '3em'
      },
      {
        labelWidth: 65,
        tag: 'el-select',
        prop: 'elselect',
        placeholder: '请选择频次',
        type: 'elselect',
        size: '3em'
      }
    ],
    [
      {
        labelWidth: 65,
        tag: 'el-select',
        prop: 'elselect',
        placeholder: '请选择作业单类型',
        type: 'elselect',
        size: '3em'
      }
    ],
    [
      {
        labelWidth: 65,
        tag: 'el-input',
        prop: 'elinput',
        placeholder: '请输入巡检内容',
        type: 'elinput',
        size: '3em'
      }
    ],
    [
      {
        labelWidth: 65,
        tag: 'el-select',
        prop: 'elselect',
        placeholder: '请选择缺陷来源',
        type: 'elselect',
        size: '3em'
      },
      {
        labelWidth: 65,
        tag: 'el-select',
        prop: 'elselect',
        placeholder: '请选择养护策略',
        type: 'elselect',
        size: '3em'
      }
    ],
    [
      {
        labelWidth: 65,
        tag: 'el-input',
        prop: 'elinput',
        placeholder: '请输入品牌',
        type: 'elinput',
        size: '3em'
      }
    ],
    [
      {
        labelWidth: 65,
        tag: 'el-select',
        prop: 'elselect',
        placeholder: '请选择紧急程度',
        type: 'elselect',
        size: '3em'
      }
    ],
    [
      {
        labelWidth: 65,
        tag: 'el-select',
        prop: 'elselect',
        placeholder: '请选择紧急程度',
        type: 'elselect',
        size: '3em'
      }
    ],
  ],
  assetTypeColumnsArr:[
    [
      {
        label: '序号',
        render(scope: any) {
          return h('span', {}, scope.$index + 1)
        }
      },
      {
        label: '图纸名称',
        prop: 'param1'
      },
      {
        label: '操作',
        render(scope) {
          const operations = [
            h('span', {onClick: () => navigateToDetailPage(), style: 'color: #4F7AFF; cursor:pointer'}, '查看')
          ];
          return h('div', {}, operations);
        }
      }
    ],
    [
      {
        label: '序号',
        render(scope: any) {
          return h('span', {}, scope.$index + 1)
        }
      },
      {
        label: '年份',
        prop: 'param1'
      },
      {
        label: '计划类型',
        prop: 'param2',
      },
      {
        label: '维修养护内容',
        prop: 'param3'
      },
      {
        label: '计划名称',
        prop: 'param4'
      },
      {
        label: '实施频次',
        prop: 'param5'
      },
      {
        label: '完成率',
        prop: 'param6'
      },
      {
        label: '操作',
        render(scope) {
          const operations = [
            h('span', {onClick: () => navigateToDetailPage(), style: 'color: #4F7AFF; cursor:pointer'}, '查看')
          ];
          return h('div', {}, operations);
        }
      }
    ],
    [
      {
        label: '序号',
        render(scope: any) {
          return h('span', {}, scope.$index + 1)
        }
      },
      {
        label: '计划作业日期',
        prop: 'param1'
      },
      {
        label: '作业单名称',
        prop: 'param2',
      },
      {
        label: '作业单类型',
        prop: 'param3'
      },
      {
        label: '实际开工日期',
        prop: 'param4'
      },
      {
        label: '验收时间',
        prop: 'param5'
      },
      {
        label: '从业单位',
        prop: 'param6'
      },
      {
        label: '操作',
        render(scope) {
          const operations = [
            h('span', {onClick: () => navigateToDetailPage(), style: 'color: #4F7AFF; cursor:pointer'}, '查看')
          ];
          return h('div', {}, operations);
        }
      }
    ],
    [
      {
        label: '序号',
        render(scope: any) {
          return h('span', {}, scope.$index + 1)
        }
      },
      {
        label: '作业单名称',
        prop: 'param1'
      },
      {
        label: '计划作业日期',
        prop: 'param2',
      },
      {
        label: '作业类型',
        prop: 'param3'
      },
      {
        label: '班次',
        prop: 'param4'
      },
      {
        label: '巡检班组',
        prop: 'param5'
      },
      {
        label: '实际开工日期',
        prop: 'param6'
      },
      {
        label: '巡检路线',
        prop: 'param6'
      },
      {
        label: '操作',
        render(scope) {
          const operations = [
            h('span', {onClick: () => navigateToDetailPage(), style: 'color: #4F7AFF; cursor:pointer'}, '查看')
          ];
          return h('div', {}, operations);
        }
      }
    ],
    [
      {
        label: '序号',
        render(scope: any) {
          return h('span', {}, scope.$index + 1)
        }
      },
      {
        label: '发现时间',
        prop: 'param1'
      },
      {
        label: '发现人',
        prop: 'param2',
      },
      {
        label: '缺陷来源',
        prop: 'param3'
      },
      {
        label: '缺陷类型',
        prop: 'param4'
      },
      {
        label: '养护策略',
        prop: 'param5'
      },
      {
        label: '缺陷状态',
        prop: 'param6'
      },
      {
        label: '操作',
        render(scope) {
          const operations = [
            h('span', {onClick: () => navigateToDetailPage(), style: 'color: #4F7AFF; cursor:pointer'}, '查看')
          ];
          return h('div', {}, operations);
        }
      }
    ],
    [
      {
        label: '序号',
        render(scope: any) {
          return h('span', {}, scope.$index + 1)
        }
      },
      {
        label: '更新时间',
        prop: 'param1'
      },
      {
        label: '更新人',
        prop: 'param2',
      },
      {
        label: '品牌',
        prop: 'param3'
      },
      {
        label: '设备型号',
        prop: 'param4'
      },
      {
        label: '供应商',
        prop: 'param5'
      },
      {
        label: '已投用/使用寿命',
        prop: 'param6'
      },
      {
        label: '操作',
        render(scope) {
          const operations = [
            h('span', {onClick: () => navigateToDetailPage(), style: 'color: #4F7AFF; cursor:pointer'}, '查看')
          ];
          return h('div', {}, operations);
        }
      }
    ],
    [
      {
        label: '序号',
        render(scope: any) {
          return h('span', {}, scope.$index + 1)
        }
      },
      {
        label: '报警时间',
        prop: 'param1'
      },
      {
        label: '紧急程度',
        prop: 'param2',
      },
      {
        label: '状态',
        prop: 'param3'
      },
      {
        label: '报警判断',
        prop: 'param4'
      },
      {
        label: '操作',
        render(scope) {
          const operations = [
            h('span', {onClick: () => navigateToDetailPage(), style: 'color: #4F7AFF; cursor:pointer'}, '查看')
          ];
          return h('div', {}, operations);
        }
      }
    ],
    [
      {
        label: '序号',
        render(scope: any) {
          return h('span', {}, scope.$index + 1)
        }
      },
      {
        label: '离线开始时间',
        prop: 'param1'
      },
      {
        label: '离线结束时间',
        prop: 'param2',
      },
      {
        label: '离线时长',
        prop: 'param3'
      },
      {
        label: '操作',
        render(scope) {
          const operations = [
            h('span', {onClick: () => navigateToDetailPage(), style: 'color: #4F7AFF; cursor:pointer'}, '查看')
          ];
          return h('div', {}, operations);
        }
      }
    ]
  ],
  alarmRank: [
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index + 1)
      }
    },
    {
      label: '测点',
      prop: 'alarm1'
    },
    {
      label: '报警次数',
      prop: 'alarm2'
    },
  ],
  loading: false,
  total: 0,
  pageSizes: [10, 15, 50, 100],
  totalDeviceOptions: {
    grid: {containLabel: true, top: 30, right: 15, bottom: 20, left: 15},
    legend: [
      {
        show: true,
        data: ['维养', '巡检'],
        textStyle: {fontSize: 12, color: '#000000'},
      },
      {
        show: true,
        data: ['缺陷', '更新', '报警', '离线'],
        textStyle: {fontSize: 12, color: '#000000'},
        bottom: '-5'
      }
    ],
    tooltip: {
      trigger: "axis",
      axisPointer: {type: "shadow"}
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
        axisLabel: {
          show: true,
          fontSize: 12,
          color: "#000000",
        },
        splitLine: {show: false}
      },
      {
        axisLine: {show: false},
        axisTick: {show: false},
        axisLabel: {
          show: true,
          fontSize: 12,
          color: "#000000",
        },
        splitLine: {show: false},
        minInterval: 1
      },
    ],
    series: [
      {
        name: '维养',
        type: "bar",
        barWidth: "30%",
        backgroundStyle: {
          color: "rgba(14,58,99, .5)"
        },
        itemStyle: {
          color: "#4F7AFF",
          borderRadius: 10
        },
        emphasis: {
          itemStyle: {
            color: "#83bff6"
          }
        },
        data: [1, 3, 4, 1, 1, 2]
      },
      {
        name: '巡检',
        type: "bar",
        barWidth: "30%",
        backgroundStyle: {
          color: "rgba(14,58,99, .5)"
        },
        itemStyle: {
          color: "#A7BCFF",
          borderRadius: 10
        },
        emphasis: {
          itemStyle: {
            color: "#83bff6"
          }
        },
        data: [1, 3, 4, 1, 1, 2]
      },
      {
        name: "缺陷",
        type: "line",
        yAxisIndex: 1,
        itemStyle: {
          normal: {
            lineStyle: {
              color: "#FFA600", //改变折线颜色
            },
          },
        },
        smooth: false,
        showAllSymbol: true,
        symbol: "emptyCircle",
        symbolSize: 6,
        data: [1, 2, 3, 1, 1, 1]
      },
      {
        name: "更新",
        type: "line",
        yAxisIndex: 1,
        itemStyle: {
          normal: {
            lineStyle: {
              color: "#FF0000", //改变折线颜色
            },
          },
        },
        smooth: false,
        showAllSymbol: true,
        symbol: "emptyCircle",
        symbolSize: 6,
        data: [1, 3, 4, 5, 1, 1]
      },
      {
        name: "报警",
        type: "line",
        yAxisIndex: 1,
        itemStyle: {
          normal: {
            lineStyle: {
              color: "#FF0000", //改变折线颜色
            },
          },
        },
        smooth: false,
        showAllSymbol: true,
        symbol: "emptyCircle",
        symbolSize: 6,
        data: [1, 5, 2, 4, 2, 1]
      },
      {
        name: "离线",
        type: "line",
        yAxisIndex: 1,
        itemStyle: {
          normal: {
            lineStyle: {
              color: "#FF0000", //改变折线颜色
            },
          },
        },
        smooth: false,
        showAllSymbol: true,
        symbol: "emptyCircle",
        symbolSize: 6,
        data: [1, 1, 3, 1, 2, 1]
      }
    ]
  },
})

const {
  queryParams,
  searchConfig,
  assetTypeColumnsArr,
  loading,
  total,
  pageSizes,
  totalDeviceOptions,
} = toRefs(state);

const searchTime = ref(2)
const assetType = ref(5)

const assetTypeData = [
  [
    {
      param1: '风机01',
    },
    {
      param1: '风机01',
    },
    {
      param1: '风机01',
    },{
    param1: '风机01',
  }
  ],
  [
    {
      "param1": '2024',//年份
      "param2": "日常检修",//计划类型
      "param3": "检修01",//维修养护内容
      "param4":  "养护作业",//计划名称
      "param5": "每周一次",//实施频次
      "param6": "100%",//完成率
    },
    {
      "param1": '2024',//年份
      "param2": "日常检修",//计划类型
      "param3": "检修02",//维修养护内容
      "param4": "养护作业",//计划名称
      "param5": "每周一次",//实施频次
      "param6": "100%",//完成率
    },
    {
      "param1": '2023',//年份
      "param2": "日常检修",//计划类型
      "param3": "检修03",//维修养护内容
      "param4":  "养护作业",//计划名称
      "param5": "每周两次",//实施频次
      "param6": "100%",//完成率
    },
    {
      "param1": '2023',//年份
      "param2": "日常检修",//计划类型
      "param3": "检修04",//维修养护内容
      "param4":  "养护作业",//计划名称
      "param5": "每周两次",//实施频次
      "param6": "100%",//完成率
    },
    {
      "param1": '2022',//年份
      "param2": "日常检修",//计划类型
      "param3": "检修",//维修养护内容
      "param4":  "养护作业",//计划名称
      "param5": "每周两次",//实施频次
      "param6": "100%",//完成率
    },
    {
      "param1": '2022',//年份
      "param2": "日常检修",//计划类型
      "param3": "检修",//维修养护内容
      "param4":  "养护作业",//计划名称
      "param5": "每周一次",//实施频次
      "param6": "100%",//完成率
    },

  ],
  [
    {
      "param1": '2024-06-30',//计划作业日期
      "param2":  "养护作业",//作业单名称
      "param3": "日常养护",//作业单类型
      "param4": "2024-07-01 00:30:30",//实际开工日期
      "param5": "2024-07-02 00:30:30",//验收日期
      "param6": "单位-1",//从业单位
    },
    {
      "param1": '2024-07-13',//计划作业日期
      "param2": "养护作业",//作业单名称
      "param3": "日常养护",//作业单类型
      "param4": "2024-07-13 00:30:30",//实际开工日期
      "param5": "2024-07-14 00:30:30",//验收日期
      "param6": "单位-1",//从业单位
    },
    {
      "param1": '2024-07-30',//计划作业日期
      "param2":  "养护作业",//作业单名称
      "param3": "日常养护",//作业单类型
      "param4": "2024-07-30 00:30:30",//实际开工日期
      "param5": "2024-08-01 00:30:30",//验收日期
      "param6": "单位-1",//从业单位
    },
    {
      "param1": '2024-08-30',//计划作业日期
      "param2":  "养护作业",//作业单名称
      "param3": "日常养护",//作业单类型
      "param4": "2024-09-01 00:30:30",//实际开工日期
      "param5": "2024-09-02 00:30:30",//验收日期
      "param6": "单位-1",//从业单位
    },
    {
      "param1": '2024-09-30',//计划作业日期
      "param2":  "养护作业",//作业单名称
      "param3": "日常养护",//作业单类型
      "param4": "2024-10-01 00:30:30",//实际开工日期
      "param5": "2024-10-02 00:30:30",//验收日期
      "param6": "单位-1",//从业单位
    },
    {
      "param1": '2024-10-30',//计划作业日期
      "param2":  "养护作业",//作业单名称
      "param3": "日常养护",//作业单类型
      "param4": "2024-11-01 00:30:30",//实际开工日期
      "param5": "2024-11-02 00:30:30",//验收日期
      "param6": "单位-1",//从业单位
    },
  ],
  [
    {
      "param1":  "全线常规巡检",//作业单名称
      "param2": '2024-06-30',//计划作业日期
      "param3": "日常巡查",//作业类型
      "param4": "2",//班次
      "param5": "维修组一组",//巡检班组
      "param6": "2024-07-01",//实际开工日期
      "param7": "1-2-3"//巡检路线
    },
    {
      "param1": "全线常规巡检",//作业单名称
      "param2": '2024-07-12',//计划作业日期
      "param3": "日常巡查",//作业类型
      "param4": "2",//班次
      "param5": "维修组一组",//巡检班组
      "param6": "2024-07-12",//实际开工日期
      "param7": "1-2-3"//巡检路线
    },
    {
      "param1":  "全线常规巡检",//作业单名称
      "param2": '2024-07-25',//计划作业日期
      "param3": "日常巡查",//作业类型
      "param4": "2",//班次
      "param5": "维修组一组",//巡检班组
      "param6": "2024-07-25",//实际开工日期
      "param7": "1-2-3"//巡检路线
    },
    {
      "param1":  "全线常规巡检",//作业单名称
      "param2": '2024-08-05',//计划作业日期
      "param3": "日常巡查",//作业类型
      "param4": "2",//班次
      "param5": "维修组一组",//巡检班组
      "param6": "2024-08-06",//实际开工日期
      "param7": "1-2-3"//巡检路线
    },
    {
      "param1":  "全线常规巡检",//作业单名称
      "param2": '2024-08-30',//计划作业日期
      "param3": "日常巡查",//作业类型
      "param4": "2",//班次
      "param5": "维修组一组",//巡检班组
      "param6": "2024-08-30",//实际开工日期
      "param7": "1-2-3"//巡检路线
    },
    {
      "param1":  "全线常规巡检",//作业单名称
      "param2": '2024-09-15',//计划作业日期
      "param3": "日常巡查",//作业类型
      "param4": "2",//班次
      "param5": "维修组一组",//巡检班组
      "param6": "2024-07-01",//实际开工日期
      "param7": "1-2-3"//巡检路线
    },

  ],
  [
    {
      "param1": '2024-06-30 08:00:00',//发现时间
      "param2": "梁俊杰",//发现人
      "param3": "巡视巡查",//缺陷来源
      "param4": "镜头故障",//缺陷类型
      "param5": "安排维修",//养护策略
      "param6": "已处理"//缺陷状态
    },
    {
      "param1": '2024-06-30 09:20:00',//发现时间
      "param2": "梁俊杰",//发现人
      "param3": "系统检测",//缺陷来源
      "param4": "离线故障",//缺陷类型
      "param5": "安排维修",//养护策略
      "param6": "已处理"//缺陷状态
    },
    {
      "param1": '2024-06-30 12:00:00',//发现时间
      "param2": "梁俊杰",//发现人
      "param3": "巡视巡查",//缺陷来源
      "param4": "镜头故障",//缺陷类型
      "param5": "安排维修",//养护策略
      "param6": "未处理"//缺陷状态
    },
    {
      "param1": '2024-06-30 16:00:00',//发现时间
      "param2": "梁俊杰",//发现人
      "param3": "系统检测",//缺陷来源
      "param4": "镜头故障",//缺陷类型
      "param5": "安排维修",//养护策略
      "param6": "已处理"//缺陷状态
    },
    {
      "param1": '2024-07-02 015:00:00',//发现时间
      "param2": "梁俊杰",//发现人
      "param3": "巡视巡查",//缺陷来源
      "param4": "镜头故障",//缺陷类型
      "param5": "安排维修",//养护策略
      "param6": "已处理"//缺陷状态
    },
    {
      "param1": '2024-06-30 08:00:00',//发现时间
      "param2": "梁俊杰",//发现人
      "param3": "系统检测",//缺陷来源
      "param4": "离线故障",//缺陷类型
      "param5": "安排维修",//养护策略
      "param6": "未处理"//缺陷状态
    },
  ],
  [
    {
      "param1": '2024-06-30 08:00:00',//更新时间
      "param2": "梁俊杰",//更新人
      "param3": "九洲普惠",//品牌
      "param4": "4-72-2.8A*1.5KW",//设备型号
      "param5": "粤协",//供应商
      "param6": "1年"//已投用/使用寿命
    },
    {
      "param1": '2024-06-30 08:00:00',//更新时间
      "param2": "梁俊杰",//更新人
      "param3": "九洲普惠",//品牌
      "param4": "4-72-3.2A*2.2KW",//设备型号
      "param5": "粤协",//供应商
      "param6": "1年"//已投用/使用寿命
    },
    {
      "param1": '2024-06-30 08:00:00',//更新时间
      "param2": "梁俊杰",//更新人
      "param3": "九洲普惠",//品牌
      "param4": "4-72-2.8A*1.5KW",//设备型号
      "param5": "粤协",//供应商
      "param6": "1年"//已投用/使用寿命
    },
    {
      "param1": '2024-06-30 08:00:00',//更新时间
      "param2": "梁俊杰",//更新人
      "param3": "九洲普惠",//品牌
      "param4": "4-72-3.2A*1.1KW",//设备型号
      "param5": "粤协",//供应商
      "param6": "1年"//已投用/使用寿命
    },
    {
      "param1": '2024-06-30 08:00:00',//更新时间
      "param2": "梁俊杰",//更新人
      "param3": "九洲普惠",//品牌
      "param4": "4-72-3.6A*3KW",//设备型号
      "param5": "粤协",//供应商
      "param6": "1年"//已投用/使用寿命
    },
    {
      "param1": '2024-06-30 08:00:00',//更新时间
      "param2": "梁俊杰",//更新人
      "param3": "九洲普惠",//品牌
      "param4": "4-72-4A*5.5KW",//设备型号
      "param5": "粤协",//供应商
      "param6": "1年"//已投用/使用寿命
    },
  ],
  [
    {
      "param1": '2024-07-18 08:18:33',//报警时间
      "param2": "一般",//紧急程度
      "param3": "在线",//状态
      "param4": "误报",//报警判断
    },
    {
      "param1": '2024-07-28 08:18:18',//报警时间
      "param2": "严重",//紧急程度
      "param3": "离线",//状态
      "param4": "属实",//报警判断
    },
    {
      "param1": '2024-07-29 08:38:18',//报警时间
      "param2": "一般",//紧急程度
      "param3": "离线",//状态
      "param4": "属实",//报警判断
    },
    {
      "param1": '2024-08-15 08:19:30',//报警时间
      "param2": "一般",//紧急程度
      "param3": "离线",//状态
      "param4": "属实",//报警判断
    },
    {
      "param1": '2024-09-11 13:21:00',//报警时间
      "param2": "一般",//紧急程度
      "param3": "离线",//状态
      "param4": "属实",//报警判断
    },
    {
      "param1": '2024-09-12 18:18:00',//报警时间
      "param2": "一般",//紧急程度
      "param3": "离线",//状态
      "param4": "属实",//报警判断
    },

  ],
  [
    {
      "param1": '2024-07-18 08:18:33',//离线开始时间
    "param2": '2024-07-18 10:18:33',//离线结束时间
"param3": "2h",//离线时长
},
{
  "param1": '2024-08-28 08:18:33',//离线开始时间
  "param2": '2024-08-28 10:18:33',//离线结束时间
  "param3": "2h",//离线时长
},
{
  "param1": '2024-09-11 08:18:33',//离线开始时间
  "param2": '2024-09-11 10:18:33',//离线结束时间
  "param3": "2h",//离线时长
},
{
  "param1": '2024-09-15 08:18:33',//离线开始时间
  "param2": '2024-09-15 10:18:33',//离线结束时间
  "param3": "2h",//离线时长
},
{
  "param1": '2024-09-17 08:18:33',//离线开始时间
  "param2": '2024--09-17 10:18:33',//离线结束时间
  "param3": "2h",//离线时长
},
{
  "param1": '2024-09-18 08:18:33',//离线开始时间
  "param2": '2024-09-18 10:18:33',//离线结束时间
  "param3": "2h",//离线时长
},
],
]

function getSearchData() {
}

// 重置
function resetSearch() {
  getEvaluationList();
}

function queryWeek() {
}

function queryMonth() {
}

function navigateToDetailPage() {
  router.push('/structureSafety/safetyClassificationDetail');
}

function changeTableSort() {
}

function currentChange(val: paginationObject) {
  state.queryParams.currPage = val.page;
  state.queryParams.pageSize = val.limit;
  getEvaluationList();
}

function getEvaluationList() {
}

function assetTypeChange(e){
  console.log('assetTypeChange', assetType)

}
</script>

<template>
  <div class="app-container">
    <MyCard title="设备档案" isAddBackIcon>
      <div class="content-container">
        <div class="left">
          <div class="leftTop">
            <div>
              <div>设备名称</div>
              <div>管理单元</div>
            </div>
            <div>
              <div>K1266+200 TVJ</div>
              <div>主线嘉浏段下行</div>
            </div>
            <el-image class="deviceImg"
                      :src="deviceImgSrc"
                      :preview-src-list="deviceSrcList"
                      :initial-index="4"
                      fit="cover"
            />
          </div>
          <div class="leftBottom">
            <pie-chart :id="'deviceState'" :height="'100%'" :width="'100%'" :options="totalDeviceOptions"></pie-chart>

          </div>
        </div>
        <div class="right">
          <div style="display: flex; ">
            <el-radio-group v-model="searchTime" style="margin-bottom: 20px;margin-right: 10px;">
              <el-radio-button :value="1">按年</el-radio-button>
              <el-radio-button :value="2">按月</el-radio-button>
              <el-radio-button :value="3">按日</el-radio-button>
            </el-radio-group>
            <el-date-picker type="daterange" start-placeholder="开始时间" end-placeholder="结束时间"
                            :size="'default'"></el-date-picker>

          </div>
          <el-radio-group v-model="assetType" style="margin-bottom: 20px;margin-right: 10px;" @change="assetTypeChange">
            <el-radio-button :value="1">图纸</el-radio-button>
            <el-radio-button :value="2">养护计划</el-radio-button>
            <el-radio-button :value="3">维养作业</el-radio-button>
            <el-radio-button :value="4">巡检记录</el-radio-button>
            <el-radio-button :value="5">缺陷记录</el-radio-button>
            <el-radio-button :value="6">更新记录</el-radio-button>
            <el-radio-button :value="7">报警记录</el-radio-button>
            <el-radio-button :value="8">离线记录</el-radio-button>
          </el-radio-group>
          <div>
            <search-bar v-model="queryParams.params" :list="searchConfig[assetType-1]" @search="getSearchData" @reset="resetSearch"></search-bar>
            <table-list highlight-current-row :columns="assetTypeColumnsArr[assetType-1]" :data="assetTypeData[assetType-1]" :loading="loading" @sort-change="changeTableSort" :tooltip-effect="'light'" stripe/>
            <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="pageSizes" @pagination="currentChange"></Pagination>
          </div>
        </div>
      </div>
    </MyCard>
  </div>
</template>

<style scoped lang="scss">
.app-container {
  .content-container {
    display: flex;
    width: 100%;
    height: calc(100% - 50px);
    overflow-y: auto;
    &::-webkit-scrollbar {
      display: none;
    }

    .left {
      width: 499px;
      flex-shrink: 0;

      .leftTop {
        height: 375px;
        font-size: 12px;
        // 前两个元素
        > div:nth-child(-n+2) {
          display: flex;
          justify-content: space-around;
          height: 30px;

          > div {
            flex: 1;
            display: flex;
            align-items: center
          }
        }

        > div:nth-child(1) {
          color: #8c8c8c;
        }

        .deviceImg {
          width: 100%;
          height: calc(100% - 60px)
        }
      }

      .leftBottom {
        height: 375px;
      }
    }

    .right {
      //flex: 1;
      width: calc(100% - 499px) !important;
      :deep(.el-input__wrapper){
        flex-grow: 0;
      }
    }

    :deep(.searchBarItem) {
      border: none;
    }
  }

}

</style>
