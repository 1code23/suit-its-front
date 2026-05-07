<template>
  <Bpmn ref="bpmn" :XmlStr="XmlStr" @saveFun="saveFun"/>
</template>
<script lang="ts">
export default {
  name: "EditArea"
}
</script>
<script setup lang="ts">
import { ElMessage } from 'element-plus';
import { getCurrentInstance, nextTick, watch } from 'vue';
import operateTools from '@/components/Bpmn/operateTools';

const { proxy }:any = getCurrentInstance();

const props = defineProps({
  processInfo: {
    type: Object,
    default: () => {}
  },
  XmlStr: {
    type: String,
    default: 'new'
  }
})
const emits = defineEmits(['update:processInfo', 'save'])

  watch(
    () => props.processInfo,
    (newVal) => {
      nextTick(() => {
        proxy.$refs.bpmn.setProcessInfo(newVal.name)
      })
    },
    {
      deep: true,
      immediate: true
    }
  )

  function XML2String(xmlObject) {
    // for IE
    // debugger
    if ((window as any).ActiveXObject) {
      return xmlObject.xml
    } else {
      // for other browsers
      return new XMLSerializer().serializeToString(xmlObject)
    }
  }

  /** 保存函数
   * @function saveFun
   */
  async function saveFun({ saveType, processName }) {
    let deploy = false
    if (saveType === 'deploy') {
      deploy = true
    }
    // 拿到当前的xmlstr
    const xmlstr = await proxy.$refs.bpmn.getAllXML()
    // 将xmlstr转换为xml
    const xml = await proxy.$refs.bpmn.createXml(xmlstr)
    const xmlStr = XML2String(xml)

    if (!processName) {
      ElMessage.warning('请输入流程名称')
      return
    }

    console.log("保存的数据：", {
      ...props.processInfo,
      processXml: xmlStr,
      deploy,
      name: processName
    })
    // debugger
    const api = await proxy.$api();
    const res = await api.api.processTemplateRest.save.request({
      ...props.processInfo,
      processXml: xmlStr,
      deploy,
      name: processName
    });
    if(res && res.success) {
      const message = deploy ? '发布成功' : '保存成功'
      ElMessage.success(message)
      if (res.result.id) {
        const processInfo = { 
          ...props.processInfo, 
          id: res.result.id
        }
        emits('update:processInfo', processInfo)
      }
      emits('save')
    } else {
      const message = res ? res.message : '保存失败'
      ElMessage.error(message)
    }
  }
</script>
<style lang="scss" scoped>

</style>