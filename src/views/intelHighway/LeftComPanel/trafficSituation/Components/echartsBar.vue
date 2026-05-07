<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-05-21 17:24:42
 * @Description: 
 * @FilePath: \suit-its-front\src\views\intelHighway\LeftComPanel\trafficSituation\Components\echartsBar.vue
 * @LastEditTime: 2025-05-21 17:53:09
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<template>
  <div class="echarts-bar-traffic-situation">
    <img class='arrowImg' src='@/assets/images/intelHighway/leftComPanel/trafficSituation/rightArrow.png'/>
    <div class="rightText">{{rightText}}</div>
    <div :id='id' class="echarts-com" v-if="xData.length>0"></div>
    <div v-else><LineNoData height='180px'></LineNoData></div>
  </div>
</template>

<script lang='ts' setup>
import LineNoData from '@/components/LineNoData/index.vue'
import { EChartsOption, init } from 'echarts';
const props = defineProps({
  id:{
    type:String,
    default:''
  },
  title:{
    type:String,
    default:''
  },
  rightText:{
    type:String,
    default:''
  },
  bgColor:{
    type:String,
    default:'#00E1FF'
  },
  xData:{
    type:Array,
    default:()=>[]
  },
  dataList:{
    type:Array,
    default:()=>[]
  },
  options:{
    type:Object,
    default:()=>{}
  }
})
const chart = ref()
const options = computed(()=>{
  return {
    tooltip:{},
    grid: {
      top:'20%',
      bottom:'20%',
      left:'14%',
      right:'2%',
    },
    title: {
      text: props.title,
      left: "40px",
      textStyle: {
        color: "#ffffff",
        fontSize: 14,
        fontWeight: "normal"
      }
    },
    // graphic: props.dataList.length === 0 ? {
    //   type: 'text',
    //   left: 'center',
    //   top: 'middle',
    //   style: {
    //     text: '暂无数据',
    //     fill: '#909399',
    //     fontSize: 16,
    //     fontWeight: 'normal'
    //   }
    // } : undefined,
    xAxis: {
      axisTick: {
        show: false
      },
      // data: [
      //   "00:00",
      //   "04:00",
      //   "08:00",
      //   "12:00",
      //   "16:00",
      //   "20:00",
      //   "34:00"
      // ],
      data: props.xData,
      splitLine: {
        show: true,
        lineStyle: {
          color:'#154D81',
          type: "dashed",
          width: 0.5
        }
      },
      axisLabel: {
        textStyle: {
          color: "#93B8E2"
        }
      }
    },
    yAxis: {
      // max: 100,
      axisLabel: {
        textStyle: {
          color: "#93B8E2",
          fontSize: 14,
          fontFamily: "Alibaba-PuHuiTi-R"
        }
      },
      splitLine: {
        show: true,
        lineStyle: {
          color:'#154D81',
          type: "dashed",
          width: 0.5
        }
      }
    },
    series: [
      {
        // data: [
        //   300,
        //   450,
        //   600,
        //   820,
        //   450,
        //   620,
        //   300
        // ],
        data:props.dataList,
        name: props.title,
        symbol: "rect",
        type: "pictorialBar",
        symbolSize: [
          24,
          10
        ],
        symbolRepeat: true,
        itemStyle: {
          // color: "#00E1FF",
          color:props.bgColor,
          borderWidth: 2
        },
        // 空数据时显示提示线
        // markLine: props.dataList.length === 0 ? {
        //   silent: true,
        //   symbol: 'none',
        //   lineStyle: {
        //     color: '#eee',
        //     type: 'dashed'
        //   },
        //   data: [
        //     { yAxis: 50 }
        //   ],
        //   label: {
        //     show: false
        //   }
        // } : undefined,
        z: 5
      },
    ],
    ...props.options
  }
})
const initEcharts = ()=>{
  if (!chart.value && document.querySelector(`#${props.id}`)) {
    chart.value = markRaw(init(document.querySelector(`#${props.id}`) as HTMLDivElement));
  }
  chart.value?.setOption(options.value)
  // chart.value = markRaw(init(document.querySelector(`#${props.id}`) as HTMLDivElement));
  // chart.value.setOption(options.value)
}
onMounted(()=>{
  if (props.xData.length > 0) {
    initEcharts()
  }
  window.addEventListener('resize', () => chart.value && chart.value.resize())
})
watch(options,()=>{
  if(chart.value){
    chart.value.setOption(options.value)
  }
})
watch(
  () => props.xData,
  (val) => {
    if (val && val.length > 0) {
      nextTick(() => {
        initEcharts()
      })
    }
  },
  { immediate: true }
)
</script>

<style lang='scss' scoped>
.echarts-bar-traffic-situation{
  width: 100%;
  height: 200px;
  position: relative;
  .arrowImg{
    position: absolute;
    top: -5px;
    left: 10px;
  }
  .rightText{
    position: absolute;
    top: 10px;
    right: 10px;
    font-size: 14px;

    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 12px;
    color: #87B4EC;
    text-align: left;
    font-style: normal;
    text-transform: none;

  }
  .echarts-com{
    width: 100%;
    height: 100%;

  }
}
</style>