<template>
  <Layout :title="'转换格式'">
    <template v-slot:aside>
      <Select @onQuery="onQueryChanged" class="select">
        <template v-slot:content>
          <Tree class="tree" :data="treeData" @nodeClick="nodeClickHandle" ref="docTree">
          </Tree>
        </template>
      </Select>
    </template>
    <template v-slot:main>
      <component :is="component" ref="tableRef" :clickTitle="clickTitle" :convertParameter="convertParameter"> </component>
      <div class="dialog-footer" v-show="component !== ''">
        <el-button @click="restoreDefault">恢复默认</el-button>
        <el-button type="primary" @click="saveParamters">保存设置</el-button>
      </div>
    </template>
  </Layout>
</template>
<script lang="ts">
export default {
  name: 'model'
}
</script>
<script setup lang="ts">
import { computed, getCurrentInstance, onMounted, ref} from 'vue'
import useStore from '@/store';
import RvtList from './components/RvtList.vue'
import { ConvertRecord } from "@/types";
import { sessionStorage } from '@/utils/storage';
import {ElMessage} from "element-plus";

const { proxy }: any = getCurrentInstance()
let query = ref<string>('');
  function onQueryChanged(val: string) {
    query.value = val;
  }
const {app } = useStore();
let clickTitle=ref<string>('rvt')
  // 初始化
  let treeData = ref<any[]>([]);
  let project = ref<any>({});
  onMounted(() => {
    project.value = sessionStorage.get('project');
    treeData.value = JSON.parse(app.sysParamsMap['bimTypes']);
    treeData.value= treeData.value.map(function(item){
      return {
        name: item.split('.')[1],
        leaf: false
      }
    }) 
    getConvertRecordList()
    }
  )
  // 树节点点击
  function nodeClickHandle(data: any) {
    // 点击节点标题
    clickTitle.value=data.name
    getConvertRecordList()
  }

  const component = computed(() => {
    switch(clickTitle.value) {
      case 'rvt':
        return RvtList
      default: 
        return ''
    }
  })
  
  let saveConvertList = ref<ConvertRecord>({})

  // 挂载及保存设置时传给子组件的参数值
  let convertParameter=ref<any>({})

  // 获取转换参数记录
  async function getConvertRecordList() {
    const api = await proxy.$api();
    let convertRecordDto = {
      bimType: clickTitle.value,
      level: project.value ? 2:1
    }
    if (project.value && project.value.id){
      let projectInfo = {
        projectId: project.value.id,
        entityId: project.value.id
      }
      convertRecordDto = {...convertRecordDto, ...projectInfo};
    }
    const res = await api.api.convertRecordRest.getConvertRecordList.request(convertRecordDto);
    if (res && res.result) {
      saveConvertList.value = res.result.find((item:any)=> item.bimType === convertRecordDto.bimType)
      convertParameter.value = saveConvertList.value?.convertParameter ? JSON.parse(saveConvertList.value.convertParameter) : null
    }
  }

  // 保存转换参数
  async function saveConvertRecord() {
    const api = await proxy.$api();
    let convertRecord = {}
    if (saveConvertList.value) {
      saveConvertList.value.convertParameter = JSON.stringify(proxy.$refs.tableRef.formData);
      if( project.value?.id  && saveConvertList.value.level === 1 ) {
        delete saveConvertList.value.id;
        delete saveConvertList.value.recordCreateDate;
        delete saveConvertList.value.recordUpdateDate;
        saveConvertList.value.level = 2;
      }
      convertRecord = saveConvertList.value;
    } else{
      convertRecord = {
        bimType: clickTitle.value,
        level: project.value ? 2 : 1,
        convertParameter: JSON.stringify(proxy.$refs.tableRef.formData)
      }
    }
    if (project.value&& project.value.id){
      let projectInfo ={
        projectId: project.value.id,
        entityId: project.value.id
      }
      convertRecord = {...convertRecord, ...projectInfo}
    }
    const res = await api.api.convertRecordRest.save.request(convertRecord);
    if (res&&res.result) {
      ElMessage.success(res.message);
      await getConvertRecordList()
    } else {
      if(res) ElMessage.error(res.message);
    }
  }

  // 删除转换参数
  // async function deleteConvertRecord() {
  //   const api = await proxy.$api();
  //   if (saveConvertList.value) {
  //     const res = await api.api.convertRecordRest.remove.request({id:saveConvertList.value.id});
  //     if (res&&res.result) { await getConvertRecordList() }
  //   }
  // }

  function saveParamters() {
    saveConvertRecord()
    console.log('anyic:保存成功')
    ElMessage({
      message:'保存成功',
      type:'success'
    })
  }
  function restoreDefault() {
    proxy.$refs.tableRef.restoreDefault()
    saveParamters()
  }

</script>
<style rel="stylesheet/scss" lang="scss" scoped>
:deep(.nodeCtx){
   width: 171px !important;
} 
.el-container{
  :deep(.el-main){
    background-color: var(--el-bg-color)  !important;
    .title {
      border-left: 4px solid var(--el-color-primary);
      padding-left: 6px;
      line-height: 24px;
      font-size: 20px;
      font-family: var(--el-font-family-bold);
      color: var(--el-text-color-primary);
      letter-spacing: 1px;
      margin-bottom: 22px;
      margin-top: 30.5px;
    }
    // 底部按钮设置
    .dialog-footer{
      margin-top: 40.5px;
      margin-left:calc(50% - 175px) ;
      .el-button{
        width: 160px;
        height: 32px;
        border-radius: 4px;
        margin-left: 30px;
      }
      .el-button:first-child{
        background: var(--el-bg-color-input);
        margin-left: 0;
      }
    }
  }
}
</style>