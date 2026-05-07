<!-- 新增管制 -->
<template>
  <div class="add-measures">
    <el-form  ref="ruleFormRef"
      :model="ruleForm"
      :rules="rules"
      label-width="auto">
      <el-row>
        <el-col :span='11'>
          <el-form-item label="管制措施:" prop="controlMeasure">
            <div v-if="popName=='查看'">{{ getNameByCode(ruleForm.controlMeasure,'control_measures') }}</div>
            <el-select v-else v-model="ruleForm.controlMeasure" filterable>
              <el-option v-for="(item,index) in measuresList" :key="index" :label="item.name" :value='item.code'></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span='13' v-if="isShow(['two_way_road_closure'],false)">
          <el-form-item label="方向:" prop="structureId">
            <div v-if="popName=='查看'">{{ ruleForm.structureName||'--' }}</div>
            <el-select clearable v-else
              v-model="ruleForm.structureId"
              filterable
              placeholder="请选择方向"
              style="width: 100% !important"
              @change="handleChangeDirection">
              <el-option
                v-for="item in directionList"
                :key="item.id"
                :label="item.name"
                :value="item.id">
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span='11'>
          <el-form-item label="里程范围:" prop="mileageRange" style="display:flex;">
            <div class="form-item-row">
              <div v-if="popName=='查看'">{{ ruleForm.startMileage||'--' }}</div>
              <el-select-v2 v-else
                v-model="ruleForm.startMileage"
                :options="mileageOptions"
                filterable
                :props="{
                  label: 'mileage',
                  value: 'mileage'
                }"
                placeholder="请选择起始里程号"
              >
              </el-select-v2>
              ~
              <div v-if="popName=='查看'">{{ ruleForm.endMileage||'--' }}</div>
              <el-select-v2 v-else
                          v-model="ruleForm.endMileage"
                          :options="mileageOptions"
                          filterable
                          :props="{
                            label: 'mileage',
                            value: 'mileage'
                          }"
                          placeholder="请选择结束里程号"
                        >
                        </el-select-v2>
            </div>
          </el-form-item>
        </el-col>
        <el-col :span='13'>
          <el-form-item label="起止时间:" prop="timeRange">
            <div v-if="popName=='查看'">
              {{moment(ruleForm.startTime).format('YYYY-MM-DD HH:mm:ss')}}~{{ moment(ruleForm.endTime).format('YYYY-MM-DD HH:mm:ss') }}
            </div>
            <div v-else class="form-item-row">
              <el-date-picker v-model="ruleForm.startTime" type="datetime" value-format="YYYY-MM-DD HH:mm:ss" format="YYYY-MM-DD HH:mm:ss" placeholder="请选择开始时间"></el-date-picker>-
              <el-date-picker v-model="ruleForm.endTime" type="datetime" value-format="YYYY-MM-DD HH:mm:ss" format="YYYY-MM-DD HH:mm:ss" placeholder="请选择结束时间" :disabledDate="disabledDate"></el-date-picker>
            </div>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row  v-if="isShow(['close_some_lanes','cross_the_road','main_line_checkpoint','mainline_current_limiting'],true)">
        <el-col :span='24'>
          <el-form-item label="占道:" prop="">
            <el-checkbox-group :disabled="popName=='查看'" v-model="ruleForm.occupyingTheRoad" @change='handleChangeOccupy'>
              <el-checkbox v-for="(item,index) in occupyList" :key="index" :label="item.name" :value="item.code" />
            </el-checkbox-group>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span='8'>
          <el-form-item label="拥堵里程:" prop="congestionMileage">
            <div class="form-item-row">
              <div v-if="popName=='查看'">{{ ruleForm.congestionMileage }}</div>
              <el-input v-else v-model="ruleForm.congestionMileage" /><span class="unit">公里</span>
            </div>
          </el-form-item>
        </el-col>
        <el-col :span='8'>
          <el-form-item label="缓行里程:" prop="creepMileage">
            <div class="form-item-row">
              <div v-if="popName=='查看'">{{ ruleForm.creepMileage }}</div>
              <el-input v-else v-model="ruleForm.creepMileage" /><span class="unit">公里</span>
            </div>
          </el-form-item>
        </el-col>
        <el-col :span='8'>
          <el-form-item label="限速:" prop="speedLimit" v-if="isShow(['speed_limit'],true)">
            <div class="form-item-row">
              <div v-if="popName=='查看'">{{ ruleForm.speedLimit }}</div>
              <el-input v-else v-model="ruleForm.speedLimit" /><span class="unit">km/h</span>
            </div>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span='24'>
          <el-form-item label="管控措施说明:" prop="">
            <div v-if="popName=='查看'">{{ ruleForm.description||'--' }}</div>
            <el-input v-else style="width:100%!important;" maxlength="200" show-word-limit v-model="ruleForm.description" type="textarea" placeholder="请输入管控措施说明"/>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row v-if="popName!='查看'">
        <el-col>
          <el-form-item>
            <el-button @click="resetForm">取消</el-button>
            <el-button type="primary" @click="submitForm">保存</el-button>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script lang='ts' setup>
