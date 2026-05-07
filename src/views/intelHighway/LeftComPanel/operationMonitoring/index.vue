<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-05-21 11:32:37
 * @Description: 运行监测
 * @FilePath: \suit-its-front\src\views\intelHighway\LeftComPanel\operationMonitoring\index.vue
 * @LastEditTime: 2025-06-12 16:05:39
 * @LastEditors: tianmengxue 3117180756@qq.com
 *
-->
<template>
   <CardBg class="card-bg" title='运行监测' :icon="operationMonitoringIcon"  height="389px">
    <template #con>
      <div class="operationMonitoring">
        <div class="tab-btn">
          <span :class="`btn-text ${tabActiveName=='实时报警'?'active':''}`" @click="tabClick('实时报警')">实时报警</span>
          <span :class="`btn-text ${tabActiveName=='实时预警'?'active':''}`" @click="tabClick('实时预警')">实时预警</span>
        </div>
        <ul class="btn-list">
          <li :class="`btn-name ${activeTitle==item.title?'active':''}`" v-for="(item,index) in btnList" :key="index" @click="btnClick(item,index)">{{item.title}}</li>
        </ul>
        <ul class="status-list">
          <li class="status-list-item" v-for="(item,index) in statusList" :key="index">
            <span>
              <img :src='item.icon'/>
              <span class="name">
                {{item.name}}
              </span>
            </span>
            <span class="num">{{item.num}}</span>
          </li>
        </ul>
        <ListCon v-if="tabActiveName=='实时报警'" style="margin-top:15px;" ref="refListCon" :requestApi='getListApi' :activeTitle="activeTitle" height="190px"></ListCon>
        <InRealTimeTableCon  v-if="tabActiveName=='实时预警'" :activeTitle="activeTitle"></InRealTimeTableCon>
      </div>
    </template>
</CardBg>
</template>

<script lang='ts' setup>
import CardBg from '@/views/intelHighway/Components/CardBg/index.vue'
import operationMonitoringIcon from '@/assets/images/intelHighway/leftComPanel/operationMonitoring/operationMonitoring.png'//运行监测icon
import ListCon from '@/views/intelHighway/LeftComPanel/perceptionCom/listCon.vue'//实时报警
import InRealTimeTableCon from './InRealTimeTableCon.vue'//实时预警

import progress from '@/assets/images/intelHighway/leftComPanel/operationMonitoring/progress.png'
import add from '@/assets/images/intelHighway/leftComPanel/operationMonitoring/add.png'
import finish from '@/assets/images/intelHighway/leftComPanel/operationMonitoring/finish.png'

import useStore from '@/store';
import moment from 'moment';
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
const tabActiveName = ref('实时报警')
const refListCon = ref()
const btnList:any = ref([
  {
    name:'视频报警'
  },{
    name:'交通态势'
  },{
    name:'气象环境'
  },{
    name:'重点车辆'
  },{
    name:'设备故障'
  },{
    name:'边坡安全'
  },{
    name:'电力系统'
  }
])
// #region 实时报警
const activeTitle = ref('视频报警')
const sourceTypeListMap = {};
const sourceTypeList = ref<Array<any>>(app.dictMap['alert_source_type']);
sourceTypeList.value.forEach((item: any) => {
  sourceTypeListMap[item.name] = item.code;
});
sourceTypeListMap['交通态势'] = sourceTypeListMap['拥堵报警'];
const sourceType = ref('')
const exclSourceTypes = ref<any>([])
const alertCategory = ref<any>('now')
// #region 实时预警

const statusList = ref([
  {
    name:'进行中',
    num:0,
    icon:progress
  },{
    name:'今日新增',
    num:0,
    icon:add
  },{
    name:'今日完成',
    num:0,
    icon:finish
  }
])
const tabClick = (name:string) => {
  if(tabActiveName.value == name){
    return
  }
  tabActiveName.value = name

  if(name=='实时报警'){
    getTabList()
    activeTitle.value = '视频报警'
    sourceType.value = 'op_alert_camera'
  }
  if(name=='实时预警'){
    activeTitle.value = '拥堵预警'
    sourceType.value = 'structure:future_congestion'
    alertCategory.value = null
    exclSourceTypes.value = null
    btnList.value = [
      {
        title:"拥堵预警",
        code: 'structure:future_congestion'
      },
      {
        title:"风险预警",
        code:"structure:future_danger"
      },
      {
        title:"气象预警",
        code:"channel:future_weather"
      }
    ]
  }
  getOpAlertStatistics()
}
const btnClick = (item:any) => {
  activeTitle.value = item.title
  if(tabActiveName.value=='实时报警'){
    refListCon.value?.getListApi(1,item.title)
  }
  if(item.code === 'channel') {
    exclSourceTypes.value = ["channel:fault","channel:BDS","channel:BP","channel:QXZ"]
    alertCategory.value = 'now'
  } else {
    exclSourceTypes.value = null
    alertCategory.value = null
  }
  sourceType.value = item.code
  getOpAlertStatistics()
}

const getOpAlertStatistics = async () => {
  let params = {
    "sourceType": sourceType.value,
    "exclSourceTypes": exclSourceTypes.value&& exclSourceTypes.value.length>0 ? exclSourceTypes.value:null,
    "alertCategory": alertCategory.value,
    "projectId":1
  }
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request({array: true,method: "post",path: "/dashboard/countTodayOpAlert",params: params});
  if(res.success && res.result){
    statusList.value[0].num = res.result[0].unprocessedNum;
    statusList.value[1].num = res.result[0].todayNewNum;
    statusList.value[2].num = res.result[0].todayCompletedNum;
  }
  console.log('countTodayOpAlert：',res);
}

