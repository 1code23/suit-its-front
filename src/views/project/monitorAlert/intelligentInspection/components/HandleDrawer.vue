<template>
  <div>
    <el-drawer
      v-model="visible"
      size="88.6%"
      :destroy-on-close="true"
      @close="close"
      class="lx-device-drawer"
    >
      <template #header="{ titleClass }">
        <div class="df">
          <div :class="[titleClass, 'colorf', 'fw7']">巡检记录详情</div>
        </div>
      </template>
      <template #default>
        <div class="container">
          <div class="infoDetailBox fz14 color26">
            <div class="disfr ac">
              <div class="disfr ac"><div class="w100px color8c">巡检时间</div><span class="valuebox">{{infoDetail.recordCreateDate}}</span></div>
              <div class="disfr ac flex1"><div class="w100px color8c">空间范围</div><div>{{infoDetail.name}}</div></div>
            </div>
            <div class="disfr ac" style="margin-top: 10px;">
            <div class="disfr ac"><div class="w100px color8c">测控设备类型</div><span class="valuebox">{{infoDetail.deviceTypeName}}</span></div>
            <div class="disfr ac"><div class="w100px color8c">已检设备/总数</div><span class="valuebox">{{infoDetail.normalCount?infoDetail.normalCount:0 + infoDetail.faultCount?infoDetail.faultCount:0 + infoDetail.offlineCount?infoDetail.offlineCount:0}} / {{infoDetail.totalCount}}</span></div>
            <div class="disfr ac"><div class="w100px color8c">巡检状态</div><span>巡检完成</span></div><!-- 没有巡检状态这个值 很快就会巡检完成 -->
            </div>
          </div>
        </div>
        <div class="inspectionResult mt20 mb30">
        <span class="fz14 fw7 color26">巡检结果报告</span>
        <div class="mt20 disfr ac jsb">
            <div class="resultItemBox borderBox disfr ac normalItemBox">
               <div class="w50p"><img src="@/assets/img/police/normal.png" alt="" srcset=""  class="imgIcon"></div>
                <div class="w50p">
                    <span class="fz16 fw4 color26">正常</span>
                    <div class="normalNum fw7 fz32">{{infoDetail.normalCount?infoDetail.normalCount:'0'}}</div>
                </div>
            </div>
            <div class="resultItemBox borderBox disfr ac policeItemBox">
               <div class="w50p"><img src="@/assets/img/police/inspectionPolice.png" alt="" srcset="" class="imgIcon"></div>
                <div class="w50p">
                    <span class="fz16 fw4 color26">指标报警</span>
                    <div class="policeNum fw7 fz32">{{infoDetail.alertCount?infoDetail.alertCount:'0'}}</div>
                </div>
            </div>
            <div class="resultItemBox borderBox disfr ac faultItemBox">
               <div class="w50p"><img src="@/assets/img/police/fault.png" alt="" srcset="" class="imgIcon"></div>
                <div class="w50p">
                    <span class="fz16 fw4 color26">故障</span>
                    <div class="faultNum fw7 fz32">{{infoDetail.faultCount?infoDetail.faultCount:'0'}}</div>
                </div>
            </div>
            <div class="resultItemBox borderBox disfr ac offlineItemBox">
               <div class="w50p"><img src="@/assets/img/police/offline.png" alt="" srcset="" class="imgIcon"></div>
                <div class="w50p">
                    <span class="fz16 fw4 color26">离线</span>
                    <div class="offlineNum fw7 fz32">{{infoDetail.offlineCount?infoDetail.offlineCount:'0'}}</div>
                </div>
            </div>
        </div>
        </div>
        <div>
          <el-table :data="tableData" style="width: 100%" max-height="450">
            <el-table-column label="序号"> <template #default="scope">
              {{ scope.$index + 1 }}
            </template></el-table-column>
             <el-table-column label="设备名称" prop="name" show-overflow-tooltip></el-table-column>
            <el-table-column label="设备编码" prop="code" show-overflow-tooltip></el-table-column>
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
               <template #default="scope"><span v-if="scope.row.deviceState!=1" class="color4f7 cursor" @click="handleDetail(scope.row)">详情</span></template>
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
        </template>
    </el-drawer>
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
import {ref,onMounted,reactive,getCurrentInstance,toRefs,watch} from 'vue';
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
import { api } from '@/api/api';
import useStore from '@/store';
// region 全局变量
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
const projectId = app.projectId;
import HandleDrawer from '@/views/project/monitorAlert/deviceAlarm/components/HandleDrawer.vue';
import HandleDrawerSlope from '@/views/project/monitorAlert/slopeAlarm/components/HandleDrawer.vue';
import HandleDrawerPower from '@/views/project/monitorAlert/powerAlarm/components/HandleDrawer.vue';
import HandleDrawerMeteorological from '@/views/project/monitorAlert/meteorologicalAlarm/components/HandleDrawer.vue';
const props = defineProps({
  drawerVisible: {
    type: Boolean,
    default: false
  },
  infoDetail: {
    type: Object,
    default: () => {}
  }
});
const emits = defineEmits(['update:drawerVisible']);

const state=reactive({
  drawerVisible: false,
  drawerSlopeVisible: false,
  drawerPowerVisible: false,
  drawerMeteorologicalVisible: false,
  info: {channelId:null},
  type: 'look', // look: 查看, handle: 处置
  channelId: null,
tableData :[],
total:0,
queryParams: {
  pageSize: 10,
  currPage: 1
},
pageSizes: [10, 20, 30, 40, 50],
});
const { tableData, total, queryParams, pageSizes,drawerVisible,drawerSlopeVisible,drawerPowerVisible,drawerMeteorologicalVisible,info,type,channelId } = toRefs(state);
function currentChange(val: paginationObject) {
  state.queryParams.currPage = val.page;
  state.queryParams.pageSize = val.limit;
  fetchData();
}
const fetchData = async () => {
  let obj={
    ...state.queryParams,
    params:{
      inspectSmartId:props.infoDetail.id,
      projectId:projectId
    }
  }
  const { api } = await proxy.$api();
  const res = await api.opInspectSmartDeviceRest.list.request(obj);
  if (res && res.success) {
    state.tableData = res.result.list;
    state.total = res.result.total;
  }else{ElMessage.error(res.message);}
};
// 监听 drawerVisible 的变化
watch(() => props.drawerVisible, (newVal) => {
  if (newVal) {
    fetchData(); // 当 drawerVisible 为 true 时调用 fetchData
  }
});
const deviceStateList=[{code:0,name:'离线'},{code:1,name:'正常'},{code:2,name:'故障'},{code:3,name:'指标报警'}]
const deviceStateType=(code,array)=>{
  return array.find(item=>item.code==code).name
}
const visible = computed(() => {
  return props.drawerVisible;
});
function close() {
  emits('update:drawerVisible', false);
}

const handleDetail=async (row:any)=>{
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
    // state.channelId = row.channelId;
    state.drawerVisible = true;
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
</script>

<style scoped lang="scss">
@import 'src/styles/mods/roadMonitor';
@import 'src/styles/mods/common';
.container{
    // padding: 20px;
    // background-color: red;
    .infoDetailBox{
      background: #f8f8f8;
      border-radius: 6px;
      padding: 20px;
      .w100px{
        width: 110px;
      }
      .valuebox{
        display: inline-block;
        width: 260px;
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
:deep .el-overlay{
  top: 50px;
}
:deep .el-drawer .el-drawer__header{
  background: #4f7aff;
  color: #fff;
}
</style>