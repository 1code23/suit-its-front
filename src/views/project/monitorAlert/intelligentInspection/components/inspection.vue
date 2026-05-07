<template>
  <div class="contentBox">
    <div class="topBox disfr">
        <img src="../../../../../assets/img/police/inspection.png" alt="" srcset="" style="width: 284px;height: 284px;margin-right: 32px;">
        <div class="rightBox flex1">
            <span class="fz14 fw7 color26">巡检范围</span>
            <div class="disfr ac mt10">
                 <el-input
              v-model="selectedSpace.name"
              placeholder="选择空间"
              readonly
              clearable
              @click="checkstructure"
              style="width: 400px;margin-right: 10px;"
            />
             <!-- <el-button type="primary" class="ml10 mr10" @click="clearSpaceSelect">清除</el-button> -->
                <!-- <el-select
                v-model="space"
                placeholder="选择空间"
                style="width: 200px;margin-right: 10px"
                >
                <el-option
                    v-for="item in spaceOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                />
                </el-select> -->
                <!-- <el-select
                v-model="device"
                placeholder="请选择测控设备类型"
                style="width: 200px;margin-right: 10px"
                >
                <el-option
                    v-for="item in deviceOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                />
                </el-select> -->
                 <el-tree-select
                v-model="device"
                :data="deviceOptions"
                placeholder="选择测控设备类型"
                :render-after-expand="false"
                clearable
                style="width:260px;margin-right:10px"
              />
                <el-button @click="handInspection('start')" type="primary" style="margin-right: 10px">开始巡检</el-button>
                <!-- <el-button v-if="step==1" @click="handInspection('start')" type="primary" style="margin-right: 10px">开始巡检</el-button>
                <el-button v-if="step==2" @click="handInspection('stop')" color="#b2b2b2" style="margin-right: 10px"><span style="color:#fff">暂停</span> </el-button>
                <el-button v-if="step==2" @click="handInspection('end')" type="danger" style="margin-right: 10px">终止巡检</el-button> -->
            </div>
            <div class="deviceBox mt10">
                <div class="deviceTop disfr ac">
                    <div class="deviceItem disfr ac jc fc deviceAllNum"><span class="fz16 fw4 color26">巡检设备总数</span><span class="fz30 fw7 color4f7">{{statistics.totalCount||'---'}}</span></div>
                    <!-- <div class="deviceItem disfr ac jc fc"><span class="fz16 fw4 color26">待检设备数</span><span class="fz30 fw7 color95">{{statistics.totalCount||'---'}}</span></div> -->
                    <div class="deviceItem disfr ac jc fc"><span class="fz16 fw4 color26">已检设备数</span><span class="fz30 fw7 color95">{{statistics.normalCount||0+statistics.offlineCount||0+statistics.faultCount||0}}</span></div>
                    <!-- <div class="nowInspection flex1 color26 fz16">当前检测：<div style="max-height: 55px;overflow-y: auto;">设备名称</div></div> -->
                </div>
                <!-- <div class="deviceBottom disfr ac fz14">
                    <span>巡检进度</span>
                    <div class="flex1" style="margin:0 14px 0 11px;"><el-progress :text-inside="true" :stroke-width="20" :percentage="70" /></div>
                    <div class="timeBox color26"><span style="margin-right: 17px;color:#989898">已用时:</span>0天0小时2分18秒</div>
                </div> -->
            </div>
        </div>
    </div>
    <div class="inspectionResult mt20 mb30">
        <span class="fz14 fw7 color26">巡检结果报告</span>
        <div class="mt20 disfr ac jsb">
            <div class="resultItemBox borderBox disfr ac normalItemBox">
               <div class="w50p"><img src="@/assets/img/police/normal.png" alt="" srcset="" class="imgIcon"></div>
                <div class="w50p">
                    <span class="fz16 fw4 color26">正常</span>
                    <div class="normalNum fw7 fz32">{{statistics.normalCount}}</div>
                </div>
            </div>
            <div class="resultItemBox borderBox disfr ac policeItemBox">
               <div class="w50p"><img src="@/assets/img/police/inspectionPolice.png" alt="" srcset="" class="imgIcon"></div>
                <div class="w50p">
                    <span class="fz16 fw4 color26">指标报警</span>
                    <div class="policeNum fw7 fz32">{{statistics.alertCount}}</div>
                </div>
            </div>
            <div class="resultItemBox borderBox disfr ac faultItemBox">
               <div class="w50p"><img src="@/assets/img/police/fault.png" alt="" srcset="" class="imgIcon"></div>
                <div class="w50p">
                    <span class="fz16 fw4 color26">故障</span>
                    <div class="faultNum fw7 fz32">{{statistics.faultCount}}</div>
                </div>
            </div>
            <div class="resultItemBox borderBox disfr ac offlineItemBox">
               <div class="w50p"><img src="@/assets/img/police/offline.png" alt="" srcset="" class="imgIcon"></div>
                <div class="w50p">
                    <span class="fz16 fw4 color26">离线</span>
                    <div class="offlineNum fw7 fz32">{{statistics.offlineCount}}</div>
                </div>
            </div>
        </div>
    </div>
    <div>
      <el-table :data="rankingList" style="width: 100%">
            <el-table-column label="序号"> <template #default="scope">
              {{ scope.$index + 1 }}
            </template></el-table-column>
            <el-table-column label="设备名称" prop="name" show-overflow-tooltip></el-table-column>
            <el-table-column label="设备编码" prop="code" show-overflow-tooltip>
              <template #default="scope">
                 <el-tooltip class="item" effect="light" :content="scope.row.code" placement="top">
               <svg width="20" height="20" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" version="1.1">
                <path d="M597.333333 597.333333h85.333334v-85.333333h85.333333v128h-85.333333v42.666667h-85.333334v-42.666667h-85.333333v-128h85.333333v85.333333z m-384-85.333333h256v256H213.333333v-256z m85.333334 85.333333v85.333334h85.333333v-85.333334H298.666667zM213.333333 213.333333h256v256H213.333333V213.333333z m85.333334 85.333334v85.333333h85.333333V298.666667H298.666667z m213.333333-85.333334h256v256h-256V213.333333z m85.333333 85.333334v85.333333h85.333334V298.666667h-85.333334z m85.333334 384h85.333333v85.333333h-85.333333v-85.333333z m-170.666667 0h85.333333v85.333333h-85.333333v-85.333333z" fill="#8a969c" />
              </svg>
              </el-tooltip>
              </template>
            </el-table-column>
            <el-table-column label="设备大类" prop="deviceTypeParentName" show-overflow-tooltip></el-table-column>
            <el-table-column label="测控设备类型" prop="deviceTypeName" show-overflow-tooltip></el-table-column>
             <el-table-column label="设备状态" prop="deviceState" show-overflow-tooltip>
               <template #default="scope">
              {{ deviceStateType(scope.row.deviceState,deviceStateList)}}
            </template>
            </el-table-column>
            <el-table-column label="报警参数" prop="alertParam" show-overflow-tooltip></el-table-column>
            <el-table-column label="报警等级" prop="alertLevel" show-overflow-tooltip></el-table-column>
            <el-table-column label="所在空间" prop="structureName" show-overflow-tooltip></el-table-column>
            <el-table-column label="里程号" prop="startMileage" show-overflow-tooltip></el-table-column>
            <el-table-column label="详情">
               <template #default="scope"><span v-if="scope.row.deviceState!=1" class="color4f7 cursor" @click="lookBtn(scope.row)">详情</span></template>
            </el-table-column>
          </el-table>
        <Pagination
            :total="total"
            :limit="queryParams.pageSize"
            :page="queryParams.currPage"
            :pageSizes="pageSizes"
            @pagination="currentChange"
        ></Pagination>
    </div>
    <!-- 选择空间 -->
     <SpaceDialog :multiSelect="false" ref="spaceDialogRef" @selectSpace="selectSpace" />
     <!-- 设备运行详情 -->
     <HandleDrawer
      v-if="drawerVisible"
      v-model:drawerVisible="drawerVisible"
      :info="state.info"
      :type="state.type"
      :id="channelId"
      @refreshData="fetchData">
    </HandleDrawer>
    <!-- 边坡报警查看处置 -->
    <HandleDrawerSlope
      v-if="drawerSlopeVisible"
      v-model:drawerVisible="drawerSlopeVisible"
      :info="state.info"
      :type="state.type"
      :id="channelId"
      @refreshData="fetchData">
    </HandleDrawerSlope>
    <!-- 变电所报警查看处置 -->
     <HandleDrawerPower
      v-if="drawerPowerVisible"
      v-model:drawerVisible="drawerPowerVisible"
      :info="state.info"
      :type="state.type"
      :id="channelId"
      @refreshData="fetchData"
    >
    </HandleDrawerPower>
    <!-- 气象报警查看处置 -->
     <HandleDrawerMeteorological
      v-if="drawerMeteorologicalVisible"
      v-model:drawerVisible="drawerMeteorologicalVisible"
      :info="state.info"
      :type="state.type"
      :id="channelId"
      @refreshData="fetchData"
    >
    </HandleDrawerMeteorological>
  </div>
