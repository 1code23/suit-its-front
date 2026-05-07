<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-05-23 17:30:05
 * @Description: 
 * @FilePath: \suit-its-front\src\views\intelHighway\LeftComPanel\EmergencyManage\EmergencyEvent\index.vue
 * @LastEditTime: 2025-05-29 18:22:40
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<!-- 应急事件 -->
<template>
  <div class='emergency-event'>
    <!-- :icon="item.icon"  -->
    <CardBg class="card-bg" :icon='TitleIcon' title='应急事件'  height="295px">
      <template #con>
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
        <TableCon :is-show-index="true" height='150px' :table-header="tableHeader" marginbottom="2px" :isActiveRow="true" @handleClickRow="handleClickRow"
        :table-data="tableData"></TableCon>
      </template>
    </CardBg>
  </div>
</template>

<script lang='ts' setup>
const { intelHighway } = useStore();
import CardBg from '@/views/intelHighway/Components/CardBg/index.vue'
import TitleIcon from '@/assets/images/intelHighway/leftComPanel/emergencyEvent/titleIcon.png'//资产概览
// import TableCon from '@/views/intelHighway/Components/TableCon/index.vue'
import TableCon from '@/views/intelHighway/Components/TableCon/TableCon.vue'

import progress from '@/assets/images/intelHighway/leftComPanel/operationMonitoring/progress.png'
import add from '@/assets/images/intelHighway/leftComPanel/operationMonitoring/add.png'
import finish from '@/assets/images/intelHighway/leftComPanel/operationMonitoring/finish.png'

import { createPopWindow, removeDialog } from '@/views/intelHighway/MapPopupWindow/index'
import { transform } from 'html2canvas/dist/types/css/property-descriptors/transform'

import { ref,getCurrentInstance,onMounted } from 'vue'
const { proxy }: any = getCurrentInstance();
import useStore from '@/store';
const { app } = useStore();
import { ElMessage } from 'element-plus';
import moment from 'moment';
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
const tableHeader = ref([
   {
    label: '序号',
    width:'50px',
    prop: 'CustomSerialNumberField'
  },
  {
    label: '事件类型',
    prop: 'eventCategoryName'
  },
  {
    label: '位置',
    prop: 'mileageCur',
  },
  {
    label: '发生时间',
    prop: 'occurTime',
    width:'120px'
  }
])
const tableData = ref([
  // {
  //   type:'单车事故',
  //   position:'上行K+45',
  //   startTime:'2025-05-23 17:30:05'
  // },
  // {
  //   type:'抛洒物',
  //   position:'上行K+45',
  //   startTime:'2025-05-23 17:30:05'
  // },
  // {
  //   type:'异常停车',
  //   position:'上行K+45',
  //   startTime:'2025-05-23 17:30:05'
  // },
  // {
  //   type:'单车事故',
  //   position:'上行K+45',
  //   startTime:'2025-05-23 17:30:05'
  // }
])

const handleClickRow = (value:any)=>{
  if(!value.isSelect){
    intelHighway.showEventDetailProgress=false
    removeDialog('ProgressCom')
    return 
  }
  intelHighway.showEventDetailProgress=true
  intelHighway.eventDetail=value.row
  getExecute(value.row)
  createPopWindow(
    'ProgressCom', // DiseaseDetailsNotSent 未派单 DiseaseDetailsSend 派单
    {
      tag: 'ProgressCom',
      left: '50%',
      style:{
        transform: 'translateX(-50%)'
      },
      top: '90px',
      zIndex: 99999
    },
    value.row
  )
}
onMounted(() => {
  getList()
})
const getList = async () => {
  const api = await proxy.$api();
  const res = await api.api.opEmergencyRest.pageList.request({
    params:{projectId: app.projectId},
  });
  if (res && res.success) {
    // tableData.value=res.result.list||[]
    let arr=res.result.list||[]
    tableData.value = arr.map(item => {
      return {
        ...item, 
        mileageCur:(item.roadDirection||'')+' '+(item.mileage||''),
        occurTime: item.occurTime?moment(item.occurTime).format('YYYY-MM-DD HH:mm:ss'):''
      };
    });
     // 提取第一条数据并存储到store
    const firstData = tableData.value[0] || null;
    intelHighway.eventDetail=firstData
    calculateStatusCounts(tableData.value)
  } else {
    ElMessage.error(res?.message || '获取数据失败');
  }
}
function calculateStatusCounts(data) {
  // 获取今天的日期（YYYY-MM-DD格式）
  const today = moment().format('YYYY-MM-DD');
  data.forEach(item => {
     // 处理 status 为 event_processing 的数量（索引0）
    if (item.status === 'event_processing') {
      statusList.value[0].num++;
    }
    // 处理 occurTime 为今天的数量（索引1）
    if (item.occurTime) {
      const occurDate = moment(item.occurTime).format('YYYY-MM-DD');
      if (occurDate === today) {
        statusList.value[1].num++;
      }
    }
    // 处理 emergencyEndTime 为今天的数量（索引2）
    if (item.emergencyEndTime) {
      const endDate = moment(item.emergencyEndTime).format('YYYY-MM-DD');
      if (endDate === today) {
        statusList.value[2].num++;
      }
    }
  });
  return statusList;
}
const getExecute = async (row) =>{
  let obj={
    eventCategoryId: row.eventCategoryId,
    id: row.id,
    type: "road_event",
    params: {
      attachedFactor: row.attachedFactor,
      occupiedLane: row.occupiedLane,
      useSide: row.useSide, 
      structureId: row.structureId
    },
  }
  const api = await proxy.$api();
  const res = await api.api.opStrategyBodyRest.execute.request(obj);
  if (res && res.success) {
    intelHighway.execute=res.result||{}
  } else {
    ElMessage.error(res?.message || '获取数据失败');
  }
}
</script>

<style lang="scss" scoped>
*{
  margin: 0;
  padding: 0;
}
ul,li{
  list-style: none;
}
.emergency-event{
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