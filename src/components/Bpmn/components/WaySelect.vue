<template>
  <el-select v-bind="$attrs">
    <el-option
      :label="item.name"
      :value="item.code"
      v-for="(item, index) in selectMethods"
      :key="index"
    ></el-option>
  </el-select>
</template>
<script lang="ts">
export default {
  name: "WaySelect"
}
</script>
<script setup lang="ts">
import useStore from '@/store';
import { computed, ref } from 'vue';

const { app } = useStore();

const props = defineProps({
  isCountersign: {
    type: Boolean,
    default: true
  },
  zdy: {
    type: Boolean,
    default: true
  }
})

  
  // const selectMethods = [
  //   // {
  //   //   name: '项目岗位',
  //   //   code: 'xmgw'
  //   // },
  //   {
  //     name: '系统职务',
  //     code: 'xtzw'
  //   },
  //   {
  //     name: '组织结构树',
  //     code: 'zzjgs'
  //   },
  //   {
  //     name: '组织人员结构树',
  //     code: 'zzryjgs'
  //   },
  //   {
  //     name: '项目组织结构树',
  //     code: 'xmzzjgs'
  //   },
  //   {
  //     name: '项目职责',
  //     code: 'xmzz'
  //   },
  //   // {
  //   //   name: '系统角色',
  //   //   code: 'xtjs'
  //   // },
  //   // {
  //   //   name: '项目角色',
  //   //   code: 'xmjs'
  //   // },
  //   {
  //     name: '自定义表达式',
  //     code: 'zdy'
  //   }
  // ]

  const commonSelectMethods = [
    {
      name: '组织结构树',
      code: 'sysOrgProcessApproversSelector'
    },{
      name: '组织人员树',
      code: 'sysUserProcessApproversSelector'
    },{
      name: '组织职责',
      code: 'orgDutyProcessApproversSelector'
    },{
      name: '自定义表达式',
      code: 'zdy'
    }
  ]
  const projectSelectMethods = [
    {
      name: '项目组织结构树',
      code: 'projectOrgProcessApproversSelector'
    },
    // {
    //   name: '项目组织人员树',
    //   code: 'sysUserProcessApproversSelector'
    // },
    {
      name: '项目职责',
      code: 'projectProcessApproversSelector'
    }
  ]

  /**
   * 项目中选择人的方式是最全的
   * 系统中没有项目相关的选人方式
   */
  const selectMethods = computed(() => {
    let list = [] as any[]
    if(app.projectId) {
      list = [...commonSelectMethods, ...projectSelectMethods]
    } else {
      list = [...commonSelectMethods]
    }
    if (!props.zdy) {
      return list.filter((it) => it.code !== 'zdy')
    }
    return list
  })
</script>
<style lang="scss" scoped>

</style>