</template>

<script setup lang="ts">
import {ref,onMounted,reactive,getCurrentInstance,toRefs} from 'vue';
import {ElMessage, ElMessageBox, ElTable, FormRules} from 'element-plus';
import {
  FilePageResult,
  FormConfig,
  FormRef,
  modelMoveForm,
  paginationObject,
  Privilege,
  Project,
  ProjectItem,
  ProjectPageResult
} from '@/types';
import {listToTree} from "@/utils";
import { api } from '@/api/api';
import useStore from '@/store';
import SpaceDialog from './SpaceDialog.vue'
import HandleDrawer from '@/views/project/monitorAlert/deviceAlarm/components/HandleDrawer.vue';
import HandleDrawerSlope from '@/views/project/monitorAlert/slopeAlarm/components/HandleDrawer.vue';
import HandleDrawerPower from '@/views/project/monitorAlert/powerAlarm/components/HandleDrawer.vue';
import HandleDrawerMeteorological from '@/views/project/monitorAlert/meteorologicalAlarm/components/HandleDrawer.vue';
// region 全局变量
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
const projectId = app.projectId;
const statistics=ref({
  totalCount:0,
  already:0,
  normalCount:0,
  alertCount:0,
  faultCount:0,
  offlineCount:0,
})
const deviceStateList=[{code:0,name:'离线'},{code:1,name:'正常'},{code:2,name:'故障'},{code:3,name:'指标报警'}]
const deviceStateType=(code,array)=>{
  return array.find(item=>item.code==code).name
}
const state=reactive({
  drawerVisible: false,
  drawerSlopeVisible: false,
  drawerPowerVisible: false,
  drawerMeteorologicalVisible: false,
  info: {channelId:null},
  type: 'look', // look: 查看, handle: 处置
  channelId: null,
  space: '',
  spaceOptions: [
    // { label: '空间1', value: '1' },
    // { label: '空间2', value: '2' },
  ],
  device: '',
  deviceOptions: [
    // { label: '设备1', value: '1' },
    // { label: '设备2', value: '2' },
  ],
  step:1, //1巡检未开始 2巡检进行中 3巡检已结束
  rankingList: [],
  // 总条数
  total: 0,
  pageSizes: [10, 15, 50, 100],
  // 查询参数
  queryParams: {
    currPage: 1,
    pageSize: 10,
    projectId:projectId
  }
});
const { space,spaceOptions,device,deviceOptions,step,queryParams,pageSizes,rankingList,total,drawerVisible,drawerSlopeVisible,drawerPowerVisible,drawerMeteorologicalVisible,info,type,channelId } =toRefs(state);
function currentChange(val: paginationObject) {
  state.queryParams.currPage = val.page;
  state.queryParams.pageSize = val.limit;
  fetchData();
}
const fetchData = async () => {
  let obj={
    ...state.queryParams,
    params:{
      inspectSmartId:[deviceId.value],
      // structureId:selectedSpace.value.id,
      // deviceTypeId: state.device,
      projectId:projectId
    }
  }
  const { api } = await proxy.$api();
  const res = await api.opInspectSmartDeviceRest.list.request(obj);
  // const res = await api.opInspectSmartRecordRest.inspectSmart.request(obj);
  if (res && res.success) {
    state.rankingList = res.result.list;
    state.total = res.result.total;
  }else{ElMessage.error(res.message);}
};
const handInspection = (type:string) => {
  if(type=='start'){
    state.step=2;
    getStatisticsData()
    // api.post('/intelligentInspection/start',{projectId,space,device}).then(res => {
    //   if(res.code==200){
    //     ElMessage.success('开始巡检成功');
    //     state.step=2;
    //   }else{
    //     ElMessage.error('开始巡检失败');
    //   }
    // }).catch(err => {
    //   ElMessage.error('请求失败');
    // });
  }else if(type=='stop'){
    state.step=1;
    // api.post('/intelligentInspection/pause',{projectId,space,device}).then(res => {
    //   if(res.code==200){
    //     ElMessage.success('暂停巡检成功');
    //     state.step=2;
    //   }else{
    //     ElMessage.error('暂停巡检失败');
    //   }
    // }).catch(err => {
    //   ElMessage.error('请求失败');
    // });
  }else if(type=='end'){
    state.step=1;
    // api.post('/intelligentInspection/end',{projectId,space,device}).then(res => {
    //   if(res.code==200){
    //     ElMessage.success('终止巡检成功');
    //     state.step=3;
    //   }else{
    //     ElMessage.error('终止巡检失败');
    //   }
    // }).catch(err => {
    //   ElMessage.error('请求失败');
    // });
  }
}
const lookBtn = async (row: any) => {
  const { api } = await proxy.$api();
  const res = await api.opAlertRest.getAlertInfo.request({id:row.opAlertId});
  if (res && res.success) {
    if(!res.result){ ElMessage.warning('数据有误') 
      return;}
    let detailInfo = res.result;
    state.info = detailInfo;
    state.type = (detailInfo.dealStatus=='unprocessed'&&detailInfo.alert)?'handle':'look';
    // state.channelId = detailInfo.channelId;
  //row.deviceState 0离线 1正常 2故障 3指标报警
  // dealStatus 处置状态 unprocessed未处置 processed已处置
  if(row.deviceState==0||row.deviceState==2){ 
    // state.type = row.dealStatus=='processed'?'look':'handle';
    // state.info = row;
    state.drawerVisible = true;
    // state.channelId = row.channelId;
  }else if(row.deviceState==3){
    state.info.channelId = detailInfo.channelId;
    if(detailInfo.sourceType=='channel:BP'){//边坡类型
     state.drawerSlopeVisible = true;
    }else if(detailInfo.sourceType=='channel:BDS'){//变电所类型
    state.drawerPowerVisible = true;
    }else if(detailInfo.sourceType=='channel:QXZ'||detailInfo.sourceType=='channel:future_weather'){//气象类型
    state.drawerMeteorologicalVisible = true;
    }else {
     ElMessage.warning('界面待定');
     return
    }
  }
  }else{ElMessage.error(res.message);}
}
onMounted(()=>{
  getMonitorDeviceTypeData()
})
const getStatisticsData=async ()=>{
  if(!selectedSpace.value.id){
    ElMessage.warning('请选择空间');
    return;
  }
  let obj={
    ...state.queryParams,
    deviceTypeName:deviceListData.value.find(item=>item.id==state.device)?.name,
    structureIds:[selectedSpace.value.id],
    deviceTypeIds:state.device?[state.device]:[]
  }
  delete obj.pageSize
  delete obj.currPage
  const { api } = await proxy.$api();
  const res = await api.opInspectSmartRecordRest.inspectSmart.request(obj);
  if(res&&res.success){
    deviceId.value=res?.result?.id
    fetchData()
    statistics.value=res.result
  }
}
// 获取测控设备类型数据
const deviceListData=ref([])
const deviceId=ref(0)
async function getMonitorDeviceTypeData() {
  const api = await proxy.$api();
  const res = await api.api.deviceTypeRest.list.request({
    currPage: 1,
    pageSize: 1000,
    params: {
      projectId: 1
    }
  });
  if (res.result) {
    const flatData = res.result.list.map((i: any) => ({
      ...i,
      pid: i.parentId,
      label: i.name,
      value: i.id
    }));
    deviceListData.value=flatData
    state.deviceOptions = listToTree(flatData);
  }
}
// 选择空间
const checkstructure = () => {
  spaceDialogRef.value.open()
}
const selectedSpace = ref({id: '', name: ''});
const spaceDialogRef = ref<any>(null)
const clearSpaceSelect = () => {
  selectedSpace.value = {id: '', name: ''};
}
const selectSpace = (dataArray: Array<any>) => {
  selectedSpace.value=dataArray[0];
}
</script>

