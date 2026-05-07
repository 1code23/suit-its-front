<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-05-20 14:13:20
 * @Description: 
 * @FilePath: \suit-its-front\src\views\intelHighway\panelCom\index.vue
 * @LastEditTime: 2025-05-22 09:11:50
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<template>
  <div class="panel-com">
    <!-- 综合概览展示  -->
    <LegendBtn v-if="intelHighway.activePage=='comprehensiveOverview'"></LegendBtn>
    
    <!-- 交通运行展示  -->
    <TrafficSituationSupervision v-if="intelHighway.activePage=='trafficOperation'"></TrafficSituationSupervision>
  </div>
</template>

<script lang='ts' setup>
// activePage
import LegendBtn from './legendBtn/index.vue'
import TrafficSituationSupervision from './trafficSituationSupervision/index.vue'//交通态势及监督

import useStore from '@/store';
const { intelHighway } = useStore();
</script>

<style lang='scss' scoped>
.panel-com{
  position: absolute;
  width: calc(100% - 944px);
  left: 472px;
  top: 86px;
}
</style>