<template>
  <div class="HistoricalDataAnalysis-pie-echarts">
    <div :style="`width:${width};height:${height}`">
      <PieChart :id="id" :width="width" :height="height" :options="options"/> 
    </div>
    <div class="right-com">
      <ul>
        <li v-for="(item,index) in dataList" :key="index" :style="`margin-bottom:${itemBottom}`">
          <div class='title' :style="`color:${item.color}`">{{ item?.title }}</div>
          <div class="li-right" :style="`height:${itemHeight}`">
            <div class="item-con">
              <span class="con-name"><i v-show="isDots" class="dots" :style="`background-color:${item.color}`"></i>{{item?.name}}</span>
              <span class="con-number" :style="`color:${item.color}`">{{isShowCompare?item.compare: item.value }}<span class="con-unit">{{ item.unit }}</span></span>
              <!-- <span class="con-number" :style="`color:${item.color}`"> {{ getPercentage(item.value) }}<span class="con-unit">{{ item.unit }}</span></span> -->
              <span v-if="item?.valueTwo" class="con-number" :style="`color:${item.color}`">{{ item.valueTwo }}<span class="con-unit">{{ item?.unitTwo }}</span></span>
            </div>
            <div class="item-con" v-if="item?.pro">
              <span class="con-name">占比</span>
              <span class="con-number" :style="`color:${item.color}`">{{ item.pro }}<span class="con-unit">%</span></span>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import PieChart from '@/views/dashboard/components/Chart/PieChart.vue'
const props = defineProps({
  dataList:{
    type:Array,
    default:()=>[]
  },
  id:{
    type:String,
    default:'HistoricalDataAnalysis-pie-echarts'
  },
  subtext:{
    type:String,
    default:''
  },
  width:{
    type:String,
    default:'280px'
  },
  height:{
    type:String,
    default:'280px'
  },
  itemHeight:{
    type:String,
    default:'47px'
  },
  itemBottom:{
    type:String,
    default:'30px'
  },
  isShowCompare:{ // 是否显示占比
    type:Boolean,
    default:false
  },
  isDots:{
    type:Boolean,
    default:false
  }
})
// 计算所有value的总和
const totalValue = computed(() => {
  return props.dataList.reduce((sum, item) => {
    // 确保value是数字，避免非数值导致的计算错误
    return sum + (Number(item.value) || 0);
  }, 0);
});

// 计算单个item的占比（保留1位小数）
const getPercentage = (value: number) => {
  const total = totalValue.value;
  if (total === 0) return '0'; // 避免除以0
  const percentage = (Number(value) / total) * 100;
  // 判断是否为整数（差值小于极小值，避免浮点数精度问题）
  const isInteger = Math.abs(percentage - Math.round(percentage)) < 0.001;
  return isInteger ? percentage.toFixed(0) : percentage.toFixed(2); // 整数：不保留小数 非整数：保留两位小数
};
const options = computed(()=>{
  return {
  title: [
    {
      text: '100%',
      subtext:props.subtext,
      left: 'center',
      top: '40%',
      textStyle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333'
      },
      subtextStyle: {
        fontSize: 16,
        color: '#333'
      }
    }
  ],
  series: [
    // 外层环
    {
      type: 'pie',
      radius: ['90%', '100%'],
      center: ['50%', '50%'],
      silent: true,
      label: { show: false },
      labelLine: { show: false },
      data: [
        { value: 1, itemStyle: { color: '#E1F1FF',} },
      ],
      z: 2
    },
    // 中层环
    {
      type: 'pie',
      radius: ['68%', '89%'],
      center: ['50%', '50%'],
      silent: true,
      label: { show: false },
      labelLine: { show: false },
      borderWidth: 2,
      borderColor: '#fff',
      // data: [
      //   { value: 70, itemStyle: { color: '#6ee28a', borderColor: '#fff', borderWidth: 2 } },
      //   { value: 10, itemStyle: { color: '#ffc300', borderColor: '#fff', borderWidth: 2 } },
      //   { value: 5, itemStyle: { color: '#e60012', borderColor: '#fff', borderWidth: 2 } }
      // ],
      data:props.dataList.map((item:any)=>{
        return {
          value: item.value, itemStyle: { color:item.color, borderColor: '#fff', borderWidth: 2 }
        }
      }),
      z: 1
    },
     // 内层环
     {
      type: 'pie',
      radius: ['57%', '67%'],
      center: ['50%', '50%'],
      silent: true,
      label: { show: false },
      labelLine: { show: false },
      data: [
        { value: 1, itemStyle: { color: '#E1F1FF',} }
      ],
      z: 2
    },
  ],
  backgroundColor: 'transparent'
  }
})
</script>

<style scoped lang="scss">
.HistoricalDataAnalysis-pie-echarts{
  display: flex;
  .right-com{
    max-height: 300px;
    overflow-y:auto;
  }
  ul{
    margin-left: 50px;
    li{
      // margin-bottom: 30px;
      display: inline-block;
      .li-right{
        display: flex;
        .item-con{
          &:nth-child(1){
            margin-right: 20px;
          }
        }
      }
      .title{
        font-family: Microsoft YaHei, Microsoft YaHei;
        font-weight: 400;
        font-size: 12px;
        color: #00BF0F;
        text-align: left;
        font-style: normal;
        text-transform: none;
        padding-bottom: 8px;
      }
      .item-con{
        display:flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 12px;
        width: 188px;
        // height: 47px;
        background: linear-gradient( 90deg, #F3FAFF 0%, #DBE4FF 100%);
        border-radius: 2px 2px 2px 2px;
        .con-name,.con-unit{
          font-family: Microsoft YaHei, Microsoft YaHei;
          font-weight: 400;
          font-size: 12px;
          color: #262626;
          text-align: left;
          font-style: normal;
          text-transform: none;
        }
        .con-name{
          .dots{
            display: inline-block;
            width: 10px;
            height: 10px;
            border-radius: 50%;
            margin-right: 8px;
          }
        }
        .con-number{
          font-family: Arial, Arial;
          font-weight: bold;
          font-size: 20px;
          color: #00BF0F;
          text-align: left;
          font-style: normal;
          text-transform: none;
        }
      }
    }
  }
}
</style>
