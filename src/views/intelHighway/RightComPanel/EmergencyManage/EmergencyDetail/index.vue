<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-05-23 17:43:39
 * @Description:事件详情
 * @FilePath: \suit-its-front\src\views\intelHighway\RightComPanel\EmergencyManage\EmergencyDetail\index.vue
 * @LastEditTime: 2025-05-30 16:54:53
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<!-- 事件详情 -->
<template>
  <CardBg class="card-bg" title='事件详情' :icon="TitleIcon" height="699px">
    <template #right>
        <span style="cursor: pointer;" @click="handleEvaluation">评价>></span>
    </template>
    <template #con>
      <div class="emergency-detail">
        <div class="card-title">{{info?.eventCategoryName}}</div>
        <ul class="detail-list">
          <li>
            <span class="name">事故位置：</span>
            <!-- <span class="text">飞机场路段 → 上行（K2+400）</span> -->
            <span class="text">{{info?.roadName}} → {{info?.roadDirection}}（{{info?.mileage}}）</span>
          </li>
          <li>
            <span class="name">发生时间：</span>
            <!-- <span class="text">2023-10-10 10：00：00（已持续4分钟）</span> -->
            <span class="text">{{ formatEmergencyStartTime(info?.occurTime) }}（已持续{{
              getTimeDifference(info?.occurTime)
            }}）</span>
          </li>
          <li>
            <span class="name">占用车道：</span>
            <!-- <span class="text">3条（1号车道、2号车道、应急车道）</span> -->
            <span class="text">   <span
              v-if="info?.occupiedLane && info?.laneName"
              >{{ info?.occupiedLane }}条({{
                info?.laneName
              }})</span
            >
            <span
              v-if="info?.occupiedLane && !info?.laneName"
              >{{ info?.occupiedLane }}条</span
            ></span>
          </li>
        </ul>
        <div class="top-tab">
          <div :class="`top-tab-item`" v-for="(item,index) in tabItemList" :key="index">
            <div :class="`tab-item-content ${item.class}`">
              <div class="name">{{item.name}}</div>
              <div class="row">
                <div class="content-item" v-for="(itemCon,indexCon) in item.obj" :key="indexCon">
                  <span class="number">{{itemCon}}</span>
                  <span class="name">{{indexCon}}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- 现场照片 视频回放 -->
         <div class="phone-video">
          <div class='phones'>
            <div class="card-title">现场照片</div>
            <div class="img-list">
              <!-- <span class="img"></span> -->
              <img v-if="imgList.length>0" :src="imgList[0].src" alt="" srcset="" class="img" @click="lookImgVideo('images')">
              <img v-if="imgList.length>1" :src="imgList[1].src" alt="" srcset="" class="img" @click="lookImgVideo('images')">
              <span v-if='imgList.length<=0' class="noData">暂无视频</span>
            </div>
          </div>
          <div class="videos">
            <div class="card-title">视频回放</div>
            <div class="video-list" v-if="videoList.length>0" @click="lookImgVideo('videos')">
              <span class="video" >
                <!-- <video v-if="videoList[0]" controls  width="100%" height="100%">
                  <source :src="videoList[0].src" type="video/mp4" />
                  您的浏览器不支持视频标签。
                </video> -->
                <video :src="videoList[0].src" controls preload="auto"  width="100%" height="100%"></video>
              </span>
            </div>
            <span v-else class="noData">暂无视频</span>
          </div>
         </div>

         <div class="card-title">路况态势</div>
         <RoadConditionSituation/>
      </div>
      <div v-if="showImg"><ImageVideo :activeTabName='activeTabName' :info='info' :isShowImage='isShowImage' :isShowVideo='isShowVideo' :isShowPictureRecording='isShowPictureRecording' @closeDialog='showImg=false'></ImageVideo></div>
    </template>
  </CardBg>
</template>

<script lang='ts' setup>
const { intelHighway } = useStore();
import CardBg from '@/views/intelHighway/Components/CardBg/index.vue'
import TitleIcon from '@/assets/images/intelHighway/rightComPanel/emergencyDetail/titleIcon.png'
import RoadConditionSituation from './roadConditionSituation.vue'//路况态势
import { createPopWindow, removeDialog } from '@/views/intelHighway/MapPopupWindow/index'
import ImageVideo from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/ImageVideo.vue'
import LineNoData from '@/components/LineNoData/index.vue'
import { ref,getCurrentInstance,onMounted } from 'vue'
const { proxy }: any = getCurrentInstance();
import useStore from '@/store';
const { app } = useStore();
import { ElMessage } from 'element-plus';
import moment from 'moment';
import { formatEmergencyStartTime, getTimeDifference } from '@/utils/date';
const showImg=ref(false)
const isShowImage=ref(false)
const isShowVideo=ref(false)//监控
const activeTabName=ref('images')
const isShowPictureRecording=ref(false)//回放
  // 获取图片列表
