<template>
  <el-dialog title="预览" :modelValue="visible" append-to-body @close="previewClose" class="el-dialog_preview" width="80%">
    <bimModelPreview :currAttach="currAttach" v-if="visible" class="bimPreView"/>
  </el-dialog>
</template>
<script lang="ts">
export default {
  name: 'BimModelPreview'
}
</script>
<script setup lang="ts">
import bimModelPreview from '../../bimModelPreview/index.vue';
import { api } from '@/api/api';
import { BimAttachItem } from '@/types';
import { PropType } from 'vue';

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  currAttach: {
    type: Object as PropType<api.BimInfo | BimAttachItem>,
    default: () => {}
  }
})
const emits = defineEmits(['update:visible'])

  function previewClose() {
    emits('update:visible', false);
  }
</script>
<style lang="scss" scoped>
.bimPreView {
  margin-bottom: 30px;
}
</style>