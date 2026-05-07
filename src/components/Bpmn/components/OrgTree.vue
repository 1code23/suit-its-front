<template>
  <el-tree-select
    :data="list"
    :node-key="nodeKey"
    placeholder="请选择处理单位"
    v-on="$attrs"
    multiple
    filterable
    clearable
    show-checkbox
  />
  <!-- :check-strictly="true" -->
</template>
<script lang="ts">
export default {
  name: "IsChildNode"
}
</script>
<script setup lang="ts">
import { getCurrentInstance, onMounted, ref } from 'vue';

const { proxy }: any = getCurrentInstance();

const props = defineProps({
  isUser: {
    type: Boolean,
    default: false
  },
  multiple: {
    type: Boolean,
    default: true
  },
  disableBranchNode: {
    type: Boolean,
    default: false
  },
  nodeKey: {
    type: String,
    default: 'id'
  }
})

  onMounted(() => {
    getUserTreeData();
  })

  // 组织结构树
  const list = ref<any[]>([])
  async function getUserTreeData() {
    const api = await proxy.$api();
    const res = await api.api.userRest.userTreeEnableData.request({});
    if(res && res.success) {
      // 过滤根组织
      let resultList = props.isUser ? res.result : res.result.filter(it => it.type !== 'user');
      if(res.result && res.result.length > 1) {
        resultList.forEach((item: any) => {
          item.value = item.id
          item.label = item.name
          item.treeId = item.type + item.id
          if (item.parentId) {
            if (!res.result.find((itm: any) => itm.id === item.parentId && itm.type === "org")) {
              delete item['parentId']
            }
          }
        })
      }
      // 组装参数
      list.value = treeListUtil(resultList);
    }
  }

  function treeListUtil(data: any, parentId?: number) {
    const itemArr = [] as any[]
    for (let i = 0; i < data.length; i++) {
      const node = data[i] as any
      if (node.parentId === parentId) {
        if(props.isUser) {
          if (node.type !== 'user') {
            node.disabled = true
            if (treeListUtil(data, node.id).length > 0) {
              node.children = treeListUtil(data, node.id)
            }
          }
        } else {
          if (treeListUtil(data, node.id).length > 0) {
            node.children = treeListUtil(data, node.id)
          }
        }
        itemArr.push(node)
      }
    }
    return itemArr
  }


</script>
<style lang="scss" scoped>

</style>