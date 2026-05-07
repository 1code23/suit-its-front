<template>
  <div class="bpmn-containers wrapperBpmn_content" ref="container">
    <div class="canvas" ref="canvas"></div>
    <div id="js-properties-panel" v-if="!isTrack" class="js-properties-panel">
      <div class="panel-baseInfo">
        <div class="panel-inner">
          <div>
            <div class="title">流程图</div>
            <div class="flex input-item">
              <label>流程图名称:</label>
              <el-input
                v-model="processName"
                placeholder="请输入流程图名称"
              ></el-input>
            </div>
          </div>
          <div class="flex-middle baseIn">
            <div class="title">基本信息</div>
            <div class="flex nodeType">
              <label class="label">节点类型：</label>
              <div class="content">{{ baseLocalName }}</div>
            </div>
          </div>
          <div>
            <div class="flex input-item">
              <label class="label">节点名称:</label>
              <el-input
                v-model="baseInfo.name"
                placeholder="请输入节点名称"
                @change="addNodeName"
              ></el-input>
            </div>

            <!-- 处理人  只有当为userTask的时候才出现 -->
            <div class="flex-end" v-if="baseInfo.localName == 'userTask'">
              <div class="my-btn-group flex">
                <div
                  class="btn-item flex-1 text-center"
                  :class="{ active: assigneeType === '非会签' }"
                  @click="changeAssigneeType('非会签')"
                >
                  非会签
                </div>
                <div
                  class="btn-item flex-1 text-center"
                  :class="{ active: assigneeType === '多处理人' }"
                  @click="changeAssigneeType('多处理人')"
                >
                  会签
                </div>
              </div>
            </div>
            <div v-if="baseInfo.localName == 'userTask'">
              <!-- 选人 -->
              <Countersign ref="countersignRef" class="countersign" :assigneeType="assigneeType"/>
            </div>
            <!--条件只有线才有-->
            <div
              class="flex input-item"
              v-if="baseInfo.localName == 'sequenceFlow'"
            >
              <label class="label">线条条件:</label>
              <el-input
                v-model="baseInfo.flowCondition"
                placeholder="请填写带有${}或者#{}表达式"
                @change="addFlowCondition($event)"
              ></el-input>
            </div>
          </div>
        </div>

        <!-- serviceTask -->
        <div v-if="baseInfo.localName === 'serviceTask'">
          <div class="flex input-item">
            <label>类型:</label>
            <el-select v-model="baseInfo.serviceType" placeholder="请选择">
              <el-option
                v-for="item in typeOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              ></el-option>
            </el-select>
          </div>
          <div class="flex input-item">
            <label>表达式:</label>
            <el-input v-model="baseInfo.serviceEl"></el-input>
          </div>
        </div>

        <!-- 监听器  -->
        <div
          class="panel-listener"
          v-if="
            baseInfo.localName === 'serviceTask' ||
            baseInfo.localName === 'userTask' ||
            baseInfo.localName === 'sequenceFlow'
          "
        >
          <div>
            <div class="title">监听器</div>
            <div class="flex-center" style="padding-bottom: 15px">
              <el-radio-group v-model="listenerInfo.type">
                <el-radio
                  label="任务监听器"
                  v-if="baseInfo.localName === 'userTask'"
                ></el-radio>
                <el-radio
                  v-if="
                    baseInfo.localName === 'sequenceFlow' ||
                    baseInfo.localName === 'userTask' ||
                    baseInfo.localName === 'serviceTask'
                  "
                  label="执行监听器"
                ></el-radio>
              </el-radio-group>
            </div>

            <div v-if="listenerInfo.type === '任务监听器'">
              <div v-for="(item, index) in taskListeners" :key="index">
                <div class="flex input-item flex-middle">
                  <label>监听器类型{{ index + 1 }}:</label>
                  <el-select v-model="item['type']" placeholder="请选择">
                    <el-option
                      v-for="item in typeOptions"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </div>
                <div class="flex input-item">
                  <label>监听表达式{{ index + 1 }}:</label>
                  <el-input v-model="item['expression']"></el-input>
                </div>
                <div class="flex input-item flex-middle">
                  <label>监听器事件{{ index + 1 }}:</label>
                  <el-select v-model="item['event']" placeholder="请选择">
                    <el-option
                      v-for="item in userEventOptions"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </div>
              </div>

              <div class="flex-end fs-9">
                <el-button type="info" size="small" :icon="CloseBold" @click="_deleteListenters(-1, 'taskListeners')">
                  删除
                </el-button>
                <el-button type="primary" size="small" :icon="Plus" @click="_addListentersForm('taskListeners')">
                  添加
                </el-button>
              </div>
            </div>
          </div>

          <!-- 执行监听器 -->
          <div v-if="listenerInfo.type !== '任务监听器'">
            <div v-for="(item, index) in executionListeners" :key="index">
              <div class="flex input-item flex-middle">
                <label>监听器类型{{ index + 1 }}:</label>
                <el-select v-model="item['type']" placeholder="请选择">
                  <el-option
                    v-for="item in typeOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
              </div>
              <div class="flex input-item">
                <label>监听表达式{{ index + 1 }}:</label>
                <el-input v-model="item['expression']"></el-input>
              </div>
              <div class="flex input-item flex-middle">
                <label>监听器事件{{ index + 1 }}:</label>
                <el-select v-model="item['event']" placeholder="请选择">
                  <el-option
                    v-for="item in executionEventOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
              </div>
            </div>

            <div class="flex-end fs-9">
              <el-button type="info" size="small" :icon="CloseBold" @click="_deleteListenters(-1, 'executionListeners')">
                删除
              </el-button>
              <el-button type="primary" size="small" :icon="Plus" @click="_addListentersForm('executionListeners')">
                添加
              </el-button>
            </div>
          </div>
        </div>
        <div>
          <slot />
        </div>

        <!-- 保存、发布按钮 -->
        <div class="panel-footer flex-space-between" style="margin-top: 20px">
          <el-button type="success" size="small" @click.stop="saveFunc('save')">保 存</el-button>
          <el-button type="primary" size="small" @click.stop="saveFunc('deploy')">发 布</el-button>
        </div>
      </div>
      
    </div>
  </div>
