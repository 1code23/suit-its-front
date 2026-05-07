<template>
  <el-dialog class="el-dialog_two detailD" :title="title" draggable v-model="visible" @close="close" >
    <el-row>
      <el-col :span="12">
        <el-row>
          <el-col :span="5">
            <span>设备类型：</span>
          </el-col>
          <el-col :span="19">
            <span>{{ data.deviceTypeName }}</span>
          </el-col>
        </el-row>
      </el-col>
      <el-col :span="12">
        <el-row>
          <el-col :span="5">
            <span>设备名称：</span>
          </el-col>
          <el-col :span="19">
            <span>{{ data.name }}</span>
          </el-col>
        </el-row>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="12">
        <el-row>
          <el-col :span="5">
            <span>设备编码：</span>
          </el-col>
          <el-col :span="19">
            <span>{{ data.code }}</span>
          </el-col>
        </el-row>
      </el-col>
      <el-col :span="12">
        <el-row>
          <el-col :span="5">
            <span>里程号(桩号)：</span>
          </el-col>
          <el-col :span="19">
            <span>{{ data.mileage }}</span>
          </el-col>
        </el-row>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="12">
        <el-row>
          <el-col :span="5">
            <span>安装位置：</span>
          </el-col>
          <el-col :span="19">
            <span>{{ data.installPosition }}</span>
          </el-col>
        </el-row>
      </el-col>
      <el-col :span="12">
        <el-row>
          <el-col :span="5">
            <span>数量：</span>
          </el-col>
          <el-col :span="19">
            <span>{{ data.num }}</span>
          </el-col>
        </el-row>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="12">
        <el-row>
          <el-col :span="5">
            <span>监测：</span>
          </el-col>
          <el-col :span="19">
            <span>{{ data.monitor ? '是' : '否' }}</span>
          </el-col>
        </el-row>
      </el-col>
      <el-col :span="12">
        <el-row>
          <el-col :span="5">
            <span>系统序列号：</span>
          </el-col>
          <el-col :span="19">
            <span>{{ data.psn }}</span>
          </el-col>
        </el-row>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="12">
        <el-row>
          <el-col :span="5">
            <span>通信编码：</span>
          </el-col>
          <el-col :span="19">
            <span>{{ data.protocolCode }}</span>
          </el-col>
        </el-row>
      </el-col>
    </el-row>
  </el-dialog>
</template>
<script lang="ts">
export default {
  name: 'DetailDialog'
}
</script>
<script setup lang="ts">
import { computed, PropType } from 'vue'

const props = defineProps({
  title: {
    type: String,
    default: '详情'
  },
  dialogVisible: {
    type: Boolean,
    default: false
  },
  data: {
    type: Object as PropType<any>,
    default: () => {}
  }
})
const emits = defineEmits(['update:dialogVisible'])

  // const visible: boolean = props.dialogVisible

  const visible = computed(() => {
    return props.dialogVisible
  })

  function close() {
    emits('update:dialogVisible', false)
  }
</script>
<style lang="scss" scoped>
:deep(.el-row) {
  line-height: 40px;

  & > .el-col > span {
    font-size: 14px;
    font-weight: 400;
  }

  & > .el-col:first-child > span {
    color: var(--el-text-color-regular);
  }
  & > .el-col:last-child > span {
    color: var(--el-text-color-disabled);
  }
}
.detailD .el-dialog__body > .el-row:last-child {
    margin-bottom: 20px;
  }
</style>