<template>
  <div :class="`echarts-pop ${type}`">
    <div class="echarts-container" ref='refEcharts'></div>
    <div class="semicircle">
        <div class="text">
            {{itemCon?.num}}<span>{{itemCon?.unit}}</span>
        </div>
    </div>
    <div class="text-bottom">{{itemCon?.name}}</div>
  </div>
</template>

<script lang="ts" setup>
import { EChartsOption, init } from 'echarts';
const props = defineProps({
    itemCon:{
      type:Object,
      default:()=>{}
    },
    type:{
      type:String,
      default:'default'
    }
})
const refEcharts = ref()
const chart = ref()


// 动态生成options的函数，确保每次数据变化时生成最新配置
const generateOptions = (percentage: number | undefined, type: string) => {
  return {
    angleAxis: {
      show: false,
      max: 200,
      type: "value",
      startAngle: 180,
      splitLine: {
        show: false
      }
    },
    barMaxWidth: 8,
    radiusAxis: {
      show: false,
      type: "category"
    },
    polar: {
      center: ["50%", "70%"],
      radius: "130"
    },
    series: [
      {
        type: "bar",
        data: [
          {
            value: percentage || 0,
            itemStyle: {
              color: {
                type: "linear",
                x: 0,
                y: 0,
                x2: 1,
                y2: 0,
                colorStops: [
                  { offset: 0, color: type === 'default' ? '#06427A' : (type === 'orange' ? '#976E23' : '#016F46') },
                  { offset: 0.3, color: type === 'default' ? '#0483B3' : (type === 'orange' ? '#AA7E21' : '#009B45') },
                  { offset: 0.5, color: type === 'default' ? '#02B1DC' : (type === 'orange' ? '#FFCA1C' : '#2CF182') },
                  { offset: 1, color: type === 'default' ? '#08D7FD' : (type === 'orange' ? '#FFC91B' : '#46F391') }
                ]
              }
            }
          }
        ],
        barGap: "100%",
        coordinateSystem: "polar",
        roundCap: true,
        z: 2
      },
      {
        type: "bar",
        tooltip: { show: false },
        data: [{ value: 100, itemStyle: { color: type === 'default' ? '#0055A3' : (type === 'orange' ? '#2D2628' : '#003034') } }],
        barGap: "-90%",
        coordinateSystem: "polar",
        roundCap: true,
        z: 1
      },
      {
        type: "scatter",
        coordinateSystem: "polar",
        symbol: "circle",
        symbolSize: 10,
        itemStyle: {
          color: '#fff',
          shadowColor: '#fff',
          shadowBlur: 10,
          borderColor: type === 'default' ? '#1CEDFF' : (type === 'orange' ? '#FFCA1C' : '#2CF282')
        },
        data: [{ value: percentage || 0, symbolOffset: [0, 0] }]
      }
    ],
    animationDuration: 1000
  } as EChartsOption;
}

// 初始化ECharts
const initEcharts = () => {
  if (refEcharts.value) {
    chart.value = markRaw(init(refEcharts.value as HTMLDivElement));
    chart.value.setOption(generateOptions(props.itemCon.percentage, props.type));
  }
}

// 更新ECharts图表
const updateChart = () => {
  if (chart.value) {
    chart.value.setOption(generateOptions(props.itemCon.percentage, props.type));
  }
}

onMounted(() => {
  initEcharts();
});

// 监听percentage和type变化，更新图表
watch(
  [
    () => props.itemCon.percentage,
    () => props.type
  ],
  () => {
    updateChart();
  },
  { deep: true }
);

// 组件卸载时释放资源
const onUnmounted = () => {
  if (chart.value) {
    chart.value.dispose();
    chart.value = null;
  }
}
</script>

<style lang="scss" scoped>
.echarts-pop{
    position: relative;
    display: inline-block;
    width: 200px;
    height:114px;
    text-align: center;
    margin-top: 6px;
    &.default{
        background: url('@/assets/images/intelHighway/rightComPanel/effectEvaluation/defautCon.png') no-repeat center;
        .semicircle{
          background: url('@/assets/images/intelHighway/rightComPanel/effectEvaluation/semicircleDefault.png') no-repeat center;
        }
        .semicircle{
          .text{
              background: linear-gradient(to bottom, #FFFFFF, #1BCAFF);
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              background-clip: text;
          }
        }
        .text-bottom{
            color: #97D0FF;
            background: url('@/assets/images/intelHighway/rightComPanel/effectEvaluation/textDefault.png') no-repeat center;
        }
    }
    &.orange{
        background: url('@/assets/images/intelHighway/rightComPanel/effectEvaluation/orangeCon.png') no-repeat center;
        .semicircle{
            background: url('@/assets/images/intelHighway/rightComPanel/effectEvaluation/semicircleOrange.png') no-repeat center;
        }
        .semicircle{
            .text{
                background: linear-gradient(to bottom,#FFFFFF , #FF811D);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
            }
        }
        .text-bottom{
            color: #FFBB97;
            background: url('@/assets/images/intelHighway/rightComPanel/effectEvaluation/textOrange.png') no-repeat center;
        }
    }
 
    .echarts-container{
        margin: auto;
        width: 100%;
        height: 100%;
    }
    .semicircle{
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        bottom: 30px;
    
        width: 114px;
        height:58px;
        
        background-size: 100% 100%;
        .text{
          font-family: PangMenZhengDao, PangMenZhengDao;
          font-weight: 400;
          font-size: 24px;
          line-height: 70px;
          text-shadow: 0px 1px 4px rgba(27,202,255,0.3);
          text-align: center;
          font-style: normal;
          text-transform: none;
          background: linear-gradient(90deg, #FFFFFF 42%, #1BCAFF 89%);
        }
    }
    .text-bottom{
        width: 100%;
        height: 25px;
        line-height: 25px;
        font-family: PingFang SC, PingFang SC;
        font-weight: 400;
        font-size: 12px;
        text-align: center;
        font-style: normal;
        text-transform: none;
        position: absolute;
        bottom: 0px;
        
    }
}
</style>