import moment from 'moment';
import type { FormInstance, FormRules } from 'element-plus'
import useStore from '@/store';
import { ElMessage } from 'element-plus';
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
import {getNameByCode} from '@/utils'
const emits = defineEmits(['closeDialog','handleSubmit'])
const props = defineProps({
  info: {
    type: Object,
    default: () => {}
  },
  popName:{
    type:String,
    default:'新增'
  },
  detailId:{//点击查看数据id
    type:Number,
    default:null
  }
})
const ruleFormRef = ref<FormInstance>()
const ruleForm:any = reactive({
  controlMeasure:'',//管制措施
  structureId:'',//方向 空间id
  structureName:"",//方向 空间名称
  startMileage:'',//开始里程号
  endMileage:'',//结束里程号
  id:'',
  startTime:moment().format('YYYY-MM-DD HH:mm:ss'),//开始时间
  endTime:'',//结束时间
  roadOccupation:"",//占道路
  congestionMileage:0,//拥堵里程
  creepMileage:0,//缓行里程
  description:"",//管制措施说明
  speedLimit:0,//限速
  occupyingTheRoad:[],//占道

  // 新增虚拟字段用于校验里程范围
  get mileageRange() {
    return [this.startMileage, this.endMileage];
  },
  set mileageRange(val) {
    this.startMileage = val?.[0] ?? null;
    this.endMileage = val?.[1] ?? null;
  },
  // 新增虚拟字段用于校验起止时间
  get timeRange() {
    return [this.startTime, this.endTime];
  },
  set timeRange(val) {
    this.startTime = val?.[0] ?? '';
    this.endTime = val?.[1] ?? '';
  },
  

})
const rules = reactive({
  controlMeasure: [
    { required: true, message: '请选择管制措施', trigger: 'change' }
  ],
  structureId:[
    { required: true, message: '请选择方向', trigger: 'change' }
  ],
  mileageRange: [
    { 
      required: true, 
      message: '请选择里程范围', 
      trigger: ['change', 'blur'],
      validator: (rule: any, value: any, callback: any) => {
        if (!ruleForm.startMileage || !ruleForm.endMileage) {
          callback(new Error('请选择里程范围'));
        } else {
          callback();
        }
      }
    }
  ],
  timeRange: [
    { 
      required: true, 
      message: '请选择起止时间', 
      trigger: ['change', 'blur'],
      validator: (rule: any, value: any, callback: any) => {
        if (!ruleForm.startTime || !ruleForm.endTime) {
          callback(new Error('请选择起止时间'));
        } else {
          callback();
        }
      }
    }
  ],
  congestionMileage: [
    { required: true, message: '请输入拥堵里程', trigger: 'blur' },
    { type: 'number', message: '拥堵里程必须为数字', trigger: 'blur', transform: (value: any) => Number(value) },
    { validator: (rule: any, value: any, callback: any) => {
        if (value === '' || value === null || value === undefined) {
          callback(new Error('请输入拥堵里程'));
        } else if (isNaN(Number(value))) {
          callback(new Error('拥堵里程必须为数字'));
        } else if (Number(value) < 0) {
          callback(new Error('拥堵里程不能为负数'));
        } else {
          callback();
        }
      }, trigger: 'blur'
    }
  ],
  creepMileage: [
    { required: true, message: '请输入缓行里程', trigger: 'blur' },
    { type: 'number', message: '缓行里程必须为数字', trigger: 'blur', transform: (value: any) => Number(value) },
    { validator: (rule: any, value: any, callback: any) => {
        if (value === '' || value === null || value === undefined) {
          callback(new Error('请输入缓行里程'));
        } else if (isNaN(Number(value))) {
          callback(new Error('缓行里程必须为数字'));
        } else if (Number(value) < 0) {
          callback(new Error('缓行里程不能为负数'));
        } else {
          callback();
        }
      }, trigger: 'blur'
    }
  ],
  speedLimit: [
    { required: true, message: '请输入限速', trigger: 'blur' },
    { type: 'number', message: '限速必须为数字', trigger: 'blur', transform: (value: any) => Number(value) },
    { validator: (rule: any, value: any, callback: any) => {
        if (value === '' || value === null || value === undefined) {
          callback(new Error('请输入限速'));
        } else if (isNaN(Number(value))) {
          callback(new Error('限速必须为数字'));
        } else if (Number(value) < 0) {
          callback(new Error('限速不能为负数'));
        } else {
          callback();
        }
      }, trigger: 'blur'
    }
  ],
 
})
const measuresList = ref<any[]>([])//管控措施列表
const occupyList = ref<any[]>([])//占道
const directionList = ref<any[]>([])//方向
const mileageOptions = ref<any[]>([])//里程列表

