<template>
  <el-select
    filterable
    clearable
    multiple
    :value="value"
    @input="
      (e) => {
        $emit('input', e)
      }
    "
  >
    <el-option
      :label="item.name"
      :value="item.code"
      v-for="(item, index) in app.dictMap['user_org_duty']"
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
  value: {
    type: Array,
    default: () => []
  }
})

</script>
<style lang="scss" scoped>

</style>