<template>
  <div class="left-panel">
    <component :is="activeLayer" :flag="activeLayer" ></component>
  </div>
</template>
<script lang="ts">
import operation_event from '../businessModules/operationEvent/index.vue';
import event_resourceVehicle from '../businessModules/operationEvent/operatingVehicles.vue';
import event_resourceStaff from '../businessModules/operationEvent/OperatingPeople.vue';
import event_resourceCamera from '../businessModules/operationEvent/Camera.vue';
import event_resourceEquipment from '../businessModules/operationEvent/ElectromechanicalEquipment.vue';
import event_resourceOrder from '../businessModules/operationEvent/EventWorkOrder.vue';
import operation_alert from '../businessModules/operationAlert/index.vue';
import event_handle from '../businessModules/operationEvent/EventDetail.vue';
import operation_alarm from '../businessModules/operationAlarm/index.vue';
import operation_order from '../businessModules/operationOrder/index.vue';
import monitor_traffic from '../businessModules/monitorTraffic/index.vue'
import monitor_meteorology from '../businessModules/monitorMeteorology/index.vue'
import monitor_equipment from '../businessModules/monitorEquipment/index.vue'
import equipment_camera from '../businessModules/monitorCamera/index.vue'
import equipment_radar from '../businessModules/monitorRadar/index.vue'//雷达
import equipment_gantry from '../businessModules/monitorGantry/index.vue'//门架
import equipment_light from '../businessModules/monitorLighting/index.vue'//照明
import equipment_fan from '../businessModules/monitorFan/index.vue'//风机
import equipment_messageSign from '../businessModules/monitorMessageSign/index.vue'//可变情报板
import equipment_overheightMonitor from '../businessModules/monitorOverheightMonitor/index.vue'//超高检测器
import equipment_meteorologyMonitor from '../businessModules/monitorMeteorologyMonitor/index.vue'//气象监测点
// import monitor_vehicle from '../businessModules/monitorMeteorologyMonitor/index.vue'
import monitor_vehicle from '../businessModules/monitorVehicle/index.vue'//车辆运行
import structure_tunnel from '../businessModules/structureTunnel/index.vue'
import structure_bridge from '../businessModules/structureBridge/index.vue'
import structure_slope from '../businessModules/structureSlope/index.vue'
import structure_road from '../businessModules/structureRoad/index.vue'
import resource_staff from '../businessModules/resourceStaff/index.vue'
import resource_vehicle from '../businessModules/resourceVehicle/index.vue'
// import AnalysisEventHeatmap from '@/views/project/visualizedOperationScreen/businessModules/analysisEventHeatmap/index.vue'//事件热力图
import analysis_eventHeatmap from '../businessModules/analysisEventHeatmap/index.vue'//事件热力图
import analysis_congestionHeatmap from '../businessModules/analysisCongestionHeatmap/index.vue'//拥堵热力图
import analysis_defect from '../businessModules/analysisDefect/index.vue'//路面病害
import analysis_failure from '../businessModules/analysisFailure/index.vue'//设备故障
export default {
  name:'ContentPanel',
  components: {
    analysis_eventHeatmap,
    analysis_congestionHeatmap,
    analysis_defect,
    analysis_failure,

    operation_event,
    event_resourceVehicle,
    event_resourceStaff,
    event_resourceCamera,
    event_resourceEquipment,
    event_resourceOrder,
    event_handle,
    operation_alert,
    operation_alarm,
    operation_order,
    monitor_traffic,
    monitor_meteorology,
    monitor_equipment,
    equipment_camera,
    equipment_radar,
    equipment_gantry,
    equipment_light,
    equipment_fan,
    equipment_messageSign,
    equipment_overheightMonitor,
    equipment_meteorologyMonitor,
    monitor_vehicle,
    structure_tunnel,
    structure_bridge,
    structure_slope,
    structure_road,
    resource_staff,
    resource_vehicle
  }
}
</script>
<script setup lang="ts">
import { defineProps } from 'vue';
const props = defineProps({
  activeLayer: {
    type: String,
    default:''
  },
  activeDialogDetailInfo: {
    type: Object,
    default: ()=>{}
  },
})
</script>
<style scoped lang="scss">
.left-panel {
  position: relative;
  width: 100%;
  height: 100%;
}
</style>
