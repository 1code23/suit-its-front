<!-- 应急后评价 -->
<template>
  <div class="evaluation-pop-wrap">
    <PopBg title="应急后评价">
      <template #right>
        <div class="tab-right">
          <ul>
            <li>行业平均</li>
            <li>当前事件</li>
          </ul>
        </div>
      </template>
      <template #con>
        <div class="evaluation-pop">
          <pie-chart id="radarId" height="100%" width="100%" :options="options"></pie-chart>
        </div>
      </template>
    </PopBg>
  </div>
</template>

<script setup lang="ts">
import PopBg from './popBg/index.vue'
import PieChart from "@/views/dashboard/components/Chart/PieChart.vue";
const options = ref({
  tooltip: {},
  textStyle:{

  },
  radar: {
    // 雷达图的指示器
    indicator: [
      { name: '牵引到达时长', max: 100 },
      { name: '牵引处置时长', max: 100 },
      { name: '事件处置时长', max: 100 },
      { name: '交通恢复时长', max: 100 },
      { name: '拥堵时长', max: 100 },
      { name: '拥堵里程', max: 100 },
    ],
    axisName: {
      color: '#CBEAFF',
      fontSize: 12
    },
    radius: '60%',
    splitNumber: 5,
    shape: 'polygon',
    splitArea: {
      areaStyle: {
        color: ['rgba(0,255,255,0.1)', 'rgba(0,255,255,0.05)']
      }
    },
    axisLine: {
      lineStyle: {
        color: 'rgba(0,255,255,0.3)'
      }
    },
    splitLine: {
      lineStyle: {
        color: 'rgba(0,255,255,0.3)'
      }
    },
    name: {
      color: '#fff',
      fontSize: 16
    }
  },
  series: [
    {
      name: '数据对比',
      type: 'radar',
      symbol: 'circle',
      symbolSize: 8,
      lineStyle: {
        width: 2,
        color: '#00ffe3'
      },
      itemStyle: {
        color: '#00ffe3',
        borderColor: '#fff',
        borderWidth: 2
      },
      areaStyle: {
        color: 'rgba(0,255,255,0.3)'
      },
      data: [
        {
          value: [80, 60, 70, 85, 75, 90],
          name: '本期'
        },
        {
          value: [70, 50, 60, 75, 65, 80],
          name: '同期',
          lineStyle: {
            color: '#ffd700'
          },
          itemStyle: {
            color: '#ffd700',
            borderColor: '#fff',
            borderWidth: 2
          },
          areaStyle: {
            color: 'rgba(255,215,0,0.2)'
          }
        }
      ]
    }
  ]
})
</script>

<style lang="scss" scoped>
.evaluation-pop-wrap{
  .tab-right{
    text-align:right;
    
    ul{
      display: flex;
      flex-direction:row-reverse;
      li{
        font-family: PingFang SC, PingFang SC;
        font-weight: 400;
        font-size: 12px;
        color: #9AD6FF;
        text-align: left;
        font-style: normal;
        text-transform: none;
        padding-right: 17px;
        &:nth-child(1),&:nth-child(2){
          &::before{
            margin-right: 8px;
            content:'';
            display: inline-block;
            vertical-align: middle;
            width: 6px;
            height: 6px;
            border-radius: 0px 0px 0px 0px;
            border-radius: 50%;
          }
        }
        &:nth-child(1){
          &::before{
            background: #47FF99;
          }
        }
        &:nth-child(2){
          &::before{
            background: #F0F503;
          }
        }
      }
    }
  }
  .evaluation-pop{
    height: 280px;
  }
}
</style>