</template>
<script lang="ts">
export default {
  name: "Bpmn"
}
</script>
<script setup lang="ts">
import { onMounted, Ref, ref, markRaw, reactive, toRefs, getCurrentInstance, watch, nextTick, computed } from 'vue';
//引入依赖
import BpmnViewer from 'bpmn-js';
import 'bpmn-js/dist/assets/diagram-js.css';
import 'bpmn-js/dist/assets/bpmn-font/css/bpmn-embedded.css';
import BpmnModeler from 'bpmn-js/lib/Modeler';

// import 'bpmn-js-properties-panel/dist/assets/properties-panel.css';
import {
  BpmnPropertiesPanelModule,
  BpmnPropertiesProviderModule,
  CamundaPlatformPropertiesProviderModule
} from 'bpmn-js-properties-panel';
import { interactionValue, interaction } from './interaction'
import SelectProjectOrgByType from './selectProjectOrgByType.vue';
import Countersign from './Countersign.vue';
import { chinesizeConfig } from './zh'
import operateTools from './operateTools';
import OperateViewCore from './operateViewCore'
import { ElMessage } from 'element-plus';
import {
  CloseBold,
  Plus,
} from '@element-plus/icons-vue'

const { proxy }: any = getCurrentInstance();

const props = defineProps({
  XmlStr: {
      type: String,
      default: ''
    },
    showAttrPanel: {
      type: Boolean,
      default: false
    },
    isTrack: {
      type: Boolean,
      default: false
    },
    loadRun: {
      type: Function,
      default: (obj) => {}
    },
    colorIds: {
      type: Array,
      default: () => []
    },
    isProject: {
      type: Boolean,
      default: false
    }
})
const emits = defineEmits([ 'bpmnClick', 'bpmnChanged', 'saveFun'])
 // 模板常量
const TEMPLATE = {
  extensionElementsTag: '<extensionElements>',
  activitiTaskListenerTag: '<activiti:taskListener>',
  extensionElements: 'extensionElements',
  activitiTaskListener: 'activiti:taskListener'
}
const userEventOptions = [
  { label: 'Create', value: 'create' },
  { label: 'Assignment', value: 'assignment' },
  { label: 'Delete', value: 'delete' },
  { label: 'All', value: 'all' }
]
const executionEventOptions = [
  { label: 'Start', value: 'start' },
  { label: 'End', value: 'end' }
]
const typeOptions = [
  { label: 'Class', value: 'class' },
  { label: 'Expression', value: 'expression' },
  { label: 'Delegate Expression', value: 'delegateExpression' }
]

