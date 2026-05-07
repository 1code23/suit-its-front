<template>
    <MyCard class="app-container holiday-outer-container">
        <div class="holiday-container customScroll">
            <div class="detail-header">
                <div class="titleSpan">
                    <span>重大节假日保障决策</span>
                </div>
                <div>
                    <search-bar v-model="queryParams.params" :list="searchConfig" @search="search" class="indexEvaluationSearch">
                        <template #right></template>
                    </search-bar>
                </div>
            </div>
            <div class="detailTop-container">
                <CardTitle :title="'指标概览'"/>
                <div class="content">
                    <OverView
                        v-for="(item, index) in overViewList"
                        :key="index"
                        :titleBackground="item.titleBackground"
                        :itemBackground="item.itemBackground"
                        :iconClass="item.iconClass"
                        :width="`${100 / overViewList.length}%`"
                        :dataList="item.dataList"
                    />
<!--                  :width="item.width"-->
                </div>

            </div>
            <div class="midTop-container">
                <div class="midTop-left">
                    <div class="midTop-left-top">
                        <CardTitle :title="'交通态势'"/>
                        <div style="width: 200px;height: 30px;margin-top: 5px;">
                            <el-select v-model="clipArea" placeholder="请选择断面">
                                <el-option
                                    v-for="item in areas"
                                    :key="item.value"
                                    :label="item.label"
                                    :value="item.value"
                                ></el-option>
                            </el-select>
                        </div>
                        <div>
                            <pie-chart :id="'trend'" :height="'246px'" :width="'100%'" :options="doubleLineOptions"></pie-chart>
                        </div>
                    </div>
                    <div class="midTop-left-bottom">
                        <CardTitle :title="'车辆类型占比'"/>
                        <div class="content">
                            <RatioChart :ratioDataList="ratioDataList" itemHeight="5vh" :dataList="eventDataList"></RatioChart>
                        </div>
                    </div>
                </div>
                <div class="midTop-right">
                    <CardTitle :title="'拥堵空间分布'"/>
                    <div class="content">
                        <AMap mapId="hMap"></AMap>
                    </div>
                </div>
            </div>
            <div class="midBottom-container">
                <div class="midBottom-left">
                    <CardTitle :title="'交通管控时段分布'"/>
                    <div style="width: 200px;height: 30px;margin-top: 5px;">
                        <el-select v-model="clipArea" placeholder="请选择交通管控原因">
                            <el-option
                                v-for="item in areas"
                                :key="item.value"
                                :label="item.label"
                                :value="item.value"
                            ></el-option>
                        </el-select>
                    </div>
                    <div class="content">
                        <pie-chart :id="'roadDistribute'" :height="'273px'" :width="'100%'" :options="roadDistributeOptions"></pie-chart>
                    </div>
                </div>
                <div class="midBottom-right">
                    <CardTitle :title="'排障时段分布'"/>
                    <div style="width: 200px;height: 30px;margin-top: 5px;">
                        <el-select v-model="clipArea" placeholder="请选择排障原因">
                            <el-option
                                v-for="item in areas"
                                :key="item.value"
                                :label="item.label"
                                :value="item.value"
                            ></el-option>
                        </el-select>
                    </div>
                    <div class="content">
                        <pie-chart :id="'roadObstacle'" :height="'273px'" :width="'100%'" :options="obstacleOptions"></pie-chart>
                    </div>
                </div>

            </div>
            <div class="detailBottom-container">
                <div class="detailBottom-left">
                    <CardTitle :title="'事故空间分布'"/>
                    <div style="width: 200px;height: 30px;margin-top: 5px;">
                            <el-select v-model="clipArea" placeholder="请选择事故类型">
                                <el-option
                                    v-for="item in areas"
                                    :key="item.value"
                                    :label="item.label"
                                    :value="item.value"
                                ></el-option>
                            </el-select>
                        </div>
                    <div class="content">
                        <AMap mapId="lMap" @clickHandle="mapClickHandle"></AMap>
                    </div>
                </div>
                <div class="detailBottom-right">
                    <div class="midTop-left-top">
                        <CardTitle :title="'事故时段分布'"/>
                        <div style="width: 200px;height: 30px;margin-top: 5px;">
                            <el-select v-model="clipArea" placeholder="请选择事故类型">
                                <el-option
                                    v-for="item in areas"
                                    :key="item.value"
                                    :label="item.label"
                                    :value="item.value"
                                ></el-option>
                            </el-select>
                        </div>
                        <div>
                            <pie-chart :id="'traffic'" :height="'246px'" :width="'100%'" :options="trafficOptions"></pie-chart>
                        </div>
                    </div>
                    <div class="midTop-left-bottom">
                        <CardTitle :title="'事故类型占比'"/>
                        <div class="content">
                            <RatioChart id="trafficRatio" :ratioDataList="trafficRatioDataList" itemHeight="5vh" :dataList="trafficDataList"></RatioChart>
                        </div>
                    </div>
                </div>
            </div>
      </div>
      </MyCard>
    </template>
