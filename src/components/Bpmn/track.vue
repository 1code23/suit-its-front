<template>
    <div class="trackBpmn">
        <div id="canvas" class="canvas" ref="canvas"></div>
    </div>
</template>
<script lang="ts">
export default {
  name: "BpmnTrack"
}
</script>
<script setup lang="ts">
import MoveCanvasModule from 'diagram-js/lib/navigation/movecanvas'
import BpmnViewer from 'bpmn-js';
import 'bpmn-js/dist/assets/diagram-js.css';
import 'bpmn-js/dist/assets/bpmn-font/css/bpmn-embedded.css';
import BpmnModeler from 'bpmn-js/lib/Modeler';
import { Ref, onMounted, reactive, ref, toRefs, watch } from 'vue';

const canvas: Ref<HTMLElement | undefined> = ref();
const props = defineProps({
    XmlStr: {
      type: String,
      default: ''
    },
    loadRun: {
      type: Function,
      default: (obj) => {}
    },
    colorIds: {
      type: Array,
      default: () => []
    },
    hideLineIds: {
      type: Array,
      default: () => []
    }
})
const emits = defineEmits(['moveElement'])
const state = reactive({
    bpmnModeler: null as any,
    scale: 1
})
let { bpmnModeler, scale } = toRefs(state)
watch(() => props.XmlStr, (newV) => {
  if(!newV) return
    createNewDiagram(newV)
}, {
    immediate: true
})
onMounted(() => {
    eventInit()
    wacthMousewheel()
})

function eventInit() {
    const trackBpmn =  document.getElementsByClassName('trackBpmn')[0] as HTMLElement
    trackBpmn.onmouseover = (event: any) => {
      // 可以通过代理的方式  直接拿到id
      console.log('delegateTarget:', event.delegateTarget)
      if (
        event &&
        event.delegateTarget &&
        event.delegateTarget.dataset &&
        event.delegateTarget.dataset.elementId
      ) {
        getCurrentEle(event.delegateTarget.dataset.elementId, event)
      }
    } 
}
function wacthMousewheel() {
    const canvas = document.getElementById('canvas') as HTMLElement
    // onmousewheel
    canvas.addEventListener('mousewheel', (e: any) => {
        // e.deltaY
      scale.value = scale.value + (e.deltaY < 0 ? 0.1 : -0.1)
      scale.value = scale.value <= 0.2 ? 0.2 : scale.value
      scale.value = scale.value >= 2.5 ? 2.5 : scale.value
      if (scale.value > 0.2 && scale.value < 2.5) {
        bpmnModeler.value.get('canvas').zoom(scale.value)
      }
    }) 
}
// 获取当前元素
function getCurrentEle(id, event) {
  getAllXML().then((res) => {
    const bpmnXml = createXml(res)
    const currentEle = bpmnXml.getElementById(id)
    // 当前点击的元素存在时 才更改
    // if (!currentEle) return
    emits('moveElement', { id, currentEle, event })
  })
}
// 拿到流程图的xml
async function getAllXML() {
  const xml = await bpmnModeler.value.saveXML({ format: true })
  if (xml) {
    return xml
  }
  // return new Promise((resolve, reject) => {
  //   bpmnModeler.value.saveXML({ format: true }, (err, xml) => {
  //     if (xml) {
  //       // todo
  //       // bpmnXmlStr = xml
  //       resolve(xml)
  //     }
  //     console.log(err)
  //   })
  // })
}
// 将xml字条串转化为可以进行操作的xml文档
function createXml(xmlStr) {
  let xmlDoc = null as any;
  if (window.DOMParser) {
    // 非IE浏览器
    xmlDoc = (new DOMParser()).parseFromString(xmlStr, "text/xml");
  } else {
    // IE浏览器
    xmlDoc = new (window as any).ActiveXObject("Microsoft.XMLDOM");
    xmlDoc.async = "false"; // 不启用异步，保证加载文件成功之前不会进行下面操作
    xmlDoc.loadXML(xmlStr);
  }
  return xmlDoc;
}

function clearCanvas() {
    if(canvas.value) {
        canvas.value.innerHTML = ''
    }
    
}

async function createNewDiagram(xmlStr) {
    bpmnModeler.value = new BpmnViewer({
        container: canvas.value,
        additionalModules: [MoveCanvasModule]
      })
      const xml = createXml(xmlStr)
      if (props.hideLineIds.length) {
        props.hideLineIds.forEach((currentId) => {
          const currentEle = xml.getElementById(currentId)
          currentEle.remove()
        })
        // 驳回节点去除name
        xmlStr = XML2String(xml)
      }
      // 初始化面板信息
      const res = await bpmnModeler.value.importXML(xmlStr)
    //   bpmnModeler.value.importXML(xmlStr, (res) => {
        await addColors(props.colorIds)
        // const xml = this.createXml(xmlStr)
        props.loadRun({ xml, xmlStr })
        // 垂直视图并居中
        bpmnModeler.value.get('canvas').zoom('fit-viewport', 'auto')
    //   })
}
// 将xml变成字符串
function XML2String(xmlObject) {
  // for IE
  if ((window as any).ActiveXObject) {
    return xmlObject.xml
  } else {
    // for other browsers
    return new XMLSerializer().serializeToString(xmlObject)
  }
}
// 多个节点同时进行着色的处理
async function addColors(currentIds, cssClass = 'highlight') {
  if (!currentIds || currentIds.length === 0) return
  const xmlstr = await getAllXML()
  // 将xmlstr转换为xml
  const xml = createXml(xmlstr)
  const canvas = bpmnModeler.value.get('canvas')
  currentIds.forEach((currentId) => {
    // const currentEle = xml.getElementById(currentId)
    // 对当前的元素类型进行判断
    // if (!currentEle) return
    // if (!currentId || currentEle?.tagName === 'process') {
    //   return
    // }
    canvas.addMarker(currentId, cssClass)
  })
}

defineExpose({
  addColors
});

</script>
<style lang="scss">
.trackBpmn {
  position: relative;
  background-color: var(--el-text-color-base);
  width: 100%;
//   height: 100%;
height: 80vh;
  // border: 1px #eee solid;
  .canvas {
    width: 100%;
    height: 100%;
  }
  svg:not(:root) {
    overflow: hidden;
    background-color: var(--el-text-color-base);
  }
  // rect {
  //   fill: var(--color-primary) !important;
  //   text {
  //     fill: var(--color-text-primary) !important;
  //   }
  // }
  path {
    stroke: var(--el-text-color-secondary) !important;
  }
  text {
    fill: var(--color-text-regular) !important;
  }
  // .bjs-container {
  //   height: 0 !important;
  // }
  .djs-visual rect {
    // fill: var(--el-text-color-special) !important;
    fill: var(--el-color-primary-light-8) !important;
    stroke: var(--el-color-primary) !important;
  }
  .djs-visual circle {
    // fill: var(--el-text-color-special) !important;
    fill: var(--el-color-primary-light-8) !important;
    stroke: var(--el-color-primary) !important;
    stroke-width: 2px !important;
  }
  .highlight:not(.djs-connection) .djs-visual circle {
    fill: var(--el-color-success) !important; /* color elements as green */
  }
  .highlight:not(.djs-connection) .djs-visual .djs-label {
    fill: #fff !important;
  }
  .highlight:not(.djs-connection) .djs-visual rect {
    fill: var(--el-color-success) !important; /* color elements as green */
  }

  // 线的样式
  .highlight .djs-visual path {
    stroke-opacity: 1 !important;
    stroke: blue !important;
    stroke-width: 1px !important;
  }
}
</style>