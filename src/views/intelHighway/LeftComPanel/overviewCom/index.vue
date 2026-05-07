<!-- 资产概览 -->
<template>
  <CardBg class="card-bg" title='资产概览' :icon="overview"  height="472px">
    <template #con>
      <div class="overview-com">
        <div class="card-title">设施资产</div>
        <ul class="facility-list">
          <li v-for="(item,index) in facilityList" :key="index">
            <div class="facility-item">
              <img :src="getAssetsFile(`images/intelHighway/overview/facility${index+1}.png`)">
              <div class="facility-right">
                <div class="facility-title">{{item.name}}/{{item.unit}}</div>
                <img class="line" :src='line' />
                <div class="num">{{item.num}}</div>
              </div>
            </div>
          </li>
        </ul>
        <div class="card-title">设备资产</div>
        <ul class="equipment-list">
          <li v-for="(item,index) in equipmentList" :key="index">
            <div class="equipment-item">
              <div class="equipment-left">
                <img :src="getAssetsFile(`images/intelHighway/overview/equipment${index+1}.png`)">
              </div>
              <div class="equipment-right">
                <div class="num">{{item.num}}</div>
                <div class="name">{{item.name}}</div>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </template>
  </CardBg>
</template>

<script lang='ts' setup>
import CardBg from '@/views/intelHighway/Components/CardBg/index.vue'
import overview from '@/assets/images/intelHighway/overview/overview.png'//资产概览
import line from '@/assets/images/intelHighway/overview/line.png'
import { getAssetsFile } from '@/utils/index'
import useStore from '@/store';
const {  app } = useStore();
const { proxy }: any = getCurrentInstance();
const facilityList = ref([//设施
  {
    name:'总里程',
    unit:'km',
    num:'141.73',
  },
  {
    name:'桥梁',
    unit:'座',
    num:0,
    code:'bridge'
  },
  {
    name:'隧道',
    unit:'条',
    num:0,
    code:'tunnel'
  },
  {
    name:'服务区',
    unit:'个',
    num:0,
    code:'service_area'
  },
  {
    name:'收费站',
    unit:'个',
    num:0,
    code:'toll_station'
  },
  {
    name:'基地',
    unit:'座',
    num:0,
    code:''
  }
])
const equipmentList = ref([//设备
  {
    name:'设备总数',
    num:0,
    codes:[]
  },
  {
    name:'摄像头',
    num:0,
    codes:['E_SP_YSXJ','E_SP_QJ','E_SP_GQS','E_SP_BQS','E_SP_QJS','E_SP_SXJ']
  },
  {
    name:'雷达',
    num:0,
    codes:['E_JT_BLD']
  },
  {
    name:'可变情报板',
    num:0,
    codes:['E_JT_XBZ', 'E_JT_XSB']
  },
  {
    name:'车道指示器',
    num:0,
    codes:['E_JT_ZSQ']
  },
  // {
  //   name:'门架',
  //   num:0,
  // },
  {
    name:'风机',
    num:0,
    codes: ['E_TF_ZFJ','E_TF_SFJ','E_TF_HFJ','E_TF_LFJ']
  },
  {
    name:'照明',
    num:0,
    codes:['E_ZM_ZZM','E_ZM_LD']
  },
  {
    name:'气象监测仪',
    num:0,
    codes: ['E_HJ_QXJCY']
  },
])
// 设施资产
const countByStructureTypeApi = async()=>{
  const api = await proxy.$api();
  const res = await api.api.structureRest.countByStructureType.request({projectId:app.projectId});
  if(res&&res.success){
    const list = res.result
    facilityList.value.forEach((item:any)=>{
      if(item?.code){
        item.num = list.find((itemCon:any)=>itemCon.attribute===item.code||itemCon.structureType===item.code)?.count
      }
    })
  }
}
// 基地
const getBaseListApi = async()=>{
  const params = {
    currPage: 1,
    pageSize: 1,
    params:{
      projectId: app.projectId
    }
  }
  const api = await proxy.$api();
  const res = await api.api.opStationRest.list.request(params);
  if(res&&res.success){
    facilityList.value.slice(-1)[0].num=res.result.total
  }
}


