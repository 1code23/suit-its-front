<template>
  <div class="BusinessQuestionBank-PieEchartsBottomLegend">
    <div class="pieChart-pie" :style="`width:${width};height:${height}`">
      <PieChart :id="id" :width="width" ref="refChart" :height="height" :options="options"/> 
    </div>
    <div class="bottom-com">
      <ul>
        <li v-for="(item,index) in dataList" :key="index" @click="handleChange(item,index)">
          <div class="li-item">
            <span class="name">
              <i class="dots" :style="`background-color:${legendChangeList.includes(item.name)?'#ccc':item.color}`"></i>
              {{ item.name }}</span>
            <span class="value">
              <span class="number" :style="`color:${legendChangeList.includes(item.name)?'#ccc':item.color}`">{{item.pro}}</span>
              <span class="unit">{{ item.unit }}</span>
            </span>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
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
  isDots:{
    type:Boolean,
    default:false
  }
})
const refChart = ref()

const options = computed(()=>{
return {
  legend:{
    show:false
  },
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
      data:props.dataList.map((item:any)=>{
        return {
          name:item.name,
          value: item.value,
          itemStyle: { color:item.color, borderColor: '#fff', borderWidth: 2 }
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
const legendChangeList = ref<any>([])
function handleChange(item:any,index:number){
  const myChart = refChart.value.chart
  // new Event('legendselectchanged');
  const indexCon = legendChangeList.value.indexOf(item.name)
  
  if(indexCon==-1){
    legendChangeList.value.push(item.name)
    // myChart.dispatchAction({
    //   type: 'legendToggleSelect',
    //   name: item.name // 图例的名字，确保这里的名字与图例配置中的一致
    // });
    myChart.dispatchAction({
      type: 'legendUnSelect',
      name: item.name // 图例的名字，确保这里的名字与图例配置中的一致
    });
    
  }else{
    legendChangeList.value.splice(indexCon,1)
    myChart.dispatchAction({
      type: 'legendSelect',
      name: item.name // 图例的名字，确保这里的名字与图例配置中的一致
    });
  }
 
}
</script>

<style scoped lang="scss">
.BusinessQuestionBank-PieEchartsBottomLegend{
  .pieChart-pie{
    margin: auto;
  }
  .bottom-com{
    height: 100px;
    overflow: auto;
    ul{
      li{
        width: 50%;
        display: inline-block;
        .li-item{
          width: 85%;
          margin: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-family: Microsoft YaHei, Microsoft YaHei;
          font-weight: 400;
          font-size: 12px;
          color: #262626;
          text-align: left;
          font-style: normal;
          text-transform: none;
          padding:5px;
          cursor: pointer;
          .name{
            .dots{
              display: inline-block;
              width:10px;
              height: 10px;
              border-radius: 50%;
            }
          }
          .value{
            .number{
              font-family: Arial, Arial;
              font-weight: bold;
              font-size: 20px;
              color: #EF7FEF;
              text-align: left;
              font-style: normal;
              text-transform: none;
            }
            .unit{

            }
          }
        }
      }
    }
  }
  // display: flex;
  // ul{
  //   margin-left: 50px;
  //   li{
  //     // margin-bottom: 30px;
  //     display: inline-block;
  //     .li-right{
  //       display: flex;
  //       .item-con{
  //         &:nth-child(1){
  //           margin-right: 20px;
  //         }
  //       }
  //     }
  //     .title{
  //       font-family: Microsoft YaHei, Microsoft YaHei;
  //       font-weight: 400;
  //       font-size: 12px;
  //       color: #00BF0F;
  //       text-align: left;
  //       font-style: normal;
  //       text-transform: none;
  //       padding-bottom: 8px;
  //     }
  //     .item-con{
  //       display:flex;
  //       align-items: center;
  //       justify-content: space-between;
  //       padding: 0 12px;
  //       width: 188px;
  //       // height: 47px;
  //       background: linear-gradient( 90deg, #F3FAFF 0%, #DBE4FF 100%);
  //       border-radius: 2px 2px 2px 2px;
  //       .con-name,.con-unit{
  //         font-family: Microsoft YaHei, Microsoft YaHei;
  //         font-weight: 400;
  //         font-size: 12px;
  //         color: #262626;
  //         text-align: left;
  //         font-style: normal;
  //         text-transform: none;
  //       }
  //       .con-name{
  //         .dots{
  //           display: inline-block;
  //           width: 10px;
  //           height: 10px;
  //           border-radius: 50%;
  //           margin-right: 8px;
  //         }
  //       }
  //       .con-number{
  //         font-family: Arial, Arial;
  //         font-weight: bold;
  //         font-size: 20px;
  //         color: #00BF0F;
  //         text-align: left;
  //         font-style: normal;
  //         text-transform: none;
  //       }
  //     }
  //   }
  // }
}
</style>
