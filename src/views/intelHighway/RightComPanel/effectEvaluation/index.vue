<!-- 效果评价 -->
<template>
  <CardBg class="card-bg" title='效果评价' :icon="evaluation" height="329px">
    <template #con>
      <div class="effectEvaluation">
        <div class="echarts-con">
          <echartsPop style="margin-top:15px" width='200px' height='114px' v-for="(item,index) in effectData" :key="index" :itemCon='item' :type="item.type"/>
        </div>
      </div>
    </template>
  </CardBg>
</template>

<script lang='ts' setup>
import { getCurrentInstance, onMounted, ref } from 'vue';
const { proxy }: any = getCurrentInstance();
import { ElMessage } from 'element-plus';
import CardBg from '@/views/intelHighway/Components/CardBg/index.vue'
import evaluation from '@/assets/images/intelHighway/evaluation/evaluation.png'
import EchartsPop from './Components/echartsPop.vue'

const effectData = ref([
  {
    name:'管控遵循度',
    num:'0',
    unit:'%',
    percentage:'0',
    type:'default'
  },
  {
    name:'日均管控次数',
    num:'0',
    unit:'次',
    percentage:'50',
    type:'default'
  },{
    name:'交通风险下降度',
    num:'0',
    unit:'%',
    percentage:'0',
    type:'orange'
  },
  {
    name:'通行效率提升度',
    num:'0',
    unit:'%',
    percentage:'0',
    type:'orange'
  },
])
onMounted(() => {
  getList();
});
const getList = async () => {
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request({array: true,method: "post",path: "/dashboard/effectEvaluation",params: {}});
  if(res&&res.success){
  effectData.value[0].num=res.result.complianceRate?(res.result.complianceRate*100)+'':'0'
  effectData.value[1].num=res.result?.avgDailyControlTimes||'0'
  effectData.value[2].num=res.result.trafficRiskReduction?(res.result.trafficRiskReduction*100)+'':'0'
  effectData.value[3].num=res.result.trafficEfficiencyImprovement?(res.result.trafficEfficiencyImprovement*100)+'':'0'

  effectData.value[0].percentage=res.result.complianceRate?(res.result.complianceRate*100)+'':'0'
  // effectData.value[1].percentage=res.result.avgDailyControlTimes?(res.result.avgDailyControlTimes*100)+'':'0'
  effectData.value[2].percentage=res.result.trafficRiskReduction?(res.result.trafficRiskReduction*100)+'':'0'
  effectData.value[3].percentage=res.result.trafficEfficiencyImprovement?(res.result.trafficEfficiencyImprovement*100)+'':'0'
  }else{if (res) ElMessage.error(res.message);}
}
</script>

<style lang="scss" scoped>
.effectEvaluation{
  .echarts-con{
    display: flex;
    justify-content: space-around;
    flex-wrap: wrap;
  }
}
</style>