const isShow = computed(()=>{
  return (value:any[],boolean:boolean)=>{
    let code = ruleForm.controlMeasure
    return boolean ? value.includes(code) : !value.includes(code)
  }
})
const disabledDate=(time)=> {
  return time.getTime() < Date.now() - 24 * 60 * 60 * 1000;
}
// 占道
const handleChangeOccupy = (value: string[]) => {
  if(value.length>1){
    if(value[0]=='0'){
      ruleForm.occupyingTheRoad = value.slice(1,value.length)
    }else{
      if (value.includes('0')&&value.indexOf('0')!=0) {
        ruleForm.occupyingTheRoad = ['0'];
      } else {
        ruleForm.occupyingTheRoad = value;
      }
    }
  }
  ruleForm.roadOccupation = ruleForm.occupyingTheRoad.join(',')
}
// #region 方向
// 获取方向
const treeDataApi = async ()=>{
  const api = await proxy.$api();
  const res = await api.api.structureRest.treeData.request({
    id: props.info.roadId,
    type: 'route',
    projectId: app.projectId
  });
  if(res.success){
    directionList.value = res.result;
  }
}
// 方向选择
const handleChangeDirection = (value: any)=>{
  const item= directionList.value.find((item:any)=>item.id==value)
  ruleForm.structureName = item?.name//方向名称
  findTrafficMileageApi(value)//获取里程列表
}
// #endregion 方向

// #region 里程
const findTrafficMileageApi = async(id)=>{
  const api = await proxy.$api();
  const res = await api.api.trafficStructureRest.findTrafficMileage.request({
    currPage: 1,
    pageSize: 999999,
    // structureId: props.info.structureId,
    structureId: id,
    projectId: app.projectId
  });
  if(res.success){
    mileageOptions.value = res.result
  }else{
    mileageOptions.value = []
  }
  // 清空开始结束里程号
  ruleForm.startMileage = null//开始里程
  ruleForm.endMileage = null//结束里程
}
// #endregion 里程

