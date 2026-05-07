<template>
   <el-dialog v-if='dialogVisible'
    class="_control-plan-dialog"
    style="width: 500px"
    v-model="dialogVisible"
    title="添加"
    :before-close="handleClose"
    :append-to-body="false"
  >
    <el-form
        ref="refForm"
        :model="popForm"
        :rules="rules"
        class="search-form"
      >
      <el-form-item label="车牌号码" prop="plateNo">
        <el-input placeholder="请输入车牌号码" v-model="popForm.plateNo"></el-input>
      </el-form-item>
      <el-form-item label="车辆类型" prop="vehTypeStr">
         <SelectDict style="width: 100%!important" v-model:currentCode="popForm.vehTypeStr" dict-name="key_vehicle_type" :clearable="true" place-text="车辆类型"></SelectDict>
      </el-form-item>
      <!-- <el-form-item label="车辆颜色" prop="vehColorStr">
         <SelectDict style="width: 100%!important" v-model:currentCode="popForm.vehColorStr" dict-name="traffic_vehicle_color" :clearable="true" place-text="车辆颜色"></SelectDict>
      </el-form-item> -->
      <el-form-item label="车牌号颜色" prop="plateColorStr">
         <SelectDict style="width: 100%!important" v-model:currentCode="popForm.plateColorStr" dict-name="traffic_vehicle_or_plate_color" :clearable="true" place-text="车牌号颜色"></SelectDict>
      </el-form-item>
      <el-form-item label="车辆标签" prop="vehLabel">
         <SelectDict style="width: 100%!important" v-model:currentCode="popForm.vehLabel" dict-name="traffic_car_tag" :clearable="true" place-text="车辆标签"></SelectDict>
      </el-form-item>
      <el-form-item label="所属单位" prop="">
        <el-input type='textarea' placeholder="请输入所属单位" v-model="popForm.affiliatedUnit"></el-input>
      </el-form-item>
    </el-form>
    <div style="margin-top:20px;float:right">
      <el-button type='primary' @click='handleSubmit'>提交</el-button>
      <el-button @click='handleCancel'>取消</el-button>
    </div>
    <template #footer></template>
  </el-dialog>
</template>

<script lang='ts' setup>
import SelectDict from '@/components/SelectDict/index.vue'
import { ElMessage, FormRules } from 'element-plus';
const { proxy }: any = getCurrentInstance()
const emits = defineEmits(['handleSuccess'])
const refForm = ref()
const dialogVisible = ref(false)
const dataItem = ref()
const popForm = ref({
  id:'',
  plateNo:'',//车牌号码
  vehTypeStr:'',//车辆类型
  vehColorStr:'',//车辆颜色
  plateColorStr:'',//车牌号颜色
  vehLabel:'',//车辆标签
  affiliatedUnit:''//所属单位
})
const rules = reactive<FormRules<any>>({
  plateNo: [{ required: true, message: '请输入车牌号码', trigger: 'blur' }],
  vehTypeStr: [{ required: true, message: '请选择车辆类型', trigger: 'change' }],
  vehColorStr: [{ required: true, message: '请选择车辆颜色', trigger: 'change' }],
  plateColorStr: [{ required: true, message: '请选择车牌号颜色', trigger: 'change' }],
  vehLabel: [{ required: true, message: '请选择车辆标签', trigger: 'change' }],
});
const handleClose = ()=>{
  dialogVisible.value = false;
}
const open = (type: string,data?: any) => {

  for(let i in popForm.value){
    popForm.value[i] = data?.[i]||''
  }

  dataItem.value = data
  dialogVisible.value = true;
};
// 提交
const handleSubmit = ()=>{
  refForm.value.validate((valid: any) => {
    if(valid){
      console.log(popForm.value)
      saveApi()
    }
  });
}
// 取消
const handleCancel = ()=>{
  dialogVisible.value = false;
}
// 保存接口
const saveApi = async()=>{
  const {id,plateNo,vehTypeStr,vehColorStr,plateColorStr,vehLabel,affiliatedUnit} = popForm.value
  const params = {
    id,
    plateNo,
    vehTypeStr,
    vehColorStr,
    plateColorStr,
    affiliatedUnit,
    vehLabel
  }
  const api = await proxy.$api();
  const res = await api.api.trafficVehicleRest.save.request(params)
  if(res.success){
    ElMessage.success(res.message)
    dialogVisible.value = false
    emits('handleSuccess')
  }
}
defineExpose({ open });
</script>

<style lang="scss" scoped>

</style>