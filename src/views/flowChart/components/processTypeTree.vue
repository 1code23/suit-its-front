<template>
  <el-tree
    :data="data"
    :props="defaultProps"
    :highlight-current="true"
    default-expand-all
    :expand-on-click-node="false"
  >
    <template #default="{ node, data }" > 
      <div :title="node.label" class="tree-node flex-1 relative" @click="nodeClick(node)">
        <el-badge is-dot v-if="showDot(node)">
          <div class="move-text-wrapper">
            <div class="move-text text-overflow-label">{{ node.label }}</div>
          </div>
        </el-badge>
        <div v-else class="move-text-wrapper1">
          <div class="move-text text-overflow-label">{{ node.label }}</div>
        </div>
      </div>
      <div class="operBtn" v-if="showOperBtn">
        <div class="flex">
          <i
            class="icon iconfont icon-xinzeng-tianjia"
            v-if="node.level == 1"
            title="添加"
            @click.stop="() => addFun(data)"
          ></i>
          <i
            class="icon iconfont icon-wenbenshuru"
            v-if="node.level == 1"
            title="修改"
            @click="() => editFun(data)"
          ></i>
          <i
            class="icon iconfont icon-shanchu1"
            title="删除"
            @click.stop="() => deleteFun(data)"
          ></i>
        </div>
      </div>
    </template>
  </el-tree>
</template>
<script lang="ts">
export default {
  name: 'ProcessTypeTree'
}
</script>
<script setup lang="ts">
import { getCurrentInstance} from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';

const { proxy }: any = getCurrentInstance();

const props = defineProps({
  data: {
    type: Array,
    default: () => []
  },
  showOperBtn: {
    type: Boolean,
    default: true
  }
})
const emits = defineEmits(['open', 'editTreeNode', 'clickTreeNode', 'getTreeData'])

  const defaultProps = {
    // id: 'treeId',
    label: 'name',
    isLeaf: 'leaf'
  }

  // 点击节点
  function nodeClick(node: any) {
    emits('clickTreeNode', node);
  }

  /** 流程添加
   * @function addFun
   */
  function addFun(data) {
    emits('open', data)
  }
  /** 编辑
   * @function editFun
   */
  function editFun(data) {
    emits('editTreeNode', data)
  }

  /** 删除
   * @function deleteFun
   */
  function deleteFun(data: any) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async () => {
        const api = await proxy.$api();
        const res = data.realId 
          // 当存在realId 认为是类型节点
          ? await api.api.processTypeRest.remove.request({ id: data.realId })
          // 模板节点
          : await api.api.processTemplateRest.remove.request({ id: data.id });
        if(res && res.success) {
          ElMessage.success(res.message);
          // 更新树的数据
          emits('getTreeData');
        }
      })
  }

  /** 处理小红点显示
   * @function showDot
   */
  function showDot(node) {
    if (node.level !== 1 && !node.data.deploy) {
      return true
    } else {
      return false
    }
  }
</script>
<style lang="scss" scoped>
.el-tree {
  max-height: calc(100% - 100px);
  overflow-y: auto;
  .el-tree-node {
    .el-tree-node__content {
      position: relative;
      & > .el-tree-node__expand-icon {
        padding: 0;
        margin-left: 0;
      }

      .nodeCtx {
        width: 70%;
      }

      .icon-wenbenshuru {
        margin-right: 5%;
      }

      &:hover .operBtn {
        display: block;
      }
    }
  }
}

.relative {
  position: relative;
}
.text-overflow-label {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  max-width: calc(100%);
}
// .custom-tree-node {
//   width: calc(100% - 20px);
  .tree-node {
    width: calc(100% - 60px);
  }
  .operBtn {
    display: none;
    position: absolute;
    right: 14px;

    i {
      margin-right: 10px;
      &:last-child {
        margin-right: 0;
      }
    }
  }
  
// }
.el-badge {
  max-width: calc(100% - 40px);
}
.el-badge__content.is-fixed {
  top: 15px;
  right: -3px;
}
.move-text-wrapper1 {
  display: inline-block;
  max-width: 100%;
  overflow: hidden;
  vertical-align: middle;
}
.move-text-wrapper {
  width: 100%;
  overflow: hidden;
}
.move-text {
  display: inline-block;
  vertical-align: middle;
}

.tree-node:hover {
  .text-overflow-label {
    max-width: none;
  }
  .move-text {
    animation: move 5s infinite alternate linear;
  }
}
</style>