interface MediaItem {
  src: string; 
}
const imgList = ref<MediaItem[]>([]);
const videoList = ref<MediaItem[]>([]);
// const imgList=ref([])
// const videoList=ref([])
const lookImgVideo=(type:string)=>{
if(type=='images'){
isShowImage.value=true
isShowVideo.value=false
isShowPictureRecording.value=false
}else if(type=='videos'){
isShowPictureRecording.value=true
isShowImage.value=false
isShowVideo.value=false
}else if(type=='monitor'){
isShowVideo.value=true
isShowImage.value=false
isShowPictureRecording.value=false
}
activeTabName.value=type
showImg.value=true
}
const info=ref({})
const tabItemList = ref([
  {
    name:'资源调度',
    class:'three',
    obj:{
      '处置工单':'-',
      '调度人员':'-',
      '调度车辆':'-'
    }
  },{
    name:'今日应急巡视',
    class:'two',
    obj:{
      '受伤':'-',
      '死亡':'-',
    }
  }
])
// 评价
const handleEvaluation = ()=>{
  removeDialog('EvaluationPop')
  createPopWindow(
    'EvaluationPop', // DiseaseDetailsNotSent 未派单 DiseaseDetailsSend 派单
    {
      tag: 'EvaluationPop',
      right: '480px',
      top: '90px',
      zIndex: 99999
    },
    {}
    // data
  )
}
// store存的数据
const emergencyEventData = computed(() => intelHighway.eventDetail);
watch(emergencyEventData, (newData) => {
  if (newData&&newData.id) {
    console.log('我是全局数据:', newData);
    getList(newData)
  }
});
const getList = async (data:object) => {
  // if(data.videoDocInfoId){
  //   // videoList.value = [app.fileUrl + 'img/' +'img/423d28ee-aa4c-465d-a189-ad02f742c592.mp4']
  // }
  const api = await proxy.$api();
  const res = await api.api.opEmergencyRest.getInfo.request({
    projectId: app.projectId,
    id:data.id,
  });
  if (res && res.success) {
    info.value=res.result;
    tabItemList.value[0].obj.处置工单=res.result.dealOrderCount||'-'
    tabItemList.value[0].obj.调度人员=res.result.personCount||'-'
    tabItemList.value[0].obj.调度车辆=res.result.vehicleCount||'-'
    tabItemList.value[1].obj.受伤=(res.result.injuriesToll||res.result.injuriesToll==0)?res.result.injuriesToll:'-'
    imgList.value=[]
    getImgList(res.result.docInfoId)
    // getImgList(res.result.videoDocInfoId,'video')
  } else {
    ElMessage.error(res?.message || '获取数据失败');
  }
}
async function getImgList(docInfoId: number) {
  // 初始化空数组
  const imageItems: MediaItem[] = [];
  const videoItems: MediaItem[] = [];
  if (!docInfoId) return;
  try {
    const api = await proxy.$api();
    const res = await api.api.docRest.attachList.request({ docId: docInfoId });
    if (res.success && res.result && res.result.length > 0) {
      res.result.forEach(item => {
        const isVideo = item.contentType.startsWith('video/');
        const isImage = item.contentType.startsWith('image/');
        if (isVideo || isImage) {
          const mediaItem: MediaItem = {
            src: app.fileUrl + 'img/' + item.fileName,
            // type: isVideo ? 'video' : 'image',
            // originalFileName: item.originalFileName,
          };
          isVideo ? videoItems.push(mediaItem) : imageItems.push(mediaItem);
        }
      });
      
      // 一次性更新响应式数据
      imgList.value = imageItems;
      videoList.value = videoItems;
    } else {
      ElMessage.error(res.message || '未获取到媒体文件');
    }
  } catch (error) {
    ElMessage.error('获取媒体列表失败');
  }
}
</script>

<style lang="scss" scoped>
.emergency-detail{
  padding-top: 10px;
  .card-title{
    margin: 5px 0 6px 0;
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
  .detail-list{
    li{
      font-family: PingFang SC, PingFang SC;
      font-weight: 400;
      font-size: 12px;
      line-height:22px ;
      .name{
        color: #6A8BAC;
      }
      .text{
        color: #fff;
      }
    }
  }
  .top-tab{
    display: flex;
    flex-wrap: wrap;
    padding-top: 16px;
    
    .top-tab-item{
      padding-right: 14px;
      .tab-item-content{
        width: 170px;
        height: 87px;
        margin-bottom: 8px;
        line-height: 35px;
        &.two{
          background: url('@/assets/images/intelHighway/rightComPanel/emergencyDetail/twoBg.png') no-repeat center;
        }
        &.three{
          background: url('@/assets/images/intelHighway/rightComPanel/emergencyDetail/threeBg.png') no-repeat center;
        }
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
  // 现场照片视频回放
  .phone-video{
    display: flex;
    >div{
      flex: 1;
    }
    .phones{
      .img-list{
        .img{
          margin-right: 7px;
          display: inline-block;
          width: 100px;
          height: 70px;
          border:1px solid red;
          &:nth-last-child(1){
            margin-right: 0;
          }
        }
      }
    }
    .videos{
      .video-list{
        .video{
          margin-right: 7px;
          display: inline-block;
          width: 100px;
          height: 70px;
          // border:1px solid red;
          &:nth-last-child(1){
            margin-right: 0;
          }
        }
      }
    }
  }
}
.noData{
  display: inline-block;
  height: 70px;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #99bcd9;
}
:deep .el-dialog{
margin-left: 700px !important;
}
</style>