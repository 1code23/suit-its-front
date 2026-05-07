<template>
    <div class="processTrack">
        <el-dialog title="流程跟踪" v-model="showTrack" @close="close"
        draggable class="el-dialog_preview" width="80%">
            <Track ref="bpmnTrack" :XmlStr="XmlStr"
            :load-run="loadRun"
            @moveElement="moveElement"
            :color-ids="nodeIds"
            :hide-line-ids="hideLineIds"
            ></Track>
            <!-- <div></div> -->
            <div class="moveCard" :style="moveCardStyle" v-html="cardTemplate"></div>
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
// import Track from '@/components/Bpmn/track'
import { sessionStorage } from '@/utils/storage';
const { proxy }: any = getCurrentInstance();
const bpmnTrack = ref();

const props = defineProps({
    showTrack: {
      type: Boolean,
      default: false
    }
})
const emits = defineEmits(['update:showTrack'])
let showTrack = computed(() => props.showTrack)
const state = reactive({
    baseInfo: null as any,
    XmlStr: null as any,
    // colorIds: [] as any,
    lineIds: [] as any,
    hideLineIds: [] as any,
    nodeList: [] as any,
    nodeIds: [] as any,
    moveCardStyle: '',
    cardTemplate: null as any,
    hoverNodes: [] as any,
    lastNode: null as any,
    processNodeList: [] as any,
    hoverNodeIds: [] as any
})
let { baseInfo, XmlStr, lineIds, hideLineIds, nodeList,
    nodeIds, moveCardStyle, cardTemplate, hoverNodes, lastNode, processNodeList,
    hoverNodeIds
 } = toRefs(state)

 onMounted(async() => {
  baseInfo.value = JSON.parse(sessionStorage.get('bpmnTaskInfoToTrack'))
    await getTaskNodeList()
    await getInitInfo()
 })
 async function getInitInfo() {
    const api = await proxy.$api();
    const res = await api.api.processTemplateRest.historyNode.request({ processBodyId: baseInfo.value.id });
  
    if (res.success) {
      XmlStr.value = res.result.modelXML
      nodeList.value = res.result.nodeList
      // todo:isCurrentNode 为true的时候则为lastNode
      // lastNode.value = res.result?.lastNode
      lastNode.value = res.result?.nodeList.filter(it => it.isCurrentNode)
      // 兼容处理
      if (!Array.isArray(lastNode.value)) {
        lastNode.value = lastNode.value ? [lastNode.value] : []
      }
      getHoverNodes(nodeList.value, lastNode.value) // 将hoverNodes处理出
      res.result.nodeList.forEach((item) => {
        if (item.type === 'sequenceFlow') {
          lineIds.value.push(item.id)
        } else {
          nodeIds.value.push(item.id)
        }
      })
    }
 }
 async function getTaskNodeList() {
  const api = await proxy.$api();
  const res = await api.api.processTemplateRest.taskNodeList.request({ processTemplateId: baseInfo.value.processTemplateId });
  if (res && res.success) {
    const result = res.result || []
    if (!result.length) return
    const list = [] as any
    for (let i = 0; i < result.length; i++) {
      if (result[i].condition) {
        let code = ''
        const reg = /((#|\$)\{(.+?)\})/g // 注意正则 RegExp的使用 同reg变量能否变化是有关系的 reg如果不是重新赋值的话  RegExp不变
        reg.test(result[i].condition)
        code = RegExp.$3
          .split('&&')[0]
          .split('||')[0]
          // .split('==')[1]
          .split(/===|!==|==|!=/)[1]
          .replace(/["']/g, '')
        code = code.replace(/(^\s*)|(\s*$)/g, '')
        if (Number(code) === -1) {
          list.push(result[i])
          continue
        }
      }
      if (
        result[i].type === 'flow' &&
        result[i].name &&
        (result[i].name.indexOf('驳回') !== -1 ||
          result[i].name.indexOf('退回') !== -1)
      ) {
        list.push(result[i])
      }
    }
    hideLineIds.value = list.map((item) => item.id)
  }
}
 function getHoverNodes(nodeList, lastNode) {
  const filterTypes = [
    'startEvent',
    'endEvent',
    'SequenceFlow',
    'parallelGateway',
    'exclusiveGateway',
    'inclusiveGateway'
  ]
  // 将头尾删除
  hoverNodes.value = nodeList.filter((item) => {
    return filterTypes.indexOf(item.type) === -1
  })
  // 处理并行网关可能出现的问题
  hoverNodes.value = hoverNodes.value.map((item) => {
    const find = lastNode.find((it) => it.id === item.id)
    if (find) {
      return {
        ...item,
        $isCurrent: true,
        ...find
      }
    }
    return item
  })
  hoverNodeIds.value = hoverNodes.value.map((item) => item.id)
}
function loadRun({ xml, xmlStr }) {
  dealEle({ xml, xmlStr })
}
// 对线条 点等元素的颜色处理
function dealEle({ xml, xmlStr }) {

  //  当前处理节点
  const curnodeIds = lastNode.value.map((it) => it.id)
  if(bpmnTrack.value) {
    bpmnTrack.value.addColors(curnodeIds, 'cur-light')
    // 现在根据后端返回的结果进行处理
    bpmnTrack.value.addColors(lineIds.value, 'line-light')
  }
  
  // // 现在根据后端返回的结果进行处理
  // this.$refs.bpmnTrack.addColors(this.hideLineIds, 'hide-line-light')
}
function moveElement({ id, currentEle, event }) {
  // 内容处理
  dealContent(id, hoverNodes.value)
  // 样式处理
  dealStyle(id, event)
}
function dealContent(id, nodeList) {
  // todo:如何显示处理人这个有待确定
  const find = nodeList.find((item) => item.id === id)
  if (!find) {
    cardTemplate.value = ` `
    // else if (find.id === this.lastNode?.id) {
  } else if (find.$isCurrent) {
    cardTemplate.value = `
     当前处理人：${find.userName || ''}
  `
  } else {
    cardTemplate.value = `
     处理人：${find.userName || ''}
  `
  }
}
function dealStyle(id, event) {
  let style: any = ''
  if (noMoveCard(id)) {
    style = {
      position: 'absolute',
      left: event.layerX + 'px',
      top: event.layerY + 100 + 'px',
      opacity: 0,
      background: 'var(--el-color-primary-light-8)'
    }
  } else {
    style = {
      position: 'absolute',
      left: event.layerX + 'px',
      top: event.layerY + 100 + 'px',
      background: 'var(--el-color-primary-light-8)',
      color: 'var(--el-text-color-primary)'
    }
  }
  moveCardStyle.value = json2style(style)
}
 // 没有移动框的节点
function noMoveCard(id) {
  if (hoverNodeIds.value.length && hoverNodeIds.value.indexOf(id) === -1) {
    return true
  } else {
    return false
  }
}
function json2style(json) {
  let str = ''
  for (const key in json) {
    str += `${key}:${json[key]};`
  }
  return str
}
function close() {
    emits('update:showTrack', false);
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