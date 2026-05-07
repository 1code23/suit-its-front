<template>
  <!-- 批量控制 -->
  <div class="detail-dialog-wrapper">
    <!-- <el-dialog
      v-model="dialogVisible"
      title="批量控制"
      :before-close="handleClose"
    > -->
     <el-dialog v-model="dialogVisible" :show-close="false" :before-close="handleClose">
     <template #header="{ close, titleId, titleClass }">
      <div class="my-header">
        <div class="titleBox">批量控制</div>
        <div style="width:30px"><el-icon class="el-icon--left" @click="close"><Close color="#fff"  /></el-icon></div>
      </div>
    </template>
      <div class="dialog-content">
        <el-form
          ref="ruleFormRef"
          :model="ruleForm"
          :rules="rules"
          label-width="auto"
          class="demo-ruleForm"
          status-iconx
        >
          <div class="form-content">
            <el-form-item label="测控设备类型" prop="assignmentType">
              <el-tree-select @change="getControlParameters" v-model="ruleForm.assignmentType" clearable placeholder="请选择测控设备类型" :data="workTypeOptions" />
            </el-form-item>
            <el-form-item label="设备选择">
               <el-select
                v-model="ruleForm.direction"
                @change="getDeviceData"
                placeholder="请选择方向"
                clearable
              >
                <el-option
                  v-for="item in app.dictMap['space_direction']"
                  :key="item.code"
                  :label="item.name"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="车道选择">
               <el-select
                v-model="ruleForm.attribute"
                @change="getDeviceData"
                placeholder="请选择车道"
                clearable
              >
                <el-option
                  v-for="item in app.dictMap['lane_type']"
                  :key="item.code"
                  :label="item.name"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
             <el-form-item label="" prop="deviceArray">
                <el-table :data="tableData" style="width: 100%;margin-top:-10px;margin-left:105px" height="300px" @selection-change="handleSelectChange">
                <el-table-column type="selection" width="28px"/>
                <el-table-column label="序号" width="70px">
                  <template #default="scope">
                    {{ scope.$index + 1 }}
                  </template>
                </el-table-column>
                <el-table-column label="路段名称">
                  <template #default="scope">{{ strSplitStartHand(scope.row.name,'#') }}</template>
                </el-table-column>
                <el-table-column label="方向">
                   <template #default="scope">
                    {{ dictTypeChange(app.dictMap['space_direction'],scope.row.direction) }}
                  </template>
                </el-table-column>
                <el-table-column label="车道">
                   <template #default="scope">
                      {{strSplitLaneHand(scope.row.name)}}
                   </template>
                </el-table-column>
                <el-table-column label="里程号" show-overflow-tooltip>
                  <template #default="scope">
                    {{ scope.row.startMileage }}-{{ scope.row.endMileage }}
                  </template>
                </el-table-column>
                <el-table-column label="测控设备类型">
                   <template #default="scope">
                    {{ dictTypeTreeChange(workTypeAllOptions, scope.row.deviceTypeCode) }}-{{ scope.row.endMileage }}
                  </template>
                </el-table-column>
                <el-table-column label="设备序列号">
                   <template #default="scope">
                    {{ strSplitLastHand(scope.row.name,'-') }}
                  </template>
                </el-table-column>
              </el-table>
             
            </el-form-item>
            <!-- <el-form-item label="项目空间" prop="spaceArray">
              <div class="checkBox">
                <el-checkbox
                  v-model="checkAll"
                  :indeterminate="isIndeterminate"
                  @change="handleCheckAllChange"
                  >全选</el-checkbox
                >
                <div class="checkGroupBox">
                  <el-checkbox-group
                    v-model="ruleForm.spaceArray"
                    @change="handleCheckedSpaceChange"
                  >
                    <el-checkbox
                      v-for="item in cities"
                      :key="item.id"
                      :label="item.name"
                      :value="item.id"
                      style="display: block"
                    >
                      {{ item.name }}
                    </el-checkbox>
                  </el-checkbox-group>
                </div>
              </div>
            </el-form-item>
            <el-form-item label="方向" prop="directionArray">
              <div class="checkBox">
                <el-checkbox
                  v-model="checkAllDirection"
                  :indeterminate="isIndeterminateDirection"
                  @change="handleDirectionCheckAllChange"
                  >全选</el-checkbox
                >
                <div class="checkGroupBox">
                  <el-checkbox-group
                    v-model="ruleForm.directionArray"
                    @change="handleCheckedDirectionChange"
                  >
                    <el-checkbox
                      v-for="item in direction"
                      :key="item.id"
                      :label="item.name"
                      :value="item.id"
                    >
                      {{ item.name }}
                    </el-checkbox>
                  </el-checkbox-group>
                </div>
              </div>
            </el-form-item>
             <el-form-item label="车道" prop="laneArray">
              <div class="checkBox">
                <el-checkbox
                  v-model="checkAllLane"
                  :indeterminate="isIndeterminateLane"
                  @change="handleLaneCheckAllChange"
                  >全选</el-checkbox
                >
                <div class="checkGroupBox">
                  <el-checkbox-group
                    v-model="ruleForm.laneArray"
                    @change="handleCheckedLaneChange"
                  >
                    <el-checkbox
                      v-for="item in lane"
                      :key="item.id"
                      :label="item.name"
                      :value="item.id"
                    >
                      {{ item.name }}
                    </el-checkbox>
                  </el-checkbox-group>
                </div>
              </div>
            </el-form-item>
            <el-form-item label="里程范围" prop="mileage">
              <div class="mileageRange">
             <el-radio-group v-model="ruleForm.mileage" style="width: 150px">
              <el-radio :value="1">全部里程范围</el-radio>
              <el-radio :value="2">自定义里程范围</el-radio>
            </el-radio-group>
            <div v-if="ruleForm.mileage == 2" class="mileageRange">
             <el-input v-model="ruleForm.mileageStart" style="width: 200px !important" placeholder="起始里程号" />至<el-input v-model="ruleForm.mileageEnd" style="width: 200px !important" placeholder="结束里程号" />
            </div>
            </div>
            </el-form-item> -->
            <el-divider />
            <el-form-item label="控制设备数">{{ruleForm.deviceArray.length}}</el-form-item>
            <el-form-item label="测控参数" prop="controlParameters">
               <el-select
                v-model="ruleForm.controlParameters"
                placeholder="请选择测控参数"
                @change="changeControlParameter"
              >
                <el-option
                  v-for="item in controlParametersOptions"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="变更状态">
                <el-table v-if="selectControlParameter.id" :data="controlParamsDetailData" style="width: 100%;margin-top:10px" height="200px" :row-class-name="tableRowClassName" @row-click="handleRowClick">
                  <el-table-column label="序号" v-if="selectControlParameter.type=='control'">
                    <template #default="scope">
                      {{ scope.$index + 1 }}
                    </template>
                  </el-table-column>
                  <!-- <el-table-column label="值">
                    <template #default="scope">
                      <span v-if="selectControlParameter.type=='control'">{{scope.row.statusValue}}</span>
                      <div style="display:flex;align-items: center;" v-else>{{scope.row.minValue}}<div style="padding:0 13px !important;width:100%"><el-slider v-model="adjustmentSelectData" :min="scope.row.minValue" :max="scope.row.maxValue" :step="1" /></div>{{scope.row.maxValue}}</div>
                    </template>
                  </el-table-column> -->
                  <el-table-column label="释义" prop="name" v-if="selectControlParameter.type=='control'"/>
                  <el-table-column label="复位状态">
                    <template #default="scope">
                      {{ selectControlParameter.type=='control'?(scope.row.resetState?'是':'否'):scope.row.resetValue}}
                    </template>
                  </el-table-column>
                </el-table>
            </el-form-item>
          </div>
          <el-form-item>
            <div style="text-align: right; width: 100%">
              <el-button @click="resetForm(ruleFormRef)">取消</el-button>
              <el-button type="primary" @click="submitForm(ruleFormRef)">
                提交
              </el-button>
            </div>
          </el-form-item>
        </el-form>
      </div>
    </el-dialog>
  </div>
