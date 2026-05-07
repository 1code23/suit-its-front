<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-05-19 09:28:00
 * @Description: 
 * @FilePath: \suit-its-front\src\views\intelHighway\RightComPanel\index.vue
 * @LastEditTime: 2025-05-28 14:05:01
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<template>
  <div class="right-com-panel" :style="`width:${width}px;`">
    <div class="panel-con" style="overflow:hidden"> 
      <template  v-for="(item,index) in listPanel[intelHighway.activePage]" :key="index"  >
        <component class="card-bg" v-if='!intelHighway.rightExpandButtonIsExpand' :is="item.component"/>
      </template>
    </div>
    <img class="expand" @click='handleClickExpand' src='@/assets/images/intelHighway/rightIsExpand.png'/>
  </div>
</template>

<script lang='ts' setup>
import operationCom from './operationCom/index.vue'
import evaluationCom from './evaluationCom/index.vue'

import TrafficControl from './TrafficControl/index.vue'//交通管控
import EffectEvaluation from './effectEvaluation/index.vue'//效果评价

import EmergencyDetail from './EmergencyManage/EmergencyDetail/index.vue'//事件详情
import VideoSurveillance from './EmergencyManage/VideoSurveillance/index.vue'//视频监控


import useStore from '@/store';
const { intelHighway } = useStore();

const width = ref(450)

const listPanel = ref({
  'comprehensiveOverview':[//综合概览
    {
      component:operationCom,
    },{
      component:evaluationCom,
    }
  ],
  'trafficOperation':[//交通运行
    {
      component:TrafficControl,
    },{
      component:EffectEvaluation,
    }
  ],
  'emergencyManagement':[//应急管理
  {
      component:EmergencyDetail,
    },{
      component:VideoSurveillance,
    }
  ],
  'smartTunnel':[//智慧隧道

  ]
})
const handleClickExpand = ()=>{
  intelHighway.rightExpandButtonIsExpand = !intelHighway.rightExpandButtonIsExpand
  if(!intelHighway.rightExpandButtonIsExpand){
    width.value = 450
  }else{
    width.value = 0
  }
}
</script>

<style lang='scss' scoped>
.right-com-panel{
  position: absolute;
  height: 959px;
  width: 450px;
  display: inline-block;
  right: 22px;
  margin-top:86px;
  z-index: 1;
  .expand{
    position: absolute;
    left: -40px;
    top: 50%;
    transform: translateY(-50%);
    cursor: pointer;
  }
  .panel-con{
    .card-bg{
      margin-top: 15px;
      &:nth-child(1){
        margin-top: 0;
      }
    }
  }
}
</style>