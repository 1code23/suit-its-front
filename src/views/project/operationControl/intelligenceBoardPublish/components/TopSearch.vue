<template>
  <div class="top-search">
    <el-form inline :model="searchForm" class="search-form">
      <el-form-item>
        <el-select placeholder="测控设备类型" v-model="searchForm.deviceTypeCode" clearable @change="handleSearch">
          <el-option
            v-for="(itm, idx) in monitorDeviceTypes"
            :key="idx"
            :label="itm.label"
            :value="itm.value"
          />
        </el-select>
      </el-form-item>
     <el-form-item>
       <el-select v-model="searchForm.deviceStates" placeholder="设备状态" clearable multiple style="width: 140px !important;" @change="handleSearch">
         <el-option v-for="(item, index) in statusList" :key="index" :label="item.name" :value="item.value" />
       </el-select>
     </el-form-item>
      <el-form-item>
        <el-input v-model="searchForm.deviceName" placeholder="设备名称/编码" clearable  style="width: 200px !important;">
          <template #append>
            <el-button :icon="Search" @click="handleSearch"/>
          </template>
        </el-input>
      </el-form-item>
    </el-form>

    <div class="tips checkbox-event">
      <!-- <svg t="1733829287027" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="22236" width="20" height="20"><path d="M510.194376 64.75584c-246.595304 0-447.24416 200.649879-447.24416 447.245184 0 246.629073 200.614064 447.243137 447.24416 447.243137s447.24416-200.614064 447.24416-447.243137C957.438537 265.405719 756.82345 64.75584 510.194376 64.75584L510.194376 64.75584zM726.02091 438.22781 469.091236 697.951109c-0.064468 0.064468-0.191358 0.098237-0.260943 0.195451-0.092098 0.064468-0.092098 0.190335-0.190335 0.25378-2.051729 1.988284-4.587482 3.208065-6.962575 4.558829-1.183965 0.669242-2.148943 1.698688-3.40147 2.178619-3.848655 1.543146-7.92346 2.344395-12.002358 2.344395-4.107551 0-8.244778-0.801249-12.127202-2.408863-1.283226-0.543376-2.311649-1.635243-3.53143-2.310625-2.37407-1.346671-4.842285-2.536776-6.89913-4.552689-0.062422-0.064468-0.097214-0.195451-0.161682-0.25992-0.062422-0.094144-0.190335-0.094144-0.254803-0.192382L296.937364 567.897078c-12.353352-12.707416-12.06478-33.015951 0.641613-45.37135 12.70537-12.322653 32.985252-12.097526 45.373397 0.64366l103.546308 106.400309 233.92268-236.489132c12.45159-12.608156 32.79594-12.735046 45.37442-0.254803C738.33947 405.306003 738.467383 425.620677 726.02091 438.22781L726.02091 438.22781zM726.02091 438.22781" fill="#15af15" p-id="22237"></path></svg>
      <span>显示【事件】</span> -->
      <el-checkbox v-model="isShowEvent" label="显示【事件】" @change="handleCheckBox"></el-checkbox>
    </div>

    <el-button @click="reset" type="primary">重置</el-button>
  </div>
</template>

<script setup lang="ts">
import { ref, getCurrentInstance, onMounted } from 'vue';
import { Search } from '@element-plus/icons-vue'
import {listToTree} from "@/utils";
import useStore from '@/store';

const emits = defineEmits(['search','getSelectList','handleCheckBox'])
const { proxy }: any = getCurrentInstance();
const { app } = useStore();
const isShowEvent = ref(true)//是否显示事件
const monitorDeviceTypes = app.dictMap['board_control_equipment_type'].map((i: any) => ({ label: i.name, value: i.code }));
const resetStateList = ref<Array<any>>([
  { label: '复位设备', value: 1 },
  { label: '非复位设备', value: 2 }
])
// 0 离线 1 在线 2故障
const statusList = ref([
  {
    name:'离线设备',
    value:0
  },
  // {
  //   name:'故障设备',
  //   value:2
  // },
  {
    name:'在线设备',
    value:1
  }
])
const searchForm = ref<any>({})
const codes = ref([])
onMounted(async () => {
  await getMonitorDeviceTypeData()
})

// 提前获取测控设备类型数据
async function getMonitorDeviceTypeData() {
  const api = await proxy.$api();
  const res = await api.api.deviceTypeRest.list.request({
    currPage: 1,
    pageSize: 1000,
    params: {
      projectId: 1
    }
  });
  if (res.result) {
    const flatData = res.result.list.map((i: any) => ({
      ...i,
      pid: i.parentId,
      label: i.name,
      value: i.id + '-' + i.name
    }));
    codes.value = monitorDeviceTypes.map((item:any)=>item.value)
    searchForm.value.deviceTypeCode = 'E_JT_XSB'//默认可变情报板
    handleSearch()
  }
}

const handleSearch = () => {
  const deviceTypeCode = searchForm.value.deviceTypeCode
  const deviceName = searchForm.value.deviceName
  const deviceStates = searchForm.value.deviceStates
  const obj ={
    deviceTypeCode,
    deviceName,
    deviceStates
  }
  // // emits('search', deviceTypeId ? { deviceTypeId, deviceTypeName } : { deviceTypeName })
  emits('search',obj)
}

const reset = () => {
  searchForm.value = {
  }
  emits('search',searchForm.value)
}

function handleCheckBox(value:boolean){
  emits('handleCheckBox',value)
}
defineExpose({
  codes
})
</script>
<style lang="scss">
  // .checkbox-event {
  //   :deep(.el-checkbox.el-checkbox--default){
  //     :deep(.el-checkbox__input){
  //       border:1px solid red;
  //       .el-checkbox__inner{
  //         border-radius: 50px!important;
  //       }
  //     }
  //     &.is-checked{
  //       .el-checkbox__label{
  //         color: red;
  //       }
  //     }
  //   }
  // }
</style>
<style scoped lang="scss">
.top-search {
  position: absolute;
  top: 70px;
  left: 50px;
  z-index: 1000;
  display: flex;
  align-items: center;
  :deep(.el-form-item) {
    margin-top: 0;
    margin-right: 15px;
  }
  .tips {
    width: 140px;
    background: #dbffd2;
    border-radius: 2px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 400;
    color: #262626;
    height: 32px;
    margin-right: 15px;
    span {
      margin-left: 16px;

    }
  }
  :deep(.el-input-group__append) {
    .el-button{
      padding: 0;
      width: 40px;
    }
  }
  :deep(.el-form-item--default .el-form-item__content .el-select){
    width:180px!important;
  }
}
</style>
