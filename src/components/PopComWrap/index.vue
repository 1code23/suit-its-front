<template>
  <div class="pop-com-wrap">
    <component style="z-index:999" :is="activeDialogComponent" :info="activeDialogInfo" @closeDialog="emits('closeDialog')" @handleRefresh="emits('handleRefresh')"></component>
  </div>
</template>
<script lang='ts'>
const EmergencyRescue = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/EmergencyRescueWorkOrder.vue')
);
const FacilityDiseases = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/FacilityDiseasesWorkOrder.vue')
);
const emitEditEvents = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/EventReporting.vue')
);
const EmergencyPatrol = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/EmergencyPatrolWorkOrder.vue')
);
// 视频监控
const RoadSectionMonitoring = defineAsyncComponent(() =>
  import('./RoadSectionMonitoring/index.vue')
);
// 轨迹追踪
const TrajectoryTracking = defineAsyncComponent(() =>
  // import('./TrajectoryTracking/index.vue')
  import('./TrajectoryTracking/DrivingTrajectory.vue') //路网运行监测--重点车辆报警--轨迹追踪
);
// 交通管制
const TrafficControl = defineAsyncComponent(() =>
  import('./TrafficControl/index.vue')
);

// 情报板配置命令内容
const CommandPlate = defineAsyncComponent(()=>import('./CommandPlate/index.vue'))

export default {
  components:{
    EmergencyRescue,
    FacilityDiseases,
    emitEditEvents,
    EmergencyPatrol,
    RoadSectionMonitoring,//路段监控
    TrajectoryTracking,//轨迹追踪
    TrafficControl,//交通管制
    CommandPlate,// 情报板配置命令内容
  }
}
</script>
<script lang='ts' setup>
const emits = defineEmits(['closeDialog','handleRefresh'])
defineProps({
  activeDialogComponent:{
    type: String,
    default: ''
  },
  activeDialogInfo:{
    type: Object,
    default: () => {}
  },
})
</script>

<style lang='scss' scoped>
</style>