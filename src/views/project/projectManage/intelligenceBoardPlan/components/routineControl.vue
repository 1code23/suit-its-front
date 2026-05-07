<template>
  <div class="single-class">
    <div class="left-content">
      <div class="search-content">
        <el-form inline :model="searchForm" class="search-form">
          <el-form-item>
           <el-input
              v-model="selectedSpace.name"
              placeholder="选择空间"
              readonly
              clearable
              style="width: 230px !important;margin-right: 5px;"
              @click="checkstructure"
            />
            <el-tree-select v-model="searchForm.deviceType" clearable placeholder="请选择测控设备类型" :data="monitoringManagementList" />
          </el-form-item>
          <el-form-item>
            <el-input
              v-model="searchForm.name"
              placeholder="设备名称/编码"
              clearable
              style="width: 380px !important;margin-right: 5px;"
            >
            </el-input>
          <el-button type="primary" @click="fetchData()" style="margin-top: 0px;">查询</el-button>
          </el-form-item>
        </el-form>
      </div>
      <!-- v-model="searchValue" -->
      <!-- @clickBtn="add" -->
      <!-- @search="queryTreeByName" -->
     <div style="width: 100%;height: 100%;">
       <leftList
        ref="leftSearchListRef"
        @clickDataItem="getChildCategoryData"
        @clickMenu="getMenuList"
        @search='fetchData'
        @handleClickMenuItem='handleClickMenuItem'
        :data-list="categoryData"
        :menu-list="menuList"
        placeholder="页面名称"
        btn-text="新增页面"
        title="设备列表"
        :current-page="currentPage"
        :fetch-data="fetchData"
        :is-loading="isLoading"
      ></leftList>
     </div>
    </div>
    
    <div class="right-content">
      <div class="deviceTitle">设备信息</div>
      <div style="height: 218px;overflow-y: auto;">
      <el-form>
        <el-row>
          <el-col :span="12">
            <el-form-item label="设备名：" class="my-form"
              >{{selectedCategory.deviceName}}</el-form-item
            ></el-col
          >
          <el-col :span="12">
            <el-form-item label="监控设备类型：" class="my-form"
              >{{selectedCategory.deviceTypeName}}</el-form-item
            ></el-col
          >
          <el-col :span="12">
            <el-form-item label="设备编码：" :label-style="{ 'font-size': '12px' }"
              >{{selectedCategory.deviceCode}}</el-form-item
            ></el-col
          >
          <el-col :span="12">
            <el-form-item label="里程号："
              >{{selectedCategory.startMileage}}</el-form-item
            ></el-col
          >
          <el-col :span="24">
            <el-form-item label="所在空间："
              >{{selectedCategory.deviceName?.split('-')[0]||''}}</el-form-item
            ></el-col
          >
        </el-row>
      </el-form>
      </div>
        <el-divider></el-divider>
        <div v-if="!isShowConfig&&selectedCategory.deviceId" style="display:flex;justify-content: space-between;"><el-button style="font-size: 12px!important;" type="primary" @click="configBtn">配置策略</el-button><el-button  style="font-size: 12px!important;" :disabled="!strategyData.id" type="danger" @click="clearBtn">清除策略</el-button></div>
      <!-- 策略展示 -->
      <div v-if="!isShowConfig" class="contentBox">
        <div v-if="strategyData.id" class="strategyClassList">
          <el-card style="max-width: 100%;margin-top: 10px; height: 50%;">
              <template #header>
                <div class="card-header">
                  <span>{{strategyData.regularControlType=='timed_control'?'定时管控':'监测数值管控'}}</span>
                </div>
              </template>
              <div v-if="strategyData.regularControlType=='monitor_num_control'">
                  <div>监测源设备</div>
                  <div class="titlebox disfr jsb fz12">
                    <div class="titleLeft disfr ac"><div style="width:70px">设备名称：</div>{{strategyData.sourceDeviceName}}</div>
                    <div class="titleRight disfr jfd ac">测控参数：{{strategyData.configList[0].sourceChannelName}}</div>
                  </div>
              </div>
              <el-table :data="strategyData.configList" style="width: 100%;font-size:12px;height:290px;" :header-cell-style="{ backgroundColor: '#ffffff', color: '#ffffff',fontSize:'12px'}">
              <!-- 定时管控显示时间段 -->
              <el-table-column v-if="strategyData.regularControlType=='timed_control'" prop="controlStartTime" label='时间段'>
                <template #default="scope">
                  {{ extractHoursAndMinutes(scope.row.controlStartTime)}}--{{extractHoursAndMinutes(scope.row.controlEndTime)}}
                </template>
              </el-table-column>
              <!-- 监测数值管控 显示源设备遥信遥测值情况 -->
              <el-table-column v-if="strategyData.regularControlType=='monitor_num_control'" prop="value" :label="strategyData.configList[0].sourceChannelType!='measure'?'源设备遥信值':'源设备遥测值'">
                <template #default="scope">
                 <span v-if="scope.row.sourceChannelType=='measure'">{{ scope.row.minValue }}——{{ scope.row.maxValue }}</span>
                 <span v-else>{{ scope.row.value }}</span>
                </template>
              </el-table-column>
              <el-table-column v-if="strategyData.regularControlType=='monitor_num_control'&&strategyData.configList[0].sourceChannelType!='measure'" prop="controlCommandName" label="释义">
                <template #default="scope">
                 <span>{{ scope.row.controlCommandName }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="controlChannelId" label="目标测控参数" v-if="!deviceTypeArray.includes(selectedCategory.deviceTypeCode)">
                 <template #default="scope">
                  {{ scope.row.name }}
                </template>
              </el-table-column>

              <el-table-column prop="controlValue" :label="deviceTypeArray.includes(selectedCategory.deviceTypeCode)?'命令内容':'命令值'">
                <template #default="scope">
                  <span v-if="deviceTypeArray.includes(selectedCategory.deviceTypeCode)">{{ scope.row.controlCommandName }}</span>
                  <span v-else>{{scope.row.controlValue }}</span>
                  <!-- <span v-else>{{scope.row.controlType=='control'? (scope.row.controlValue +'--'+scope.row.controlName): scope.row.controlValue }}</span> -->
                </template>
              </el-table-column>
              <el-table-column prop="controlValue" label='释义' v-if="!deviceTypeArray.includes(selectedCategory.deviceTypeCode)">
                <template #default="scope">
                  <span>{{scope.row.controlType=='control'? scope.row.controlName : '' }}</span>
                </template>
              </el-table-column>
            </el-table>
          </el-card>
         </div> 
        <div v-else class="empty">
          <img src="@/assets/img/icon-null.png" alt="..." />
          <div>尚未配置策略方案</div>
        </div>
      </div>
      <div v-if="isShowConfig"  class="contentBox">
      <AddConfig :configInfo='strategyData' :categoryInfo="selectedCategory" @backBtn="backHandle" @saveBtn="saveHandle" />
      </div>
    </div>
  </div>
  <SpaceDialog :multiSelect="false" ref="spaceDialogRef" @selectSpace="selectSpace" />
  <div class="copyBox"> <el-dialog
      v-model="thresholdVisible"
      :title="thresholdType == 1 ? '复制策略到其它设备' : '从其它设备复制策略'"
      width="100%"
      align-center
      :before-close="thresholdClose"
    >
      <ThresholdModal
        v-if="thresholdVisible"
        :deviceInfo="deviceInfo"
        :thresholdType="thresholdType"
        @confirm="handleConfirm"
        @cancel="thresholdClose"
      />
    </el-dialog></div>
</template>
<script setup lang="ts">
import leftList from './leftList.vue';
import ThresholdModal from './thresholdModal.vue';
import {
  ref,
  onMounted,
  onBeforeUnmount,
  getCurrentInstance,
  reactive
} from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
const { proxy }: any = getCurrentInstance();
import {api} from '@/api/api'
import useStore from '@/store'
const { app } = useStore();
import { listToTree, treeListUtil } from '@/utils';
import { extractHoursAndMinutes } from './index.ts'
import SpaceDialog from '@/views/project/monitorAlert/intelligentInspection/components/SpaceDialog.vue';
import AddConfig from './addConfig.vue';
const searchForm = ref<any>({
  name: '',
  space: '',
  deviceType: ''
});
// let deviceTypeArray = ref(['E_JT_XBZ','E_JT_XSB','E_JT_BXB']);//情报板
// let deviceTypeArray = ref(['E_JT_XSB','E_JT_XBZ_HWY','E_JT_XBZ_MXP','E_JT_XBZ_XBX','E_JT_XBZ_DNX','E_JT_XBZ_FWQ']);//情报板
let deviceTypeArray = ref(app.sysParamsMap['IntelligenceBoard']?app.sysParamsMap['IntelligenceBoard'].split(','):[]);//情报板
let categoryData = ref<any[]>([]);
const currentPage = ref(1); // 当前页码
const pageSize = ref(20); // 每页数据量
let menuList = ref<any[]>([
  { name: '复制策略到其他设备',code:1 },
  { name: '从其他设备复制策略',code:2 }
]);
const selectedCategory=ref('')//左侧选中的设备
async function getChildCategoryData(data: any) {
  selectedCategory.value=data
  isShowConfig.value=false
  getDetailStrategy(data.deviceId)
}
const getDetailStrategy = async (deviceId:Number) => {
  const api = await proxy.$api();
  const res = await api.api.opControlNormalDeviceRest.controlNormalAndConfigList.request({targetDeviceId:deviceId});
  if(res && res.success){
    if(res.result&&res.result.length>0){
     strategyData.value = res.result[0]
    }else{
     strategyData.value = {}
    }
  }else{
    ElMessage.error(res.message)
  }
}
const getMenuList = (event: any, data: any, isShow: boolean) => {
  if (!isShow) {
    return;
  }
};
// 复制策略按钮 type1复制策略到其他设备 2从其他设备复制策略
const handleClickMenuItem=(val,type)=>{
  thresholdBtn(val,type.code)
}
onMounted( ()=>{
  getMonitoringManagementList()
})
const strategyData = ref({});//配置详情数据
// 清除策略
async function clearBtn(){
   ElMessageBox.confirm(
    '确定要清除该设备的常规管控策略吗？',
    '清除策略',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }
  ).then(() => {
    clearStrategy();
  })
}
async function clearStrategy(){
  const api = await proxy.$api();
  // const res = await api.api.opControlNormalDeviceRest.deleteControlNormalAndConfig.request({id:selectedCategory.value.id});
  const res = await api.api.opControlNormalDeviceRest.deleteControlNormalAndConfig.request({id:strategyData.value.id});
  if(res && res.success) {
    ElMessage.success('清除成功')
    strategyData.value = {}
    fetchData()
    getDetailStrategy(selectedCategory.value.deviceId)
  }else{
    ElMessage.error(res.message)
  }
}
// 配置策略
const isShowConfig = ref(false)
const configBtn = () => {
  isShowConfig.value = true
}
// 测控设备类型
const monitoringManagementList = ref<Array<any>>([])
const getMonitoringManagementList = async () => {
  monitoringManagementList.value = []
  const api = await proxy.$api();
  const res = await api.api.deviceTypeRest.list.request({ currPage: 1, pageSize: 99999 });
  if (res && res.success) {
    res.result.list.forEach((item: any) => {
      item.pid = item.parentId,
        item.value = item.id,
        item.label = item.name
    });
    const tempArray = listToTree(res.result.list) || []
    monitoringManagementList.value = tempArray
  } else {
    ElMessage.error(res.message);
  }
}
// 选择空间
const selectedSpace = ref({id: '', name: ''});
const spaceDialogRef = ref<any>(null)
const checkstructure = () => {
  spaceDialogRef.value.open()
}
const selectSpace = (dataArray: Array<any>) => {
  selectedSpace.value=dataArray[0];
  searchForm.value.space = dataArray[0].id
}
const isLoading = ref(false); // 加载状态
const fetchData = async (isLoadMore: boolean = false) => {
  if(!searchForm.value.space){
    ElMessage.warning('请选择空间')
    return
  }
  if(isLoadMore){
    currentPage.value += 1;
  } else {
    currentPage.value = 1; // 重置为第一页
  }
   isLoading.value = true; // 设置加载状态
  let obj={
    currPage: currentPage.value,
    pageSize: pageSize.value,
    params:{
      // structureIds:[2196],
      // deviceTypeId:searchForm.value.deviceType|| 1122,
      // structureIds:[1],
      // deviceTypeId:searchForm.value.deviceType|| 1122,
      structureIds:[searchForm.value.space],
      deviceTypeId:searchForm.value.deviceType,
      nameOrCode: searchForm.value.name,
      projectId:app.projectId
    }
  }
  const { api } = await proxy.$api();
  const res = await api.opControlNormalDeviceRest.list.request(obj);
  if (res && res.success) {
    if (currentPage.value === 1) {
      categoryData.value = res.result.list; // 如果是第一页，重置数据
    } else {
      categoryData.value.push(...res.result.list); // 否则追加数据
    }
  }else{ElMessage.error(res.message);}
  isLoading.value = false; // 重置加载状态
};
// 保存配置
const saveHandle = async (data:any) => {
  const { api } = await proxy.$api();
  const res = await api.opControlNormalDeviceRest.saveControlNormalAndConfig.request(data);
  if (res && res.success) {
   isShowConfig.value = false
   fetchData()
   getDetailStrategy(selectedCategory.value.deviceId)
  }else{ElMessage.error(res.message);}
}
// 返回 
const backHandle = () => {
  isShowConfig.value = false
}
// 复制阈值相关
const deviceInfo = ref<any>({});
function thresholdBtn(item: object, type: number) {
  thresholdType.value = type;
  deviceInfo.value = item; //设备信息
  thresholdVisible.value = true;
}
const thresholdType = ref(1);
const thresholdVisible = ref(false);
const thresholdClose = () => {
  thresholdVisible.value = false;
};
// 复制阈值提交
const handleConfirm = async (data) => {
  const api = await proxy.$api();
  const res = await api.api.opControlNormalDeviceRest.copyConfigToDevice.request(data);
  if (res.result) {
    fetchData();
    ElMessage.success('操作成功')
    thresholdVisible.value = false;
  }else {
    ElMessage.error(res.message);
  }
};
</script>
<style scoped lang="scss">
@import 'src/styles/mods/common';
.single-class {
  display: flex;
  align-items: stretch;
  height: calc(100% - 49px) !important;
  .left-content {
    border-right: 1px solid #d9d9d9;
    // flex: 0.5;
    // flex: 0 0 33%;
    width: 33%;
    .search-content {
      margin: 0 20px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      :deep(.el-button) {
        margin-top: 20px;
      }
    }
    .talbe-content {
      .icon {
        cursor: pointer;
      }
    }
    .search-form {
      :deep(.el-form-item .el-form-item__content .el-input) {
        // width: 200px !important;
      }
      :deep(.el-form-item .el-form-item__content .el-select) {
        width: 230px !important;
      }
      :deep(.el-form-item) {
        margin-top: 20px;
        // margin-right: 10px;
      }
    }
    :deep(.el-table) {
      width: calc(100% - 24px);
      margin: auto;
      margin-bottom: 24px;
      // 背景样式
      .el-table__inner-wrapper
        .el-table__header-wrapper
        table
        thead
        > tr
        > th:nth-of-type(1)
        .cell {
        padding: 0 12px !important;
      }
      .el-table__header-wrapper .el-table__cell {
        background-color: #e1e1e1 !important;
      }
      .el-table__row:hover .el-table__cell {
        background-color: #eaeaea !important;
      }
      .el-table__cell {
        background-color: #fff !important;
      }
      .el-table__row--level-0 .el-table__cell {
        background-color: #fafafa !important;
      }
    }
  }
  .right-content {
    //width: 50%;

    // flex: 1;
    // flex: 0 0 67%;
    width: 67%;
    padding: 10px 10px;
    .deviceTitle {
      font-size: 14px;
      font-weight: bold;
      margin-left:30px
    }
    .card-header{
      font-size:12px;
      line-height: 25px;
      color:#000000
    }
    .titlebox{
      background-color: #d7d7d7;
      margin: 10px 0;
      padding: 10px;
      box-sizing: border-box;
      .titleLeft{
        width: 80%;
      }
       .titleRight{
        width: 15%;
      }
    }
    .span-item {
      color: #bcb4b4;
    }
  
    // :deep(.el-form-item--default){
    //     margin-top: 5px;
    //     font-size: 12px!important;
    // }
    :deep(.el-card__body) {
    padding: 10px!important;
    }
    :deep(.el-card__header){
        background: #d7d7d7;
    }
    :deep(.el-table__empty-block) {
      align-items: start;
    }
    :deep(.el-card__header){
        padding:10px;
        height:45px !important;

    }
    :deep(.el-form-item__label){
      font-size: 12px!important;margin-left:30px}
      :deep(.el-form-item__content){
        font-size: 12px!important;
      }
    :deep(.el-table__row>td){ border: none; }
    :deep(.el-table::before) { height: 0px; }
  }
}
.contentBox{
  height: 800px;
  overflow-y: auto;
  .strategyClassList{
    height: 100%;
    overflow-y: auto;
  }
}
.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 50%;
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
.copyBox{
  :deep .el-dialog{
    width: 800px !important;
  }
}
</style>