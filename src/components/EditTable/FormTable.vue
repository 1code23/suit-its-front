<template>
  <el-table :data="tableData">
    <el-table-column type="selection" width="55" />
    <el-table-column>
      
    </el-table-column>
  </el-table>
</template>
<script lang="ts">
export default {
  name: 'FormTable'
}
</script>
<script setup lang="ts">
import { PropType } from 'vue';

const props = defineProps({
  tableData: {
    type: Array as PropType<any[]>,
    default: () => []
  }
})
</script>
<style lang="scss" scoped>

</style>