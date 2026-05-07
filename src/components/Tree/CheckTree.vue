<template>
  <div class="check_all" v-show="showCheckAll">
    <el-checkbox
      v-model="checkAll"
      :indeterminate="isIndeterminate"
      @change="handleCheckAllChange"
    >全选
    </el-checkbox>
    <slot name="Icon"></slot>
  </div>
  <el-tree
    :props="defaultProps"
    :highlight-current="true"
    :node-key="nodeKey"
    :data="data"
    :show-checkbox="props.showCheckbox"
    ref="treeRef"
    class="default_tree"
    :filter-node-method="filterNode"
    :expand-on-click-node="false"
    @node-click="nodeClick"
    @check-change="props.checkChange"
  >
    <template #default="{ node, data }">
      <slot name="nodeIcon" :data="data"></slot>
      <span :title="node.label" style="margin-left: 7px;" class="nodeCtx">{{ node.label }}</span>
      <slot name="detail" :data="data"></slot>
    </template>
  </el-tree>
</template>
<script lang="ts">
export default {
  name: 'CheckTree'
}
</script>
<script setup lang="ts">
import { getCurrentInstance, PropType, ref } from 'vue';
import { ElTree } from 'element-plus';
const { proxy }: any = getCurrentInstance();

const props = defineProps({
  showCheckbox: { // 是否显示复选框
    type: Boolean,
    default: false
  },
  data: {
    type: Array as PropType<any[]>,
    default: () => []
  },
  defaultProps: {
    type: Object as PropType<Record<string,string>>,
    default: () => {
      return {
        label: 'label',
        children: 'children'
      }
    }
  },
  nodeKey: {
    type: String,
    default: 'treeId'
  },
  showCheckAll: {
    type: Boolean,
    default: true
  },
  checkChange: {
    type: Function,
    default: () => {}
  }
})

  const treeRef = ref()

  function nodeClick() {

  }

  function filterNode(value: string, data: any) {
    if (!value) return true
    return data.name.includes(value)
  }

  let checkAll = ref<boolean>(false) // 全选
  let isIndeterminate = ref<boolean>(false) // 不确定
  //全选按钮勾上的方法事件
  function handleCheckAllChange() {
    isIndeterminate.value = false;//设置全选按钮样式不为半选
    if (checkAll.value == true) {
      //如果是当前值是全选，依次遍历节点设置勾选，同时过滤的disabled为true的
      props.data.forEach((item: any) => {
        proxy.$refs.treeRef.setChecked(item[props.nodeKey], true, true);
      })
    } else {
    //取消全选时置空
      proxy.$refs.treeRef.setCheckedKeys([])
    }
  }

  function getTreeRef() {
    return proxy.$refs.treeRef
  }

  defineExpose({
    getTreeRef,
    checkAll
  })
</script>
<style lang="scss" scoped>
.check_all {
  padding-left: 30px;

  .el-checkbox__label {
    padding-left: 16px;
  }
}
</style>