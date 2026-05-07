<template>
  <el-select :value="value" @input="(e) => $emit('input', e)">
    <el-option
      v-for="(item, index) in list"
      :key="index"
      :label="item.name"
      :value="item.code"
    ></el-option>
  </el-select>
</template>
<script lang="ts">
export default {
  name: "IsChildNode"
}
</script>
<script setup lang="ts">
const props = defineProps({
  value: {
    type: String,
    default: 'nochild'
  }
})

const list = [
  {
    name: '无子节点',
    code: 'nochild'
  },
  {
    name: '有子节点',
    code: 'child'
  }
]
</script>
<style lang="scss" scoped>

</style>