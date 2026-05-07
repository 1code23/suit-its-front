<template>
  <el-dialog :title="title" :modelValue="visible" class="dialog_tree" @close="close">
    <template #header v-if="props.ico">
      <div class="my-header">
        <i class="icon iconfont" :class="props.ico"></i>
        <h4>{{ props.title }}</h4>
      </div>
    </template>
    <div class="tree-container">
      <CheckTree ref="checkTreeRef" :data="treeData" :showCheckbox="true" :defaultProps="defaultProps" :nodeKey="'id'">
        <template v-slot:nodeIcon="slotProps">
          <img src="@/assets/img/rootnode.png" alt="" v-show="slotProps.data.type === 'scenetype'">
        </template>
      </CheckTree>
    </div>
    <div class="scenes">
      <div class="title">已删除场景：</div>
      <div class="scene_list">
        <div class="scene" v-for="(item, index) in sceneList" :key="index">
          <i class="icon iconfont icon-a-Group94"></i>
          <span>{{ item.name }}</span>
        </div>
      </div>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">取 消</el-button>
        <el-button type="primary" @click="saveSyncBindProjectScenes"> 保存 </el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script lang="ts">
export default {
  name: 'SyncScenesDialog'
}
</script>
<script setup lang="ts">
import { getCurrentInstance, onMounted, ref } from 'vue';
import { Tree } from 'element-plus/es/components/tree-v2/src/types';
import useStore from '@/store';
import { api } from '@/api/api';
const {app, bim} = useStore();
const { proxy }:any = getCurrentInstance()

const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  ico: {
    type: String,
    default: ''
  },
  visible: {
    type: Boolean,
    default: false
  },
  groupId: {
    type: Number,
    default: 27702
  }
})
const emits = defineEmits(['update:visible', 'updateModelTree']);

  onMounted(() => {
    getBindProjectScenesData();
  });

  function close() {
    emits('update:visible', false);
  }

  // 获取bimrun场景树结构
  const defaultProps = {
    label: 'text',
    children: 'children'
  }
  let treeData = ref<any[]>([]);
  let sceneList = ref<any[]>([])
  async function getBindProjectScenesData() {
    const queryForm = {
      projectId: app.projectId,
      groupId: app.groupId
    } as api.BimProjectDto
    const api = await proxy.$api();
    const res = await api.api.bimTransRest.getBindProjectScenes.request(queryForm);
    if(res && res.success) {
      treeData.value = res.result.sceneTreeDtoList;
      sceneList.value = res.result.deleteSceneList;
    }
  }

  function getCheckedNodes() {
    const treeRef = proxy.$refs.checkTreeRef.getTreeRef();
    let list = treeRef.getCheckedNodes(false, true);
    for(let i = 0; i < list.length; i++) {
      if(i === 0) continue 
      if(list[i].type !== 'unlink_scene') {
        let parentId = undefined
        list.forEach((item: any) => {
          if(item.children) {
            const obj = item.children.find((itm: any) => itm.id === list[i].id)
            if(obj) parentId = item.id
          }
        })
        if(parentId) list[i].parentId = parentId
      }
    }
    list.forEach((item: any) => {
      delete item.children
    })
    return list
  }

  async function saveSyncBindProjectScenes() {
    const list = getCheckedNodes();
    const queryForm = {
      projectId: app.projectId || 0,
      groupId: app.groupId || 0,
      sceneTreeDtoList: list
    } as api.SceneTreeInfo;
    const api = await proxy.$api();
    const res = await api.api.bimTransRest.syncBindProjectScenes.request(queryForm);
    if(res && res.success) {
      emits('update:visible', false);
      emits('updateModelTree')
      bim.setCurrNode({
        id: undefined,
        leaf: false,
        name: '',
        parent: false,
        type: '',
        entity: {}
      })
    }
  }
</script>
<style lang="scss" scoped>
.tree-container {
  height: 416px;
  background: var(--el-bg-color-list);
  border: 1px solid var(--el-border-color);
  margin-bottom: 30px;
  border-radius: 4px;

  :deep(.check_all) {
    height: 40.5px;
    border-bottom: 1px solid var(--el-border-color);

    .el-checkbox {
      height: 100%;
    }
  }

  :deep(.el-tree) {
    max-height: calc(100% - 42px);
    overflow-y: auto;
  }

}
.scenes {
  font-size: 14px;
  font-weight: 400;
  color: var(--el-text-color-secondary);
  .scene_list {
    max-height: 50px;
    overflow-y: auto;
    margin-top: 10px;

    .scene {
      line-height: 28px;
      padding-left: 11px;
    }

    .icon-a-Group94 {
      margin-right: 12px;
    }
  }
}
</style>