let triggerClick:any = () => {}
let bpmnModeler: any = null
const state = reactive({
  CURTEMPLATE: {} as any,
  // bpmn建模器
  // bpmnModeler: null as any,
  bpmnXmlStr: null as any,
  currentId: null as any, // 当前点击id
  currentEle: null as any, // 当前点击元素
  name: '',
  expression: '',
  baseInfo: {
    id: '',
    name: '',
    localName: '',
    assignee: '', // 处理人
    serviceEl: '',
    serviceType: '',
    flowCondition: '' // 线的条件
  } as any,
  extendedAttributes: [
    {
      name: '',
      value: ''
    }
  ] as any,
  listenerInfo: {
    type: '任务监听器',
    expressionType: '',
    event: ''
  } as any,
  assigneeSingleOpts: [] as any, // 非会签处理人选项
  assigneeType: '非会签',
  // 会签处理人员
  assigneeIds: [] as any,
  isAssigneeEl: true, // 是否按表达式的方式处理
  assigneeEl: '',
  // assigneeElTp: [],
  userEvent: {} as any,
  taskListeners: [{ type: '', expression: '', event: '' }] as any,
  executionListeners: [{ type: '', expression: '', event: '' }] as any,
  assigneeElOptions: [] as any, // 多处理人表达式选项
  processName: '', // 流程图名称
  djsGroupDOM: [] as any,
  normalizer(node) {
    return {
      id: node.expression,
      label: node.name,
      children: node.children,
      type: node.expression
    }
  },
  treeData: [] as any,
  treeList: [] as any,
  ...interactionValue, // 外部引入的变量
  expressionType: interaction.getExpressionTypes()[0].code, // 会签表达式类型
  expressionTypes: interaction.getExpressionTypes(), // 会签表达式类型集
  operateView: null as any,
  asyncFuns: [] as any,
  resOrinText: ''
})
let {
  CURTEMPLATE, countersignConditionOptions, assigneeElOptions, assigneeSingleOpts, bpmnXmlStr,
  currentId, currentEle, operateView, assigneeType, assigneeIds, resOrinText,
  asyncFuns, expressionTypes, expressionType, treeList, treeData, djsGroupDOM, processName, listenerInfo,
  extendedAttributes, baseInfo, expression, name, assigneeEl, countersignatures,
projectOrgDutys,projectDutys,countersignatureOrgs,countersignatureProjectOrg,expressionType_no,userOrgDutyOptions,
selectUserExpression,noJavaClassOptions,inputText, taskListeners, executionListeners
} = toRefs(state)
const canvas: Ref<HTMLElement | undefined> = ref();
const container: Ref<HTMLElement | undefined> = ref();
const countersignRef: any = ref();
const noAssigneeRefs: any = ref();
watch(() => props.XmlStr, (newV) => {
  createNewDiagram(newV)
})
const baseLocalName = computed(() => {
  const find = chinesizeConfig.find((item) => {
    return (
      item.en.replace(/\s/g, '').toLowerCase() ===
      state.baseInfo.localName.toLowerCase()
    )
  })
  if (find) {
    return find.zh
  } else {
    return state.baseInfo.localName
  }
})
onMounted(() => {
  getExpressionMap()
  if(canvas.value) {
    // 创建Bpmn对象
    bpmnModeler = new BpmnModeler({
      container: canvas.value,
      // 添加控制板
      propertiesPanel: {
        parent: '#js-properties-panel'
      },
      // 右侧属性面板
      additionalModules: [
        // todo:
        // 左边工具栏以及节点
        // BpmnPropertiesPanelModule,
        // BpmnPropertiesProviderModule
      ]
    })
    // bpmnModeler.createDiagram();

    // todo:
    createNewDiagram(props.XmlStr)
    watchId()

     // 初始化建模器内容
     // bpmnModeler.createDiagram(() => {
     //     bpmnModeler.get('canvas').zoom('fit-viewport');
     // });

   }
})

function addEventBusListener() {
  const eventBus = bpmnModeler.get("eventBus");
  console.log("eventBus: ", eventBus)

  // 当点击元素或者元素有改变时触发
  // 
  eventBus.on(['element.changed', 'element.click'], async function(event) {
    // 当节点有变化时更新面板
    
    clickChinesizeFun(event)
    /**
     * 1、判断当前节点是否是selected
     * 2、判断 currentId.value 是否有值
     *    没有值：获取当前节点的信息，更新面板
     *    有值：判断event.element.id是否等于currentId.value
     */
    nextTick(async() => {
      console.log("eventBusListener: ", event);
      console.log("type: ", event.type);
      // 点击进行汉化处理
      let isSelected = false;
      event.gfx.classList.forEach((item: string) => {
        if(item === 'selected') {
          isSelected = true
        }
      })
      // debugger
      if(isSelected) {
        if(currentId.value) {
          judgeOneNode(event.element.id);
        } else {
          // 之前未点击过任何节点, 更新面板信息
          if (event.element.id) {
            getCurrentEle(event.element.id)
            currentId.value = event.element.id;
          }
        }
      }
    })
  });
}


/**
 * onMounted生命周期相关方法
 * 
 */
// 获取流程表达式
async function getExpressionMap() {
  if (props.isTrack) return
  const api = await proxy.$api();
  const res = await api.api.processExpressionRest.getExpressionMap.request({});
  if (res.success && Object.keys(res.result)) {
    countersignConditionOptions.value = res.result['countersign_condition']
    assigneeElOptions.value = res.result['countersign_user_expression']
    assigneeSingleOpts.value = res.result['countersignature_user_expression']
  }
}


