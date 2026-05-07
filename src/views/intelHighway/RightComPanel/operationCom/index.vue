<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-05-19 11:18:47
 * @Description: 
 * @FilePath: \suit-its-front-yangxin\src\views\intelHighway\RightComPanel\operationCom\index.vue
 * @LastEditTime: 2025-06-25 18:33:38
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<!-- 智慧运营 -->
<template>
   <CardBg class="card-bg" title='智慧运营' :icon="operation" height="472px">
    <template #con>
      <div class="operation-com">
        <div class="top-tab">
          <div :class="`top-tab-item ${item.code==activeCode?'active':''}`" v-for="(item,index) in tabItemList" :key="index" @click='handleClick(item,index)'>
            <div class="tab-item-content">
              <div class="name">{{item.name}}</div>
              <div class="row">
                <div class="content-item">
                  <span class="number">{{item.noDispose}}</span>
                  <span class="name">{{item.name=='设施病害联系单'||item.name=='设备故障联系单'?'待维修':'待处置'}}</span>
                </div>
                <div class="content-item">
                  <span class="number">{{item.processing}}</span>
                  <span class="name">{{item.name=='设施病害联系单'||item.name=='设备故障联系单'?'待处置':'处置中'}}</span>
                </div>
                <div class="content-item">
                  <span class="number">{{item.archive}}</span>
                  <span class="name">{{item.name=='设施病害联系单'||item.name=='设备故障联系单'?'结束':'归档'}}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <TableCon v-if="dataList.length" :dataList='dataList' :activeCode="activeCode"></TableCon>
        <noData v-if="!dataList.length" style="margin-top: 40px;height: 50%;"></noData>
      </div>
  </template>
  </CardBg>
</template>

<script lang='ts' setup>
import noData from '@/views/intelHighway/Components/NoData/index.vue'
import CardBg from '@/views/intelHighway/Components/CardBg/index.vue'
import operation from '@/assets/images/intelHighway/operation/operation.png'//智慧运营
import TableCon from './tableCon.vue'
import useStore from '@/store';
import moment from 'moment';
const { app } = useStore();
const { proxy }: any = getCurrentInstance();

const activeTabIndex = ref(0);
const activeCode = ref('em_rescue')
const tabItemList = ref([
  {
    name:'今日应急救援',
    code:'em_rescue',
    noDispose:0,//待处置
    processing:0,//处置中
    archive:0,//归档
  },{
    name:'今日应急巡视',
    code:'em_inspection',
    noDispose:0,//待处置
    processing:0,//处置中
    archive:0,//归档
  },{
    name:'设施病害联系单',
    code:'facility_disease',
    noDispose:0,//待处置
    processing:0,//处置中
    archive:0,//归档
  },{
    name:'今日应急养护',
    code:'em_maintain',
    noDispose:0,//待处置
    processing:0,//处置中
    archive:0,//归档
  },{
    name:'今日应急外协',
    code:'em_external',
    noDispose:0,//待处置
    processing:0,//处置中
    archive:0,//归档
  },{
    name:'设备故障联系单',
    code:'device_disease',
    noDispose:0,//待处置
    processing:0,//处置中
    archive:0,//归档
  }
])
const allDataList = ref({
  'em_rescue':[],//今日应急救援
  'em_inspection':[],//今日应急巡视
  'facility_disease':[],//设施病害联系单
  'em_maintain':[],//今日应急养护
  'em_external':[],//今日应急外协
  'device_disease':[]//设备故障联系单
})
const dataList = ref<any[]>([])
const handleClick = (item:any,index:any) => {
  activeTabIndex.value = index
  activeCode.value = item.code
  if(item.code=='facility_disease'||item.code=='device_disease'){
    getListApi({type:item.code,startTime:moment().format('YYYY-MM-DD 00:00:00'), endTime:moment().format('YYYY-MM-DD 23:59:59')},index)
  }else{
    getListApi({emergencyOrderClass:item.code,startTime:moment().format('YYYY-MM-DD 00:00:00'), endTime:moment().format('YYYY-MM-DD 23:59:59')},index)
  }
}

