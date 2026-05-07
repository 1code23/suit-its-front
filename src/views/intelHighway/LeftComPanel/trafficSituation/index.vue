
<template>
  <CardBg class="card-bg" title='交通态势' :icon="trafficSituationIcon"  height="555px">
    <template #con>
      <div class="trafficSituation">
        <div class='top-bg-text'>
          <div class="top-text">
            <div class="num">{{ascending}}</div>
            <div class="text">上行流量</div>
          </div>
          <div class="top-text">
            <div class="num">{{totalVehNum}}</div>
            <div class="text">总车流量</div>
          </div>
          <div class="top-text">
            <div class="num">{{descending}}</div>
            <div class="text">下行流量</div>
          </div>
        </div>
      <!-- 总流量 -->
      <EchartsBar id='echartsId' :xData='xData' :dataList='dataList' bgColor='#00E1FF' title='总流量' rightText='流量（辆）'></EchartsBar>
      <!-- 通行速度 -->
      <EchartsBar id='echartsIdTwo' :xData='speedxAxisData' :dataList='speedyAxisList' bgColor='#00FFAA' title='通行速度' rightText='速度（km/h）'></EchartsBar>
      </div>
    </template>
  </CardBg>
</template>

<script lang='ts' setup>
import { reactive, getCurrentInstance, ref, toRefs, onMounted } from 'vue';
import CardBg from '@/views/intelHighway/Components/CardBg/index.vue'
import trafficSituationIcon from '@/assets/images/intelHighway/leftComPanel/trafficSituation/trafficSituation.png'//交通态势icon
import EchartsBar from './Components/echartsBar.vue'
import { ElMessage, ElMessageBox } from 'element-plus';
import useStore from '@/store';
const { app } = useStore();
import { api } from '@/api/api';
const { proxy }: any = getCurrentInstance();
import moment from 'moment';
const totalVehNum=ref(0)//总车流量
const ascending=ref(0)//上行流量
const descending=ref(0)//下行流量
const speedxAxisData = ref([
  // "00:00",
  // "04:00",
  // "08:00",
  // "12:00",
  // "16:00",
  // "20:00",
  // "24:00"
])
const speedyAxisList = ref([])
const xData = ref([
  // "00:00",
  // "04:00",
  // "08:00",
  // "12:00",
  // "16:00",
  // "20:00",
  // "24:00"
])
const dataList = ref([
  // 300,
  // 450,
  // 600,
  // 820,
  // 450,
  // 620,
  // 300
])
onMounted(()=>{
  getAscen()
  getTrafficVolume()
  getDescen()
  getTrafficChart()
  getSpeedChart()
})
// 上行流量
const getAscen=async ()=>{
  const { api } = await proxy.$api();
  // const res = await api.dataWayDorisRest.transfer.request({array:true,method:'post',params:{date: '2025-04-20',direction:"ascending"},path:'/trafficSection/countVehNum'});
  const res = await api.dataWayDorisRest.transfer.request({array:true,method:'post',params:{date: moment().format('YYYY-MM-DD'),direction:"ascending"},path:'/trafficSection/countVehNum'});
  if(res&&res.success){
    ascending.value=res?.result?.total_veh_num||0
  }else{if(res){ElMessage.error(res.message)}}
}
// 总车流量
const getTrafficVolume=async ()=>{
  const { api } = await proxy.$api();
  // const res = await api.dataWayDorisRest.transfer.request({array:true,method:'post',params:{date: '2025-04-20'},path:'/trafficSection/countVehNum'});
  const res = await api.dataWayDorisRest.transfer.request({array:true,method:'post',params:{date: moment().format('YYYY-MM-DD')},path:'/trafficSection/countVehNum'});
  if(res&&res.success){
    totalVehNum.value=res?.result?.total_veh_num||0
  }else{if(res){ElMessage.error(res.message)}}
}
// 下行流量
const getDescen=async ()=>{
  const { api } = await proxy.$api();
  // const res = await api.dataWayDorisRest.transfer.request({array:true,method:'post',params:{date: '2025-04-20',direction:"descending"},path:'/trafficSection/countVehNum'});
  const res = await api.dataWayDorisRest.transfer.request({array:true,method:'post',params:{date: moment().format('YYYY-MM-DD'),direction:"descending"},path:'/trafficSection/countVehNum'});
  if(res&&res.success){
    descending.value=res?.result?.total_veh_num||0
  }else{if(res){ElMessage.error(res.message)}}
}
// 总流量图表
const getTrafficChart=async ()=>{
  const { api } = await proxy.$api();
  // const res = await api.dataWayDorisRest.transfer.request({array:true,method:'post',params:{date: '2025-04-20',groupType :"hour"},path:'/trafficSection/countVehNum'});
  const res = await api.dataWayDorisRest.transfer.request({array:true,method:'post',params:{date: moment().format('YYYY-MM-DD'),groupType :"hour"},path:'/trafficSection/countVehNum'});
  if(res&&res.success){
    let processedData = processTrafficData(res.result, new Date().getHours());
    xData.value=processedData.hours
    dataList.value=processedData.vehicleNumbers
  }else{if(res){ElMessage.error(res.message)}}
}
// 通行速度图表
const getSpeedChart=async ()=>{
  const { api } = await proxy.$api();
  // const res = await api.dataWayDorisRest.transfer.request({array:true,method:'post',params:{date: '2025-04-20'},path:'/trafficDirection/avgSpeed'});
  const res = await api.dataWayDorisRest.transfer.request({array:true,method:'post',params:{date: moment().format('YYYY-MM-DD')},path:'/trafficDirection/avgSpeed'});
  if(res&&res.success){
    let processedData = processTrafficData(res.result, new Date().getHours(),'avgSpeed');
    speedxAxisData.value=processedData.hours
    speedyAxisList.value=processedData.vehicleNumbers
  }else{if(res){ElMessage.error(res.message)}}
}
// 处理数据
interface TrafficData {
  date: string;
  section_id: number;
  hour: number;
  // total_veh_num: number;
  [key:string]:any;
}
function processTrafficData(
  data: TrafficData[], 
  currentHour: number,
  valueField: string = 'total_veh_num'
): { hours: string[]; vehicleNumbers: number[] } {
  if (data.length <= 0) {
    return { hours: [], vehicleNumbers: [] };
  }
  // 创建一个映射表，将小时映射到对应的值
  const hourToValueMap = new Map<number, number>();
  // 初始化映射表，将所有小时对应的值设为0
  for (let i = 0; i <= currentHour; i++) {
    hourToValueMap.set(i, 0);
  }
  // 填充现有数据
  data.forEach(item => {
    if (item.hour <= currentHour) { // 只处理到当前小时的数据
      // 从指定字段获取值，如果不存在则使用0
      const value = typeof item[valueField] === 'number' ? item[valueField] : 0;
      hourToValueMap.set(item.hour, value);
    }
  });
  // 生成结果数组
  const hours: string[] = [];
  const vehicleNumbers: number[] = [];
  // 按小时顺序填充结果数组，格式化为00:00
  for (let i = 0; i <= currentHour; i++) {
    hours.push(`${i.toString().padStart(2, '0')}:00`);
    vehicleNumbers.push(hourToValueMap.get(i) || 0);
  }
  return { hours, vehicleNumbers };
}

</script>

<style lang='scss' scoped>
.trafficSituation{
  .top-bg-text{
    width: 374px;
    height: 115px;
    background: url('@/assets/images/intelHighway/leftComPanel/trafficSituation/topBgText.png') no-repeat center;
    background-size: 100% 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    .top-text{
      width:33.3%;
      text-align: center;
      .num{
        font-family: PangMenZhengDao, PangMenZhengDao;
        font-weight: 400;
        font-size: 20px;
        text-shadow: 0px 0px 4px rgba(0,136,255,0.8);
        font-style: normal;
        text-transform: none;
      }
      .text{
        font-family: PingFang SC, PingFang SC;
        font-weight: 400;
        font-size: 12px;
        color: #8DB7D5;
        font-style: normal;
        text-transform: none;
      }
    }
  }
  .echarts-com{
    width: 100%;
    height: 200px;
  }
}
</style>