async function createNewDiagram(xmlStr) {
  if (xmlStr === 'new' || !xmlStr) {
    // 当xml为new的时候代表新建
    xmlStr = await initXMLStr()
  }
  // 初始化面板信息
  const importRes = await bpmnModeler.importXML(xmlStr)
  // 对节点进行着色
  if (props.isTrack) bpmnModeler.addColors(props.colorIds)
  // debugger
  const xml = createXml(xmlStr)
  if (xml.getElementsByTagName('process')[0]) {
    triggerClick(
      null,
      xml.getElementsByTagName('process')[0].getAttribute('id')
    )
  }

  addEventBusListener()

  // 8-6 新添加OperateViewCore
  operateView.value = new OperateViewCore(bpmnModeler)
}
//  点击事件监听
function watchId() {
  const bpmnContainers = document.getElementsByClassName('bpmn-containers')[0] as HTMLElement
  // 让浏览器默认的右击事件失效
  bpmnContainers.oncontextmenu = (event: any) => {
    return false
  }
  // 是否隐藏工具
  // hiddenTool()
  bpmnContainers.onmouseover = (event: any) => {
    hoverChinesizeFun(event)
  };
  // todo
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  bpmnContainers.onclick = async (event: any, id: any) => {
    // console.log('执行了么？')
    // 点击进行汉化处理
    clickChinesizeFun(event)

    // // debugger
    // // 点击进行汉化处理
    // clickChinesizeFun(event)

    // if (id) {
    //   getCurrentEle(id)
    //   return
    // }

    // // 可以通过代理的方式  直接拿到id
    // if (
    //   event &&
    //   event.delegateTarget &&
    //   event.delegateTarget.dataset &&
    //   event.delegateTarget.dataset.elementId
    // ) {
    //   judgeOneNode(event.delegateTarget.dataset.elementId)
    // }

    // // 当 event.delegateTarget.dataset.id包含replace时进行模拟点击
    // if (
    //   event &&
    //   event.delegateTarget &&
    //   event.delegateTarget.dataset &&
    //   event.delegateTarget.dataset.action &&
    //   event.delegateTarget.dataset.action.indexOf('replace') !== -1
    // ) {
    // //  if (
    // //    event &&
    // //    event.delegateTarget &&
    // //    event.delegateTarget.dataset &&
    // //    event.delegateTarget.dataset.id &&
    // //    event.delegateTarget.dataset.id.indexOf('replace-') !== -1
    // //  ) {
    //   triggerClick(null, currentId)
    // }
    // // 当添加画布元素变化时的处理
    // bpmnModelerChanged()
  }
  triggerClick = bpmnContainers.onclick
}
  /**
   * watchId相关方法
   */
  /**
   * 将流程图转变为不可编辑状态
   * @function hiddenTool
   * */
  function hiddenTool() {
      nextTick(() => {
        if (props.isTrack) {
          // 先清空 canvas
          canvas.value && (canvas.value.innerHTML = '')
          // 将bpmnModeler 变成viewer
          bpmnModeler = new BpmnViewer({
            container: canvas.value
          })
        }
      })
    }
/**
 * 悬浮汉化处理
 * @function hoverChinesizeFun
 */
 function hoverChinesizeFun(event: any) {
  if (event.srcElement && event.srcElement.getAttribute('title')) {
    const find = chinesizeConfig.find(
      (item) => item.en === event.srcElement.getAttribute('title')
    )
    if (find) {
      event.srcElement.setAttribute('title', find.zh)
    }
  }
}
/**
  * 点击汉化处理
  * @function clickChinesizeFun
  */
  function clickChinesizeFun(event: any) {
   // console.log(event)
   const popupDoms = document.getElementsByClassName('djs-popup')
   if (!(popupDoms && popupDoms[0])) return
   const entryDoms = popupDoms[0].getElementsByClassName('entry')
   for (let index = 0; index < entryDoms.length; index++) {
    //  const spanTag = entryDoms[index].getElementsByTagName('span')
     const spanTag = entryDoms[index].getElementsByClassName('djs-popup-label')
     if (spanTag && spanTag[0]) {
      // entryDoms[0].getElementsByClassName('djs-popup-label')[0].innerHTML
       const find = chinesizeConfig.find(
         (item) => item.en.toLowerCase() === spanTag[0].innerHTML.toLowerCase()
       )
       if (find) {
         spanTag[0].innerHTML = find.zh
       }
     }
   }
 }
  // 两次点击的如果是同一个节点 面板就是不需要进行更新的操作  如果点击的不是同一个节点的话  上一个节点进行保存操作
