<!-- 交通态势监督 -->
<template>
  <div class="trafficSituationSupervision">
    <span class='left-title'>
      <img src='@/assets/images/intelHighway/panelCom/trafficSituationSupervision/carIcon.png'/>
      <span class="title">交通态势监督</span>
    </span>
    <div class="right-content">
        <div class="content-left">
          <div :class="['content-left-item', { active: leftSelectedIndex === 0 }]" @click="selectLeftItem(0)">拥堵预测</div>
          <div :class="['content-left-item', { active: leftSelectedIndex === 1 }]" @click="selectLeftItem(1)">风险预测</div>
        </div>
        <!-- <div class="content-right"></div> -->
        <ul class="content-right">
          <li :class="liIndex==index?'active':''" v-for="(item,index) in selectList" :key="index" @click="handleClick(item,index)">{{item.name}}</li>
        </ul>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted,onBeforeUnmount,ref,getCurrentInstance } from 'vue'
import lib from '@/views/intelHighway/utilsMap/lib'
import { getMarkerIcon,getEventMarkerIcon,getIcon,getLabelColor,getLabelText,operatingVehicle,camera,gantry,board,meteorological,lighting,fan,indicator,realTimeAlarm,hub } from '@/views/intelHighway/Components/iconConfig'
const { proxy }: any = getCurrentInstance();
import useStore from '@/store';
const { app } = useStore();
import { ElMessage } from 'element-plus';
import moment from 'moment';
import { handleBDLineData } from '@/views/project/visualizedOperationScreen/hook/handleBDLineData';

// 左侧选项的选中状态
const leftSelectedIndex = ref(0) // 默认选中第一个
// 左侧选项点击处理函数
const selectLeftItem = (index: number) => {
  leftSelectedIndex.value = index
  getlineData()
}
const liIndex = ref(0)
const selectList = ref([
  {
    name:'当前',
    code:1
  },{
    name:'5min',
    code:2
  },{
    name:'10min',
    code:3
  },{
    name:'15min',
    code:4
  },{
    name:'20min',
    code:5
  },{
    name:'25min',
    code:6
  },{
    name:'30min',
    code:7
  }
])
const handleClick = (item:any,index:number) =>{
  liIndex.value = index
  getlineData()
  // let pointList=[
  //   { 
  //     lng:110.98091981967731,
  //     lat:22.42738893689284,
  //     iconSrc:getIcon('拥堵预警'),
  //     eventTypeList: ['click', 'mouseover', 'mouseout'],
  //     color:'darkRed',
  //   }
  // ]
  // lib.MyMap?.addMarkers(pointList,'测试撒点数据',handleMarkerEvent,40,52);
}
// 获取线路数据
const getlineData=async()=>{
  clearLine()
  const minuteOffset = liIndex.value * 5;
  const lastDate = moment().add(minuteOffset, 'minutes').format('YYYY-MM-DD HH:mm:ss');
  // console.log(liIndex.value,leftSelectedIndex);
  const api = await proxy.$api();
  const res = await api.api.trafficIndexRest.getProjectTrafficIndex.request({projectId:app.projectId,lastDate:lastDate,trafficIndexType:leftSelectedIndex.value==0?'congestionPredict':'riskPredict'});
  if (res && res.success) {
  // 画线
  let obj=handleBDLineData(res.result,'绘制预测线路数据')
  lib.MyMap?.addLineLayer(obj.data,obj.key,{lineStyle:obj.lineStyle});
  // lib.MyMap?.addMarkers(pointList,'测试撒点数据',handleMarkerEvent,40,52);
  }else {
    if (res) ElMessage.error(res.message);
  }
}
// 清除画线
const clearLine = ()=>{
  if (lib.MyMap) {
    lib.MyMap.removeLineLayer('绘制预测线路数据')
  }
}
// 撒点事件
// const handleMarkerEvent = (pointer:any,eventType:string)=>{
//   console.log(pointer,eventType);
// }
onMounted(() => {
  getlineData()
})
onBeforeUnmount(() => {
  clearLine()
})
</script>

<style lang="scss" scoped>
*{
  margin: 0;
  padding: 0;
}
ul,li{
  list-style: none;
}
.trafficSituationSupervision{
  position: absolute;
  width:842px;
  height: 72px;
  left: 50%;
  transform: translateX(-50%);
  top: 20px;
  display: flex;
  .left-title{
    display: inline-block;
    text-align: center;
    width: 191px;
    height:73px;;
    line-height: 66px;
    background: url('@/assets/images/intelHighway/panelCom/trafficSituationSupervision/leftTitle.png') no-repeat center;
    // background-size: 100% 100%;
    img,.title{
      display: inline-block;
      vertical-align: middle;

    }
    .title{
      display: inline-block;
      width: 89px;
      font-family: PangMenZhengDao, PangMenZhengDao;
      font-weight: 400;
      font-size: 20px;
      color: #FFFFFF;
      line-height: 20px;
      text-align: center;
      font-style: normal;
      text-transform: none;
    }
    
  }
  .right-content{
    flex: 1;
    background:url('@/assets/images/intelHighway/panelCom/trafficSituationSupervision/trafficTitleBg.png') no-repeat center;
    background-size: 100% 100%;
    margin-left: -20px;
    padding-left: 25px;
    display: flex;
    align-items: center;
 
    .content-left{
      position: relative;
      padding-right: 20px;
      &::after{
        content:'';
        position: absolute;
        right: 0px;
        top: 30%;
        display: inline-block;
        width: 1px;
        height:30px;
        background:url('@/assets/images/intelHighway/panelCom/trafficSituationSupervision/line.png') no-repeat center;
      }
      .content-left-item{
        width: 89px;
        height: 25px;
        background:url('@/assets/images/intelHighway/panelCom/trafficSituationSupervision/tabNoActive.png') no-repeat center;
        background-size: 100% 100%;
        text-align: center;
        font-family: PingFang SC, PingFang SC;
        font-weight: 500;
        font-size: 14px;
        color: #00C8FF;
        line-height: 20px;
        text-align: center;
        font-style: normal;
        text-transform: none;
        &:nth-last-child(1){
          margin-top: 5px;
        }
        &.active{
          color: #00FFF2;
          background:url('@/assets/images/intelHighway/panelCom/trafficSituationSupervision/tabActive.png') no-repeat center;
        }
      }
    }
    .content-right{
      display: flex;
      padding-left: 20px;
      padding-right: 24px;
      flex: 1;
      justify-content: space-between;
      li{
        position: relative;
        cursor: pointer;
        list-style: none;
        width: 60px;
        height: 30px;
        line-height: 30px;
        text-align:center;
        font-family: PingFang SC, PingFang SC;
        font-weight: 500;
        font-size: 14px;
        color: #D9F4FF;
        font-style: normal;
        text-transform: none;
        background:url('@/assets/images/intelHighway/panelCom/trafficSituationSupervision/btnNoActive.png') no-repeat center;
        &.active{
          color: #00FFEA;
          background:url('@/assets/images/intelHighway/panelCom/trafficSituationSupervision/btnActive.png') no-repeat center;
          &:after{
            content:'';
            display: inline-block;
            width: 18px;
            height: 12px;
            background:url('@/assets/images/intelHighway/panelCom/trafficSituationSupervision/arrow.png') no-repeat center;
            background-size:100% 100%;

            position: absolute;
            bottom: -10px;
            left: 50%;
            transform: translateX(-50%);
          }
        }
      }
    }
  }
}
</style>