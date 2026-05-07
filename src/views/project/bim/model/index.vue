<template>
  <div class="app-container modelDiv">
   <div class="model-tree" >
    <el-row>
      <el-card class="leftCard mxCard box-border">
        <div class="title card-header">
          <span class="titleSpan">模型树</span>
        </div> 
        <modelTree ref="modelTreeRef"></modelTree>
      </el-card>
      <el-card class="rightCard mxCard box-border" :class="{ move: bim.moveVisible}" >
        <div class="title card-header">
          <span class="titleSpan">场景</span>
        </div>
        <sceneTableList @openModelPreview="openModelPreview"></sceneTableList>
      </el-card>
    </el-row>
    <!-- 右侧抽屉 - 附件列表 -->
    <Drawer
      v-model:display="bim.moveVisible"
      :inner="true"
      :mask="false"
      width="calc(100% * 440 / 1710)"
      class="draw"
    >
      <appendix :bimInfo="bim.bimInfo" 
      @openModelPreview="openModelPreview" 
      @openFileConversion="openFileConversion"
      @openShowMsg="openShowMsg"
      ></appendix>

    <stateAppendix 
      @openModelPreview="openModelPreview" 
      @openFileConversion="openFileConversion"
      @openShowMsg="openShowMsg"/>

    </Drawer>
    <!-- 同步场景按钮 -->
    <el-button type="primary" class="syncBtn" v-show="syncBtnVisible" @click="syncSceneOpen">同步场景</el-button>
    <!-- 同步场景弹框 -->
    <syncScenesDialog :ico="'icon-a-lujing20533'" :title="'同步场景'" v-if="syncDialogVisible" v-model:visible="syncDialogVisible" @updateModelTree="updateModelTree"/>
    <!-- 模型预览 -->
    <bimModelPreviewDialog v-model:visible="previewVisible" :currAttach="currAttach"/>
    <!-- 文件转换 -->
    <fileConversionDialog v-if="conversionVisible" v-model:visible="conversionVisible" :currentAttach="currentAttach" :isChange="isChange"/> 
    <!-- 文件转换结果弹框 -->
    <showMsgDialog  v-model:visible="showMsgVisible" v-model:transMsg="transMsg"/>
  </div>
  </div>
</template>
<script lang="ts">
export default {
  name: 'model'
}
</script>
<script setup lang="ts">
import { onMounted, getCurrentInstance, ref, onUnmounted } from 'vue'
import modelTree from './components/modelTree.vue'
import useStore from '@/store';
import sceneTableList from './components/sceneTableList.vue'
import appendix from './components/appendix.vue'
import stateAppendix from './components/stateAppendix.vue'
import syncScenesDialog from './components/syncScenesDialog.vue'
import bimModelPreviewDialog from './components/bimModelPreviewDialog.vue';
import fileConversionDialog from './components/fileConversionDialog.vue';
import showMsgDialog from './components/showMsgDialog.vue';
import { sessionStorage } from '@/utils/storage'
import { api } from '@/api/api';
import { BimAttachItem } from '@/types';
import { ElMessage } from 'element-plus';

const { proxy }:any = getCurrentInstance();
const { bim, app } = useStore();

  // 初始化
  onMounted(() => {
    getBindBimProject();
    bim.setMoveVisible(false);
    // getTreeData();
   }
  )

  let syncBtnVisible = ref<boolean>(false);
  let syncDialogVisible = ref<boolean>(false);
  // 打开同步场景弹框
  function syncSceneOpen() {
    syncDialogVisible.value = true;
  }

  // 根据项目id获取绑定信息
  async function getBindBimProject() {
    const queryForm = {
      projectId: app.projectId
    } as api.ProjectIdDto
    const api = await proxy.$api();
    const res = await api.api.bimProjectBindRest.getBimProjectBind.request(queryForm);
    if(res && res.success) {
      syncBtnVisible.value = res.result ? true : false;
    }
  }

  onUnmounted(() => {
    bim.setCurrNode({
      id: undefined,
      leaf: false,
      name: '',
      parent: false,
      type: '',
      entity: {}
    })
    bim.setInfoVisible(false);
  })

  // 打开模型预览框
  let currAttach = ref<api.BimInfo | BimAttachItem>();
  let previewVisible = ref<boolean>(false);
  function openModelPreview(val: api.BimInfo | BimAttachItem) {
    if(val.sceneId && val.sceneVersion && val.sceneVersion !== 0) {
      currAttach.value = val;
      sessionStorage.set('currAttach', val);
      previewVisible.value = true; 
    } else {
      ElMessage.error('暂无可预览模型');
    }
  }

  // 打开文件转换框
  let isChange = ref<boolean>(false);
  let currentAttach = ref<BimAttachItem>();
  let conversionVisible = ref<boolean>(false);
  function openFileConversion(val: BimAttachItem,canChange:boolean) {
    conversionVisible.value = true;
    currentAttach.value = val;
    isChange.value = canChange; 
    conversionVisible.value = true;
  }

  // 打开转换结果状态框
  let transMsg = ref<BimAttachItem>();
  let showMsgVisible = ref<boolean>(false);
  function openShowMsg(val: BimAttachItem,canChange:boolean) {
    showMsgVisible.value = true;
    transMsg.value = val
  }
  

  // 更新模型树
  function updateModelTree() {
    proxy.$refs.modelTreeRef.updateTree()
  }
</script>
<style lang="scss" scoped>
// @use '@/styles/variables.module.scss' as *;
.modelDiv {
  position: relative;
  height: calc(100vh - 100px);
  background-color: var(--el-bg-color-list);
  padding: 0px;
  box-shadow: inset 0px 5px 10px -7px var(--box-shadow-tab);
  .model-tree{
    .el-tree-node {
      overflow: hidden;
    }

    .el-tree-node > .el-tree-node__children {
      overflow: inherit !important;
    }

    .el-row {
    display: flex;
    height: calc(100vh - 100px); // min
    box-sizing: border-box;
     .leftCard {
      width: calc(100% * 320 / 1690);
      overflow: hidden;
      position: relative;
      transition: 0s;
      background: transparent;
      box-shadow: none;
      border: none;
      opacity: 1;
      :deep(.el-card__body) {
        padding: 20px !important;
       }
     }

     .rightCard {
      flex: 2;
      border-radius: 0; 
      border: none;
      transition: all .3s linear;
      box-shadow: inset 0px 5px 10px -7px var(--box-shadow-tab);
      .btnDiv {
        display: flex;
        justify-content: right;
        width: 100%;
        margin: 5px 0px;
       }
     }
     :deep(.searchBarItem) {
      width: 24%;
      transition: all .3s linear
     }
     .move {
      flex: 0 1 55%;
      :deep(.searchBarItem) {
        width: 158px;
       }
     }
     .mxCard {
      .title {
        margin-bottom: 20px;
        .titleSpan {
          font-size: 16px;
          font-weight: bold;
          color: var(--el-text-color-primary);
          line-height: 22px;
          letter-spacing: 5px;
          padding-left: 8px;
          // line-height: 20px;
         }
      }
     }
    }
   .draw {
    transition: width .3s linear;
    // cubic-bezier(0.645, 0.045, 0.355, 1)
   }
   .syncBtn {
    position: absolute;
    top: -25px;
    right: 15px;
    height: 25px;
    background: var(--el-color-primary);
    font-size: 12px;
   }
  }
 }
</style>