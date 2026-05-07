<template>
  <el-select 
    
  />
</template>
<script lang="ts">
export default {
  name: "RoleSelect"
}
</script>
<script setup lang="ts">
import { getCurrentInstance, onMounted, ref } from 'vue';

const { proxy }: any = getCurrentInstance();

const props = defineProps({
  roleIds: {
    type: [Array, String],
    default: () => [] 
  },
  roleList: {
    type: Array,
    default: () => [] 
  },
  // 是否折叠选项
  collapseTags: {
    type: Boolean,
    default: false
  }
})

onMounted(() => {
   
})

</script>
<style lang="scss" scoped>

</style>