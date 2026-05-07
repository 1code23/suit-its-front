<template>
  <div class="list-con-perception-com">
    <!-- <el-scrollbar :style="`height: ${height}`" ref="tableBodyRef" @mouseout="scrollResume" @mouseover="scrollPause"> -->
    <div class="tableCon" :style="`height: ${height}`" ref="tableBodyRef" @mouseout="scrollResume" @mouseover="scrollPause">
      <div v-infinite-scroll="handleLoad" :infinite-scroll-distance="10"
        :infinite-scroll-immediate="false"
        :infinite-scroll-delay="200">
        <div class="tab-list" v-if="activeTitle=='视频报警'">
          <div class="tab-list-item" v-for="(item,index) in dataList" :key="index">
            <span class="item-left">
              <div class="name">
                {{getNameByCode(item.alertType,'video_alarm_type') }}
              </div>
            </span>
            <span class="item-right">
              <div class="row">
                <span class="name">报警位置：</span>
                <span class="position">
                  <span v-if="item?.structureName" :title="`${item.structureName.split('_').slice(-2).join('>')}(${ item?.startMileage||'--' }~${item?.endMileage||'--'})`">
                    {{item.structureName.split('_').slice(-2).join('>')}}({{ item?.startMileage||'--' }}~{{item?.endMileage||'--'}})
                  </span>
                </span>
              </div>
              <div class="row">
                <span class="name">报警时间：</span>
                <span class="time" >{{item.startDate?moment(item.startDate).format('YYYY-MM-DD HH:mm:ss'):'--'}}</span>
              </div>
            </span>
          </div>
        </div>
        <div class="tab-list" v-if="activeTitle=='交通态势'||activeTitle=='气象环境'||activeTitle=='设备故障'||activeTitle=='电力系统'||activeTitle=='边坡安全'||activeTitle=='设备指标'">
          <div class="tab-list-item" v-for="(item,index) in dataList" :key="index">
            <span class="item-left">
              <div class="name">
                {{ item?.alertLevel||'--' }}
              </div>
            </span>
            <span class="item-right">
              <div class="row">
                <span class="name">报警位置：</span>
                <span class="position">
                  <span v-if="item?.structureName" :title="`${item.structureName.split('_').slice(-2).join('>')}(${item?.startMileage||'--'}~${item?.endMileage||'--'})`">
                    {{item.structureName.split('_').slice(-2).join('>')}}({{ item?.startMileage||'--' }}~{{item?.endMileage||'--'}})
                  </span>
                </span>
              </div>
              <div class="row">
                <span class="name">报警时间：</span>
                <span class="time">{{item.startDate?moment(item.startDate).format('YYYY-MM-DD HH:mm:ss'):'--'}}</span>
              </div>
            </span>
          </div>
        </div>
        <div class="tab-list" v-if="activeTitle=='重点车辆'">
          <div class="tab-list-item" v-for="(item,index) in dataList" :key="index">
            <span class="item-left">
              <div class="name">
                {{ dictTypeChange(app.dictMap['vehicle_alert_type'],item.alertType) }}
              </div>
            </span>
            <span class="item-right">
              <div class="row">
                <span class="name">报警位置：</span>
                <span class="position">
                  <span v-if="item?.structureName" :title="`${item.structureName.split('_').slice(-2).join('>')}(${item?.startMileage||'--'}~${item?.endMileage||'--'})`">
                    {{item.structureName.split('_').slice(-2).join('>')}}({{ item?.startMileage||'--' }}~{{item?.endMileage||'--'}})
                  </span>
                </span>
              </div>
              <div class="row">
                <span class="name">报警时间：</span>
                <span class="time">{{item.startDate?moment(item.startDate).format('YYYY-MM-DD HH:mm:ss'):'--'}}</span>
              </div>
            </span>
          </div>
        </div>
      </div>
      <noData v-if="!dataList.length" style="height: 50%;margin-top: 30px;" ></noData>
    </div>
    <!-- </el-scrollbar> -->
  </div>
</template>

<script lang="ts" setup>
import noData from '@/views/intelHighway/Components/NoData/index.vue'
import {getAssetsFile,getNameByCode} from '@/utils/index'
import {smoothScrollTo} from '@/utils'
import { dictTypeChange } from '@/utils/filter.ts';
import moment from 'moment';
import useStore from '@/store';
const { app } = useStore();
const props = defineProps({
  height:{
    type:String,
    default:'250px'
  },
  activeTitle:{
    type:String,
    default:''
  },
  requestApi:{
    type:Function,
    default:()=>{
      return null
      // Promise.resolve({ success: true, result: [] })
    }
  }
})
const tableBodyRef = ref()
const currPage = ref(1)
const totalPage = ref(1)
const isRotating = ref(false)
const dataList = ref<any[]>([])
let scrollIndex = 0//滚动索引
// 加载更多
function handleLoad (){
  currPage.value+=1
  getListApi()
}
let scrollResume = ()=>{}
let scrollPause = ()=>{}
// 获取列表
const getListApi = (value?:number, title?: string)=>{
  if(value){
    currPage.value = value
  }
  if(value==1){
    scrollPause()
    scrollIndex = 0
    // autoScroll()
    startAutoScroll()
  }
  if(totalPage.value!=0&&currPage.value>totalPage.value){
    return //页码超出
  }
  if(currPage.value==1){
    dataList.value = []
  }
    isRotating.value = true;
    props.requestApi(currPage.value, title).then((value:any)=>{
      isRotating.value = false;
      const {res,page} = value
      currPage.value = page
      if(res.success){
        dataList.value = [...dataList.value,...res.result.list]
        totalPage.value = res.result.totalPage
      }
    })
}

const autoScroll = () => {
  const el = tableBodyRef.value
  if(!el) return
  scrollIndex+=1
  const scrollBottom = el.scrollHeight - (el.scrollTop + el.clientHeight)//距离底部距离
  if(scrollBottom<=0){//需要回到顶部
    scrollIndex = 0
  }
  let scrollTo = scrollIndex * 66
  smoothScrollTo(el,scrollTo,500)
}

const startAutoScroll = () => {
  const { pause, resume } = useIntervalFn(autoScroll, 2000)
  scrollPause = pause
  scrollResume = resume
}
watch(()=>props.requestApi,(value)=>{
  if(value){
    getListApi(1)
  }
},{
  deep:true,
  immediate:true
})
onMounted(()=>{
  dataList.value = []
  currPage.value = 1
})
defineExpose({
  getListApi,
  dataList,
})
</script>

<style lang="scss" scoped>
.list-con-perception-com{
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
  .tableCon{
    overflow-y: auto;
  }
  .tab-list{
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
        background: url('@/assets/images/intelHighway/perception/item-left.png') no-repeat center;
        background-size: 100% 100%;
        border-radius: 0px 0px 0px 0px;
        .name{
          font-family: PingFang SC, PingFang SC;
          font-weight: 500;
          font-size: 14px;
          color: #FFFFFF;
          text-shadow: 0px 4px 4px #3E0E0E;
          text-align: center;
          font-style: normal;
          text-transform: none;
          margin-top: 25px;
        }
      }
      .item-right{
        padding-left: 30px;
        width: 351px;
        height: 46px;
        margin-left: -17px;
        background: url('@/assets/images/intelHighway/perception/item-right.png') no-repeat center;
        background-size: 100% 100%;
        padding-top: 3px;


        .row{
          white-space:nowrap;
          text-overflow: ellipsis;
          overflow: hidden;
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
