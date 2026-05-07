<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-06-10 15:54:58
 * @Description: 实时预警
 * @FilePath: \suit-its-front\src\views\intelHighway\LeftComPanel\operationMonitoring\InRealTimeTableCon.vue
 * @LastEditTime: 2025-06-10 17:45:48
 * @LastEditors: tianmengxue 3117180756@qq.com
 *
-->

<template>
  <div class="InRealTimeTableCon">

    <el-scrollbar style="height: 200px;">
      <noData v-if="!tableList.length" style="margin-top: 40px;"></noData>
      <div class="tab-list">
        <div class="tab-list-item" v-for="(item,index) in tableList" :key="index">
          <span class="item-left">
            <div v-if="item.sourceType === 'channel:future_weather'" class="status-or-num" :style="`color:${getColorByWarningLevel(item?.alertLevelNo)};`">{{ getName(item.alertType) }}</div>
            <div v-else class="status-or-num" :style="`color:${getColorByWarningLevel(item?.alertLevelNo)};`">{{item?.alertValue||'--'}}</div>
            <div class="name">
              {{item?.alertLevel}}
            </div>
          </span>
          <span class="item-right">
            <div class="row">
              <div v-if="item.sourceType === 'channel:future_weather'" style="display: inline-block; width: calc(100% - 5px); white-space: nowrap;overflow: hidden;text-overflow: ellipsis;" :title="item?.structureName?.split('_')?.splice(1,Math.min(item?.structureName.split('_').length, 2)).join('>') + '(' + item?.structureStartMileage + '~' + item?.structureEndMileage +')'">
                报警位置：{{item?.structureName?.split('_')?.splice(1,Math.min(item?.structureName.split('_').length, 2)).join('>')}}({{ item?.structureStartMileage||'--' }}~{{item?.structureEndMileage||'--'}})
              </div>
              <div v-else style="display: inline-block; width: calc(100% - 5px); white-space: nowrap;overflow: hidden;text-overflow: ellipsis;" :title="item?.structureName?.split('_')?.splice(1,Math.min(item?.structureName.split('_').length, 2)).join('>') + '(' + item?.startMileage + '~' + item?.endMileage +')'">
                报警位置：{{item?.structureName?.split('_')?.splice(1,Math.min(item?.structureName.split('_').length, 2)).join('>')}}({{ item?.startMileage||'--' }}~{{item?.endMileage||'--'}})
              </div>
            </div>
            <div class="row">
              <span class="name">预警时间：</span>
              <span class="time">{{item?.startDate?moment(item.startDate).format('YYYY-MM-DD HH:mm:ss'):'--'}}</span>
            </div>
          </span>
        </div>
      </div>
    </el-scrollbar>
  </div>
</template>

<script setup lang="ts">
import noData from '@/views/intelHighway/Components/NoData/index.vue'
import moment from 'moment'
import useStore from '@/store';
const { app } = useStore();

const { proxy }: any = getCurrentInstance();
const emits = defineEmits(['setDataList'])
const props = defineProps({
  activeTitle:{
    type:String,
    default:''
  }
})

//传字典值返回字典name
const getName = data => {
  return data
    ? app.dictMap['meteorological_warning_type'].find(item => item.code == data)
      ?.name
    : '';
};

const tableList = ref<any[]>([
  {
    name:'中度拥堵',
    status:'78',
    position:'大旺垌隧道1# ＞上行 （K4+100~K4+200）',
    time:'2020-09-28 16:30:25',
    class:'orange'
  },
  {
    name:'低风险',
    status:'58',
    position:'大旺垌隧道1# ＞上行 （K4+100~K4+200）',
    time:'2020-09-28 16:30:25',
    class:'yellow'
  },
  {
    name:'黄色预警',
    status:'暴雨',
    position:'大旺垌隧道1# ＞上行 （K4+100~K4+200）',
    time:'2020-09-28 16:30:25',
    class:'yellow'
  }
])
const getColorByWarningLevel = level => {
  switch (level) {
    case 1:
      return  '#B71414'
    case 2:
      return '#E37520'
    case 3:
      return '#4AA460'
  }
};
// 查询列表接口
async function getListApi() {
  const params = {
    params: {
      alertCategory:'future',
      dealStatus:'unprocessed',
      projectId: app.projectId,
      sourceType:'structure:future_congestion',//来源类型 'structure:future_danger',  'channel:future_weather',
      alertLevelNo:null
    },
  sortRule: ''
  }
  if(props.activeTitle=='拥堵预警'){
    params.params.sourceType = 'structure:future_congestion'
  }
  if(props.activeTitle=='风险预警'){
    params.params.sourceType = 'structure:future_danger'
  }
  if(props.activeTitle=='气象预警'){
    params.params.sourceType = 'channel:future_weather'
  }
  const api = await proxy.$api();
  const res = await api.api.opAlertRest.list.request(params);
  if (res && res.success) {
    tableList.value = res.result.list;
    emits('setDataList',tableList.value)

  }
}
watch(()=>props.activeTitle,()=>{
  getListApi()
},{
  immediate:true
})
</script>

<style lang="scss" scoped>
.InRealTimeTableCon{
  .tab-list{
    padding-top: 15px;
    .tab-list-item{
      display: flex;
      align-items: center;
      margin-bottom: 14px;
      &:last-child{
        margin-bottom: 0px;
      }
      .item-left,.item-right{
        display: inline-block;
        vertical-align: middle;
      }
      .item-left{
        width: 84px;
        height: 52px;
        background: url('@/assets/images/intelHighway/leftComPanel/operationMonitoring/leftBg.png') no-repeat center;
        background-size: 100% 100%;
        border-radius: 0px 0px 0px 0px;
        .status-or-num{
          padding-top: 4px;
          text-align:center;
          height: 25px;
          font-family: PingFang SC, PingFang SC;
          font-weight: 500;
          font-size: 14px;
          text-shadow: 0px 4px 4px rgba(62,14,14,0.5);
          text-align: center;
          font-style: normal;
          text-transform: none;
        }
        .name{
          font-family: PingFang SC, PingFang SC;
          font-weight: 500;
          font-size: 14px;
          color: #FFFFFF;
          text-shadow: 0px 4px 4px #3E0E0E;
          text-align: center;
          font-style: normal;
          text-transform: none;
          // margin-top: 25px;
        }
      }

      .item-right{
        padding-left: 30px;
        width: 351px;
        height: 46px;
        margin-left: -17px;
        background: url('@/assets/images/intelHighway/leftComPanel/operationMonitoring/rightBg.png') no-repeat center;
        background-size: 100% 100%;
        padding-top: 3px;
        .row{
          line-height: 20px;
          font-family: PingFang SC, PingFang SC;
          font-weight: 400;
          font-size: 12px;
          color: #D2E4F5;
          text-align: left;
          font-style: normal;
          text-transform: none;
        }
      }

    }
  }
}
</style>
