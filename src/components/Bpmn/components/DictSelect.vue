<template>
  <el-select
    filterable
    clearable
    multiple
    v-bind="$attrs"
    @input="
      (e) => {
        $emit('input', e)
      }
    "
  >
    <el-option
      :label="item.name"
      :value="item.code"
      v-for="(item, index) in app.dictMap[code]"
      :key="index"
    ></el-option>
  </el-select>
</template>
<script lang="ts">
export default {
  name: "SystemDutys"
}
</script>
<script setup lang="ts">
import useStore from '@/store';

const { app } = useStore();
const props = defineProps({
  code: {
    type: String,
    default: ''
  }
})

</script>
<style lang="scss" scoped>

</style>