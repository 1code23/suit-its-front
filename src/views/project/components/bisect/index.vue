<template>
  <div class="bisectContent">
    <div class="flex title">
      <!-- <i class="icon iconfont" :class=" isShow? 'icon-a-zu20015' : 'icon-a-zu20053'"></i> -->
    </div>
    <el-divider class="divider"/>
  </div>
</template>
<script lang="ts">
export default {
  name: 'Bisect'
}
</script>
<script setup lang="ts">
import { ref } from 'vue';


</script>

<style lang="scss" scoped>
.bisectContent{
  height: 100%;
  margin: 20px 20px;
  .title {
    justify-content: space-between;
    align-items: center;
    margin-bottom: 14px;
    .titleLabel {
      font-size: 16px;
      font-weight: 400;
      color: var(--el-text-color-primary);
    }
  }
  .divider {
    height: 1px;
    background: var(--el-bg-color-base);
    opacity: 1;
    margin: 0;
  }
}
</style>
