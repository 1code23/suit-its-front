<!-- 交通管控 -->
<template>
  <CardBg class="card-bg" title='交通管控' icon="trafficControlIcon" height="615px">
    <template #con>
      <div class="trafficControl">
        <div class="card-title">管控统计</div>
        <ul class="num-list">
          <li class="num-list-item" v-for="(item,index) in numList" :key="index">
            <div class='num'>{{item.num}}</div>
            <div class='name'>{{item.name}}</div>
          </li>
        </ul>
        <ul class="card-list">
          <li class="card-list-item" v-for="(item,index) in cardList" :key="index">
            <div class='name'>{{item.name}}</div>
            <div class='bottom-text'>
              <span class='title'>策略次数：</span>
              <span class="num">{{item.num}}</span>
              <span class="unit">次</span>
            </div>
          </li>
        </ul>
        <div class="card-title">管控动态</div>
        <TableCon :is-show-index="true" :height='240' :table-header="tableHeader"
        :table-data="tableData"></TableCon>
      </div>
      </template>
  </CardBg>
</template>

<script lang='ts' setup>
import CardBg from '@/views/intelHighway/Components/CardBg/index.vue'
import trafficControlIcon from '@/assets/images/intelHighway/rightComPanel/trafficControl/trafficControl.png'//交通管控
import TableCon from '@/views/intelHighway/Components/TableCon/index.vue'
import { handleFormatDate } from '@/utils/date'
import {getNameByCode} from '@/utils'
import moment from 'moment';
const { proxy }: any = getCurrentInstance();
import useStore from '@/store';
const { app } = useStore();
import {ElMessage, ElMessageBox} from "element-plus";
const numList = ref([
  {
    name:'车道指示器',
    num:0,
    codes: ['E_JT_ZSQ']
  },{
    name:'情报板',
    num:0,
    codes: ['E_JT_XBZ']
  },{
    name:'信号灯',
    num:0,
    codes: ['E_JT_XHD']
  },{
    name:'限速牌',
    num:0,
    codes: ['E_JT_XSB']
  }
])
const cardList = ref([
  {
    name:'车道管控策略',
    num:0
  },{
    name:'行车诱导策略',
    num:0
  },{
    name:'分级限速策略',
    num:0
  },{
    name:'匝道管控策略',
    num:0
  }
])
const tableHeader = ref([
  {
    label: '发布任务名称',
    prop: 'name'
  },
  {
    label: '管控策略场景',
    prop: 'scene',
    render: (h, scope) => {
      // scope.row.scene
      return h('span', {},getNameByCode(scope.row.scene,'strategy_scene'))
    }
  },
  // {
  //   label: '管控结束时间',
  //   prop: 'endTime',
  //   width:'120px',
  //   render:(h, scope)=>{
  //     return h('span', {},scope.row.restateTime ? handleFormatDate(new Date(scope.row.recordCreateDate).getTime() + Number(scope.row.restateTime.substring(0, scope.row.restateTime.length - 1)) * 1000 * 60 * 60, 3) : '-')
  //   }
  // },
  {
    label: '执行时间',
    prop: 'controlTime',
    // render: (h, scope) => {
    //   return h('span', {},moment(scope.controlTime).format('YYYY-MM-DD HH:mm:ss'))
    // }
  }
])
const tableData = ref([
  {
      name:'事故车道管控',
      scene:'应急事件',
      controlTime:'2021-09-01 10:00:00',
  }, {
      name:'事故车道管控',
      scene:'应急事件',
      controlTime:'2021-09-02 10:00:00',
  },
  {
      name:'事故车道管控',
      scene:'应急事件',
      controlTime:'2021-09-03 10:00:00',
  }, {
      name:'事故车道管控',
      scene:'应急事件',
      controlTime:'2021-09-04 10:00:00',
  }, {
      name:'事故车道管控',
      scene:'应急事件',
      controlTime:'2021-09-05 10:00:00',
  }, {
      name:'事故车道管控',
      scene:'应急事件',
      controlTime:'2021-09-06 10:00:00',
  },
  {
      name:'事故车道管控',
      scene:'应急事件',
      controlTime:'2021-09-07 10:00:00',
  },{
      name:'事故车道管控',
      scene:'应急事件',
      controlTime:'2021-09-08 10:00:00',
  }, {
      name:'事故车道管控',
      scene:'应急事件',
      controlTime:'2021-09-09 10:00:00',
  }, {
      name:'事故车道管控',
      scene:'应急事件',
      controlTime:'2021-09-10 10:00:00',
  }
])

