<!--
 * @Author: wangteng wangteng@suitbim.com
 * @Date: 2022-12-01 10:27:08
 * @LastEditors: wangteng wangteng@suitbim.com
 * @LastEditTime: 2023-03-08 15:38:06
 * @FilePath: \suit-admin\src\components\Screenfull\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div>
    <svg-icon
      :icon-class="isFullscreen ? 'a-lianhe119' : 'fangda'"
      @click="toggle"
      style="color: var(--el-text-color-base);"
    />
  </div>
</template>

<script setup lang="ts">
import { useFullscreen } from '@vueuse/core';

const { isFullscreen, toggle } = useFullscreen();
</script>
