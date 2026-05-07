<template>
  <el-tree
    :props="defaultProps"
    :highlight-current="true"
    node-key="treeId"
    :load="loadNode"
    lazy
    ref="treeRef"
    class="default_tree"
    :filter-node-method="filterNode"
    :expand-on-click-node="false"
    @node-click="nodeClick"
  >
    <template #default="{ node, data }" > 
      <slot name="nodeIcon" :data="data"></slot>
      <div v-if="data.isEdit" class="edit_content">
        <el-input v-model="node.data.entity.name" maxlength="255" clearable></el-input>
        <!-- <el-input v-model="data.name" clearable></el-input> -->
        <i class="iconfont icon-close1" @click="cancel(node)"></i>
        <i class="iconfont icon-a-lianhe172" @click="save(node)"></i>
      </div>
      <span :title="node.label" style="margin-left: 7px;" class="nodeCtx" v-else>{{ node.label }}</span>
      <slot name="detail" :data="data"></slot>
    </template>
  </el-tree>
</template>
<script lang="ts">
export default {
  name: 'Tree'
}
</script>
<script setup lang="ts">
import { getCurrentInstance, reactive, toRefs, watch } from 'vue';
const { proxy }: any = getCurrentInstance();

const props = defineProps({
  query: {
    type: String,
    default: ''
  }
})
const emits = defineEmits(['loadNode', 'nodeClick', 'save', 'cancel'])

const state = reactive({
  defaultProps: {
    // id: 'treeId',
    label: 'name',
    isLeaf: 'leaf'
  },
  nodes: [] as any[],
})

const {
  defaultProps
} = toRefs(state)

  watch(
    () => props.query,
    (val) => {
      proxy.$refs.treeRef?.filter(val);
    },
    {
      deep: true,
      immediate: true
    }
  )

  function filterNode(value: string, data: any) {
    if (!value) return true
    return data.name.includes(value)
  }

  // 加载节点
  function loadNode(node: any, resolve: any) {
    emits('loadNode', node, resolve)
  }

  // 点击节点
  function nodeClick(data: any, node: any) {
    emits('nodeClick', data, true, node)
  }

  // 取消点击节点
  function cancelNodeClick() {
    proxy.$refs.treeRef.setCurrentKey(null);
  }

  // 获取当前树的实例
  function getTreeRef() {
    return proxy.$refs.treeRef
  }

  // 保存
  function save(val: any) {
    emits('save', val)
  }

  // 关闭
  function cancel(val: any) {
    emits('cancel', val)
  }

  defineExpose({
    cancelNodeClick,
    getTreeRef
  })
</script>
<style lang="scss" scoped>
.el-tree {
  :deep(.el-tree-node) {
    .nodeCtx {
      width: 150px;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
      // &:hover {
      //   animation: move 5s infinite alternate linear;
      //   animation: name duration timing-function delay iteration-count direction fill-mode;
      // }
    }

    .edit_content {
      margin-left: 6px;
      
      .el-input {
        margin-right: 12px;
      }

      .icon-close1, .icon-a-lianhe172 {
        font-size: 12px;
        display: inline-block;
        margin-right: 12px;
      }
    }

    // 溢出字体移动动化
    @keyframes move {
      0% {
        transform: translateX(0);
      }
      100% {
        transform: translateX(-100%);
      }
    }
  }
}
</style>