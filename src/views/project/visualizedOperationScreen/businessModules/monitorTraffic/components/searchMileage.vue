<template>
  <div class='search-mileage'>
    <el-select
      v-model="roadSection"
      placeholder="请选择路段"
      size="small" filterable clearable
      style="width: 120px;"
    >
      <el-option
        v-for="item in roadoptions"
        :key="item.value"
        :label="item.label"
        :value="item.value"
      />
    </el-select>
    <el-select v-model="stratInput" size="small" style="width:80px" clearable >
      <el-option v-for="(item,index) in mileageList" :key="index" :label="item.label" :value="item.value"></el-option>
    </el-select>
    <span>至</span>
    <el-select v-model="endInput" size="small" style="width:80px" clearable>
      <el-option v-for="(item,index) in mileageList" :key="index" :label="item.label" :value="item.value"></el-option>
    </el-select>
    <el-button
      class="search-button other-button"
      icon="Search"
      size="small"
      type="primary"
      @click="handleSearch"
    ></el-button>
    <el-button
      size="small"
      class="search-button other-button"
      icon="RefreshRight"
      type="primary"
      @click="handleRefresh"
    ></el-button>
  </div>
</template>

<script setup lang="ts">
import useStore from '@/store';
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
const emits = defineEmits(['search', 'refresh']);
const roadoptions = ref<any>([])//路段列表
const roadSection = ref('')//路段

const mileageList = ref([])//里程号列表

const stratInput  = ref('')//起始里程号
const endInput  = ref('')//结束里程号
// 获取路段列表
const treeDataApi = async ()=>{
  let firstRoute:any = null
  const api = await proxy.$api();
  const res = await api.api.structureRest.treeData.request({type:"route"});
  if(res.success){
    const data = res.result
    data.length>0&&(firstRoute = data[0])
    if(firstRoute){
      const result = await api.api.structureRest.treeData.request({type:'route',id:firstRoute.id});
      if(result.success){
      roadoptions.value = result.result.map((item: any) => {
          return {
            value: item.id,
            label: item.name,
          }
        })
      }
    }
  }
}
// 获取里程号列表
const findTrafficMileageApi = async ()=>{
  const obj ={
    structureId:roadSection.value,
    projectId: app.projectId,
  }
  const api = await proxy.$api();
  const res = await api.api.trafficStructureRest.findTrafficMileage.request(obj)
  if(res.success){
    mileageList.value = res.result.map((item: any) => {
      return {
        value: item.id,
        label: item.mileage,
      }
    })
  }
}
// 根据里程id 获取空间ids
const getStructureByMileageApiece= async()=>{
  const obj ={
    startMileageId:stratInput.value,//开始里程号
    endMileageId:endInput.value,//结束里程号
    projectId: app.projectId,

  }
  const api = await proxy.$api();
  const res = await api.api.trafficStructureRest.getStructureByMileage.request(obj)
  if(res.success){
    emits('search',res.result.join(','))
  }
}
// 查询
const handleSearch = ()=>{
  if(!stratInput.value||!endInput.value){
    proxy.$message.error('开始和结束里程号不能为空')
    return
  }
  getStructureByMileageApiece()//获取空间ids
  
}
// 重置
const handleRefresh = ()=>{
  roadSection.value = ''//路段
  stratInput.value = ''//起始里程号
  endInput.value = ''//结束里程号
  mileageList.value = []//里程列表
  emits('refresh')
}
watch(()=>roadSection.value,(value)=>{//监听路段
  stratInput.value = ''
  endInput.value = ''
  mileageList.value = []
  if(value){
    findTrafficMileageApi()//里程号
  }
})
watch(()=>stratInput.value,()=>{//监听起始里程号
  endInput.value = ''
})
onMounted(()=>{
  treeDataApi()//获取路段列表
})
defineExpose({
  handleRefresh,
})
</script>

<style lang="scss" scoped>
.search-mileage{
  display: flex;
  align-items: center;
  .search-button{
    width:24px;
    height:22px;
    padding: 0;
  }
}
</style>