<script setup lang="ts">
import { FormConfig } from '@/types';
import { reactive, ref, toRefs } from 'vue';
import { init, EChartsOption, graphic } from 'echarts';
import PieChart from "@/views/dashboard/components/Chart/PieChart.vue";

let drawerVisible = ref<boolean>(false);

let overViewList = [
    {
      title: '规模',
      titleBackground: '#82A1FF',
      itemBackground: ['#dff7ff', '#d4deff'],
      iconClass: 'icon-a-lujing20377',
      width: '11vw',
      dataList: [
        {name: '日平均流量', value: 10000,unit: '辆', ratioList: [{name: '较非节假日', value: +20}]},
      ]
    },
    {
      title: '效率',
      titleBackground: '#82A1FF',
      itemBackground: ['#dff7ff', '#d4deff'],
      iconClass: 'icon-a-lujing20377',
      width: '11vw',
      dataList: [
        {name: '高峰流量', value: 1000, unit: '辆',ratioList: [{name: '较非节假日', value: +20}]},
      ]
    },
    {
      title: '经济',
      titleBackground: '#4F9BFF',
      itemBackground: ['#dff7ff', '#d4deff'],
      iconClass: 'icon-a-lujing20377',
      width: '11vw',
      dataList: [
        {name: '日平均事故', value: 10, unit: '起',ratioList: [{name: '较非节假日', value: +20}]},
      ]
    },
    {
      title: '安全',
      titleBackground: '#4F9BFF',
      itemBackground: ['#dff7ff', '#d4deff'],
      iconClass: 'icon-a-lujing20377',
      width: '11vw',
      dataList: [
        {name: '日平均排障数据', value: 15, unit: '次',ratioList: [{name: '较非节假日', value: +20}]},
      ]
    },
    {
      title: '交通影响',
      titleBackground: '#4F9BFF',
      itemBackground: ['#dff7ff', '#d4deff'],
      iconClass: 'icon-a-lujing20377',
      width: '11vw',
      dataList: [
      {name: '日平均交通管控发布次数', value: 13, unit: '次', ratioList: [{name: '较非节假日', value: +20}]},
    ]
    },
    {
      title: '交通影响',
      titleBackground: '#4F9BFF',
      itemBackground: ['#dff7ff', '#d4deff'],
      iconClass: 'icon-a-lujing20377',
      width: '11vw',
      dataList: [
      {name: '日均拥堵时长', value: 200, unit: 'min', ratioList: [{name: '较非节假日', value: +20}]},
    ]
    },
    {
      title: '交通影响',
      titleBackground: '#4F9BFF',
      itemBackground: ['#dff7ff', '#d4deff'],
      iconClass: 'icon-a-lujing20377',
      width: '11vw',
      dataList: [
      {name: '最大拥堵长度', value: 200, unit: 'm', ratioList: [{name: '较非节假日', value: +20}]},
    ]
    }
]
const ratioDataList = [
      {
      title: '大货车',
      titleIcon: 'icon-a-zu26764',
      name: '车辆数量',
      value: 95,
      unit: '辆',
      ratioL: [{name: '占比', value: 20}],
      ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
    },
    {
      title: '危化品车',
      titleIcon: 'icon-a-zu26765',
      name: '车辆数量',
      value: 95,
      unit: '辆',
      ratioL: [{name: '占比', value: 20}],
      ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
    },
    {
      title: '大客车',
      titleIcon: 'icon-a-lujing20376',
      name: '车辆数量',
      value: 95,
      unit: '辆',
      ratioL: [{name: '占比', value: 20}],
      ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
    },
    {
      title: '小客车',
      titleIcon: 'icon-a-lujing20377',
      name: '车辆数量',
      value: 95,
      unit: '辆',
      ratioL: [{name: '占比', value: 20}],
      ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
    },
    {
      title: '专项作业车',
      titleIcon: 'icon-a-zu26766',
      name: '百万车公里事件数',
      value: 95,
      unit: '辆',
      ratioL: [{name: '占比', value: 20}],
      ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
    }
  ]as any[];
