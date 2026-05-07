<template>
  <el-button class="extendInfoBtn" type="primary" @click="btnClick" round>
    扩展信息
    <el-icon class="el-icon--right"><DArrowRight /></el-icon>
  </el-button>
  <!-- 扩展信息弹框 -->
  <ExtendInfoDia v-model:visible="showExtendInfoDia" :definition="props.definition" :currExampleObject="props.currExampleObject"></ExtendInfoDia>
</template>
<script lang="ts">
export default {
  name: 'ExtendInfoBtn'
}
</script>
<script setup lang="ts">
import { api } from '@/api/api';
import { PropType, getCurrentInstance, onMounted, ref } from 'vue';
import ExtendInfoDia from './ExtendInfoDia.vue';
const { proxy }: any = getCurrentInstance();

const props = defineProps({
  definition: {
    type: Object as PropType<api.AssetDefinition>,
    default: () => {}
  },
  currExampleObject: {
    type: Object as PropType<any>,
    default: () => {}
  }
})

  let showExtendInfoDia = ref<boolean>(false);
  function btnClick() {
    showExtendInfoDia.value = true;
  }
</script>
<style lang="scss" scoped>
.extendInfoBtn {
  width: 95px;
  line-height: 24px;
  height: 24px;
  background: var(--el-color-primary);
  text-align: center;
  color: var(--el-text-color-base);
  cursor: pointer;
  font-size: 14px;
  font-weight: 400;
  margin-left: 14px;

  .el-icon {
    color: var(--el-text-color-base) !important;
    font-size: 14px !important;
    margin: 0 !important;
  }
}
</style>