const initList = async()=>{
  getListApi({emergencyOrderClass:'em_rescue',startTime:moment().format('YYYY-MM-DD 00:00:00'), endTime:moment().format('YYYY-MM-DD 23:59:59')},0)//今日应急救援
  getCountStatusApi(0,'em_rescue',moment().format('YYYY-MM-DD 00:00:00'), moment().format('YYYY-MM-DD 23:59:59'))
  getCountStatusApi(1,'em_inspection',moment().format('YYYY-MM-DD 00:00:00'), moment().format('YYYY-MM-DD 23:59:59'))
  getCountStatusApi(2,'startTime',moment().format('YYYY-MM-DD 00:00:00'), moment().format('YYYY-MM-DD 23:59:59'))
  getCountStatusApi(3,'em_maintain',moment().format('YYYY-MM-DD 00:00:00'), moment().format('YYYY-MM-DD 23:59:59'))
  getCountStatusApi(4,'em_external',moment().format('YYYY-MM-DD 00:00:00'), moment().format('YYYY-MM-DD 23:59:59'))
  getCountStatusApi(5,'device_disease',moment().format('YYYY-MM-DD 00:00:00'), moment().format('YYYY-MM-DD 23:59:59'))
}
const getListApi = async(obj:any,index:number)=>{
  const params:any = {
    currPage: 1,
    pageSize: 10000,
    params:{
      projectId: app.projectId,
    }
  }
  params.params = {...params.params,...obj}
  const api = await proxy.$api();
  let res:any
  if(obj?.type=='facility_disease'||obj?.type=='device_disease'){
    res = await api.api.opDiseaseOrderRelateRest.list.request(params);
  }else{
    res = await api.api.opEmergencyOrderRest.list.request(params);
  }
  if(res.success){
      allDataList.value[params.params.emergencyOrderClass||params.params.type] = res.result.list
      dataList.value = allDataList.value[activeCode.value]
      const type = obj?.emergencyOrderClass||obj?.type
      getCountStatusApi(index,type,obj.startTime,obj.endTime)
    }
}
const getCountStatusApi = async(index:number,type:string,startTime:string,endTime:string)=>{
  const params = {
    projectId: app.projectId,
    startTime,
    endTime,
  } as any
  if(type=='facility_disease'||type=='device_disease'){
    delete params.emergencyOrderClass
    params.type = type
  }else{
    delete params.type
    params.emergencyOrderClass = type
  }
  let res
  if(params.type){
    const api = await proxy.$api();
    res = await api.api.opDiseaseOrderRelateRest.statisticsRepairStatus.request(params)
    if(res && res.success) {
      tabItemList.value[index].noDispose = res.result.find((item:any)=>item.diseaseRepairStatusName=='待维修')?.count||0
      tabItemList.value[index].processing = res.result.find((item:any)=>item.diseaseRepairStatusName=='维修中')?.count||0
      tabItemList.value[index].archive = res.result.find((item:any)=>item.diseaseRepairStatusName=='已完成')?.count||0
    }
  }else{
    const api = await proxy.$api();
    res = await api.api.opEmergencyOrderRest.countStatus.request(params)
    if(res && res.success) {
      tabItemList.value[index].noDispose = res.result.find((item:any)=>item.opEmergencyStatusName=='待处置')?.count||0
      tabItemList.value[index].processing = res.result.find((item:any)=>item.opEmergencyStatusName=='处置中')?.count||0
      tabItemList.value[index].archive = res.result.find((item:any)=>item.opEmergencyStatusName=='归档')?.count||0
    }
  }
 
}
watch(()=>activeCode.value,(value:string)=>{
  dataList.value = []
  nextTick(()=>{
    dataList.value = allDataList.value[value]
  })
  
},{
  immediate:true
})
onMounted(()=>{
  initList()
})
</script>

<style lang='scss' scoped>
.operation-com{
  .top-tab{
    display: flex;
    flex-wrap: wrap;
    padding-top: 16px;
    
    .top-tab-item{
      width: 33.3%;
      cursor: pointer;
      &.active{
        .tab-item-content{
          background: url('@/assets/images/intelHighway/operation/tabBgActive.png') no-repeat center;
          .row{
            .number{
              color: #F9F9F9;
            }
            .name{
              color: #DCFBFF;
            }
          }
        }
      }
      .tab-item-content{
        width: 136px;
        height: 87px;
        margin-bottom: 8px;
        // padding: 0 15px;
        line-height: 35px;
        background: url('@/assets/images/intelHighway/operation/tabBg.png') no-repeat center;
        .name{
          font-family: PingFang SC, PingFang SC;
          font-weight: 400;
          font-size: 16px;
          color: #5ACBFF;
          text-align: center;
          font-style: normal;
          text-transform: none;
        }
        .row{
          display: flex;
          line-height: 20px;
          align-items: center;
          text-align: center;
          justify-content: space-between;
          .content-item{
            display: flex;
            flex-direction: column;
            flex: 1;
            .number{
              font-family: PangMenZhengDao, PangMenZhengDao;
              font-weight: 400;
              padding-top: 8px;
              font-size: 14px;
              color: #5ACBFF;
              line-height: 20px;
              text-align: center;
              font-style: normal;
              text-transform: none;
            }
            .name{
              font-family: PingFang SC, PingFang SC;
              font-weight: 400;
              font-size: 10px;
              color: #5ACBFF;
              line-height: 22px;
              text-align: center;
              font-style: normal;
              text-transform: none;
            }
          }
        }
      }
    }
  }

}
</style>