</template>
<script lang="ts" setup>
import { Search } from '@element-plus/icons-vue';
import { ElMessage, FormInstance, FormRules } from 'element-plus';
import { watch,ref,getCurrentInstance,onMounted } from 'vue';
import { listToTree, treeListUtil } from '@/utils';
import useStore from '@/store'
import { api } from '@/api/api';
import { async } from 'fast-glob';
import { string } from 'mathjs';
const {proxy}: any = getCurrentInstance();
const { app } = useStore();
import { dictTypeChange,strSplitLastHand,strSplitStartHand,strSplitLaneHand } from '@/utils/filter.ts';
const props = defineProps({
  dialogVisible: {
    type: Boolean,
    required: true,
    default: false
  },
  selectMenuInfo: {
    type: Object,
    required: true,
    default: {}
  }
});
const emit = defineEmits(['update:dialogVisible']);
const dialogVisible = ref<boolean>(false);
watch(props, (value: any) => {
  dialogVisible.value = value.dialogVisible;
  if(dialogVisible.value){
   getMonitoringManagementList()
  }
});


interface RuleForm {
  // roadName: string;
  // mileageStart: string;
  // mileageEnd: string;
  // mileage:number;
  assignmentType: string;
  controlParameters: string;
  direction: string;
  attribute: string | number;
  // spaceArray: (number | string)[];
  // directionArray: (number | string)[];
  deviceArray: (number | string)[];
}
const ruleFormRef = ref<FormInstance>();
const ruleForm = reactive<RuleForm>({
  assignmentType: '',
  controlParameters: '',
  direction:'',
  attribute:'',
  deviceArray:[]
});
const rules = reactive<FormRules<RuleForm>>({
  assignmentType: [
    { required: true, message: '请选择测控设备类型', trigger: 'change' }
  ],
  controlParameters: [
    { required: true, message: '请选择测控参数', trigger: 'change' }
  ],
  deviceArray: [{ required: true, message: '请选择设备', trigger: 'change' }],
  direction: [{ required: false, message: '请选择方向', trigger: 'change' }],
  attribute: [{ required: false, message: '请选择车道', trigger: 'change' }],
});

