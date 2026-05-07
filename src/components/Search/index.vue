<template>
  <div class="input">
    <el-input
      v-model="query"
      :placeholder="props.placeholder"
      clearable
    >
      <template #prefix>
        <img src="../../assets/img/search.png" alt="" class="search">
      </template>
    </el-input>
    <el-button class="bnt" @click="onQuery(query)" :style="{marginLeft: left}">确定</el-button>
  </div>
</template>
<script lang="ts">
export default {
  name: 'Search'
}
</script>
<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps({
  placeholder: {
    type: String,
    default: '请输入'
  },
  left: {
    type: String,
    default: ''
  }
})
const emits = defineEmits(['onQuery'])

  let query = ref<string>('');
  function onQuery(query: string) {
    emits('onQuery', query)
  }
</script>
<style lang="scss" scoped>
.input {
  display: flex;
  input {
    height: 32px;
  }
  .bnt {
    position: relative;
    left: -4px;
    width: 100px !important;
    height: 32px;
    font-size: 12px;
    font-weight: 400;
    color: var(--el-text-color-base);
    background: var(--el-color-primary);
    border-radius: 4px 4px 4px 4px;
  }
  .search {
    width: 14px; 
    height: 14px; 
    margin-right: 9px;
  }
}
</style>