// 设备资产
const getAllSubsetsBasedOnCodeApi = async()=>{
  // 摄像机(E_SP_QJ,E_SP_GQS,E_SP_BQS,E_SP_QJS,E_SP_SXJ)、雷达(E_JT_BLD)、可变情报板(E_JT_XBZ)、车道指示器(E_JT_ZSQ)、门架(暂时不显示)、风机(E_TF_ZFJ、E_TF_SFJ、E_TF_HFJ、E_TF_LFJ)、照明(E_ZM_ZZM  E_ZM_LD)、气象监测仪(E_HJ_QXJCY)
  const codes = ['E_SP_YSXJ','E_SP_QJ','E_SP_GQS','E_SP_BQS','E_SP_QJS','E_SP_SXJ','E_JT_BLD','E_JT_XBZ','E_JT_XSB','E_JT_ZSQ','E_TF_ZFJ','E_TF_SFJ','E_TF_HFJ','E_TF_LFJ','E_ZM_ZZM','E_ZM_LD','E_HJ_QXJCY']
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request({array: true,method: "post",path: "/device/countDeviceByCategoryCodes",params: {deviceCategoryCodes: codes}});
  if(res&&res.success){
    const list = res.result
    equipmentList.value.forEach((item:any)=>{
      if(item.name === '设备总数') {
        item.num =  list.find((itemCon:any)=>itemCon.deviceCategoryCode==='total')?.count
      } else {
        const arr = list.filter((itemCon:any)=>item.codes.includes(itemCon.deviceCategoryCode))
        item.num = arr.reduce((acc, it) => acc + (Number(it.count) || 0), 0);
      }
    })
  }





  // const api = await proxy.$api();
  // const res = await api.api.sysCategoryRest.getAllSubsetsBasedOnCode.request({
  //   code:'E',
  //   parentCode: "device_category"
  // })
  // if(res.success){
  //   // 摄像机(E_SP_QJ,E_SP_GQS,E_SP_BQS,E_SP_QJS,E_SP_SXJ)、雷达(E_JT_BLD)、可变情报板(E_JT_XBZ)、车道指示器(E_JT_ZSQ)、门架(暂时不显示)、风机(E_TF_ZFJ、E_TF_SFJ、E_TF_HFJ、E_TF_LFJ)、照明(E_ZM_ZZM  E_ZM_LD)、气象监测仪(E_HJ_QXJCY)
  //   const codes = ['E_SP_QJ','E_SP_GQS','E_SP_BQS','E_SP_QJS','E_SP_SXJ','E_JT_BLD','E_JT_XBZ','E_JT_ZSQ','E_JT_XBZ_MXP','E_TF_ZFJ','E_TF_SFJ','E_TF_HFJ','E_TF_LFJ','E_ZM_ZZM','E_ZM_LD']
  //   const list = res.result.filter((item:any)=>item.code&&codes.includes(item.code))
  //   const ids = list.map((item:any)=>item.id)
  //   countDeviceByCategoryIdsApi(ids)
  // }
}
// 设备资产 数量
const countDeviceByCategoryIdsApi = async(ids:any[])=>{
  const params = {
    ids:ids
  }
  const api = await proxy.$api();
  const res = await api.api.deviceRest.countDeviceByCategoryIds.request(params)
  if(res&&res.success){
    const list = res.result
    equipmentList.value.forEach((item:any,index:number)=>{
      if(index==0){//总数
        item.num = list.slice(-1)[0].count
      }
      if(index==1){//摄像头
        item.num = list.find((item:any)=>item.deviceCategoryName=='摄像机').count
      }
      if(index==2){//雷达
        item.num = list.find((item:any)=>item.deviceCategoryName=='毫米波雷达').count
      }
      if(index==3){//可变情报板
        item.num = list.find((item:any)=>item.deviceCategoryName=='可变情报板').count
      }
      if(index==4){//车道指示器
        item.num = list.find((item:any)=>item.deviceCategoryName=='车道指示器').count
      }
      if(index==5){//门架
        item.num = list.find((item:any)=>item.deviceCategoryName=='门架式信息发布屏').count
      }
      if(index==6){//风机
        item.num = list.find((item:any)=>item.deviceCategoryName=='射流风机').count
      }
      if(index==7){//照明
        item.num = list.find((item:any)=>item.deviceCategoryName=='路灯').count+list.find((item:any)=>item.deviceCategoryName=='主照明(隧道基本段照明灯)').count
      }
      if(index==8){//其他
        item.num = list.find((item:any)=>item.deviceCategoryName=='总数').count - list.slice(0,-1).reduce((total:number,item:any)=>total+=item.count,0)
      }
    })
  }
}
onMounted(()=>{
  countByStructureTypeApi()//设施资产
  getBaseListApi()//基地
  getAllSubsetsBasedOnCodeApi()//设备资产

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
.overview-com{
  padding-top: 22px;
  .card-title{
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
  .facility-list{
    display: flex;
    flex-wrap: wrap;
    padding-bottom: 25px;
    li{
      width: 33.3%;
      margin-top: 14px;
      .facility-item{
        >img {
          display: inline-block;
          vertical-align: middle;
        }
        .facility-right{
          margin-left: 3px;
          vertical-align: middle;
          display: inline-block;
          width: 87px;
          height: 46px;
          background: linear-gradient( 270deg, rgba(14,60,103,0) 0%, #1C6DCD 100%);
          border-radius: 0px 0px 0px 0px;
          padding: 4px 8px;
          .facility-title{
            font-family: PingFang SC, PingFang SC;
            font-weight: 400;
            font-size: 12px;
            color: #7FB7F1;
            text-align: left;
            font-style: normal;
            text-transform: none;
            padding-bottom:2px;
          }
          .line{
            position: absolute;
          }
          .num{
            padding-top: 2px;
            font-family: PangMenZhengDao, PangMenZhengDao;
            font-weight: 400;
            font-size: 16px;
            color: #FFFFFF;
            text-align: left;
            font-style: normal;
            text-transform: none;
          }
        }
      }
    }
  }
  .equipment-list{
    display: flex;
    flex-wrap: wrap;
    li{
      width: 33.3%;
      margin-top: 8px;
      .equipment-item{
        display: flex;
        align-items: center;
        width: 130px;
        height: 55px;
        background:url('@/assets/images/intelHighway/overview/equipmentBg.png') no-repeat center;
        background-size: 100% 100%;
        .equipment-left{
          img{
            margin-top: 10px;
            margin-left: 12px;
          }
        }
        .equipment-right{
          padding-left: 15px;
          .num{
            font-family: PangMenZhengDao, PangMenZhengDao;
            font-weight: 400;
            font-size: 15px;
            color: #FFFFFF;
            text-align: left;
            font-style: normal;
            text-transform: none;
          }
          .name{
            font-family: PingFang SC, PingFang SC;
            font-weight: 400;
            font-size: 12px;
            color: #93C1EB;
            text-align: left;
            font-style: normal;
            text-transform: none;
          }
        }
      }

    }
  }
}
</style>
