<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-05-19 09:28:49
 * @Description: 
 * @FilePath: \suit-its-front\src\views\intelHighway\LeftComPanel\index.vue
 * @LastEditTime: 2025-05-23 17:51:58
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<template>
  <div class="left-com-panel" :style="`width:${width}px;`">
    <div class="panel-con" style="overflow:hidden"> 
      <template  v-for="(item,index) in listPanel[intelHighway.activePage]" :key="index"  >
        <component class="card-bg" v-if='!intelHighway.leftExpandButtonIsExpand' :is="item.component"/>
      </template>
      <!-- <template  v-for="(item,index) in listPanel[intelHighway.activePage]" :key="index"  >
        <CardBg class="card-bg" :title='item.name' :icon="item.icon"  :height="item.height">
          <template #con>
            <component  v-if='!intelHighway.leftExpandButtonIsExpand' :is="item.component"/>
          </template>
        </CardBg>
      </template> -->
    </div>
    <img class="expand" @click='handleClickExpand' src='@/assets/images/intelHighway/leftIsExpand.png'/>
  </div>
</template>

<script lang='ts' setup>
import CardBg from '@/views/intelHighway/Components/CardBg/index.vue'
import OverviewCom from './overviewCom/index.vue'//资产概览
import PerceptionCom from './perceptionCom/index.vue'//智慧感知
import TrafficSituation from './trafficSituation/index.vue'//交通态势
import OperationMonitoring from './operationMonitoring/index.vue'//运行监测

import EmergencyEvent from './EmergencyManage/EmergencyEvent/index.vue'//应急事件
import EmergencyPersonnel from './EmergencyManage/EmergencyPersonnel/index.vue'//应急人员
import EmergencyVehicle from './EmergencyManage/EmergencyVehicle/index.vue'//应急车辆
import EmergencyGoods from './EmergencyManage/EmergencyGoods/index.vue'//应急物资

import overview from '@/assets/images/intelHighway/overview/overview.png'//资产概览
import perception from '@/assets/images/intelHighway/perception/perception.png'//智慧感知
import trafficSituationIcon from '@/assets/images/intelHighway/leftComPanel/trafficSituation/trafficSituation.png'//交通态势icon
import operationMonitoringIcon from '@/assets/images/intelHighway/leftComPanel/operationMonitoring/operationMonitoring.png'//运行监测icon

import useStore from '@/store';
const { intelHighway } = useStore();
const width = ref(450)

const listPanel = ref({
  'comprehensiveOverview':[//综合概览
    {
      name:'资产概览',
      component:OverviewCom,
      icon:overview,
      height:'472px'
    },{
      name:'智慧感知',
      component:PerceptionCom,
      icon:perception,
      height:'472px'
    }
  ],
  'trafficOperation':[//交通运行
    {
      name:'交通态势',
      component:TrafficSituation,
      icon:trafficSituationIcon,
      height:'555px'
    },{
      name:'运行监测',
      component:OperationMonitoring,
      icon:operationMonitoringIcon,
      height:'389px'
    }
  ],
  'emergencyManagement':[//应急管理
    {
      name:'应急事件',
      component:EmergencyEvent,
      icon:operationMonitoringIcon,
      height:'295px'
    },
    {
      name:'应急人员',
      component:EmergencyPersonnel,
      icon:operationMonitoringIcon,
      height:'186px'
    },{
      name:'应急车辆',
      component:EmergencyVehicle,
      icon:operationMonitoringIcon,
      height:'186px'
    },{
      name:'应急物资',
      component:EmergencyGoods,
      icon:operationMonitoringIcon,
      height:'250px'
    }
  ],
  'smartTunnel':[//智慧隧道

  ]
})
const handleClickExpand = ()=>{
  intelHighway.leftExpandButtonIsExpand = !intelHighway.leftExpandButtonIsExpand
  if(!intelHighway.leftExpandButtonIsExpand){
    width.value = 450
  }else{
    width.value = 0
  }
}
</script>

<style lang='scss' scoped>
.left-com-panel{
  position: absolute;
  height: 959px;
  width: 450px;
  display: inline-block;
  left: 22px;
  margin-top:86px;
  z-index: 1;
  /* transition: width 0.5s ease; */
  .expand{
    position: absolute;
    right: -40px;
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