<style scoped lang="scss">
@import 'src/styles/mods/common';
.contentBox{
 height: calc(100% - 49px) !important;
 overflow-y: auto;
 padding: 20px;
 .deviceBox{
  //  height: 209px;
   height: 145px;
   width: 100%;
   background: #f6f7fe;
   padding: 20px 30px 30px 30px;
   .deviceTop{
    .deviceItem{
    // width: 220px;
    width: 50%;
    height: 105px;
    background: #ffffff;
    border: 1px solid #e4e4e4;
    border-radius: 4px; 
    margin-right: 20px;
    box-sizing: border-box;
    }
    .deviceAllNum{
    background: #e6e7ff;  
    }
    .nowInspection{
    height: 105px;
    background: #ffffff;
    border: 1px solid #e4e4e4;
    border-radius: 4px; 
    padding: 13px 20px;
    box-sizing: border-box;
    }
   }
   .deviceBottom{
    margin-top: 26px;
    .timeBox{
    height: 27px;
    background: #e8edff;
    border-radius: 5px;  
    padding: 4px 19px;
    box-sizing: border-box;
    }
   }
 }
 .resultItemBox{
    width: 360px;
    height: 109px;
    border: 1px solid #59d161;
    border-radius: 6px;
    padding: 14px 0 17px 40px;
    .imgIcon{
    width: 107px;
    height: 78px;
    }
    .normalNum{
       color: #15af15; 
    }
    .policeNum{
color: #e5870d;
    }
     .faultNum{
        color: #e50d0d;
    }
     .offlineNum{
        color: #848484;
    }
 }
 .normalItemBox{
    background: linear-gradient(129deg,#f1fff1 8%, #c5ffbf 95%);
 border: 1px solid #59d161;
 }
 .policeItemBox{
background: linear-gradient(131deg,#fff5e4 4%, #ffd994 98%);
border: 1px solid #ffa100;
 }
  .faultItemBox{
    background: linear-gradient(131deg,#fff5f6 5%, #ffc2c2 97%);
border: 1px solid #ff3338;
 }
  .offlineItemBox{
    background: #f8f8f8;
border: 1px solid #9d9d9d;
 }
}
</style>