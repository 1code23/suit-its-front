<template>
  <div class="key-vehicle-depot app-container">
    <MyCard title="重点车辆库">
      <search-bar
        v-model="queryParams.params"
        :list="searchConfig"
        @search="handleSearch"
        class="search-style"
      >
        <template #right>
          <el-button  @click="handleDownLoad" type="primary">模板下载</el-button>
          <el-button  @click="handleExport" type="primary">导入</el-button>
          <el-button  @click="handleAdd" type="primary">添加</el-button>
        </template></search-bar>
        <table-list
          :data="dataList"
          :columns="columns"
          :tooltip-effect="'light'"
          stripe
        >
      </table-list>
      <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="pageSizes" @pagination="currentChange"></Pagination>
      <PopCon @handleSuccess="getListApi" ref='refPopCon'/>
    </MyCard>
  </div>
</template>

<script lang='ts' setup>
import axios from 'axios';
import useStore from '@/store';
const { app } = useStore();
import PopCon from './Components/PopCon/index.vue'
import {ElMessageBox,ElMessage} from "element-plus";
import {getNameByCode} from '@/utils'
const { proxy }: any = getCurrentInstance()
const refPopCon = ref()
const total = ref(0)//列表总条数
const pageSizes=[10, 15, 50, 100]
const queryParams = ref<any>({
  currPage: 1,
  pageSize: 10,
  params: {}
});
const searchConfig = [
  {
    tag: 'el-input',
    prop: 'plateNo',
    placeholder: '请输入车牌号码',
    maxlength: '20',
    clearable: true
  },
  {
    tag: 's-select',
    prop: 'vehTypeStr',
    placeholder: '请选择重点车辆类型',
    width:'200px',
    maxlength: '255',
    clearable: true,
    options: (app.dictMap?.['traffic_vehicle_type'] ?? []).map((i: any) => ({ 
    label: i.name, 
    value: i.code 
    })),
  // options: app.dictMap['key _vehicle type'].map((i: any) => ({ label: i.name, value: i.code})),
  }
];
const columns = [
  {
    label: '序号',
    render(scope: any) {
      return h('span', {}, scope.$index + 1);
    }
  },
  {
    prop: 'plateNo',
    label: '车牌号码'
  },
  {
    prop: 'vehTypeStr',
    label: '车辆类型',
    render(scope: any) {
      return h('span', {}, getNameByCode(scope.row.vehTypeStr, 'traffic_vehicle_type'));
    }
  },
  // {
  //   prop: 'vehColorStr',
  //   label: '车辆颜色',
  //   render(scope: any) {
  //     return h('span', {}, getNameByCode(scope.row.vehColorStr, 'traffic_vehicle_color'));
  //   }
  // },
  {
    prop: 'plateColorStr',
    label: '车牌号颜色',
    render(scope: any) {
      return h('span', {}, getNameByCode(scope.row.plateColorStr, 'traffic_vehicle_plate_color'));
    }
  },
  {
    prop: 'vehLabel',
    label: '车辆标签',
    render(scope: any) {
      return h('span', {}, getNameByCode(scope.row.vehLabel, 'traffic_car_tag'));
    }
  },
  {
    prop: 'affiliatedUnit',
    label: '所属单位'
  },
  {
    label: '操作',
    render(scope) {
       
    return [h('span', { onClick: () => handleEdit(scope.row),style: 'color: #4F7AFF;cursor: pointer;margin-right:8px'}, '编辑'),h('span', { onClick: () => handleDelete(scope.row), style: 'color: #4F7AFF;cursor: pointer;'}, '删除')]
    }
  }
];
const dataList = ref([])//列表
// 查询
const handleSearch = ()=>{
  getListApi()
}
// 下载模板
const handleDownLoad = async ()=>{
  try {
    // 使用axios发送请求，设置responseType为blob 发生产时带上/its-view-qh 本地和测试环境不要带
    const response = await axios.get('./KeyVehicleTemplate.xlsx', {
      responseType: 'blob',
      timeout: 10000, // 设置超时时间（毫秒）
    });
    // 创建下载链接
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    // 设置下载属性并触发下载
    link.href = url;
    link.setAttribute('download', '重点车辆库模版.xlsx'); // 设置文件名
    document.body.appendChild(link);
    link.click();
    // 清理资源
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    // ElMessage.success('模板下载成功');
  } catch (error) {
    // console.error('下载模板出错:', error);
    // 处理不同类型的错误
    if (error.response) {
      // 服务器返回错误状态码
      ElMessage.error(`下载失败: HTTP ${error.response.status}`);
    } else if (error.request) {
      // 请求已发送但无响应
      ElMessage.error('服务器无响应，请稍后再试');
    } else {
      // 请求设置出错
      ElMessage.error('下载请求配置错误');
    }
  }
}
// 导入
const handleExport = async ()=>{
  // 创建一个input元素来选择文件
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.xlsx';

  input.onchange = async (e: any) => {
    const file = e.target.files[0];
    if (file) {
      const formData = new FormData();
      formData.append('file', file);
      try {
        const api = await proxy.$api();
        const res = await api.api.trafficVehicleRest.importExcel.request(formData);
        if (res && res.success) {
          ElMessage.success('导入成功');
          getListApi()
        } else {
          ElMessage.error(res.message);
        }
      } catch (error) {
        ElMessage.error('导入失败，请检查网络或联系管理员');
      }
    }
  };
  // 触发文件选择框
  input.click();
}
// 添加
const handleAdd = ()=>{
  refPopCon.value.open('add')
}
// 编辑
const handleEdit = (row:any)=>{
  refPopCon.value.open('edit',row)
}
// 删除
const handleDelete = (row:any)=>{
  ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    customClass: 'warning',
  }).then(()=>{
    deleteApi(row.id)
  }).catch(()=>{})
}
// 页码切换
const currentChange = (value:any)=>{
  queryParams.value.currPage = value.page
  queryParams.value.pageSize = value.limit
  getListApi()
}
// 删除api
const deleteApi = async(id:string)=>{ 
  const api = await proxy.$api();
  const res = await api.api.trafficVehicleRest.remove.request({id})
  if(res.success){
    ElMessage.success(res.message)
    getListApi()
  }
}
// 获取列表api
const getListApi = async()=>{
  if(queryParams.value.params.plateNo==''){
    queryParams.value.params.plateNo=null
  }
  const api = await proxy.$api();
  const res = await api.api.trafficVehicleRest.list.request(queryParams.value)
  if(res.success){
    dataList.value = res.result.list
    total.value = res.result.total
  }else{
    dataList.value = []
    total.value = 0
  }
}
onMounted(()=>{
  getListApi()
})
</script>

<style lang="scss" scoped>
.key-vehicle-depot{}
</style>