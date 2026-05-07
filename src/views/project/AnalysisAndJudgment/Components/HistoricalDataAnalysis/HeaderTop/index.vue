<template>
  <div class="HistoricalDataAnalysis-header-top">
    <span class="text">{{ title }}</span>
    <div class="right-com">
      <span class="name">车道方向</span>
      <el-select style="width: 200px;" v-model="rodeValue" @change="handleChange" clearable>
        <el-option v-for="(item,index) in dataList" :key="index" :value="item.id" :label="item.name">
        </el-option>
      </el-select>
      <el-radio-group class="group" v-model="dateType" @change="handeChangeGroup">
        <el-radio-button value="week">周</el-radio-button>
        <el-radio-button label="month">月</el-radio-button>
      </el-radio-group>

      <span class="name">分析月份</span>
      <el-date-picker style="width: 300px;" v-if="dateType=='week'"  @change="handleChange"
        v-model="valueRange"  format="ww[周]" :clearable="false"
        type="week" value-format="ww[周]"
        range-separator="~"
        placeholder='请选择周'
      />
      <el-date-picker style="width: 300px;" v-else  @change="handleChange"
        v-model="valueRange" value-format="YYYY-MM-DD HH:mm:ss"
        type="month" :clearable="false"
        range-separator="~"
        start-placeholder="开始时间"
        end-placeholder="结束时间"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import moment from 'moment'
const emits = defineEmits(['handleSubmit'])
defineProps({
  title:{
    type:String,
    default:''
  }
})
const rodeValue = ref('ascending')//选择的车道方向 默认上行
const dateType = ref('week') //周 或 月
let valueRange:any = ref(moment().isoWeek()+'周') //周 或 月 时间范围
const dataList = ref([
  {
    name:'上行',
    id:'ascending'
  },
  {
    name:'下行',
    id:'decending'
  }
])

const startOfWeek = ref()
const endOfWeek = ref()

const queryParams = ref({
  direction:rodeValue.value,//方向
  startDate:startOfWeek.value,
  endDate:endOfWeek.value
})
// 周 月选择 清空时间选择框
const handeChangeGroup = ()=>{
  if(dateType.value=='week'){
    valueRange.value = moment().isoWeek()+'周'
  }else{
    // valueRange.value = [ moment().startOf('month').format('YYYY-MM-DD HH:mm:ss'),moment().startOf('month').format('YYYY-MM-DD HH:mm:ss')]
    valueRange.value = moment().startOf('month').format('YYYY-MM-DD HH:mm:ss')
  }
  setStartEndTime()

  queryParams.value = {
    direction:rodeValue.value,//方向
    startDate:startOfWeek.value,
    endDate:endOfWeek.value
  }
  emits('handleSubmit',queryParams.value)
}
// 日期选择
function handleChange(value:any) {
  setStartEndTime()
  queryParams.value = {
    direction: rodeValue.value,
    startDate:startOfWeek.value,
    endDate:endOfWeek.value
  }
  emits('handleSubmit', queryParams.value)
}

// 设置开始结束日期
function setStartEndTime(){

  if(dateType.value=='week'){//周
    // startOfWeek.value = moment().isoWeek(valueRange.value.split('周')[0]).startOf('isoWeek').format('YYYY-MM-DD')+' 00:00:00';
    // endOfWeek.value = moment().isoWeek(valueRange.value.split('周')[0]).endOf('isoWeek').format('YYYY-MM-DD')+' 23:59:59';
    
    // 提取选中的周数（去掉"周"字）
    const weekNumber = parseInt(valueRange.value.split('周')[0], 10);
    // 关键：使用 week() 而非 isoWeek()，以周日为一周的第一天
    const weekStart = moment().week(weekNumber).startOf('week'); // 周日
    const weekEnd = moment().week(weekNumber).endOf('week');     // 周六
    // 格式化时间为：YYYY-MM-DD 00:00:00 和 YYYY-MM-DD 23:59:59
    startOfWeek.value = weekStart.format('YYYY-MM-DD') + ' 00:00:00';
    endOfWeek.value = weekEnd.format('YYYY-MM-DD') + ' 23:59:59';
  }else{//月
    // startOfWeek.value = moment(valueRange.value[0]).format('YYYY-MM-DD')+' 00:00:00';
    // endOfWeek.value = moment(valueRange.value[1]).endOf('month').format('YYYY-MM-DD HH:mm:ss');
    startOfWeek.value = moment(valueRange.value).format('YYYY-MM-DD')+' 00:00:00';
    endOfWeek.value = moment(valueRange.value).endOf('month').format('YYYY-MM-DD HH:mm:ss');
  }
}
onMounted(()=>{
  setStartEndTime()//设置开始和结束时间
  queryParams.value = {
    direction:rodeValue.value,//方向
    startDate:startOfWeek.value,
    endDate:endOfWeek.value  
  }
  emits('handleSubmit', queryParams.value)
})
defineExpose({
  queryParams
})
</script>

<style scoped lang="scss">
.HistoricalDataAnalysis-header-top{
  width: 100%;
  height: 53px;
  background: #FFFFFF;
  border-radius: 2px 2px 2px 2px;
  padding: 16px 20px;
  font-family: Microsoft YaHei, Microsoft YaHei;

  display: flex;
  justify-content: space-between;
  .text{
    font-family: Microsoft YaHei, Microsoft YaHei;
    font-weight: bold;
    font-size: 14px;
    color: #262626;
    line-height: 17px;
    text-align: left;
    font-style: normal;
    text-transform: none;
  }
  .right-com{
    display: flex;
    
    align-items: center;
    font-weight: 400;
    font-size: 14px;
    color: #262626;
    text-align: left;
    font-style: normal;
    text-transform: none;
    .group{
      margin-left: 20px;
    }
    .name{
      display: inline-block;
      min-width: 80px;
      padding-left: 10px;
    }
  }
}
</style>
