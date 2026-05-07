<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-05-19 11:18:47
 * @Description: 
 * @FilePath: \suit-its-front\src\views\intelHighway\RightComPanel\evaluationCom\index.vue
 * @LastEditTime: 2025-05-28 14:03:50
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<!-- 综合评价 -->
<template>
  <CardBg class="card-bg" title='综合评价' :icon="evaluation" height="472px">
    <template #con>
      <div class="evaluationCom">
        <el-row style="padding-top:23px">
          <el-col :span="12">
            <div class="top-title default">规模</div>
            <echartsPop v-for="(item,index) in scaleData" :key="index" :itemCon='item' type="default"/>
          </el-col>
          <el-col :span="12">
            <div class="top-title orange">效率</div>
            <echartsPop v-for="(item,index) in efficiencyData" :key="index" :itemCon='item' type="orange"/>
          </el-col>
        </el-row>
        <el-row  style="padding-top:23px">
          <el-col :span="12">
            <div class="top-title green">安全</div>
            <echartsPop v-for="(item,index) in secureData" :key="index" :itemCon='item' type="green"/>
          </el-col>
          <el-col :span="12">
            <div class="top-title green">健康</div>
            <echartsPop v-for="(item,index) in healthData" :key="index" :itemCon='item' type="green"/>
          </el-col>
        </el-row>
      </div>
    </template>
  </CardBg>
</template>

<script lang='ts' setup>
import { getCurrentInstance, onMounted, ref } from 'vue';
const { proxy }: any = getCurrentInstance();
import { ElMessage } from 'element-plus';
import CardBg from '@/views/intelHighway/Components/CardBg/index.vue'
import evaluation from '@/assets/images/intelHighway/evaluation/evaluation.png'//综合评价 效果评价
import echartsPop from './Components/echartsPop.vue'
const scaleData = ref([
  {
    name:'日均交通量',
    num:'0',
    unit:'辆',
    percentage:'50'
  },
  {
    name:'日均处置事件',
    num:'0',
    unit:'次',
    percentage:'50'
  },
  {
    name:'日均派发工单',
    num:'0',
    unit:'个',
    percentage:'50'
  },
  {
    name:'日均管控次数',
    num:'0',
    unit:'次',
    percentage:'50'
  }
])
const efficiencyData = ref([
  {
    name:'平均调配时长',
    num:'12',
    unit:'min',
    percentage:'50'
  },
  {
    name:'平均处置事件',
    num:'32',
    unit:'min',
    percentage:'50'
  },
  {
    name:'主动发现率',
    num:'78.5',
    unit:'%',
    percentage:'0'
  },
  {
    name:'通行效率提升度',
    num:'63.7',
    unit:'%',
    percentage:'0'
  }
])
const secureData = ref([
  {
    name:'万车事故率',
    num:'765',
    unit:'次/万年',
    percentage:'0'
  },
  {
    name:'交通风险下降度',
    num:'61.2',
    unit:'%',
    percentage:'0'
  }
])
const healthData = ref([
  {
    name:'设施健康度',
    num:'53.2',
    unit:'%',
    percentage:'0'
  },
  {
    name:'设备健康度',
    num:'63.5',
    unit:'%',
    percentage:'0'
  }
])
onMounted(() => {
  getList();
});
const getList = async () => {
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request({array: true,method: "post",path: "/dashboard/evaluation",params: {}});
  if(res&&res.success){
  scaleData.value[0].num=res.result?.avgDailyTraffic||0
  scaleData.value[1].num=res.result?.avgDailyDisposedEvents||0
  scaleData.value[2].num=res.result?.avgDailyAssignedWorkOrders||0
  scaleData.value[3].num=res.result?.avgDailyControlTimes||0
  efficiencyData.value[0].num=res.result?.avgAllocationDuration||0
  efficiencyData.value[1].num=res.result?.avgDisposalDuration||0
  efficiencyData.value[2].num=res.result.activeDiscoveryRate?(res.result.activeDiscoveryRate*100)+'':'0'
  efficiencyData.value[3].num=res.result.trafficEfficiencyImprovement?(res.result.trafficEfficiencyImprovement*100)+'':'0'
  efficiencyData.value[2].percentage=res.result.activeDiscoveryRate?(res.result.activeDiscoveryRate*100)+'':'0'
  efficiencyData.value[3].percentage=res.result.trafficEfficiencyImprovement?(res.result.trafficEfficiencyImprovement*100)+'':'0'
  secureData.value[0].num=res.result?.accidentsPer10kVehicles||0
  secureData.value[1].num=res.result.trafficRiskReduction?(res.result.trafficRiskReduction*100)+'':'0'
  secureData.value[0].percentage=res.result?.accidentsPer10kVehicles||0
  secureData.value[1].percentage=res.result?.trafficRiskReduction||0
  healthData.value[0].num=res.result?.facilityHealthIndex||0
  healthData.value[1].num=res.result?.equipmentHealthIndex||0
  healthData.value[0].percentage=res.result?.facilityHealthIndex||0
  healthData.value[1].percentage=res.result?.equipmentHealthIndex||0
  }else{if (res) ElMessage.error(res.message);}
}
</script>

<style lang='scss' scoped>
.evaluationCom{
  .top-title{
    width: 200px;
    height: 40px;
    line-height:40px;
    
    background-size: 100% 100%;

    text-align: center;
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 16px;
    color: #FFFFFF;
    &.default{
      background: url('@/assets/images/intelHighway/evaluation/defaultBg.png') no-repeat center;
    }
    &.orange{
      background: url('@/assets/images/intelHighway/evaluation/orangeBg.png') no-repeat center;
    }
    &.green{
      background: url('@/assets/images/intelHighway/evaluation/greenBg.png') no-repeat center;
    }
  }
}
</style>