async function judgeOneNode(val) {
  if(val !== currentId.value) {
    // 将面板上原来的值保存到xml中
    await importToXML();
    // 将面板信息更新为最新节点的数据
    await getCurrentEle(val)
    // 是否隐藏工具
    // await hiddenTool()
    currentId.value = val;
  } else {
    // await importToXML();
    if (baseInfo.value.localName === 'serviceTask') {
      await _saveSeviceTask()
    } else if (baseInfo.value.localName === 'userTask') {
      await _saveCountersignature()
    }
    // await operateView.value.trigger()
    await getCurrentEle(val)
  }
}
function bpmnModelerChanged() {
  // 需要注意的是只有当操作完成 dom渲染好 才可以进行下面的操作的
  nextTick(() => {
    const layerBaseDoms = document.getElementsByClassName('layer-root-1') // 以前使用的是'layer-base'
    if (!(layerBaseDoms && layerBaseDoms.length !== 0)) return
    const djsGroupDOMInner = layerBaseDoms[0].getElementsByClassName('djs-group') as any
    if (!(djsGroupDOMInner && djsGroupDOMInner[0])) return
    if (djsGroupDOMInner.length !== djsGroupDOM.value.length) {
      // 当是添加元素的处理
      if (djsGroupDOMInner.length > djsGroupDOM.value.length) {
        /**
         * 取最后一个元素也就是新添加的元素 进行模拟点击
         * 【以前最新添加的元素在最后；现在所有的线在最后，其余元素都在前面，所以改为取class中带有selected的元素】
         */
        // const newId = djsGroupDOMInner[djsGroupDOMInner.length - 1]
        //   .getElementsByClassName('djs-element')[0]
        //   .getAttribute('data-element-id')
        let newId = null
        djsGroupDOMInner.forEach((djsGroupDOM) => {
          const doms = djsGroupDOM.getElementsByClassName('selected')
          if(doms.length > 0) {
            newId = doms[0].getAttribute('data-element-id')
          }
        })
        // this.currentId = newId
        alert(newId)
        triggerClick(null, newId)
      }
      djsGroupDOM.value = [...djsGroupDOMInner] // 这个需要注意的是  如果直接赋值为djsGroupDOM 指向了同一个内存空间的  上面的djsGroupDOM.length djsGroupDOM.value.length始终相等
      emits('bpmnChanged', {})
    }
  })
}

// 将面板信息导入到xml中
async function importToXML() {
  console.log("baseInfo.value11111111: ", baseInfo.value)
  if (baseInfo.value.localName === 'serviceTask') {
    await _saveSeviceTask()
  } else if (baseInfo.value.localName === 'userTask') {
    await _saveCountersignature()
  }
  await _addListener()
  await operateView.value.trigger()
}
 // 当前点击元素
function getCurrentEle(id: any) {
  getAllXML().then((xmlStr) => {
    const bpmnXml: any = createXml(xmlStr)
    const currentEle = bpmnXml.getElementById(id)
    // 当前点击的元素存在时 才更改
    if (!currentEle) return
    currentId.value = id
    currentEle.value = currentEle
    // 内置面板更新
    _updatePanel({ id, currentEle: currentEle.value })
    // 将点击事件抛出去
    // emits('bpmnClick', { bpmnXml, id, currentEle: currentEle.value })
    // 设置操作核心的id
    operateView.value.setEleId(id)
  })
}
// 拿到流程图的xml
async function getAllXML() {
  // 获取xml字符串
  const XML = await bpmnModeler.saveXML({ format: true })
  console.log("xml: ", XML)
  if (XML && XML.xml) {
    const xml = await createXml(XML.xml)
    const xmlStr = operateTools.XML2String(xml)
    bpmnXmlStr.value = xmlStr
    return xmlStr
    // bpmnXmlStr.value = XML.xml
    // return XML.xml
  } else {
    return ''
  }
}
/** 将xml字条串转化为可以进行操作的xml文档
 * @function  createXml
 */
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
// 内置面板属性更新
function _updatePanel({ id, currentEle }) {
  _getBaseInfo({ id, currentEle })
  _getListeners({ currentEle })
  _getFlowCondition({ currentEle })
  // this._getCountersignature({ currentEle }) // 获取会签问题
  nextTick(() => {
    countersignRef.value?.update({id, currentEle})
  })
}
/**
 * _updatePanel相关方法【获取当前节点面板相关信息】
 */
