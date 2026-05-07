<template>
    <div class="processApproval">
        <el-dialog title="流程跟踪" v-model="showApproval" @close="close"
        draggable class="el-dialog_preview" width="80%">
          <el-row>
            <el-col :span="12">
              <el-row>
                <el-col :span="12">名称</el-col>
                <el-col :span="12">{{ baseInfo.name }}</el-col>
              </el-row>
            </el-col>
            <el-col :span="12">
              <el-row>
                <el-col :span="12">创建日期</el-col>
                <el-col :span="12">{{ baseInfo.createDate }}</el-col>
              </el-row>
            </el-col>
          </el-row>
          <el-input type="textarea" :rows="2" placeholder="请输入内容"
            v-model="comment"></el-input>
          <div class="btns" style="padding: 20px;float: right;">
            <el-button type="primary" v-for="(btn, index) in btns" :key="index" @click="process(btn)">
              {{ btn.name }}
            </el-button>
          </div>

        </el-dialog>
    </div>
</template>
<script lang="ts">
export default {
    name: 'ProcessTrack'
}
</script>
<script setup lang="ts">
import { Ref, computed, getCurrentInstance, onMounted, reactive, ref, toRefs } from 'vue';
import { sessionStorage } from '@/utils/storage';
const { proxy }: any = getCurrentInstance();

const props = defineProps({
  showApproval: {
    type: Boolean,
    default: false
  }
})
const emits = defineEmits(['update:showApproval', 'refresh'])
let showApproval = computed(() => props.showApproval)

const state = reactive({
    baseInfo: null as any,
    btns: [] as any,
    comment: ''
    
})
let { baseInfo, btns, comment
 } = toRefs(state)

 onMounted(async() => {
  baseInfo.value = JSON.parse(sessionStorage.get('processInfo'))
  console.log('baseInfo:', baseInfo.value)
  await getOperations()
 })
 async function getOperations() {
    const api = await proxy.$api();
    const res = await api.api.formDataRest.getProcessExit.request({ processBodyId: baseInfo.value.id });
    if (res.success) {
      btns.value = res.result
    }
 }
async function process(btn: any) {
  let params = {
    processBodyId: baseInfo.value.id,
    processTemplateId: baseInfo.value.processTemplateId,
    processId: baseInfo.value.processId,
    useProcess: true,
    processComment: {
      content: comment.value,
      result: handleRes(btn.condition)
    }
  }
  const api = await proxy.$api();
  const res = await api.api.formDataRest.dealTask.request(params);
  if (res.success && res.result) {
    emits('update:showApproval', false)
    emits('refresh')
  }
}
function handleRes(str: string) {
  let reget = /\$|{|}/g
  let res2 = str.replaceAll(reget, '')
  return res2.split('==')[1]
}
function close() {
    emits('update:showApproval', false);
}


</script>
<style lang="scss">
  .processTrack {
    .cur-light:not(.djs-connection) .djs-visual circle {
    fill: var(--el-color-warning) !important; /* color elements as green */
  }
  .cur-light:not(.djs-connection) .djs-visual rect {
    fill: var(--el-color-warning) !important; /* color elements as green */
  }
  .cur-light .djs-label {
    fill: var(--el-text-color-base) !important;
  }
  .line-light .djs-visual path {
    stroke-opacity: 1 !important;
    stroke: var(--el-color-success) !important;
    stroke-width: 2px !important;
  }
  .moveCard {
    position: absolute;
    padding: 20px;
    background: #fcfcfc;
    border: 1px #ccc solid;
    z-index: 10000;
    transition: all 0.2s;
  }
}

</style>
<style lang="scss" scoped></style>