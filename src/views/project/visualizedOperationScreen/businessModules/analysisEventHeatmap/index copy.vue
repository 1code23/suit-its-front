<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-04-27 13:39:18
 * @Description:事件热力图
 * @FilePath: \suit-its-front-yangxin\src\views\project\visualizedOperationScreen\businessModules\analysisEventHeatmap\index copy.vue
 * @LastEditTime: 2025-06-23 11:09:15
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<template>
  <div class="analysisEventHeatmap">
    <HeaderCom title="事件热力图" />
    <div class="body-com">
      <el-form :mode='formData'>
        <el-form-item label='统计指标：'>
          <SelectDict size='small' style="width: 100%!important" v-model:currentCode="formData.statisticalIndex" dict-name="event_statistical_index" :clearable="true"></SelectDict>
        </el-form-item>
        <el-form-item label='事件类型：'>
          <el-cascader v-model='formData.typeList' :props="propsType" clearable size="small" style="width:100%"/>
        </el-form-item>
        <el-form-item label='拥堵长度：'>
          <el-checkbox-group
            v-model="formData.congestionLength"
            size="small"
            @change='handleCongestion'
          >
          <!-- <el-checkbox value='无'>无</el-checkbox> -->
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
        <el-form-item label='人员伤亡：'>
          <el-checkbox-group
            v-model="formData.people"
            size="small"
            @change='handlePeople'
          >
          <!-- <el-checkbox value='无'>无</el-checkbox> -->
            <el-checkbox
              v-for="item in peopleList"
              :key="item.id"
              :value="item.code"
              name="type"
            >
              {{ item.name }}
            </el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        <el-form-item label='事件等级：'>
          <SelectDict size='small' style="width: 100%!important" v-model:currentCode="formData.emergencyLevel" dict-name="emergency_level" :clearable="true" place-text="事件等级"></SelectDict>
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
      <AnalysisList ref="refAnalysisList" :requestApi="getEmergencyHeatmapApi"/>
      <!-- 画线图例 -->
      <div class="map-com" :style="`${leftActiveLayer=='analysis_eventHeatmap'?'left:500px;':''}${rightActiveLayer=='analysis_eventHeatmap'?'left:-200px':''}`">
        <h6>事件数量（起/百米/日）</h6>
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
import AnalysisList from '../components/analysisList/index.vue'//列表
import { type CascaderProps,ElMessage } from 'element-plus'
import moment from 'moment'
import useStore from '@/store';
const { app ,visualScreen} = useStore()
const { proxy }:any = getCurrentInstance();
const notifyBDMap: any = inject('notifyBDMap');

const refAnalysisList:any = ref(null)
let leftActiveLayer = computed(() => visualScreen.leftActiveLayer);
let rightActiveLayer = computed(() => visualScreen.rightActiveLayer);

const controller:any = new AbortController()
const { signal } = controller

