<template>
  <el-dialog :title="title" :modelValue="show" @update:modelValue="updateShow" class="dialog_tree">
    <template #header v-if="ico">
      <div class="my-header">
        <i class="icon iconfont" :class="ico"></i>
        <h4>{{ title }}</h4>
      </div>
    </template>
    <el-tree
      :data="data"
      node-key="id"
      ref="treeRef"
      :props="{ label: 'name' }"
      v-bind="$attrs"
      :default-expand-all="true"
      show-checkbox
      :default-checked-keys="defaultCheckedKeys"
      class="tree_bg"
    />
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">取 消</el-button>
        <el-button type="primary" @click="save"> 保存 </el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup lang="ts">
import { computed, PropType, ref } from 'vue'
import { treeListUtil } from '@/utils'

const props = defineProps({
  title: {
    type: String,
    default: '配置权限'
  },
  list: {
    type: Array,
    default: () => [],
  },
  show: {
    type: Boolean,
    default: false,
  },
  defaultCheckedKeys: {
    type: Array as PropType<Array<number>>,
    default: () => []
  },
  ico: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:show', 'close', 'save'])

const data = computed(() => {
  const tp = treeListUtil(props.list);
  return tp;
});

function close() {
  emit('update:show', false)
  emit('close')
}

function save() {
  emit('update:show', close)
  emit('save')
}

function updateShow(val: boolean) {
  emit('update:show', val)
}

const treeRef = ref();
function getTreeRef() {
  return treeRef.value;
}

defineExpose({ 
  getTreeRef
})
</script>