const init = async()=>{
  measuresList.value = app.dictMap['control_measures']//管控措施
  occupyList.value = app.dictMap['account_for']//占道
  ruleForm.controlMeasure = measuresList.value[0]?.code
  
  const {roadDirectionId,roadDirection,mileageId,mileage,endMileageId,endMileageName} = props.info
  await treeDataApi()//方向
  await findTrafficMileageApi(roadDirectionId)//里程

  
  ruleForm.structureId = roadDirectionId//方向赋值
  ruleForm.structureName = roadDirection //方向名字

  ruleForm.startMileage = mileage //开始里程号赋值
  ruleForm.endMileage = endMileageName //结束里程号赋值

  if(props.popName!='新增'){
    getDetailApi()
  }
}
// 取消
const resetForm = ()=>{
  emits('closeDialog')
}
// 保存
const submitForm = ()=>{
  
  if (!ruleFormRef.value) return;
  (ruleFormRef.value as FormInstance).validate((valid: boolean) => {
    if (valid) {
      saveApi()//保存 api
      // 提交逻辑
    }
  });
}
// 保存
const saveApi = async()=>{
  const {id,controlMeasure,structureId,structureName,startMileage,endMileage,startTime,endTime,roadOccupation,congestionMileage,creepMileage,description,speedLimit} = ruleForm
  let params = {}
  const name = getNameByCode(controlMeasure,'control_measures')
  if(name=='封闭部分车道'||name=='借道通行'||name=='主线限流'){
    params = {
      id,
      controlMeasure,//管制措施
      structureId,//方向 空间id
      structureName,//方向 空间名称
      startMileage,//开始里程号
      endMileage,//结束里程号
      startTime,//开始时间
      endTime,//结束时间
      roadOccupation,//占道
      congestionMileage,//拥堵里程
      creepMileage,//缓行里程
      description,//管制措施说明
      // speedLimit,//限速
    }
  }
  if(name=='单向封道'||name=='枢纽匝道卡口'){
    params = {
      id,
      controlMeasure,//管制措施
      structureId,//方向 空间id
      structureName,//方向 空间名称
      startMileage,//开始里程号
      endMileage,//结束里程号
      startTime,//开始时间
      endTime,//结束时间
      // roadOccupation,//占道
      congestionMileage,//拥堵里程
      creepMileage,//缓行里程
      description,//管制措施说明
      // speedLimit,//限速
    }
  }
  if(name=='双向封道'){
    params = {
      id,
      controlMeasure,//管制措施
      // structureId,//方向 空间id
      // structureName,//方向 空间名称
      startMileage,//开始里程号
      endMileage,//结束里程号
      startTime,//开始时间
      endTime,//结束时间
      // roadOccupation,//占道
      congestionMileage,//拥堵里程
      creepMileage,//缓行里程
      description,//管制措施说明
      // speedLimit,//限速
    }

  }
  if(name=='限速'){
    params = {
      id,
      controlMeasure,//管制措施
      structureId,//方向 空间id
      structureName,//方向 空间名称
      startMileage,//开始里程号
      endMileage,//结束里程号
      startTime,//开始时间
      endTime,//结束时间
      // roadOccupation,//占道
      congestionMileage,//拥堵里程
      creepMileage,//缓行里程
      description,//管制措施说明
      speedLimit,//限速
    }
  }
  const api = await proxy.$api();
  const res = await api.api.opTrafficRestrictionsRest.save.request(params)
  if(res.success){
    emits('handleSubmit')
    ElMessage.success(res.message)
  }
}
// 详情 
async function getDetailApi(){
  const api = await proxy.$api();
  const res = await api.api.opTrafficRestrictionsRest.get.request({id:props.detailId})
  if(res.success){
    console.log(res,'88888876')
    for(let i in ruleForm){
      if(i=='roadOccupation'||i=='occupyingTheRoad'){
        ruleForm.occupyingTheRoad = res.result?.roadOccupation?.split(',')||[]
      }else if(i!='startTime'&&i!='endTime'&&i!='startMileage'&&i!='endMileage'){
        ruleForm[i] = res.result[i]
      }
    }
    ruleForm.timeRange = [res.result?.startTime,res.result?.endTime]
    ruleForm.mileageRange = [res.result.startMileage,res.result.endMileage]
    // ruleForm.startMileage = mileage //开始里程号赋值
    // ruleForm.endMileage = endMileageName //结束里程号赋值
    console.log(ruleForm,'77777777777776')
    
  }
}
onMounted(()=>{
  init()
  
})
</script>

<style lang='scss' scoped>
.add-measures{
  padding: 20px 0;
  .el-row{
    margin-bottom: 20px;
    .form-item-row{
      display: flex;
      align-items: center;
      width: 100%;
      .unit{
        display: inline-block;
        width: 100px;
        padding-left: 5px;
      }
      .el-form-item__content{
        display: flex!important;
      }
    }
    .el-form-item--default{
      margin-top: 0;
      .el-form-item__content {
        .el-radio-group{
          width:auto!important
        }
      }
    }  
  }
}
</style>