<template>
    <el-dialog title="文件转换" :modelValue="visible" @close="conversionClose" draggable>
      <template #header>
        <div class="my-header">
          <i class="icon iconfont icon-zhuanhuan"></i>
          <h4>文件转换</h4>
        </div>
      </template>
      <div class="chooseFile" v-if="isChange">
        <span>已选文件</span>
        <div>{{ currentAttach.fileName }}</div>
      </div>
      <RvtList 
      :firstSpan="span[0]" 
      :secondSpan="span[1]" 
      :thirdSpan="span[2]" 
      :fileConversion="'fileConversion'"
      :convertParameter="convertParameter"
      ref="tableRef"/>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancel">取 消</el-button>
          <el-button type="primary" @click="save"  v-if="isChange">保存</el-button>
        </div>
      </template>
    </el-dialog>
</template>
<script lang="ts">
export default {
  name: 'FileConversion'
}
</script>
<script setup lang="ts">
import  RvtList  from "@/views/system/convertSetting/components/RvtList.vue";
import { getCurrentInstance, PropType, ref, onMounted } from 'vue';
import { api } from '@/api/api';
import { BimAttachItem, ConvertRecord } from '@/types';
import { sessionStorage } from '@/utils/storage';
import { ElMessage } from 'element-plus';
import { log } from "mathjs";

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  currentAttach: {
    type: Object as PropType<BimAttachItem>,
    default: () => {}
  },
  isChange:{
    type: Boolean,
    default: false
  },
})
const span=[7,17,17]

let project = ref<any>({});
onMounted(() => {
  project.value = sessionStorage.get('project');
  props.isChange ? getConvertRecordList(props.currentAttach): getFileParams(props.currentAttach)
})

  const emits = defineEmits(['update:visible'])

  function conversionClose() {
    emits('update:visible', false);
  }
  const { proxy }: any = getCurrentInstance()

    // 保存
  async function save() {
    await saveList(props.currentAttach)
    await bimTrans(props.currentAttach)
    conversionClose()
  }

  // 模型转换
  async function bimTrans(val: any) {
    const api = await proxy.$api();
    const res = await api.api.bimAttachRest.startBimTrans.request({id: val.id});
    if(res && res.success) {
      ElMessage.success(res.message);
    } else {
      ElMessage.error(res.message);
    }
  }

  // 取消
  async function cancel() {
    proxy.$refs.tableRef.restoreDefault()
    conversionClose()
  }

  const formDataMap = new Map()
  let saveConvertList = ref<ConvertRecord>({})
  // 挂载及保存设置时传给子组件的参数值
  let convertParameter = ref<any>({})
  // 获取转换参数记录
  async function getConvertRecordList(val:any) {
    const api = await proxy.$api();
    let convertRecordDto = {
      bimType: val.fileName.split('.')[1],
      level: 3,
      projectId: project.value.id,
      entityId: val.bimInfoId
    }
    const res = await api.api.convertRecordRest.getConvertRecordList.request(convertRecordDto);
    if (res && res.result) {
      saveConvertList.value = res.result.find((item:any)=> item.bimType === convertRecordDto.bimType)
      convertParameter.value = saveConvertList.value.convertParameter ? JSON.parse(saveConvertList.value.convertParameter) : null
      formDataMap.set(val.id, saveConvertList.value.convertParameter)
    }
  }

  // 保存转换参数
  async function saveList(val:any) {
    const api = await proxy.$api();
    let convertRecord = {}
    val.convertParameter = JSON.stringify(proxy.$refs.tableRef.formData)
    const ifSaveConvert = formDataMap.get(val.id) !== JSON.stringify(proxy.$refs.tableRef.formData) || saveConvertList.value.level !== 3
    if (ifSaveConvert) {
        if (saveConvertList.value) {
        saveConvertList.value.entityId = val.bimInfoId;
        saveConvertList.value.projectId = project.value.id;
        saveConvertList.value.convertParameter = JSON.stringify(proxy.$refs.tableRef.formData);
        if( saveConvertList.value.level !== 3 ) {
          delete saveConvertList.value.id;
          delete saveConvertList.value.recordCreateDate;
          delete saveConvertList.value.recordUpdateDate;
          saveConvertList.value.level = 3;
        }
        convertRecord = saveConvertList.value;
        // val.convertParameter = saveConvertList.value.convertParameter
      } else{
        convertRecord = {
          bimType: val.fileName.split('.')[1],
          level: 3,
          projectId: project.value.id,
          entityId: val.bimInfoId,
          convertParameter: JSON.stringify(proxy.$refs.tableRef.formData)
        }
        // val.convertParameter = JSON.stringify(proxy.$refs.tableRef.formData)
      }
      await api.api.convertRecordRest.save.request(convertRecord);
    }
    await api.api.bimAttachRest.save.request(val);
  }

  // 转换参数获取附件列表
  async function getFileParams(val:any) {
    const api = await proxy.$api();
    const res = await api.api.bimAttachRest.get.request({id:val.id});
    if (res && res.result) {
      convertParameter.value = res.result.convertParameter ? JSON.parse(res.result.convertParameter) : null
    }
  }
</script>
<style lang="scss" scoped>
.chooseFile{
   font-size: 14px;
    font-weight: 400;
    text-align: left;
    height: 150px;
    display: flex;
    flex-direction: column;
  span{
    color: var(--el-text-color-secondary);
    width: 75px;
    line-height: 19px;
  }
  div{
    flex: 1;
    margin-top: 14px;
    padding:9px 12px;
    width: 100%;
    border: 1px solid var(--el-border-color);
    border-radius: 4px;
    color: var(--el-text-color-disabled);
    word-break: break-all;
    word-wrap: break-word;
  }
}

//标题设置
.title {
    width: 84px;
    height: 14px;
    margin: 30px 0 14px 0;
    font-weight: 700;
    text-align: left;
    color: var(--el-text-color-secondary);
  }
  // 保存按钮
  .el-button--primary{
    border: none !important;
  }
</style>
