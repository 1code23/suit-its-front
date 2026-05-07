<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-07-07 14:32:40
 * @Description: 
 * @FilePath: \suit-its-front-yangxin\src\views\project\AnalysisAndJudgment\Components\SafetyOperationAnalysis\HeaderTop\index.vue
 * @LastEditTime: 2025-07-18 16:32:17
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<template>
  <div class="SafetyOperationAnalysis-header-top">
    <span class="text">{{ title }}</span>
    <div class="right-com">
      <span class="name">分析月份</span>
      <!-- <el-date-picker style="width: 300px;"   @change="handleChange"
        v-model="valueRange" value-format="YYYY-MM-DD HH:mm:ss"
        type="datetimerange"
        range-separator="~"
        start-placeholder="开始时间"
        end-placeholder="结束时间"
      /> -->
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
  }
})
const valueRange:any = ref([moment().startOf('month').format('YYYY-MM-DD HH:mm:ss'),moment().startOf('month').format('YYYY-MM-DD HH:mm:ss')]) //月 时间范围
const startOfWeek = ref()
const endOfWeek = ref()

const queryParams = ref({
  startDate:startOfWeek.value,
  endDate:endOfWeek.value
})
// 周 月选择 清空时间选择框
function handleChange() {
  setStartEndTime()
  queryParams.value = {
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
    startDate:startOfWeek.value,
    endDate:endOfWeek.value
  }
})
defineExpose({
  queryParams
})
</script>

<style scoped lang="scss">
.SafetyOperationAnalysis-header-top{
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
