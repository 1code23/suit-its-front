<template>
  <div class="table-con-operation-com">
    <div class="table-con" style="height: 210px;" ref="tableBodyRef"  @mouseout="scrollResume" @mouseover="scrollPause">
      <div class="data-list" >
        <div class="content-item-li" v-for="(item, index) in dataList" :key="index">
          <img src="@/assets/images/intelHighway/operation/imgIcon.png"/>
          <div class="item-li-right">
            <div class="row">
              <span class="name">工单名称：</span>
              <span class="text" :title="item.name">{{item.name}}</span>
            </div>
            <div class="row">
              <span class="name">派单时间：</span>
              <span class="text">{{item?.dispatchTime||item?.diseaseDiscoverDate?moment(item.dispatchTime||item.diseaseDiscoverDate).format('YYYY-MM-DD HH:mm:ss'):"--"}}</span>
            </div>
            <!-- <span :class="`status ${getColorClass(item?.opEmergencyStatus)}`">{{getNameByCode(item?.opEmergencyStatus,'emergency_order_status')}}</span> -->
            <span :class="`status ${getColorClass(item?.opEmergencyStatus||item?.status)}`">{{item?.opEmergencyStatusName||item?.dicName}}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { getNameByCode } from '@/utils';
import useStore from '@/store';
import moment from 'moment';
import {smoothScrollTo} from '@/utils'
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
const props = defineProps({
  dataList:{
    type: Array,
    default: () => []
  },
  activeCode:{
    type: String,
    default: ''
  }
})
const tableBodyRef = ref()
const getColorClass = (value:string)=>{
  switch (value) {
    case 'em_unprocessed':
      return 'blue'
    case 'em_processing':
      return 'yellow'
    case 'em_documentation':
      return 'finish'
    case 'em_discontinue':
      return 'red'
  }
}

let scrollIndex = 0//滚动索引
let scrollResume = ()=>{}
let scrollPause = ()=>{}
const autoScroll = () => {
  const el = tableBodyRef.value
  if(!el) return
  scrollIndex+=1
  const scrollBottom = el.scrollHeight - (el.scrollTop + el.clientHeight)//距离底部距离
  if(scrollBottom<=0){//需要回到顶部
    scrollIndex = -1
  }
  let scrollTo = scrollIndex * 69
  smoothScrollTo(el,scrollTo,500)
}

const startAutoScroll = () => {
  const { pause, resume } = useIntervalFn(autoScroll, 2000)
  scrollPause = pause
  scrollResume = resume
}

onMounted(()=>{
  startAutoScroll()
})
</script>

<style lang="scss" scoped>
.table-con-operation-com{
  /* 修改滚动条样式 */
  ::-webkit-scrollbar {
    width: 7px;
  }
  ::-webkit-scrollbar-track {
    background-color: #002d53;
    border-radius: 5px;
  }
  ::-webkit-scrollbar-thumb {
    background-color: rgba(42, 156, 252,0.2);
    border-radius: 5px;
  }
  .table-con{
    overflow: auto;
  }
  .data-list{
    .content-item-li{
      position: relative;
      margin-top: 10px;
      height: 59px;
      background: rgba(19,84,133,0.3);
      border-radius: 0px 0px 0px 0px;
      display: flex;
      align-items: center;
      >img{
        width: 55px;
        height: 39px;
      }
      .item-li-right{
        padding-left: 15px;
        .row{
          font-family: PingFang SC, PingFang SC;
          font-weight: 400;
          font-size: 14px;
          color: #DCEEFF;
          text-align: left;
          font-style: normal;
          text-transform: none;
          .text{
            width: 200px;
            display:inline-block;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
        }
        .status{
          position: absolute;
          right: 0;
          top: 0;
          min-width: 55px;
          padding: 0 5px;
          height: 24px;
          font-family: PingFang SC, PingFang SC;
          font-weight: 500;
          font-size: 14px;
          color: #FFFFFF;
          text-align: center;
          font-style: normal;
          text-transform: none;
          border-bottom-left-radius: 20px;
          &.blue{
            background: linear-gradient( 270deg, #129CFF 0%, #12D8FF 100%);
          }
          &.yellow{
            background: linear-gradient( 270deg, #FF8412 0%, #FFAC12 100%);
          }
          &.finish{
            background: #0C497C;
          }
          &.red{
            background: red;
          }
        }
      }
    }
  }
}
</style>