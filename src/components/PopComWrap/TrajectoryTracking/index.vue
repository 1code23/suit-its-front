<!-- 轨迹追踪 -->
<template>
    <el-dialog
      v-model="videoVisible"  height="700px"
      title="轨迹追踪"
      :before-close="videoLookClose"
    >
    <div class="TrajectoryTracking">
      <div class="left-panel">
        <ul class="panel">
          <li class="panel-row">
            <div class="row-item">
              <span class="name">车牌号码:</span>
              <span class="text">沪AH231</span>
            </div>
            <div class="row-item">
              <span class="name">驶入时间:</span>
              <span class="text">2024-06-30 00:00:00</span>
            </div>
          </li>
          <li class="panel-row" v-for="(item,index) in deviceList" :key="index">
            <div class="row-item">
              <span class="name">时间:</span>
              <span class="text">{{item.time}}</span>
            </div>
            <div class="row-item">
              <span class="name">所在位置:</span>
              <span class="text">{{item.position}}</span>
            </div>
            <div class="row-item">
              <span class="name">监控设备:</span>
              <span class="text">{{item.device}}</span>
            </div>
          </li>
        </ul>
      </div>
      <div class="map-panel" id='mapPanel'></div>
    </div>
  </el-dialog>
</template>

<script lang='ts' setup>
import { defineProps,ref,getCurrentInstance,defineEmits,onMounted } from 'vue';
  import useBaiduMap from '@/views/project/visualizedOperationScreen/components/useBaiduMap'
  import useStore from '@/store';
  const { app } = useStore();
  const { proxy }: any = getCurrentInstance();
  const emits = defineEmits(['closeDialog'])
  const videoVisible = ref(true)
const props = defineProps({
  info: {
    type: Object,
    required: true
  }
});
  const mapBaiduMethods = useBaiduMap('mapPanel',{
    center: { lng: 111.63011, lat: 22.214669 },
    autoInit:true
  })
  const deviceList = ref([
    {
      time:'09:00:00',
      position:'收费站2（出）',
      device:'收费站摄像头1'
    },{
      time:'09:00:00',
      position:'收费站2（出）',
      device:'收费站摄像头1'
    },{
      time:'09:00:00',
      position:'收费站2（出）',
      device:'收费站摄像头1'
    },{
      time:'09:00:00',
      position:'收费站2（出）',
      device:'收费站摄像头1'
    },{
      time:'09:00:00',
      position:'收费站2（出）',
      device:'收费站摄像头1'
    }
  ])
  // 关闭
  const videoLookClose = ()=> {
    emits('closeDialog', false);
  }
  watch(props.info.plateNo, (newVal, oldVal) => {
    console.log(props.info.plateNo,'1111111111111');
  },{immediate: true})
</script>

<style lang='scss' scoped>
.TrajectoryTracking{
  padding-bottom: 20px;
  .left-panel{
    position: absolute;
    z-index: 99;
    // width: 200px;
    height: 520px;
    background: #fff;
    border:1px solid #ccc;
    height: 400px;
    overflow-y:scroll;
    .panel{
      .panel-row{
        border-bottom: 1px solid #ccc;
        font-size: 14px;
        color: #888;
        padding: 10px;
        &:nth-child(1){
          color: #000;
        }
      }
    }
  }
  .map-panel{
    width: 100%;
    height: 510px;
  }
}
</style>