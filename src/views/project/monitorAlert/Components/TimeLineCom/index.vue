<template>
  <div class="time-line-com">
    <ul>
      <li class="row" v-for="(item,index) in timeLineList" :key="index">
        <div class="row-content">
          <span class="row-title">{{item.content}}</span>
          <div class="row-right">
            <span class="name">{{item.createUserName}}</span>
            <span class="time">{{item?.recordCreateDate?moment(item.recordCreateDat).format('YYYY-MM-DD HH:mm:ss'):'--'}}</span>
            <!-- <el-button type='primary'>关联巡视工单</el-button> -->
            <el-button class="btn-primary" v-if="item.btnText" type="primary" color="#4f7aff" @click="handleBtn(item.btnText)">{{ item.btnText }}</el-button> 
          </div>
        </div>
      </li>
    </ul>
    <div v-if='!timeLineList.length' class="no-data">未处置</div>
  </div>
</template>

<script lang='ts' setup>
import moment from 'moment'

const { proxy }: any = getCurrentInstance()
const emits = defineEmits(['handleBtn'])
const props = defineProps({
  info:{
    type:Object,
    default:()=>{}
  }
})
const timeLineList = ref<any>([])//时间线列表
const handleBtn = (text:string)=>{
  emits('handleBtn',text)
}
async function getDetailListApi (){
  console.log(props.info,'99999999999998777776')
  if(!props.info?.id) return 
  const api = await proxy.$api();
  // 7797
  const res = await api.api.opEmergencyRest.getLogs.request({'opAlertId':props.info?.id})
  if(res.success){
    timeLineList.value = res.result
  }
}
onMounted(()=>{
  getDetailListApi()
})
</script>

<style lang='scss' scoped>
.time-line-com{
  padding-top: 20px;
  ul{
    li.row{
      position: relative;
      font-size: 14px;
      border:1px solid transparent;
      border-left: 2px solid #E5E5E5;
      height: 40px;
      line-height: 40px;
      &:nth-last-child(1){
        border-left-color:transparent;
      }
      &::before{
        content:'';
        display: inline-block;
        position: absolute;
        width: 10px;
        height: 10px;
        background:#20417C ;
        // margin-top: 15px;
        border-radius: 50%;
        margin-left: -6px;
      }
      .row-content{
        display: flex;
        margin-top:-15px;
        // margin-top: -30px;
        .row-title{
          padding-left: 20px;
          vertical-align: middle;
          width: 200px;
          color: #888;
        }
        .row-right{
          .name{
            display: inline-block;
            min-width: 80px;
            padding-right: 10px;
          }
          .time{

          }
          .btn-primary{
            margin-left: 20px;
            width: auto;font-size: 12px;
            font-weight:800;
          }
        }
      }
    
    }
  }
  .no-data{
    color: #888;
    text-align: center;
  }
}
</style>