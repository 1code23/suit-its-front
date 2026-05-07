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

// 定义options计算函数，以便在数据变化时重新生成
const generateOptions = (percentage: number, type: string) => {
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
      center: [
        "50%",
        "60%"
      ],
      radius: "75"
    },
    series: [
      {
        type: "bar",
        data: [
          {
            value: percentage,
            itemStyle: {
              color: {
                "type": "linear",
                "x": 0,
                "y": 0,
                "x2": 1,
                "y2": 0,
                "colorStops": [
                  {
                    "offset": 0,
                    "color": type == 'default' ? '#06427A' : (type == 'orange' ? '#976E23' : '#016F46')
                  },
                  {
                    "offset": 0.3,
                    "color": type == 'default' ? '#0483B3' : (type == 'orange' ? '#AA7E21' : '#009B45')
                  },
                  {
                    "offset": 0.5,
                    "color": type == 'default' ? '#02B1DC' : (type == 'orange' ? '#FFCA1C' : '#2CF182')
                  },
                  {
                    "offset": 1,
                    "color": type == 'default' ? '#08D7FD' : (type == 'orange' ? '#FFC91B' : '#46F391')
                  }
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
        tooltip: {
          show: false
        },
        data: [
          {
            value: 100,
            itemStyle: {
              color: type == 'default' ? '#0055A3' : (type == 'orange' ? '#2D2628' : '#003034')
            }
          }
        ],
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
          borderColor: type == 'default' ? '#1CEDFF' : (type == 'orange' ? '#FFCA1C' : '#2CF282')
        },
        data: [
          {
            value: percentage,
            symbolOffset: [
              0,
              0
            ]
          }
        ]
      }
    ],
    animationDuration: 1000
  } as EChartsOption;
}
const options = ref(generateOptions(props.itemCon?.percentage || 0, props.type));
const initEcharts = ()=>{
  chart.value = markRaw(init(refEcharts.value as HTMLDivElement));
  chart.value.setOption(options.value)
}
const updateChart = () => {
  if (chart.value) {
    // 生成新的选项并更新图表
    const newOptions = generateOptions(props.itemCon?.percentage || 0, props.type);
    chart.value.setOption(newOptions);
  }
}
onMounted(()=>{
  initEcharts()
})
watch([() => props.itemCon?.percentage, () => props.type], () => {
  nextTick(() => {
    updateChart();
  });
}, {
  immediate: false, // 已经在onMounted中初始化，不需要立即执行
})
// 处理组件卸载，释放资源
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
    width: 100px;
    height:84px;
    text-align: center;
    margin-top: 6px;
    &.default{
        background: url('@/assets/images/intelHighway/evaluation/defautCon.png') no-repeat center;
        .semicircle{
            background: url('@/assets/images/intelHighway/evaluation/semicircleDefault.png') no-repeat center;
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
            background: url('@/assets/images/intelHighway/evaluation/textDefault.png') no-repeat center;
        }
    }
    &.orange{
        background: url('@/assets/images/intelHighway/evaluation/orangeCon.png') no-repeat center;
        .semicircle{
            background: url('@/assets/images/intelHighway/evaluation/semicircleOrange.png') no-repeat center;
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
            background: url('@/assets/images/intelHighway/evaluation/textOrange.png') no-repeat center;
        }
    }
    &.green{
        background: url('@/assets/images/intelHighway/evaluation/greenCon.png') no-repeat center;
        .semicircle{
            background: url('@/assets/images/intelHighway/evaluation/semicircleGreen.png') no-repeat center;
        }
        .semicircle{
            .text{
                background: linear-gradient(to bottom,#FFFFFF , #007C2C);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
            }
        }
        .text-bottom{
            color: #0BCB69;
            background: url('@/assets/images/intelHighway/evaluation/textGreen.png') no-repeat center;
        }
    }
    .echarts-container{
        margin: auto;
        width: 84px;
        height: 84px;
    }
    .semicircle{
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        bottom: 30px;
        // width: 66px;
        width:100%;
        height: 30px;
        
        background-size: 100% 100%;
        .text{
            font-family: PangMenZhengDao, PangMenZhengDao;
            font-weight: 400;
            font-size: 14px;
            line-height: 40px;
            text-shadow: 0px 1px 4px rgba(27,202,255,0.3);
            text-align: center;
            font-style: normal;
            text-transform: none;
        }
    }
    .text-bottom{
        width: 100%;
        height: 19px;
        line-height: 19px;
        font-family: PingFang SC, PingFang SC;
        font-weight: 400;
        font-size: 12px;
        text-align: center;
        font-style: normal;
        text-transform: none;
        position: absolute;
        bottom: 5px;
        
    }
}
</style>