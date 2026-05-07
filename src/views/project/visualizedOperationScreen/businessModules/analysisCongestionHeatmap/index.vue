<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-04-27 13:39:18
 * @Description:拥堵热力图
 * @FilePath: \suit-its-front\src\views\project\visualizedOperationScreen\businessModules\analysisCongestionHeatmap\index.vue
 * @LastEditTime: 2025-06-12 11:37:02
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<template>
  <div class="analysisCongestionHeatmap">
    <HeaderCom title="拥堵热力图" />
    <div class="body-com">
      <el-form :mode='formData'>
        <el-form-item label='统计指标：'>
          <SelectDict size='small' style="width: 100%!important" v-model:currentCode="formData.statisticalIndex" dict-name="congestion_statistical_index" :clearable="true"></SelectDict>
        </el-form-item>
   
        <el-form-item label='拥堵等级：'>
          <el-checkbox-group
            v-model="formData.congestionLevel"
            size="small"
          >
            <el-checkbox
              v-for="item in congestionList"
              :key="item.id"
              :value="item.code"
              name="type"
            >
              {{ item.name }}
            </el-checkbox>
          </el-checkbox-group>
        </el-form-item>
   
        <el-row >
          <el-col :span='17'>
            <el-form-item label='统计时间：'>
              <el-date-picker size='small' :clearable='false'
                v-model="formData.timeRange"
                type="datetimerange"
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
      <AnalysisList ref="refAnalysisList" height='calc(100vh - 350px)' :requestApi="getListApi"/>
    </div>
  </div>
</template>

<script lang="ts" setup>
import AnalysisList from '../components/analysisList/index.vue'//列表
import moment from 'moment'
const { proxy }:any = getCurrentInstance();
import useStore from '@/store';
import {useAnalysisSetLine} from '@/views/project/visualizedOperationScreen/businessModules/components/useAnalysisSetLine.ts'
const {getRoadData} = useAnalysisSetLine()
const { app ,visualScreen} = useStore()
const dataList = ref([])
const refAnalysisList = ref()
const formData:any = ref({
  timeRange:[moment().subtract(30,'days').format('YYYY-MM-DD'),moment().format('YYYY-MM-DD')],//开始结束时间 默认近三十天默认30天
  congestionLevel:app.dictMap['congestion_warning_level'].map((item:any)=>item.code),//拥堵等级
  statisticalIndex:null,//统计指标
})

const congestionList = ref([])//拥堵等级
// 日期选择
const handleDate = (value:string)=>{
  if(value=='近一年'){
    formData.value.timeRange = [moment().subtract(1,'year').format('YYYY-MM-DD'),moment().format('YYYY-MM-DD')]
  }else if(value=='近一月'){
    formData.value.timeRange = [moment().subtract(1,'month').format('YYYY-MM-DD'),moment().format('YYYY-MM-DD')]
  }
}
// 查询
const handleSearch = ()=>{
  console.log(formData.value,'查询结果')
  refAnalysisList.value?.getListApi(1)
}
// 获取列表
const getListApi = async(value:number)=>{
  const {statisticalIndex,congestionLevel,timeRange} = formData.value
  const params = {
    currPage:value,
    pageSize:10000,
    params:{
      countIndexType:statisticalIndex,//统计指标
      alertLevelNos:congestionLevel,//拥堵等级
      startDate:moment(timeRange[0]).format('YYYY-MM-DD 00:00:00'),//开始时间
      endDate:moment(timeRange[1]).format('YYYY-MM-DD 23:59:59'),//结束时间
      projectId:app.projectId,//项目id
      structureType: "direction",
      sourceType: "structure:now_congestion",
    }
  }
  const api = await proxy.$api();
  const res = await api.api.trafficOpAlertRest.countOpAlertByStructure.request(params)
  getRoadData(res.result.list)//获取所有线路
  return {res,page:params.currPage}
}
onMounted(()=>{
  congestionList.value = app.dictMap['congestion_warning_level']//拥堵等级
})
</script>

<style lang="scss" scoped>
.analysisCongestionHeatmap{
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
  }
}
</style>