const workTypeOptions = ref<Array<any>>([])
const workTypeAllOptions = ref<Array<any>>([])
const controlParametersOptions = ref<Array<any>>([])
// 项目空间
const checkAll = ref(false);
const isIndeterminate = ref(false);
const cities = [
  { name: '空间名称1', id: 1 },
  { name: '空间名称2', id: 2 },
  { name: '空间名称3', id: 3 },
  { name: '空间名称4', id: 4 }
];
const handleCheckAllChange = (val: boolean) => {
  ruleForm.spaceArray = val ? cities.map(item => item.id) : [];
  isIndeterminate.value = false;
};
const handleCheckedSpaceChange = (value: number[]) => {
  const checkedCount = value.length;
  checkAll.value = checkedCount === cities.length;
  isIndeterminate.value = checkedCount > 0 && checkedCount < cities.length;
};
// 方向
const checkAllDirection = ref(false);
const isIndeterminateDirection = ref(false);
const direction = [
  { name: '上行', id: 1 },
  { name: '下行', id: 2 },
  { name: '方向属性', id: 3 },
];
const handleDirectionCheckAllChange = (val: boolean) => {
  ruleForm.directionArray = val ? direction.map(item => item.id) : [];
  isIndeterminateDirection.value = false;
};
const handleCheckedDirectionChange = (value: number[]) => {
  const checkedCount = value.length;
  checkAllDirection.value = checkedCount === direction.length;
  isIndeterminateDirection.value = checkedCount > 0 && checkedCount < direction.length;
};
// 车道
const checkAllLane = ref(false);
const isIndeterminateLane = ref(false);
const lane = [
  { name: '车道1', id: 1 },
  { name: '车道2', id: 2 },
  { name: '车道3', id: 3 },
  { name: '车道4', id: 4 },
  { name: '车道5', id: 5 },
  { name: '车道6', id: 6 },
  { name: '车道7', id: 7 },
];
// const handleLaneCheckAllChange = (val: boolean) => {
//   ruleForm.laneArray = val ? lane.map(item => item.id) : [];
//   isIndeterminateLane.value = false;
// };
const handleCheckedLaneChange = (value: number[]) => {
  const checkedCount = value.length;
  checkAllLane.value = checkedCount === lane.length;
  isIndeterminateLane.value = checkedCount > 0 && checkedCount < lane.length;
};
// 获取测控参数列表
const getMonitoringManagementList = async () => {
  workTypeOptions.value = []
  const api = await proxy.$api();
  const res = await api.api.deviceTypeRest.list.request({ currPage: 1, pageSize: 99999 });
  if (res && res.success) {
    res.result.list.forEach((item: any) => {
      item.pid = item.parentId,
        item.value = item.id,
        item.label = item.name
    });
    const tempArray = listToTree(res.result.list) || []
    workTypeOptions.value = tempArray
    workTypeAllOptions.value =  res.result.list||[]
  } else {
    ElMessage.error(res.message);
  }
}
const getControlParameters=async (id:number) => {
  getDeviceData()
  controlParametersOptions.value = []
  controlParamsDetailData.value = []
  ruleForm.controlParameters=''
  const api = await proxy.$api();
  const res = await api.api.deviceTypeRest.measureList.request({ id });
  if (res && res.success) {
    controlParametersOptions.value =res.result&&res.result.length>0? res.result.filter(ite=>ite.type=='control'||ite.type=='adjustment'):[]
  } else {
    ElMessage.error(res.message);
  }
}
// 选择测控参数
const selectControlParameter=ref({})
const changeControlParameter=(id:number)=>{
  selectedRow.value={}
  getControlParamsDetailData(id)
  selectControlParameter.value=controlParametersOptions.value.find(item=>item.id==id)
  if(selectControlParameter.value.type=='adjustment'){
    adjustmentSelectData.value=selectControlParameter.value.minValue
  }
}
const saveFun= async()=>{
  if(selectControlParameter.value.type=='control'&&!selectedRow.value.id){
    ElMessage.error('请选择变更状态');
    return
  }
   let controlParameters= controlParametersOptions.value.find(ite=>ite.id==ruleForm.controlParameters)
  let obj={ 
    projectId:app.projectId,
    // sysCategoryId:props.selectMenuInfo.id,
    businessType:'preset_structure',
    sourceType:'op_real_control',
    businessId: props.selectMenuInfo?.presetStructureList?.[0]?.id ?? null,
    deviceIds:ruleForm.deviceArray,
    measurePointId:controlParameters.id,
    value:controlParameters.type=='control'?controlParamsDetailData.value.find(ite=>ite.id==selectedRow.value.id).statusValue:adjustmentSelectData.value
  }
  const api = await proxy.$api();
  const res = await api.api.opControlRealTimeDevice.batchControlSend.request(obj);
  if (res && res.success) {
    ElMessage.success('提交成功');
    handleClose();
  } else {
    ElMessage.error(res.message);
  }
}
const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate((valid, fields) => {
    if (valid) {
      saveFun()
    } else {
      console.log('error submit!', fields);
    }
  });
};
const adjustmentSelectData=ref('')//测控参数为遥调时选择的值
const handleSelectChange = (selection) => {
  ruleForm.deviceArray = selection.map(item=>item.id);
};
// 遥控测控参数表格选择start
// 存储选中的行
const selectedRow = ref({});
// 处理行点击事件
const handleRowClick = (row) => {
  if(selectControlParameter.value.type=='control'){
    selectedRow.value = row;
  }
};
// 定义 row-class-name 绑定的方法
const tableRowClassName = ({ row }) => {
  return row == selectedRow.value ? 'selected-row' : '';
};
// 遥控测控参数表格选择end
const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  formEl.resetFields();
  handleClose();
};

