<template> 
  <el-button type="primary" size="small">
    查看节点人员明细
  </el-button>
  <el-dialog title="查看节点人员明细" v-model="visible" :destroy-on-close="true" :close-on-click-modal="false" draggable>
    <el-input />
    <div >
      <el-check-tag></el-check-tag>
    </div>
    <template #footer>
      <div class="dialog-footer dialog-footer_center">
        <el-button @click="close">取 消</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script lang="ts">
export default {
  name: "Item"
}
</script>
<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps({
  inputText: {
    type: String,
    default: ''
  },
  isNoAssignee: {
    type: Boolean,
    default: true
  }
})

  let visible = ref<boolean>(false)
  function close() {
    visible.value = false;
  }
</script>
<style lang="scss" scoped>

</style>

