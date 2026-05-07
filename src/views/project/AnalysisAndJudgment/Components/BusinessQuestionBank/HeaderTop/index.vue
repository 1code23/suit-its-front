<template>
  <div class="BusinessQuestionBank-header-top">
    <span class="text">{{ title }}</span>
    <div class="right-com">
      <span v-if="isShowDirection" class="name">车道方向</span>
      <el-select v-if="isShowDirection" style="width: 200px;" v-model="rodeValue" @change="handleChange" clearable>
        <el-option v-for="(item,index) in dataList" :key="index" :value="item.id" :label="item.name">
        </el-option>
      </el-select>
      <span class="name">分析月份</span>
      <!-- <el-date-picker style="width: 300px;"   @change="handleChange"
        v-model="valueRange" value-format="YYYY-MM-DD HH:mm:ss"
        type="datetimerange"
        range-separator="~"
        start-placeholder="开始时间"
        end-placeholder="结束时间" /> -->
        <el-date-picker style="width: 300px;" @change="handleChange"
        v-model="valueRange" value-format="YYYY-MM-DD HH:mm:ss"
        type="monthrange" :clearable="false"
        range-separator="~"
        start-placeholder="开始时间"
        end-placeholder="结束时间"
      />
      <el-button type="primary" @click="handleChangeYear">近一年</el-button>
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
  },
  isShowDirection:{
    type:Boolean,
    default:true
  }
})
const rodeValue = ref('ascending')//选择的车道方向 默认上行
const startOfWeek = ref()
const endOfWeek = ref()

const queryParams = ref({
  direction:rodeValue.value,//方向
  startDate:startOfWeek.value,
  endDate:endOfWeek.value
})

const valueRange:any = ref([moment().startOf('month').format('YYYY-MM-DD HH:mm:ss'),moment().startOf('month').format('YYYY-MM-DD HH:mm:ss')]) //月 时间范围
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
function handleChange() {
  setStartEndTime()
  queryParams.value = {
    direction: rodeValue.value,
    startDate:startOfWeek.value,
    endDate:endOfWeek.value
  }
  emits('handleSubmit', queryParams.value)
}
// 近一年
function handleChangeYear(){
  valueRange.value = [moment().subtract(1, 'years').format('YYYY-MM-DD HH:mm:ss'), moment().format('YYYY-MM-DD HH:mm:ss')]
  handleChange()
}
// 设置开始结束日期
function setStartEndTime(){
  startOfWeek.value = moment(valueRange.value[0]).format('YYYY-MM-DD')+' 00:00:00';
  endOfWeek.value = moment(valueRange.value[1]).endOf('month').format('YYYY-MM-DD HH:mm:ss');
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
.BusinessQuestionBank-header-top{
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
