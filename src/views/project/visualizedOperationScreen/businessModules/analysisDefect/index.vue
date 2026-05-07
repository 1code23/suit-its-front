<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-04-27 13:39:18
 * @Description:路面病害
 * @FilePath: \suit-its-front\src\views\project\visualizedOperationScreen\businessModules\analysisDefect\index.vue
 * @LastEditTime: 2025-06-09 15:26:30
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<template>
  <div class="analysisDefect">
    <HeaderCom title="路面病害" />
    <div class="body-com">
      <el-form :mode='formData'>
        <el-form-item label='统计指标：'>
          <SelectDict size='small' style="width: 100%!important" v-model:currentCode="formData.statisticalIndex" dict-name="pavement_disease_statistical_index" :clearable="true"></SelectDict>
        </el-form-item>
        <el-form-item label='设施类型：'>
          <el-cascader v-model="formData.facilityType" style='width:100%' size='small' @change="handleChangeType" clearable
            placeholder="请选择设施类型"  :props="propsType"
            :options="optionsType"
            filterable
          />
        </el-form-item>
        <el-form-item label='缺陷类型：'>
          <el-select v-model="formData.diseaseType" size='small' placeholder='请选择' @change="handleChangeDisease" clearable :disabled="!formData.facilityType">
            <el-option v-for="(item, index) in diseaseTypeList" :key="index" :label="item.name" :value="item.id"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label='缺陷等级：'>
          <el-select v-model="formData.diseaseLevel" size='small' placeholder='请选择缺陷等级' clearable :disabled="!formData.diseaseType">
            <el-option v-for="(item,index) in diseaseLevel" :key="index" :label="item.name" :value="item.id"></el-option>
          </el-select>
        </el-form-item>
        <el-row >
          <el-col :span='17'>
            <el-form-item label='统计时间：'>
              <el-date-picker size='small' :clearable='false'
                v-model="formData.timeRange"
                type="daterange"
                range-separator="~"
                value-format="YYYY-MM-DD"
                format="YYYY-MM-DD"
                start-placeholder="开始时间"
                end-placeholder="结束时间"
              />
            </el-form-item>
          </el-col>
          <el-col :span='7' >
            <el-button class="btn" size="small" type='primary' @click="handleDate('近一年')">近一年</el-button>
            <el-button class="btn" size="small" type='primary' @click="handleDate('近一月')">近一月</el-button>
          </el-col>
        </el-row>
        <div class="search-btn">
          <el-button class="btn" size="small" type='primary' @click='handleSearch'>查询</el-button>
        </div>
      </el-form>

      <!-- 列表 -->
      <!-- :dataList="dataList" -->
      <AnalysisList ref="refAnalysisList"  height='calc(100vh - 400px)' :requestApi="getDiseaseOrderHeatmapApi"/>

      <!-- 画线图例 -->
      <div class="map-com" :style="`${leftActiveLayer=='analysis_defect'?'left:500px;':''}${rightActiveLayer=='analysis_defect'?'left:-200px':''}`">
        <h6>病害数量（起/百米/日）</h6>
        <ul>
          <li v-for="(item,index) in legendList" :key="index">
            <span class="color" :style="`background:${item.color}`"></span>
            <span class="name">{{item.name}}</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { MapOperationTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
import {listToTree} from '@/utils/index'
import AnalysisList from '../components/analysisList/index.vue'//列表
import moment from 'moment'
import { type CascaderProps,ElMessage } from 'element-plus'
import {useAnalysisSetLine} from '@/views/project/visualizedOperationScreen/businessModules/components/useAnalysisSetLine.ts'
const {getRoadData} = useAnalysisSetLine()
const { proxy }:any = getCurrentInstance();
import useStore from '@/store';
const { app ,visualScreen} = useStore()
const notifyBDMap: any = inject('notifyBDMap');

let leftActiveLayer = computed(() => visualScreen.leftActiveLayer);
let rightActiveLayer = computed(() => visualScreen.rightActiveLayer);

const controller:any = new AbortController()
const { signal } = controller

const refAnalysisList:any = ref(null)

const legendList = ref([
  {
    color:'#63A103',
    name:'<10'
  },{
    color:'#ABCC78',
    name:'10(含)~20'
  },{
    color:'#FFFF00',
    name:'20(含)~50'
  },{
    color:'#F59A23',
    name:'50(含)~100'
  },{
    color:'#D9001B',
    name:'100(含)~150'
  },{
    color:'#910012',
    name:'≥150'
  }
])

const formData:any = ref({
  timeRange:[moment().subtract(30,'days').format('YYYY-MM-DD'),moment().format('YYYY-MM-DD')],//开始结束时间 默认近三十天默认30天
  statisticalIndex:null,//统计指标
  facilityType:null,//设施类型
  diseaseType:null,//缺陷类型
  diseaseLevel:null,//缺陷等级

})
const optionsType:any = ref([])//设施类型
const diseaseTypeList:any = ref([])//缺陷类型
const diseaseLevel:any = ref([])//缺陷等级列表
const propsType = ref({
  label:'name',
  value:'id'
})
// 日期选择
const handleDate = (value:string)=>{
  if(value=='近一年'){
    formData.value.timeRange = [moment().subtract(1,'year').format('YYYY-MM-DD'),moment().format('YYYY-MM-DD')]
  }else if(value=='近一月'){
    formData.value.timeRange = [moment().subtract(1,'month').format('YYYY-MM-DD'),moment().format('YYYY-MM-DD')]
  }
}
// #region 设施类型
const subTreeApi= async()=>{
  const api = await proxy.$api();
  const res = await api.api.sysCategoryRest.subTree.request({id:1002});
  if(res.success){
    const list = listToTree(res.result, {
        id:'id',
        children: 'children',
        pid: 'parentId'})
    optionsType.value = list
  }
}
// 设施类型选择
const handleChangeType = (value)=>{
  console.log(value,'设施类型选择')
  if(value){
    opDiseaseTypeList(value[1])
  }else{
    formData.value.diseaseType = null 
    formData.value.diseaseLevel = null
  }
}
// #endregion 设施类型
// 缺陷类型列表
const opDiseaseTypeList = async(id:number)=>{
  const api = await proxy.$api();
  const res = await api.api.opDiseaseTypeRest.list.request({params:{
    deviceCategoryId:id
  }});
  if(res.success){
    console.log(res,'缺陷类型列表')
    diseaseTypeList.value = res.result.list
  }
}
// 缺陷类型选择
const handleChangeDisease = (value)=>{
  if(value){
    opDiseaseTypeLevelApi(value)
  }else{
    formData.value.diseaseLevel = null
  }
}
// 缺陷等级列表
const opDiseaseTypeLevelApi = async(id:number)=>{ 
  const api = await proxy.$api();
  const res = await api.api.opDiseaseTypeLevelRest.list.request({params:{
    opDiseaseTypeId:id
  }})
  if(res.success){
    diseaseLevel.value = res.result.list
  }
}
// 查询
const handleSearch = ()=>{
  console.log(formData.value,'查询结果')
  refAnalysisList.value?.getListApi(1)
}
const getDiseaseOrderHeatmapApi = async(value:number)=>{
  const {statisticalIndex,facilityType,diseaseType,diseaseLevel,timeRange} = formData.value

  const params = {
    currPage:value,
    pageSize:10000,
    params:{
      projectId:app.projectId,
      structureType: "direction",
      /** 病害状态:em_unprocessed:待处置 em_processing:处置中 em_documentation:归档 em_discontinue:中止结束 */
      statusList: ["em_processing","em_unprocessed"],

      /** 统计指标:number数量 */
      countIndexType:statisticalIndex,
      /** 查询病害类型:facility_disease：设施病害联系单、device_disease：设备故障联系单  */
      diseaseOrderType:'facility_disease',
       /** 开始日期 */
       startDate:moment(timeRange[0]).format('YYYY-MM-DD 00:00:00'),
      /** 结束日期 */
      endDate:moment(timeRange[1]).format('YYYY-MM-DD 23:59:59'),
      


      /** 设施或设备类型 */
      sysCategoryIds:facilityType&&facilityType.length>1?[facilityType[1]]:[],
      /** 病害或故障类型 */
      opDiseaseTypeId:diseaseType,
      /** 病害或故障等级 */
      opDiseaseTypeLevelId:diseaseLevel,
    }
  }
  const api = await proxy.$api();
  const res = await api.api.trafficDiseaseOrderRest.countDiseaseOrderByStructure.request(params,{signal})
  getRoadData(res.result.list)//获取线段数据
  return {res,page:params.currPage}
}

onMounted(()=>{ 
  subTreeApi()//获取设备类型
})
onUnmounted(()=>{
  if (controller) controller.abort()
})
</script>

<style lang="scss" scoped>
.analysisDefect{
  .body-com{
    padding:21px;
    :deep(.el-form){
      .el-form-item{
        margin-top: 0;
        .el-form-item__label{
          font-family: SourceHanSansCN-Regular, SourceHanSansCN-Regular;
          font-weight: normal;
          font-size: 16px;
          color: #595959;
          line-height: 16px;
          text-align: left;
          font-style: normal;
          text-transform: none;
        }
      }
      .btn{
        margin-left:0;width:auto;height:auto;padding: 3px;
        margin-top: 4px;
      }
      .search-btn{
        text-align: center;
        padding-top:10px;
        .btn{
          margin-left:0;width:auto;height:auto;padding: 5px 10px;
        }
      }
    }
    .map-com{
      position:absolute;
      width:150px;
      z-index:100;
      bottom: 50px;
      background: #fff;
      border-radius: 4px;
      border:1px solid #ccc;
      padding:5px;
      >h6{
        text-align:center;
      }
      ul{
        li{
          .color{
            display: inline-block;
            width: 20px;
            height: 10px;
          }
          .name{
            padding-left:5px;
            font-size: 12px;
          }
        }
      }
    }
  }
}
</style>