function _getBaseInfo({ id, currentEle }) {
  // console.log("_getBaseInfo: ", currentEle)
  if (!currentEle) return
  // 先进行清空处理
  _clearValue()
  baseInfo.value.id = id
  baseInfo.value.name = currentEle.getAttribute('name')
  baseInfo.value.assignee = currentEle.getAttribute('activiti:assignee') // 审批人
  baseInfo.value.candidateUsers = currentEle.getAttribute(
    'activiti:candidateUsers'
  ) // 候选人
  assigneeType.value =
    currentEle.getAttribute('activiti:candidateUsers') === '#{assignee}'
      ? '多处理人'
      : '非会签'

  // console.log("baseInfo.value: ", baseInfo.value)
  //【监听器】拿到serviceTask的任务执行类表达式  这个刷新
  _getServiceTaskEl({ currentEle })
  baseInfo.value.localName = currentEle.localName
  console.log("baseInfo.value: ", baseInfo.value)
}
// 得到监听器的内容并更新面板
function _getListeners({ currentEle }) {
  // 2019-10-20 修改 防止只击process  导致拿到所有的监听器 并插入到process中
  listenerInfo.value.type = '任务监听器'
  if (
    baseInfo.value.localName === 'serviceTask' ||
    baseInfo.value.localName === 'userTask' ||
    baseInfo.value.localName === 'sequenceFlow'
  ) {
    // 当为线时 类型为执行监听器
    if (baseInfo.value.localName === 'sequenceFlow') {
      listenerInfo.value.type = '执行监听器'
    }
    taskListeners.value = getTaskListeners(currentEle)
    executionListeners.value = getExecutionListeners(currentEle)
    if (
      (!taskListeners.value || !taskListeners.value[0]) &&
      executionListeners.value &&
      executionListeners.value[0]
    ) {
      listenerInfo.value.type = '执行监听器'
    }
  } else {
    taskListeners.value = []
    executionListeners.value = []
  }
}
// 拿到线的条件
function _getFlowCondition({ currentEle }) {
  baseInfo.value.flowCondition = getFlowCondition(currentEle)
}  
function getFlowCondition(currentEle) {
  const regex = /((#|\$)\{(.+?)\})/g // 拿到#|${}
  if (
    !currentEle ||
    currentEle.localName !== 'sequenceFlow' ||
    !currentEle.innerHTML
  ) {
    return ''
  }
  const conditionExpressions = currentEle.getElementsByTagName(
    'conditionExpression'
  )
  if (conditionExpressions && conditionExpressions[0]) {
    regex.test(conditionExpressions[0].innerHTML)
    return RegExp.$1
  } else {
    return ''
  }
}
// 进行清空值的操作
function _clearValue() {
  assigneeType.value = '非会签'
  assigneeIds.value = []
  // this.assigneeElTp = []
  assigneeEl.value = ''
  expressionType.value = 'zzjgs'
  countersignatures.value = []
  // interaction value
  projectOrgDutys.value = []
  projectDutys.value = []

  // 子组件的变量置空
  countersignRef.value?.resetData()
  countersignatureOrgs.value = []
  countersignatureProjectOrg.value = [] // 会签项目组织结构树
}
/**
 * _getBaseInfo相关方法
 */
// // 拿到serviceTask的任务执行类表达式  这个刷新
function _getServiceTaskEl({ currentEle }) {
  const back = getServiceTaskEl(currentEle)
  console.log("back: ", back)
  if (!back) return
  baseInfo.value.serviceType = back.serviceType
  baseInfo.value.serviceEl = back.serviceEl
}
  // 拿到serviceTask的任务执行类表达式
function getServiceTaskEl(currentEle) {
  const attrs = currentEle.attributes
  if (!(attrs && attrs[0])) return
  const types = typeOptions.map((item) => {
    return 'activiti:' + item.value
  })
  const att = new Array(attrs).filter((item) => {
    return types.indexOf(item) !== -1
  })
  if (!(att && att[0])) return
  return {
    serviceType: att[0],
    serviceEl: currentEle.getAttribute(baseInfo.value.serviceType)
  }
}
// 给inputText赋初始值
function initInputText(el) {
  if (!el) return
  // 获取双引号的内容--后来增加了审批提示
  inputText.value = regularFilter(el)[1].split('?')[0]
  resOrinText.value = regularFilter(el)[1]
  console.log('原始的input', inputText.value)
}

/**
 * initInputText相关方法
 */
// 正则过滤
function regularFilter(el) {
  // 获取括号里面的内容
  const back1 = el.match(/\(([^)]+)\)/)[0]
  // 获取双引号的内容
  return back1.match(/"(.*?)"/)
  // 自定义表达式需要组合时候的需求
  // const back1 = el.match(/\((\S*)\"\)\}/)[1]
  // return back1.match(/\"(\S*)/)
}
/**
 * _getListeners相关方法
 */
// 得到任务监听器列表taskListeners ok
function getTaskListeners(currentEle) {
  return getNodeEleInfos({
    currentEle,
    tagName: 'activiti:taskListener'
  })
}
// 得到执行监听器列表executionListeners ok
function getExecutionListeners(currentEle) {
  return getNodeEleInfos({
    currentEle,
    tagName: 'activiti:executionListener'
  })
}

// 拿到节点中的元素的信息并赋值 监听器 ok
function getNodeEleInfos({ currentEle, tagName }) {
  const storeArr = [] as any
  if (!currentEle) return []
  const pro = currentEle.getElementsByTagName(tagName)

  if (pro && pro[0]) {
    for (let index = 0; index < pro.length; index++) {
      const info = {} as any
      const attrs = pro[index].attributes
      const typeOptions = ['class', 'expression', 'delegateExpression']
      for (let i = 0; i < attrs.length; i++) {
        // info[attrs[i].nodeName] = attrs[i].nodeValue
        if (typeOptions.indexOf(attrs[i].nodeName) === -1) {
          // 不包括的处理
          info[attrs[i].nodeName] = attrs[i].nodeValue
        } else {
          // 包括的处理
          info.type = attrs[i].nodeName
          info.expression = attrs[i].nodeValue
        }
      }
      storeArr.push(info)
    }
    return storeArr
  } else {
    return []
  }
}
/**
 * importToXML 相关方法
 * _saveSeviceTask()
   _saveCountersignature()
   _addListener()
 */
function _saveSeviceTask() {
  operateView.value.use(({ currentEle }) => {
    operateTools.addSeviceTask({
      currentEle,
      type: baseInfo.value.serviceType,
      el: baseInfo.value.serviceEl
    })
  })
}
/**
 * 非会签、会签表达式处理
 */
function _saveCountersignature() {
  // 处理会签
  countersignRef.value?.save({
    operateView: operateView.value
  })
}
function _addListener() {
  const listenters = taskListeners.value
    .map((item) => {
      return { ...item, listenerType: 'taskListener' }
    })
    .concat(
      executionListeners.value.map((item) => {
        return { ...item, listenerType: 'executionListener' }
      })
    )
  operateView.value.use(({ currentEle }) => {
    operateTools.addListener({ currentEle, listenters } as any)
  })
}
/**
 * createNewDiagram相关方法
 * 
 */
function initXMLStr() {
  return new Promise((resolve) => {
    const id = 'process' + new Date().getTime()
    const XmlStr = `
  <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
  <definitions xmlns="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:activiti="http://activiti.org/bpmn" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" xmlns:tns="http://www.activiti.org/testm1550556393853" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" expressionLanguage="http://www.w3.org/1999/XPath" id="m1550556393853" name="" targetNamespace="http://www.activiti.org/testm1550556393853" typeLanguage="http://www.w3.org/2001/XMLSchema">
      <process id="${id}" name="ProcessName" isClosed="false" isExecutable="true" processType="None">
      </process>
      <bpmndi:BPMNDiagram documentation="background=#3C3F41;count=1;horizontalcount=1;orientation=0;width=842.4;height=1195.2;imageableWidth=832.4;imageableHeight=1185.2;imageableX=5.0;imageableY=5.0" id="Diagram-_1" name="New Diagram">
         <bpmndi:BPMNPlane bpmnElement="${id}"></bpmndi:BPMNPlane>
      </bpmndi:BPMNDiagram>
  </definitions>
  `
    baseInfo.value.id = id
    resolve(XmlStr)
  })
}
/**
 * 通用方法
 */
/**
 * 组件操作相关方法 - 不知道是否有用
 */
/**
 * 添加当前节点名
* @function addNodeName
* */
function addNodeName(name) {
  operateView.value.use(({ currentEle }) => {
    operateTools.addAttr({ currentEle, attrname: 'name', attrvalue: name })
  })
  operateView.value.trigger()
}
// 线的条件的添加
async function addFlowCondition(val) {
  if (val && !/((#|\$)\{(.+?)\})/.test(val)) {
    ElMessage.info('请按照提示输入表达式')
    return
  }
  operateView.value.use(({ currentEle }) => {
    operateTools.addFlowCondition({ currentEle, val })
  })
  operateView.value.trigger()
}
// 删除监听器
function _deleteListenters(index, listeners) {
  let listenersList = listeners === 'taskListeners' ? taskListeners.value : executionListeners.value;
  listenersList.splice(index, 1)
}
// 添加监听器
function _addListentersForm(listeners) {
  let listenersList = listeners === 'taskListeners' ? taskListeners.value : executionListeners.value;
  listenersList.push({ expressionType: '', value: '' })
}

/**
 * 保存、发布
 * @param saveType 
 */
async function saveFunc(saveType) {
  // 获取最新的xml，调保存/发布接口
  operateView.value.completeListener(() => {
    emits('saveFun', { saveType, processName: processName.value })
  })
  // 先将属性面板的值更新到流程图中  
  await importToXML()
}
function setProcessInfo(name) {
  processName.value = name
}
function resetData() {
  // 监听器数据
  executionListeners.value = []
  taskListeners.value = []
}
/**
 * 给子组件用的方法
 */
// 减法需要减去inputText也需要在attribute里面删除
function subInputText(index, chapter, obj) {
  // index: tempArr对应的索引，chapter各不同组件model拼接的序号
  const arr = inputText.value.split('/')
  arr.splice(index + 1, 1)
  inputText.value = arr.join('/')
  let text = ''
  if (!noAssigneeRefs.value?.templateArr?.length) {
    const oringeArr = resOrinText.value.split('?')
    if (oringeArr[1]) {
      text = oringeArr[1] ? '?' + oringeArr[1] : ''
      resOrinText.value = inputText.value + text
    } else {
      // 增加'--'为了监听resOrinText，免得inputText和resOrinText一样就不走组件的watch了
      resOrinText.value = inputText.value + '--'
    }
  }
  const fixElemnet = 'adaptationProcessApproversSelector.queryApprover'
  /**原来的内容，现在删除了最前面和最后面的\
   * `\$\{${fixElemnet}(execution,"${
    inputText.value + text
  }")\}`
    */
  const assignee = `$\{${fixElemnet}(execution,"${
    inputText.value + text
  }")}`
  const prop = obj['expressionType_no' + chapter]
  if (prop === 'xtzw' || prop === 'xmzz') {
    // todo:待添加
    // noCountersignFun(assignee)
  } else {
    _removeAttr('activiti:assignee') // 删除另一个属性
    _addAttr('activiti:candidateUsers', assignee)
  }
}
  // 内置面板属性添加
function _addAttr(attrname, attrvalue) {
  // this.addAttr(attrname, attrvalue, cb)
  operateView.value.use(({ currentEle }) => {
    operateTools.addAttr({ currentEle, attrname, attrvalue })
  })
}
// 内置面板属性移除
function _removeAttr(attrname) {
  operateView.value.use(({ currentEle }) => {
    operateTools.removeAttr({ currentEle, attrname })
  })
}
function changeAssigneeType(type) {
  assigneeType.value = type
  // 切换到非会签的时候审批提示清空,inputText清空
  if (type === '非会签') {
    nextTick(() => {
      resOrinText.value = ''
      inputText.value = ''
    })
  }
  // 当为非会签时 注意清空 activiti:assignee属性
}
/**
 * 未迁移方法
 * interaction.ts相关方法
 * 
 * isArray
 * XML2String
 * _getCountersignature
 * 
 */

defineExpose({
  setProcessInfo,
  getAllXML,
  createXml
})
</script>
<style lang="scss" scoped>
/*左边工具栏以及编辑节点的样式*/
@import 'bpmn-js/dist/assets/diagram-js.css';
@import 'bpmn-js/dist/assets/bpmn-font/css/bpmn.css';
@import 'bpmn-js/dist/assets/bpmn-font/css/bpmn-codes.css';
@import 'bpmn-js/dist/assets/bpmn-font/css/bpmn-embedded.css';
/*右边工具栏样式*/
// @import 'bpmn-js-properties-panel/dist/assets/bpmn-js-properties-panel.css';
.bpmn-containers {
  width: 100%;
  height: 100%;
  background: var(--el-bg-color-input);
  position:relative;
  color: var(--el-text-color-secondary);
  .canvas {
    width: 100%;
    height: 100%;
  }
  .js-properties-panel {
    position: absolute;
    right: 0;
    top: 0;
    width: 320px;
    height: 100%;
    background: var(--el-bg-color);
    box-shadow: 0px 3px 6px 0px #b4bece;
    padding: 20px;
    overflow-y: scroll;

    .panel-baseInfo {
      .title {
        font-size: 16px;
        font-weight: 700;
        color: var(--el-text-color-secondary);
        margin-bottom: 20px;
      }

      .input-item {
        margin-bottom: 20px;
        label {
          font-size: 14px;
          color: var(--el-text-color-secondary);
          width: 120px;
          font-weight: 400;
          line-height: 32px;
        }
      }

      .panel-inner {
        

        .baseIn {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          padding-right: 26x;

          .nodeType {
            color: var(--el-color-primary);
            font-size: 12px;
            background-color: var(--el-color-primary-light-8);
            border-radius: 15px;
            padding: 2px 6.5px;
          }
        }

        .my-btn-group {
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          padding-bottom: 3px;

          div:first-child {
            margin-right: 20px;
          }
          .active {
            color: var(--el-color-primary);
            border-bottom: 3px solid var(--el-color-primary);
          }
        }

        .countersign {
          margin-bottom: 20px;
        }

        .panel-footer {
          display: flex;
          
          .el-button:last-child {
            margin-left: 20px;
          }
        }

        
      }
    }
  }
  // #properties {
  //   position: absolute;
  //   right: 0;
  //   top: 30px;
  //   width: 320px;
  //   height: calc(100% - 30px);
  //   background: var(--el-bg-color);
  //   box-shadow: 0px 3px 6px 0px #b4bece; 
  // }
  :deep(.bjs-container) {
    background-color: var(--el-bg-color-input);
    .bjs-powered-by {
      display: none;
    }
    // 弹框上方的标题隐藏掉
    .djs-popup-title {
      display: none;
    }
    .djs-palette {
      left: 0;
      top: 0;
      width: 48px;
      height: 100%;
      background: var(--el-bg-color);
      box-shadow: 0px 3px 6px 0px rgba(0,0,0,0.16); 
      border: none;
      padding-top: 20px;

      .djs-palette-entries {
        .group {
          hr {
            display: none;
          }
          .entry {
            color: var(--el-text-color-secondary);
          }
        }
      }
    }
  }
}
</style>