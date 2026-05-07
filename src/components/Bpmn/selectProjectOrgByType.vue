<template>
  <el-tree-select
    :data="treeData"
    placeholder="请选择项目组织"
    :multiple="isMultiple"
    v-on="$attrs"
    filterable
    clearable
    show-checkbox
  />
</template>
<script lang="ts">
export default {
  name: "SelectProjectOrgByType"
}
</script>
<script setup lang="ts">
import useStore from '@/store';
import { getNameByCode, treeListUtil } from '@/utils';
import { getCurrentInstance, onMounted, ref } from 'vue';

const { proxy }: any = getCurrentInstance();
const { app } = useStore();

const props = defineProps({
  isMultiple: {
    type: Boolean,
    default: true
  },
  isUser: {
    type: Boolean,
    default: false
  }
})

  onMounted(() => {
    getTreeData()
  })

  let remainData = [] as any[] // 变成树之前的列表
  let treeData = ref<any[]>([])
  async function getTreeData() {
    const api = await proxy.$api();
    const res = await api.api.projectOrgRest.treeData.request({ projectId: app.projectId});
    if(res && res.success) {
      console.log("res: ", res)

      // 重新组织树结构数据
      const temp: any[] = [];
      res.result.forEach((item: any, index: number) => {
        item.realId = item.id
        item.id = 'projectId#' + item.id
        if (item.parentId) {
          item.parentId = 'projectId#' + item.parentId
        }

        temp.push(item)
        if (item.orgs && item.orgs.length > 0) {
          item.orgs.forEach((org: any, innerIndex: number) => {
            org.name = `${org.name}(${getNameByCode(
              org.type,
              'project_org_type'
            )})`
            // org.parentId = org.projectId
            org.parentId = item.id
            org.realId = org.id
            org.id = 'orgId#' + org.id
            temp.push(org)
          })
        }
      })
      // 组装参数
      treeData.value = treeListUtil(temp)
    }
  }

  // 处理字典表下的公司
  function dealDictMapOrg(info) {
    let temp = [] as any[]
    if (info.orgs && info.orgs.length > 0) {
      app.dictMap['project_org_type'].forEach((inner: any, innerIndex) => {
        // 将类型抽出作为一个节点
        inner.id = `${info.id}#${inner.code}`
        inner.parentId = info.id
        const tp = [] as any[]
        info.orgs.forEach((inItem: any) => {
          if (inItem.type === inner.code) {
            // 处理parentId
            inItem.parentId = `${info.id}#${inner.code}`
            tp.push(inItem)
          }
        })
        if (tp.length > 0) {
          // 当类型下有单位时 将类型当作一个节点压入
          temp.push(inner)
          // 将组织压入
          temp = temp.concat(tp)
        }
      })

      return temp
    }
  }

</script>