// #region 实时报警
// 获取实时报警头部列表
const getTabList = async()=>{
  const alertBtnList = app.dictMap['alert_source_type']

  alertBtnList.forEach((item,index)=>{
    item.title = item.name
    if(item.name === "拥堵报警") {
      item.title = '交通态势'
    }
  })

  // const titles = ['视频报警','交通态势','气象环境','重点车辆','设备故障','电力系统','边坡安全', '设备指标']
  const titles = ['视频报警','交通态势','气象环境','重点车辆','设备故障','电力系统','设备指标']
  const orderMap = titles.reduce((acc, name, index) => {
    acc[name] = index;
    return acc;
  }, {});
  // 排序
  alertBtnList.sort((a:any, b:any) => orderMap[a.title] - orderMap[b.title]);
  btnList.value = [...alertBtnList.slice(0,6), {name:"设备指标",code:"channel", title: "设备指标"}]
}

const getListApi = async(value:number, title?: string)=>{
  let sourceType = sourceTypeListMap[activeTitle.value]
  let exclSourceTypes:any = []
  if(title && title === '设备指标') {
    sourceType = "channel"
    exclSourceTypes = ["channel:fault","channel:BDS","channel:BP","channel:QXZ"]
  }
  const params = {
    currPage:value,
    pageSize:10,
    params: {
      projectId: app.projectId,
      dealStatus: 'unprocessed',
      alertCategory: "now",
      sourceType,
      exclSourceTypes
    }
  }
  try{
    const api = await proxy.$api();
    const res = await api.api.opAlertRest.list.request(params)
    return {res,page:params.currPage}
  }catch(err){
    console.log(err)
  }
}
// const getNumberAlarm = (value:any)=>{
//   let processing = 0//进行中数量
//   let dayAdd = 0//今日新增数量
//   let processed = 0 //今日完成数量
//
//   if(value&&value.length){
//     value.forEach((item:any)=>{
//       const isDay = moment(item?.startDate).isSame(moment(), 'day')
//       if(item?.alert&&item?.dealStatus=='unprocessed'){//进行中
//         processing+=1
//       }
//       if(isDay){//是今天
//         // 属于今天就是今日新增
//         dayAdd+=1
//         if(item?.dealStatus=='processed'){//今日完成
//           processed+=1
//         }
//       }
//     })
//   }
//   statusList.value[0].num = processing
//   statusList.value[1].num = dayAdd
//   statusList.value[2].num = processed
// }
watch(()=>refListCon.value?.dataList,(value:any[])=>{//实时报警
  // getNumberAlarm(value)
},{
  immediate:true,
  deep:true
})
// #endregion 实时报警
onMounted(()=>{
  // #region 实时报警
  getTabList()
  sourceType.value = 'op_alert_camera'
  getOpAlertStatistics()
  // #endregion 实时报警
})
</script>

<style lang='scss' scoped>
*{
  margin: 0;
  padding: 0;
}
ul,li{
  list-style: none;
}
.operationMonitoring{
  .tab-btn{
    padding-top: 15px;
    .btn-text{
      cursor: pointer;
      display: inline-block;
      width: 103px;
      height: 33px;
      line-height: 33px;
      text-align:center;
      background: url('@/assets/images/intelHighway/leftComPanel/operationMonitoring/noActiveBg.png') no-repeat center;
      margin-right: 6px;
      &.active{
        background: url('@/assets/images/intelHighway/leftComPanel/operationMonitoring/activeBg.png') no-repeat center;
      }
    }
  }
  .btn-list{
    //display: flex;
    // justify-content: space-between;
    margin-top: 15px;
    .btn-name{
      display: inline-block;
      margin-right:10px;
      cursor: pointer;
      width: 60px;
      height: 21px;
      background: linear-gradient( 180deg, #0B4976 0%, #052E4C 37%, #052E4C 69%, #0B4976 100%);
      border-radius: 2px 2px 2px 2px;
      border: 1px solid #09437A;

      font-family: PingFang SC, PingFang SC;
      font-weight: 400;
      font-size: 12px;
      color: #A6DBFF;
      text-align: center;
      font-style: normal;
      text-transform: none;
      &.active{
        background: linear-gradient( 180deg, #00C8FF 0%, #076B89 37%, #076B89 69%, #00C8FF 100%);
        border-radius: 2px 2px 2px 2px;
        border: 1px solid #00D4FF;
      }
    }
  }
  .status-list{
    display: flex;
    justify-content: space-between;
    padding-top: 16px;
    .status-list-item{
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 123px;
      height: 31px;
      background: linear-gradient(-90deg, rgba(17,30,45,0) 0%, #2A7AD6 200%);
      border-radius: 2px 2px 2px 2px;
      padding-left: 5px;
      img{
        display: inline-block;
        vertical-align: middle;
      }
      .name{
        display: inline-block;
        vertical-align: middle;
        padding-left: 3px;
        font-family: PingFang SC, PingFang SC;
        font-weight: 400;
        font-size: 14px;
        color: #B5DFFD;
        text-align: center;
        font-style: normal;
        text-transform: none;
      }
      .num{
        position: relative;
        font-family: PangMenZhengDao, PangMenZhengDao;
        font-weight: 400;
        font-size: 16px;
        color: #FFFFFF;
        text-align: center;
        font-style: normal;
        text-transform: none;
        &:after{
          content:'';
          display: inline-block;
          width: 20px;
          height: 3px;
          background:url('@/assets/images/intelHighway/leftComPanel/operationMonitoring/omit.png') no-repeat center;
          position: absolute;
          top: -5px;
          left: -5px;
        }
      }
    }
  }
}
</style>