const handleClose = () => {
  dialogVisible.value = false;
  if (ruleFormRef.value) {
    ruleFormRef.value.resetFields();
    // 清空 ruleForm 数据
    controlParamsDetailData.value=[]
    tableData.value=[]
    adjustmentSelectData.value=''
    ruleForm.assignmentType = '';
    ruleForm.controlParameters = '';
    ruleForm.direction = '';
    ruleForm.attribute = '';
  }
  emit('update:dialogVisible', false);
};
// 获取设备列表
const tableData= ref([])
const getDeviceData=async ()=>{
  if(!ruleForm.assignmentType){
    ElMessage.warning('请选择测控设备类型')
    return
  }
  let deviceTypeCode=workTypeAllOptions.value.find(ite=>ite.id==ruleForm.assignmentType)
  const api = await proxy.$api();
  const res = await api.api.trafficStructureRest.nearDeviceList.request({
    currPage: 1, 
    pageSize: 9999, 
    params:{
      projectId:app.projectId,
      chkDevStatus:false,
      structureIds:props.selectMenuInfo?.presetStructureList?.[0]?.structureIdList ?? [],// [239] 10677
      deviceTypeCodes:deviceTypeCode?[deviceTypeCode.code]:[],
      attribute:ruleForm.attribute||'', //ruleForm.assignmentType
      direction:ruleForm.direction||'' //ruleForm.assignmentType
    }
  });
  if (res && res.success) {
   tableData.value=res.result?.list||[]
  } else {
    ElMessage.error(res.message);
  }
}
// 遥控遥调参数值列表
const controlParamsDetailData=ref<Array<any>>([])
const getControlParamsDetailData=async (id:number)=>{
  const api = await proxy.$api();
  const res = await api.api.deviceTypeRest.getMeasureAndConfig.request({ id });
  if (res && res.success) {
   controlParamsDetailData.value=res.result?.controlConfigList||[]
  } else {
    ElMessage.error(res.message);
  }
}
const dictTypeTreeChange=(list:Array<any>,value: string | number)=>{
  if (!value) return '';
  if (!Array.isArray(list)) {
    list = [];
  }
  const foundItem = list.find((item: any) => item.code == value || item.code.toString() == value.toString());
  return foundItem ? foundItem.name : value;
}
</script>
<style lang="scss" scoped>
.detail-dialog-wrapper {
  :deep(.el-dialog) {
    width: 920px !important;
    // max-height: calc(max-content - 100px) !important;
    max-height: 800px;
    // top: 44px;
    background: #fff !important;
    .el-dialog__header {
      // padding: 13px 30px 13px 30px !important;
      padding: 0px !important;
      background: #fafafa;
      .el-dialog__headerbtn {
        top: 16px;
      }
    }
    .el-dialog__body {
      // padding: 0 30px 30px 30px !important;
      padding: 0 30px 20px 30px !important;
      max-height: max-content;
      overflow-y: auto;
    }
    .el-dialog__footer {
      padding: 10px 30px !important;
    }
  }
  .dialog-content {
    width: 100%;
    height: 100%;
  }
  .form-content {
    width: 100%;
    height: 600px !important;
    overflow-y: auto;
    :deep .el-row {
      margin-left: 0 !important;
      margin-right: 0 !important;
    }
    /* Webkit browsers (Chrome, Safari) */
    &::-webkit-scrollbar {
      width: 4px !important; /* 滚动条宽度 */
    }

    &::-webkit-scrollbar-track {
      background: #f1f1f1; /* 滚动条轨道背景颜色 */
    }

    &::-webkit-scrollbar-thumb {
      background: #c7c9cc !important; /* 滚动条滑块的颜色 */
      border-radius: 4px; /* 滑块圆角 */
    }

    &::-webkit-scrollbar-thumb:hover {
      background: #c7c9cc !important; /* 滑块悬停时的颜色 */
    }
    /* Firefox */
    scrollbar-width: thin; /* 滚动条宽度 */
    scrollbar-color: #c7c9cc #f1f1f1 !important; /* 滑块颜色 轨道颜色 */
  }
  .demo-ruleForm {
    :deep(.el-form-item) {
      margin-top: 20px !important;
      .el-form-item__label {
        font-weight: 400;
      }
    }
  }
  .mileage-box {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    .el-input {
      width: auto !important;
    }
    .el-select {
      width: 192px !important;
    }
    .el-form-item {
      margin-top: 0 !important;
    }
  }
  .checkBox {
    display: flex;
    flex-direction: column;
    width: 700px;
    .checkGroupBox {
      background-color: #f2f2f2;
      width: 100%;
      padding: 10px;
      max-height: 150px;
      overflow-y: auto;
    }
  }
  :deep .el-form-item--default .el-form-item__content .el-radio-group{
    width: 285px !important;
  }
  .mileageRange{
  display: flex;
  align-items: center;
  }
}
.my-header{
  display: flex;
  align-items: center;
  // justify-content: center;
  background-color: #1890ff;
  margin-bottom: 15px;
  height: 40px;
  color: #fff;
  .titleBox{
    display: flex;
    align-items: center;
    justify-content: center;
    width: calc(100% - 30px);
  }
}
.deviceBox{
  display: flex;
  flex-direction: column;
}
// 定义选中行的样式
:deep .selected-row {
  background-color: #ecf5ff !important;
}
</style>
