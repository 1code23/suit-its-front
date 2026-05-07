<!--
 * @Author: wangteng wangteng@suitbim.com
 * @Date: 2022-12-01 10:27:08
 * @LastEditors: wangteng wangteng@suitbim.com
 * @LastEditTime: 2023-03-08 15:41:38
 * @FilePath: \suit-admin\src\components\SizeSelect\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <el-dropdown class="size-select" trigger="click" 
  popper-class="dropMenuFloat" 
  @command="handleSetSize">
    <div class="size-select__icon">
      <svg-icon icon-class="buju" style="color: var(--el-text-color-base);"/>
    </div>
    <template #dropdown>
      <el-dropdown-menu class="dropdown">
        <el-dropdown-item
          v-for="item of sizeOptions"
          :key="item.value"
          :disabled="(size || 'default') == item.value"
          :command="item.value"
        >
          {{ item.label }}
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { ElMessage } from 'element-plus';

import useStore from '@/store';

const { app } = useStore();
const size = computed(() => app.size);

const sizeOptions = ref([
  { label: '默认', value: 'default' },
  { label: '大型', value: 'large' },
  { label: '小型', value: 'small' }
]);

function handleSetSize(size: string) {
  app.setSize(size);
  ElMessage.success('切换布局大小成功');
}
</script>

<style lang="scss" scoped>
.size-select__icon {
  line-height: 70px;
}
.dropdown {
  width: 78px;
}
</style>
