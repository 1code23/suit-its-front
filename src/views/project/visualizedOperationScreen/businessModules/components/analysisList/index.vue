<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-04-27 15:11:08
 * @Description: 分析研判模块列表
 * @FilePath: \suit-its-front\src\views\project\visualizedOperationScreen\businessModules\components\analysisList\index.vue
 * @LastEditTime: 2025-06-12 13:58:01
 * @LastEditors: tianmengxue 3117180756@qq.com
 *
-->

<template>
  <div class="list-body">
    <div class="time-row">
      更新时间：{{currentTime}}
      <el-icon
        color="#4f7aff"
        size="16"
        class="time-refresh"
        :class="{ rotating: isRotating }"
        @click="handleTimeRefresh"
      >
        <Refresh />
      </el-icon>
      <span class="sort">
        <img src='@/assets/img/sort.png'/>
      </span>
    </div>


    <el-scrollbar >
      <div class="list-container" v-infinite-scroll="handleLoad"
        :infinite-scroll-distance="10"
        :infinite-scroll-immediate="false"
         :infinite-scroll-delay="200" :style="`height:${height}`" >
        <ListItem v-for="(item,index) in dataList" :key="index" :index="index" :dataItem="item" @click="handleClick(item)"/>
      </div>
      <div class="empty-content" v-if="!dataList.length">
        <img src="@/assets/img/icon-null.png" alt="" />
        <div class="empty-content-text">暂无数据</div>
      </div>
    </el-scrollbar>


  </div>
</template>

<script setup lang='ts'>
import { MapOperationTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
const { proxy }:any = getCurrentInstance();
import ListItem from './listItem.vue'
const notifyBDMap: any = inject('notifyBDMap');
const props = defineProps({
  height:{
    type:String,
    default:'calc(100vh - 450px)'
  },
  requestApi:{
    type:Function,
    default:()=>{
      return null
      // Promise.resolve({ success: true, result: [] })
    }
  }
})
const isRotating = ref(false)
const currPage = ref(1)
const totalPage = ref(1)
const currentTime = ref(new Date().toLocaleString())//更新时间
let activeItemKey;
const originPoint = {lng: 111.388205, lat: 22.248484}
const dataList = ref([
  {
    emergencyStructureName:'阳信高速',
    emergencystructureId:1,
    count:80,
    startMileage:'K2+300',
    endMileage:'K2+400',
    spatialUnitHeatmap:80
  }
])
// item选项选中
const handleClick = (item:any)=>{
  getRoadData(item)
}
const getRoadData = async (item)=>{
  if(!item?.id) return;
  if(activeItemKey === item.id){
    notifyBDMap({
      operationType:MapOperationTypeEnum.RECENTER_MAP,
      data: {lng: originPoint.lng,lat: originPoint.lat, zoomLevel: 11},
    })
    // 弹框
    notifyBDMap({
      source: 'linePopCon',
      operationType: MapOperationTypeEnum.REMOVE_DIALOG,
    });
    activeItemKey = null

  } else {
    const api = await proxy.$api();
    const res = await api.api.trafficStructureRest.getStructureMileagePath.request({id:item.id});
    if(res.success){
      const point = res.result[0].path[Math.ceil(res.result.length/2)]
      notifyBDMap({
        operationType:MapOperationTypeEnum.FLY_TO,
        data: {lng: point.longitude,lat: point.latitude},
      })
      // 弹框
      notifyBDMap({
        source: 'linePopCon',
        operationType: MapOperationTypeEnum.ADD_DIALOG,
        dialogWidth:300,
        data: {...item,lng: point.longitude, lat: point.latitude ,curDetailType:'linePopCon'}
      });
    }
    activeItemKey = item.id;
  }
}
// 加载更多
function handleLoad (){
  console.log('加载更多')
  currPage.value+=1
  getListApi()
}
// 刷新
const handleTimeRefresh = ()=>{
  if (isRotating.value) return;
  currPage.value = 1
  getListApi()
}
// 获取列表
const getListApi = ()=>{
  if(currPage.value>totalPage.value){
    return //页码超出
  }
  if(currPage.value==1){
    dataList.value = []
  }
    isRotating.value = true;
    props.requestApi(currPage.value).then((value:any)=>{
      isRotating.value = false;
      currentTime.value = new Date().toLocaleString()

      const {res,page} = value
      currPage.value = page
      if(res.success){
        dataList.value = [...dataList.value,...res.result.list]
        totalPage.value = res.result.totalPage
      }
    })
}
watch(()=>props.requestApi,(value)=>{
  if(value){
    getListApi()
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
})
</script>

<style lang='scss' scoped>
@keyframes rotate-animation {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
.list-body{
  border-top: 1px solid #BFBFBF;
  padding-top:20px;
  margin-top:16px;

  .time-row{
    font-family: SourceHanSansCN-Normal, SourceHanSansCN-Normal;
    font-weight: normal;
    font-size: 12px;
    color: #262626;
    line-height: 12px;
    text-align: left;
    font-style: normal;
    text-transform: none;
    height:30px;
    .time-refresh{
      cursor: pointer;
      display: inline-block;
      vertical-align: middle;
      &.rotating {
       animation: rotate-animation 1s linear 2; // 旋转2次，每次1秒
      }
    }
    .sort{
      display: inline-block;
      vertical-align: middle;
      cursor: pointer;
      margin-left: 10px;
    }

  }
  .list-container{
    padding-top: 8px;

    // overflow: auto;
  }
  .empty-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 50%;
    margin-top:50%;
    div {
      margin-top: 5px;
      font-size: 12px;
      font-weight: 400;
      color: #262626;
      line-height: 17px;
    }
    img {
      width: 56px;
    }
  }
}
</style>
