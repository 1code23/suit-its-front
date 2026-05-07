<template>
  <Layout class="flow-container" :width="width" :title="'流程编辑'" :isAdd="true" @addProcess="addProcessType">
    <template v-slot:aside>
      <processTypeTree 
        :data="treeData"
        @clickTreeNode="clickTreeNode"
        @deleteTreeNode="getTreeData"
        @editTreeNode="editProcessType"
        @open="openProcessTemplateDialog"
        @getTreeData="getTreeData"
        v-show="isExpand"
      />
      <div class="close expand" v-show="isExpand" @click="clickHandle(false)">
        <i class="iconfont icon-you"></i>
      </div>
    </template>
    <template v-slot:main>
      <EditArea 
        :processInfo="processInfo"
        :XmlStr="XmlStr"
        @save="getTreeData"
      />
      <div class="close collapse" v-show="!isExpand" @click="clickHandle(true)">
        <i class="iconfont icon-you"></i>
      </div>
    </template>
  </Layout>
  <!-- 流程类型编辑弹框 -->
  <processTypeDialog 
    v-if="processTypeVisible"
    v-model:visible="processTypeVisible" 
    :title="'流程类型'" 
    :form="processTypeForm"
    :isAdd="isProcessTypeAdd"
    @close="processTypeOrTemplateDialogClose"
  />
  <!--流程编辑弹框 -->
  <processTemplateDialog
    v-if="processTemplateVisible"
    v-model:visible="processTemplateVisible" 
    :title="'流程'" 
    :form="processTemplateForm"
    :data="treeData"
    :dataList="treeDataList"
    @close="processTypeOrTemplateDialogClose"
    @showNewProcess="showNewProcess"
  />
</template>
<script lang="ts">
export default {
    name: 'FlowChart'
}
</script>
<script setup lang="ts">
import { computed, getCurrentInstance, onMounted, ref } from 'vue';
import processTypeTree from './components/processTypeTree.vue';
import processTypeDialog from './components/processTypeDialog.vue';
import processTemplateDialog from './components/processTemplateDialog.vue';
import EditArea from './components/editArea.vue';
import { api } from '@/api/api';
import useStore from '@/store';
import { treeListUtil } from '@/utils';
import { ProcessTemplate, ProcessType } from '@/types';
const { proxy }: any = getCurrentInstance();
const { app } = useStore();

  onMounted(() => {
    getTreeData();
  })


  let treeData = ref<any>({});
  let processTypeList = ref<ProcessType[]>([]);
  /** 获取树形数据
   * @function getTreeData
   */
  async function getTreeData() {
    const api = await proxy.$api();
    // 获取流程类型
    const back = await api.api.processTypeRest.list.request({projectId: app.projectId});
    if (!back.result) return
    // 并发查询类型下的流程
    processTypeList.value = back.result;
    const promiseAll = processTypeList.value.map(async (item) => {
      // 获取流程模板
      return await getProcessTemplate({ code: item.code, projectId: app.projectId })
    })
    try {
      const backList = await Promise.all(promiseAll)
      dealTreeData(processTypeList.value, backList)
    } catch (error) {
      console.log(error)
    }
  }

  // 获取流程模板
  async function getProcessTemplate(formData: any) {
    const api = await proxy.$api();
    const res = await api.api.processTypeRest.getProcessTemplate.request(formData);
    if(res && res.success && res.result) {
      if(app.projectId) {
        return res.result
      } else {
        // 系统级只展示没有projectId的
        return res.result.filter(item => !item.projectId)
      }
    }
  }


  /** 树形数据处理
   * @function dealTreeData
   */
  let treeDataList = ref<any[]>([])
  function dealTreeData(types, backList) {
    // 流程类型 修改id 避免组成树出现冲突
    types = types.map((type) => {
      type.realId = type.id
      type.id = `type_${type.id}`
      return type
    })
    // 流程模板与类型进行关联
    const resultList = [] as any[]
    backList.forEach((back) => {
      back.forEach((item: any) => {
        const type = types.find((type) => type.code === item.type)
        item.parentId = type.id
        resultList.push(item)
      })
    })
    treeDataList.value = types.concat(resultList)
    // 合并数据
    treeData.value = treeListUtil(types.concat(resultList))
  }

  
  // 添加流程类型
  let isProcessTypeAdd = ref<boolean>(true);
  let processTypeVisible = ref<boolean>(false);
  let processTypeForm = ref<api.ProcessType>({
    projectId: app.projectId
  })
  function addProcessType() {
    processTypeVisible.value = true;
  }

  /** 流程类型编辑弹框关闭 / 流程模板弹框关闭
   * @function processTypeOrTemplateDialogClose
   */
  function processTypeOrTemplateDialogClose(fresh) {
    if (fresh === true) {
      getTreeData()
    }
  }

  /** 流程类型编辑
   * @function editProcessType
   */
  function editProcessType(info) {
    if (info.isAdd) {
      processTypeForm.value = { projectId: app.projectId }
      isProcessTypeAdd.value = true
    } else {
      isProcessTypeAdd.value = false
      processTypeForm.value = { ...info }
    }
    processTypeVisible.value = true;
  }

  /** 树节点的点击
   * @function clickTreeNode
   */
  let processInfo = ref<any>({});
  let XmlStr = ref<string>('new');
  function clickTreeNode(node) {
    // 当节点为流程时 才进行处理
    if (node.data.id && String(node.data.id).includes('type_')) return
    processInfo.value = node.data
    XmlStr.value = node.data.processXml
  }
  /** 打开流程添加框
   * @function openProcessTemplateDialog
   */
  let processTemplateVisible = ref<boolean>(false);
  let processTemplateForm = ref<ProcessTemplate>({
    projectId: app.projectId
  })
  function openProcessTemplateDialog(data) {
    processTemplateForm.value = {
      projectId: app.projectId,
      type: data.code,
      typeName: data.name,
      templateId: undefined
    }
    processTemplateVisible.value = true
  }
  /** 创建完成后显示新的流程
   * @function showNewProcess
   */
  function showNewProcess(info) {
    processInfo.value = info;
    XmlStr.value = info.processXml;
  }

  let isExpand = ref<boolean>(true);
  let width = computed(() => {
    return isExpand.value ? '320px' : '0px'
  });
  /**
   * 左侧树最大化 最小化
   * @param isExp 
   */
  function clickHandle(isExp: boolean) {
    isExpand.value = isExp;
  }
</script>
<style lang="scss" scoped>
.flow-container {
  height: calc(100vh - 100px);
  box-shadow: inset 0px 5px 10px -7px #dce7f8;
  background: #F0F6FB; 

  .close {
    width: 33px;
    line-height: 26px;
    text-align: center;
    background: var(--el-bg-color-hover);
    position: absolute;
    cursor: pointer;
    bottom: 14px;

    i {
      display: inline-block;
      color: var(--el-color-primary);
      font-size: 12px;
    }
  }

  :deep(.el-aside) {
    position: relative;

    .expand {
      border-radius: 13px 0px 0px 13px;
      right: 0;

      i {
        transform: rotate(-90deg);
      }
    }
  }


  :deep(.el-main) {
    padding: 0;
    position: relative;

    .collapse {
      border-radius: 0px 13px 13px 0px;
      left: 0;

      i {
        transform: rotate(90deg);
      }
    }
  }
}
</style>