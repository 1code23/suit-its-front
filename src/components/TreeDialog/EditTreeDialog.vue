<template>
  <el-dialog :title="title" :modelValue="show" @update:modelValue="updateShow" class="dialog_tree">
    <template #header v-if="ico">
      <div class="my-header">
        <i class="icon iconfont" :class="ico"></i>
        <h4>{{ title }}</h4>
      </div>
    </template>
    <LazyTree 
      class="tree" 
      @loadNode="getTreeData" 
      @nodeClick="nodeClickHandle"
      @save="nodeSave"
      @cancel="nodeCancel"
      ref="docTreeD" 
      v-if="show"
    >
      <template v-slot:nodeIcon="slotProps">
        <img :src="getImgUrl(slotProps.data.type)" alt="">
      </template>
    </LazyTree>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">取 消</el-button>
        <el-button class="add" @click="addFolder" :disabled="isEditNode">新建文件夹</el-button>
        <el-button type="primary" @click="save"> 保存 </el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script lang="ts">
export default {
  name: 'CategoryDialog'
}
</script>
<script setup lang="ts">
import { getCurrentInstance, onMounted, PropType, ref } from 'vue';
import { sessionStorage } from '@/utils/storage';
import { Project } from '@/types';
const { proxy }: any = getCurrentInstance();

const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  list: {
    type: Array,
    default: () => [],
  },
  show: {
    type: Boolean,
    default: false,
  },
  ico: {
    type: String,
    default: ''
  },
  treeData: {
    type: Array as PropType<any[]>,
    default: () => []
  }
})
const emit = defineEmits(['update:show', 'close', 'save', 'getTreeData', 'nodeClickHandle', 'saveNode', 'nodeClose'])

  let project = ref<Project>({});
  onMounted(() => {
    project.value = sessionStorage.get('project');
  })

  function close() {
    emit('update:show', false)
    emit('close')
  }

  function save() {
    emit('update:show', close)
    emit('save', currentNode.value)
  }

  function updateShow(val: boolean) {
    emit('update:show', val)
  }

  let resolveObj= ref<any>(null);
  function getTreeData(node: any, resolve: any) {
    resolveObj.value = resolve;
    emit('getTreeData', node, resolve, true)
  }

  // 点击树节点
  let currentNode = ref<any>(null);
  function nodeClickHandle(data: any, isTreeClick?: boolean, node?: any) {
    currentNode.value = node;
    treeId.value = currentNode.value.data.treeId;
    // if(!currentNode.value.loaded) refreshTreeNode(node);
    
    // emit('nodeClickHandle')
  }

  function getImgUrl(type: string) {
    const url = type === 'doc_category' ? 'rootnode' : 'file';
    return new URL(`/src/assets/img/${url}.png` , import.meta.url).href;
  }

  // 生成新的treeId
  function getTreeId() {
    let treeId = '00001';
    if(currentNode.value !== null) {
      if(currentNode.value.childNodes && currentNode.value.childNodes.length > 0) {
        const oldTreeId = currentNode.value.childNodes[currentNode.value.childNodes.length - 1].data.treeId;
        const list = oldTreeId.split('.');
        const number = Number(list[list.length - 1]) + 1;
        treeId = currentNode.value.data.treeId + number.toString().padStart(5, '0');
      } else {
        treeId = currentNode.value.data.treeId + '00001';
      }
    } else if(props.treeData.length > 0) {
      const oldTreeId = props.treeData[props.treeData.length - 1].treeId;
      const list = oldTreeId.split('.');
      const number = Number(list[0]) + 1;
      treeId = number.toString().padStart(5, '0');
    }
    return treeId
  }

  let isEditNode = ref<boolean>(false);
  let treeId = ref<string>('');
  // 新建文件夹
  function addFolder() {
    // 获取tree的实例
    const treeRef = proxy.$refs.docTreeD.getTreeRef();
    let time = 0
    if(currentNode.value !== null) {
      currentNode.value.isCurrent = false;
      if(!currentNode.value.expanded) {
        time = 500
        currentNode.value.expand()
      }
    }

    treeId.value = getTreeId();
    const obj = {
      name: '新建文件夹',
      type: 'doc_category',
      projectId: project.value.id,
      leaf: true,
      isEdit: true,
      treeId: treeId.value,
      parentId: currentNode.value === null ? null : currentNode.value.data.id
    }

    setTimeout(() => {
      // 增加新节点
      treeRef.append({
        ...obj,
        entity: {...obj}
      }, currentNode.value)
      isEditNode.value = true;
      // 设置选中当前新加的节点
      treeRef.setCurrentKey(treeId.value);
    }, time)
  }

  // 新建文件夹 - 保存
  function nodeSave(val: any) {
    const formData = {
      ...val.data.entity
    }
    emit('saveNode', formData, true, val)
    // 更新当前树
    setTimeout(() => {
      refreshTree(val.parent);
      isEditNode.value = false;
    }, 1000)
  }

  function refreshTree(node: any) {
    node.loaded = false;
    node.expand() // 主动调用展开节点方法，重新查询该节点下的所有子节点
  }

  function nodeCancel(val: any) {
    const treeRef = proxy.$refs.docTreeD.getTreeRef();
    const node = treeRef.getNode(treeId.value);
    treeRef.remove(node);
    setTimeout(() => {
      currentNode.value = null;
      isEditNode.value = false;
    }, 0)
  }

   /* 刷新当前节点 */
  function refreshTreeNode(node?: any) {
    const treeRef = proxy.$refs.docTreeD.getTreeRef();
    const currNode = node || currentNode.value;
    if(currNode) {
      // 更改当前节点的加载状态
      currNode.loaded = false;
      // 重新加载数据，入参为加载数据完成后执行的回调函数
      currNode.loadData(()=>{
        // 设置选中节点（缺少此步骤则会丢失选中状态）
        treeRef.setCurrentKey(treeId.value);
      });
    }
  }

  const treeRef = ref();
  function getTreeRef() {
    return treeRef.value;
  }

  defineExpose({ 
    getTreeRef,
    refreshTreeNode,
    refreshTree
  })
</script>
<style lang="scss" scoped>
.add {
  float: left;
  background: var(--el-bg-color-list);
  margin-left: 0 !important;
  border: none !important;
  color: var(--el-text-color-regular);
}

.el-button.el-button--default.add {
  width: 122px !important;
}
</style>