const dataList = ref([])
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
  people:['1'],//人员伤亡
  congestionLength:['1'],//拥堵长度 1,2,3
  statisticalIndex:null,//统计指标
  emergencyLevel:null,//事件等级
  typeList:[]//事件类型列表
})
const peopleList = ref([//人员伤亡列表
  {
    id:'1',
    code:1,
    name:'1'
  },{
    id:'2-3',
    code:2,
    name:'2-3'
  },{
    id:'>3',
    code:3,
    name:'>3'
  }
])
const congestionList = ref([//拥堵长度列表
  {
    id:'<1000m',
    code:1,
    name:'<1000m'
  }, {
    id:'<1000m~5000m',
    code:2,
    name:'<1000m~5000m'
  }, {
    id:'>5000m',
    code:3,
    name:'>5000m'
  }
])
const typeList = ref([])//事件类型列表
const lineKeys:any = ref([])//存储所有渐变线段key
// #region 事件类型
const propsType: CascaderProps = {
  lazy: true,
  multiple: true,
  async lazyLoad(node, resolve) {
    const { level } = node
    const api = await proxy.$api();
    const res = await api.api.sysCategoryRest.treeData.request({type: 'sys_category', id:node?.data?.value||271});
    const nodes=res.result.map((item:any)=>{
      return {
        value: item.id,
        label: item.name,
        leaf: level >= 1,
      }
    })
    resolve(nodes)
  },
}
// #endregion 事件类型
// 拥堵长度选择
const handleCongestion = (value:any)=>{
  if(!value.indexOf('1')){
    formData.value.congestionLength.shift();
  }
  if(value.includes('1')||!value.length){
    formData.value.congestionLength = ['1']
  }
}
//人员伤亡选择
const handlePeople = (value:any)=>{
  if(!value.indexOf('1')){
    formData.value.people.shift();
  }
  if(value.includes('1')||!value.length){
    formData.value.people = ['1']
  }
}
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
// 获取列表api
const getEmergencyHeatmapApi = async(value:number)=>{
  const {statisticalIndex,emergencyLevel,timeRange,congestionLength,people,typeList} = formData.value
  const params = {
    currPage:value,
    pageSize:10000,
    params:{
      projectId:app.projectId,
      /** 统计指标 */
      countIndexType:statisticalIndex,
      /** 开始时间 */
      startDate:moment(timeRange[0]).format('YYYY-MM-DD 00:00:00'),
      /** 结束时间 */
      endDate:moment(timeRange[1]).format('YYYY-MM-DD 23:59:59'),
      /** 事件等级 */
      levelCode:emergencyLevel,
      queryBlockingLevelNoList:congestionLength,//拥堵长度
      queryDeathLevelNoList:people,//人员伤亡
      /** 事件类型 */
      eventCategoryId:typeList.map((item:any)=>item[1]),
      structureType: "direction",
      status: "event_processing"
    }
  }
  const api = await proxy.$api();
  const res = await api.api.trafficEmergencyRest.countEmergencyByStructure.request(params,{signal})
  getRoadData(res.result.list)//获取所有线路
  return {res,page:params.currPage}
}
// 多个id 获取所有线路 params
async function getRoadData(list){
  const ids = list.map((item:any)=>item.id)
  const listMapCount = list.reduce((pre:any,cur:any)=>{
    pre = [...pre,...cur.spatialUnitHeatmap]
    return pre
  },[])
  const objCount = listMapCount.reduce((pre:any,cur:any)=>{
    cur.id&&(pre[cur.id] = cur.countNum)
    return pre
  },{})
 try {
  const api = await proxy.$api();
    const res = await api.api.trafficStructureRest.getStructureMileagePathByIds.request(ids,{signal});
    if(!res.success){
      ElMessage.error(res.message)
      return
    }
    if(res.success&&Object.keys(res.result).length===0||!res.result){
      ElMessage.warning('路段暂无经纬度数据')
      return
    }
    
    for(let i in res.result){
      const item = res.result[i]
      if(item[0]?.path.length){
        notifyBDMap({
          operationType:MapOperationTypeEnum.ADD_LINE_LAYER_GRADIENT,
          data: [
            {
              geometry: {
                  type: 'LineString',
                  coordinates:item[0].path.map((itemCon:any)=>[itemCon.longitude,itemCon.latitude]),
              },
            }
          ],
          key: `渐变线段${i}上行`,
          props:{
            width:'8',
            color:item[0].path.map((itemCon:any)=>getColor(objCount[itemCon.structureId]||0)),
           
          }
        })
        lineKeys.value.push(`渐变线段${i}上行`)
      }
      
    }
  } catch (error) {
    console.log(error)
    // ElMessage.error('获取数据失败，请重试。');
  }
}
const getColor = (num:any)=>{
  if(num<10){
      return '#63A103'
    }
    if(num>=10&&num<20){
      return '#ABCC78'
    }
    if(num>=20&&num<50){
      return '#FFFF00'
    }
    if(num>=50&&num<100){
      return '#F59A23'
    }
    if(num>=100&&num<150){
      return '#D9001B'
    }
    if(num>=150){
      return '#910012'
    }
}
onMounted(()=>{
  lineKeys.value = []
  congestionList.value = app.dictMap['congestion_length']//拥堵长度
  peopleList.value = app.dictMap['casualties_number']//人员伤亡
})
onUnmounted(()=>{
  if (controller) controller.abort()

  lineKeys.value.forEach((key:any)=>{
    notifyBDMap({
      operationType:MapOperationTypeEnum.REMOVE_LINE_LAYER,
      key:key
    })
  })
})
</script>

<style lang="scss" scoped>
.analysisEventHeatmap{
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