const trafficRatioDataList =  [
      {
      title: '车辆抛锚',
      titleIcon: 'icon-a-zu26656',
      name: '百万车公里事件数',
      value: 95,
      unit: '起',
      ratioL: [{name: '占比', value: 20}],
      ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
    },
    {
      title: '车辆事故',
      titleIcon: 'icon-a-lujing20368',
      name: '百万车公里事件数',
      value: 95,
      unit: '起',
      ratioL: [{name: '占比', value: 20}],
      ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
    },
    {
      title: '施工作业',
      titleIcon: 'icon-a-lujing20357',
      name: '百万车公里事件数',
      value: 95,
      unit: '起',
      ratioL: [{name: '占比', value: 20}],
      ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
    },
    {
      title: '交通管制',
      titleIcon: 'icon-a-lujing20370',
      name: '百万车公里事件数',
      value: 95,
      unit: '起',
      ratioL: [{name: '占比', value: 20}],
      ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
    },
    {
      title: '恶劣天气',
      titleIcon: 'icon-a-lujing20358',
      name: '百万车公里事件数',
      value: 95,
      unit: '起',
      ratioL: [{name: '占比', value: 20}],
      ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
    }
  ]as any[];
  const roadDistributeOptions = ref<any>({
    // grid: {
	// left: '2%',
    // right: '2%',
    // top:'8%',
	// bottom: '8%',
	// containLabel: true
	// },
  grid: {containLabel: true, top: 40, right: 40, bottom: 15, left: 10},
  legend: [
    {
      show: true,
      data: ['节假日', '非节假日'],
      textStyle: {fontSize: 12, color: '#262626'},
      left: 'center',
      bottom: '0'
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
    // formatter: function (params) {
    //   let content = `<div style='font-size: 12px;color: #262626;'>路段：${params[0].name}</div>`
    //   if (Array.isArray(params)) {
    //     for (let i = 0; i < params.length; i++) {
    //       content += `
    //                 <div style='font-size: 12px;color: #262626;'>${params[i].seriesName}：${params[i].value}</div>
    //             `
    //     }
    //   }
    //   return content
    // },
  },
  xAxis: {
    type: "category",
    data : ['00:00-01:00','01:00-02:00','02:00-03:00','03:00-04:00','04:00-05:00','05:00-06:00','06:00-07:00','07:00-08:00','08:00-09:00','09:00-10:00','10:00-11:00','11:00-12:00','12:00-13:00','13:00-14:00','14:00-15:00','15:00-16:00','16:00-17:00','17:00-18:00','18:00-19:00','19:00-20:00','20:00-21:00','21:00-22:00','22:00-23:00','23:00-24:00'],
    // data: ['00:00','01:00','02:00','03:00','04:00','05:00','06:00','07:00','08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00','20:00','21:00','22:00','23:00'],
    axisLine: {
      show: true,
      lineStyle: {color: "#262626", type: "solid"}
    },
    axisTick: {
      show: false
    },
    axisLabel: {
      rotate: -45,
      interval: 0,
      show: true,
      fontSize: 12,
      color: "#262626",
    }
  },
  yAxis: [
    {
      axisLine: {show: false},
      axisTick: {show: false},
      name: '管控总数',
      nameTextStyle: {
        color: "#262626",
        fontSize: 12,
        align: "center",
        padding: [0, 0, 0, 20],
      },
      axisLabel: {
        show: true,
        fontSize: 12,
        color: "#262626",
      },
      splitLine: {show: true},
      minInterval: 1
    }
  ],
  series: [
    {
      name: '节假日',
      type: "bar",
      barWidth: "15%",
      itemStyle: {
        color: "#1890ff",
        borderRadius: 10
      },
      data: [7, 6.9, 9.5, 14.5, 18.5, 21.5, 25.2, 26.5, 23.3, 18.3, 13.9, 9.6, 7, 6.5, 9.5, 14.5, 18.2, 21.5, 25.3, 26.3, 23.9, 21.6,21.5, 25]
    },
    {
      name: '非节假日',
      type: "bar",
      barWidth: "15%",
      itemStyle: {
        color: "rgb(32,165,36)",
        borderRadius: 10
      },
      data: [3.9, 4.2, 5.7, 8.5, 11.9, 15, 17,16.6, 14.2, 10.3, 6.6, 4.8, 3.9,4.2,5.7,8.5,11.9,15.2,17,16.6, 14.2,15.2,15.2,17]
    }
  ]
})
const originOptions = JSON.stringify(roadDistributeOptions.value)
const obstacleOptions = ref()
obstacleOptions.value = JSON.parse(originOptions)
obstacleOptions.value.xAxis.axisLabel.rotate = -45
obstacleOptions.value.grid.bottom = 20

const trafficOptions = ref()
trafficOptions.value = JSON.parse(originOptions)
trafficOptions.value.legend[0].show = false
trafficOptions.value.yAxis[0].name = '事故总数'
trafficOptions.value.xAxis.data =
['06:00-07:00','07:00-08:00','08:00-09:00','09:00-10:00','10:00-11:00','11:00-12:00','12:00-13:00','13:00-14:00','14:00-15:00','15:00-16:00','16:00-17:00','17:00-18:00','18:00-19:00','19:00-20:00','20:00-21:00','21:00-22:00'],

trafficOptions.value.series = {
//   name: '节假日',
  type: "bar",
  barWidth: "15%",
  itemStyle: {
    color: "#1890ff",
    borderRadius: 10
  },
  data: [496, 61,61, 493, 517, 1071, 571, 989, 496, 61,61, 493, 517, 1071, 571, 989]
  // data: [493, 517, 1071, 571, 989, 496, 61,61, 493, 517, 1071, 571, 989, 496, 61,61, 493, 517, 1071, 571, 989, 496, 61]
}


const state = reactive({
searchConfig: [
    {
      labelWidth: 80,
      label: '节假日类型',
      tag: 's-select',
      prop: 'holidayType',

      placeholder: '请选择类型',
      options:[
        {label: '元旦', value: '元旦'},
        {label: '春节', value: '春节'},
        {label: '清明节', value: '清明节'},
        {label: '劳动节', value: '劳动节'},
        {label: '端午节', value: '端午节'},
        {label: '中秋节', value: '中秋节'},
        {label: '国庆节', value: '国庆节'},
      ],
    },
    {
      labelWidth: 65,
      label: '计算时间',
      tag: 'el-date-picker',
      prop: 'year',
      placeholder: '请选择年份',
      valueFormat: 'YYYY',
      type: 'year'
    }
] as FormConfig,
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {},
    sortRule: ''
  } as any,
  doubleLineOptions: {
    backgroundColor:'transparent',
	grid: {
	left: '2%',
    right: '5.5%',
    top:'8%',
	bottom: '20%',
	containLabel: true
	},
	tooltip : {
		show: true,
		// trigger: 'item'
    trigger: "axis",
    axisPointer: {
      lineStyle: {
        type: 'dashed',
        color: '#1890ff'
      }
    },
	},
	legend: {
		show:true,
		left:'center',
		bottom:'18',
		icon: 'stack',
		itemWidth:20,
		itemHeight:5,
		textStyle:{
			color:'#262626'
		},
		data:['速度','流量']
	},
    xAxis : [
        {
        type : 'category',
        boundaryGap : false,
        axisLabel:{
        color: '#262626',
        rotate: -45,
        interval: 0
        },
        axisLine:{
        show:true,
        lineStyle:{
        color:'#262626'
        }
    	},
    	axisTick:{
            show:true,
        },
            splitLine:{
            	show:false
            },
            data: ['00:00','01:00','02:00','03:00','04:00','05:00','06:00','07:00','08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00','20:00','21:00','22:00','23:00'],
        }
    ],
	    yAxis : [
			{
				type : 'value',
				name : '',
				min:0,
				// max:1000,
				axisLabel : {
					formatter: '{value}',
					textStyle:{
						color:'#262626'
					}
				},
				axisLine:{
				    show: false,
					lineStyle:{
						color:'#262626'
					}
				},
				axisTick:{
	            	show:false,
	            },
				splitLine:{
					show:true,
					lineStyle:{
						color:'#D9D9D9'
					}
				}
			}
		],
		series : [
			{
				name:'速度',
				type:'line',
				stack: '总量',
				symbol:'circle',
				symbolSize: 6,
	            itemStyle: {
			        normal: {
						color:'#1890FF',
			            lineStyle: {
							color: "#1890FF",
							width:1
			            },
			            areaStyle: {
							color: new graphic.LinearGradient(0, 1, 0, 0, [{
								offset: 0.8,
								color: 'rgba(0, 144, 255, 0.4)'
							}, {
								offset: 0,
								color: 'rgba(0, 144, 255, 0)'
							}]),
							shadowColor: 'rgba(0, 0, 0, 0.1)',
                            shadowBlur: 10
			            }
			        }
				},
				markPoint:{
					itemStyle:{
						normal:{
							color:'red'
						}
					}
				},
				data:[7, 6.9, 9.5, 14.5, 18.5, 21.5, 25.2, 26.5, 23.3, 18.3, 13.9, 9.6, 7, 6.5, 9.5, 14.5, 18.2, 21.5, 25.3, 26.3, 23.9, 21.6,21.5, 25]
			},
			{
				name:'流量',
				type:'line',
				stack: '总量',
				symbol:'circle',
				symbolSize: 6,

	            itemStyle: {
			        normal: {
			            color:'rgb(32,165,36)',
			            lineStyle: {
							color: "rgb(32,165,36)",
							width:1
			            },
			            areaStyle: {
							color: new graphic.LinearGradient(0, 1, 0, 0, [{
								offset: 0.8,
								color: 'rgba(32,165,36,0.46)'
							}, {
								offset: 0,
								color: 'rgba(32,165,36,0)'
							}]),
			            }
			        }
				},
				data:[3.9, 4.2, 5.7, 8.5, 11.9, 15, 17,16.6, 14.2, 10.3, 6.6, 4.8, 3.9,4.2,5.7,8.5,11.9,15.2,17,16.6, 14.2,15.2,15.2,17]
			}
		]
	},
    clipArea: '',
    areas: [] as any
})