// 获取所有设备
const getAllSubsetsBasedOnCodeApi = async()=>{
  const api = await proxy.$api();
  const res = await api.api.sysCategoryRest.getAllSubsetsBasedOnCode.request({
    code:'E',
    parentCode: "device_category"
  })
  if(res.success){
    // 车道指示器、情报板(可变情报板)、诱导屏(交通诱导板)、限速牌（可变限速标志）
    const codes = ['E_JT_ZSQ','E_JT_BXB','E_JT_YDB','E_JT_XSB']
    const list = res.result.filter((item:any)=>item.code&&codes.includes(item.code))
    const ids = list.map((item:any)=>item.id)
    countDeviceByCategoryIdsApi(ids)
  }
}
// 获取 设备 数量
const countDeviceByCategoryIdsApi = async(ids:any[])=>{
  const params = {
    ids:ids
  }
  const api = await proxy.$api();
  // const res = await api.api.deviceRest.countDeviceByCategoryIds.request(params)

  const codes = ['E_JT_ZSQ','E_JT_XBZ','E_JT_XHD','E_JT_XSB']
  const res = await api.api.datawayRest.transfer.request({array: true,method: "post",path: "/device/countDeviceByCategoryCodes",params: {deviceCategoryCodes: codes}});

  if(res&&res.success){
    const list = res.result
    numList.value.forEach((item:any)=>{
      if(item.name === '设备总数') {
        item.num =  list.find((itemCon:any)=>itemCon.deviceCategoryCode==='total')?.count
      } else {
        const arr = list.filter((itemCon:any)=>item.codes.includes(itemCon.deviceCategoryCode))
        item.num = arr.reduce((acc, it) => acc + (Number(it.count) || 0), 0);
      }
    })
  }

  const resStrategy = await api.api.opControlQueueRest.getStrategyUsageCountByType.request({projectId:app.projectId})
  if(resStrategy&&res.success){
    const listData = resStrategy.result
    cardList.value.forEach((item:any,index:number)=>{
      if(index==0){//车道指示器
        item.num = listData.find((item:any)=>item.type=='lane_control')?.count||0 //车道管控策略
      }
      if(index==1){//情报板
        item.num = listData.find((item:any)=>item.type=='route_guidance')?.count||0 //行车诱导策略
      }
      if(index==2){//诱导屏
        item.num = listData.find((item:any)=>item.type=='tiered_speed_limit')?.count||0 //分级限速策略
      }
      if(index==3){//限速牌
        item.num = listData.find((item:any)=>item.type=='ramp_control')?.count||0 //匝道管控策略
      }
    })
  }else{if(res){ ElMessage.error(res.message);}}
}

// 获取列表
const getListApi = async()=>{
  const params = {
    currPage: 1,
    pageSize: 10,
    params:{}
  }
  const api = await proxy.$api();
  const res = await api.api.opControlTaskRest.list.request(params)
  if(res && res.success) {
    tableData.value = res.result.list.map((item) => {return {...item, controlTime: moment(item.controlTime).format('YYYY-MM-DD HH:mm:ss')}})
  }

}
onMounted(()=>{
  getAllSubsetsBasedOnCodeApi()//管控统计数量
  getListApi()//获取列表
})
</script>

<style lang="scss" scoped>
*{
  margin:0;
  padding: 0;
}
ul,li{
  list-style: none;
}
.trafficControl{

  .card-title{
    margin: 15px 0 6px 0;
    display: block;
    font-family: PangMenZhengDao, PangMenZhengDao;
    font-weight: 400;
    font-size: 20px;
    text-shadow: 0px 4px 4px rgba(51,169,255,0.25);
    text-align: left;
    font-style: normal;
    text-transform: none;

    width: 183px;
    height: 29px;
    line-height: 29px;
    text-align: left;
    padding-left: 12px;
    background: url('@/assets/images/intelHighway/overview/cardBgLine.png') no-repeat bottom;
    background-size: 183px 12px;
  }
  .num-list{
    display: flex;
    justify-content: space-between;
    .num-list-item{
      width:114px;
      height: 88px;
      background: url('@/assets/images/intelHighway/rightComPanel/trafficControl/numberBg.png') no-repeat center;
      .num{
        font-family: PangMenZhengDao, PangMenZhengDao;
        font-weight: 400;
        font-size: 32px;
        text-shadow: 0px 4px 4px rgba(0,87,229,0.5);
        text-align: center;
        font-style: normal;
        text-transform: none;
        background: linear-gradient(180deg, #FFFFFF 51%, #1B57B9 100%);
        -webkit-background-clip: text;
        background-clip: text;
      }
      .name{
        font-family: PingFang SC, PingFang SC;
        font-weight: 400;
        font-size: 14px;
        color: #89C2FF;
        text-align: center;
        font-style: normal;
        text-transform: none;
        text-align: center;
        margin-top: 35px;
      }
    }
  }
  .card-list{
    margin-top: 20px;
    display: flex;
    justify-content: space-between;
    .card-list-item{
      width: 100px;
      height: 54px;
      background: url('@/assets/images/intelHighway/rightComPanel/trafficControl/tabBg.png') no-repeat center;
      .name{
        font-family: PingFang SC, PingFang SC;
        font-weight: 400;
        font-size: 12px;
        color: #DCF4FF;
        line-height: 22px;
        text-align: center;
        font-style: normal;
        text-transform: none;
      }
      .bottom-text{
        text-align: center;
        .title{
          font-family: PingFang SC, PingFang SC;
          font-weight: 400;
          font-size: 10px;
          color: #5ACBFF;
          line-height: 22px;
          text-align: center;
          font-style: normal;
          text-transform: none;
        }
        .num{
          font-family: PangMenZhengDao, PangMenZhengDao;
          font-weight: 400;
          font-size: 14px;
          color: #FFFFFF;
          line-height: 33px;
          text-align: center;
          font-style: normal;
          text-transform: none;
        }
        .unit{
          font-family: PingFang SC, PingFang SC;
          font-weight: 400;
          font-size: 10px;
          color: #FFFFFF;
          line-height: 22px;
          text-align: center;
          font-style: normal;
          text-transform: none;
        }
      }
    }
  }
}
</style>