const {
queryParams,
searchConfig,
doubleLineOptions,
clipArea,
areas
} = toRefs(state)
function mapClickHandle() {
    drawerVisible.value = true;
  }
const eventDataList = ratioDataList.map(item => {
    return {
      name: item.title,
      value: item.value
    }
  })
const trafficDataList = trafficRatioDataList.map(item => {
    return {
      name: item.title,
      value: item.value
    }
  })
function search() {}
</script>

<style scoped lang="scss">
:deep(.indexEvaluationSearch) {
    .btn span:before {
      background: none!important;
      display: none;
      position: absolute;
      top: 0;
      left: 0;
      width: 0;
      height: 0;
    }
    .searchBarItem {
      display: flex;
      align-items: center;
      &:nth-child(2) {
        margin-left:10px;
      }
    }
    .searchBarItem label {
      font-weight: 400;
      font-size: 14px;
      line-height: 17px;
      font-family: Microsoft YaHei, Microsoft YaHei-Regular;
      color: #262626;
    }
  }
.holiday-outer-container{
  :deep(.el-card__body) {
    background-color: #EDF0F5;
    padding: 0!important;
  }
}
.holiday-container {
  height: 100%;
  box-sizing: border-box;
  overflow-y: scroll;
  .detail-header, .detailTop-container, .midTop-container, .midBottom-container,.detailBottom-container {
    :deep(.el-card__body) {
        background-color: #fff;
    }
    :deep(.mxCard) {
        height: 100% !important;
    }

  }
  .detail-header {
      height: 53px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 14px;
      padding:0 20px;
      margin-bottom: 20px;
      background-color: #fff;
      .titleSpan {
        font-weight: 700;
        color: #262626;
        padding-left: 8px;
        cursor: pointer;
      }
    }
  .detailTop-container {
    background-color: #fff;
  }
  .detailTop-container {
    height: 163px;
    margin-bottom: 20px;
    padding: 16px 20px;
    box-sizing: border-box;
    .content {
        margin-top: 20px;
        width: 100%;
        height: 82px;
        display: flex;
        justify-content: space-between;
    }
  }
  .midTop-container {
    height: 728px;
    display: flex;
    flex-direction: row;
    .midTop-left {
        width: 560px;
        height: 100%;
        margin-right: 20px;
        .midTop-left-top {
            width: 100%;
            height: 305px;
            margin-bottom: 20px;
            padding: 16px 20px;
            box-sizing: border-box;
            background-color: #fff;
        }
        .midTop-left-bottom {
            width: 100%;
            height: 403px;
            padding: 16px 20px;
            box-sizing: border-box;
            background-color: #fff;
            .content {
                height: 304px;
                position: relative;
                margin-top: 10px;
            }
        }
    }
    .midTop-right {
        flex: 1;
        height: 100%;
        background-color: #fff;
        padding: 16px 20px;
        box-sizing: border-box;
        .content {
            width: 100%;
            height: 656px;
            margin-top: 16px;
            position: relative;
        }
    }


  }
  .midBottom-container{
    width: 100%;
    height: 369px;
    display: flex;
    flex-direction: row;
    margin-top: 20px;
    .midBottom-left {
        width: 560px;
        height: 100%;
        margin-right: 20px;
        background-color: #fff;
        padding: 16px 20px;
        .content{
          height:316px;
        }
    }
    .midBottom-right {
        flex: 1;
        height: 100%;
        background-color: #fff;
        padding: 16px 20px;
        .content{
          height:316px;
        }
    }

  }
  .detailBottom-container{
    height: 728px;
    display: flex;
    flex-direction: row;
    margin-top: 20px;
    .detailBottom-right {
        flex: 1;
        height: 100%;
        .midTop-left-top {
            width: 100%;
            height: 305px;
            margin-bottom: 20px;
            padding: 16px 20px;
            box-sizing: border-box;
            background-color: #fff;
        }
        .midTop-left-bottom {
            width: 100%;
            height: 403px;
            padding: 16px 20px;
            box-sizing: border-box;
            background-color: #fff;
            .content {
                height: 322px;
                position: relative;
                margin-top: 5px;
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
    }
    .detailBottom-left {
        width: 1072px;
        height: 100%;
        background-color: #fff;
        padding: 16px 20px;
        box-sizing: border-box;
        margin-right: 20px;
        .content {
            width: 1032px;
            height: 618px;
            margin-top: 16px;
            position: relative;
        }
    }
  }
}
</style>
