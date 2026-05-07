<template>
  <div class="countersign-container">
    <!-- 会签类型 -->
    <item title="会签类型" no-icon v-if="assigneeType !== '非会签'">
      <div class="flex-center">
        <el-radio-group v-model="countersignatureType">
          <el-radio-button
            :label="item.label"
            v-for="(item, index) in countersignatureTypeOptions"
            :key="index"
          >
            {{ item.label }}
          </el-radio-button>
        </el-radio-group>
      </div>
    </item>
    <!-- 会签条件 -->
    <item title="会签条件" v-if="assigneeType === '会签'">
      <el-input v-model="countersignatureCondition"
        placeholder="请输入条件表达式"
        clearable
      ></el-input>
    </item> 
    <!--  -->
    <div v-for="(item, index) in arr" :key="index" class="counterList">
      <item title="选人方式">
        <way-select
          clearable
          :zdy="zdy"
          is-countersign
          v-model="item.expressionType"
        ></way-select>
        <template v-slot:icon>
          <i
            class="icon iconfont icon-a-zu19743 pointer"
            v-if="arr.length !== 1"
            @click="removeItem(index)"
          ></i>
          <i
            class="icon iconfont icon-a-zu19742 pointer"
            v-if="index === arr.length - 1 && !haveZDY"
            @click="addItem"
          ></i>
        </template>
      </item>
      <!-- 组织职责 -->
      <item title="系统职务" v-if="item.expressionType === 'orgDutyProcessApproversSelector'">
        <SystemDutys v-model="item.systemDutys"></SystemDutys>
      </item>
      <!-- 组织结构树 -->
      <item title="处理单位" v-if="item.expressionType === 'sysOrgProcessApproversSelector'">
        <OrgTree v-model="item.countersignatureOrgs"/>
      </item>
      <!-- 组织人员树 -->
      <item title="多处理人" v-if="item.expressionType === 'sysUserProcessApproversSelector'">
        <OrgTree :isUser="true" :nodeKey="'treeId'" v-model="item.countersignatures" />
      </item>
      <!-- 项目组织结构树 -->
      <item title="处理人" v-if="item.expressionType === 'projectOrgProcessApproversSelector'">
        <selectProjectOrgByType
          class="tree-select"
          v-model="item.countersignatureProjectOrg"
        ></selectProjectOrgByType>
      </item>
      <!-- 项目组织人员树 -->
      <!-- <item title="多处理人" v-if="item.expressionType === 'sysUserProcessApproversSelector'  && !app.projectId">
        <selectProjectOrgByType
          class="tree-select"
          :isUser="true"
          v-model="item.countersignatureProjectOrg"
        ></selectProjectOrgByType>
      </item> -->
      <!-- 项目职责 -->
      <div v-if="item.expressionType === 'projectProcessApproversSelector'">
        <item title="组织类型">
          <DictSelect :code="'project_org_type'" v-model="item.orgDuty" />
        </item>
        <item title="人员职责">
          <DictSelect :code="'project_duty'" v-model="item.userDuty" />
        </item>
      </div>
      <!-- 自定义表达式 -->
      <item title="自定义" v-if="item.expressionType === 'zdy'">
        <el-input
          v-model="item.selectUserExpression"
          placeholder="请填写带有${}或者#{}表达式"
          clearable
        ></el-input>
      </item>
    </div>
  </div>
</template>
<script lang="ts">
export default {
  name: "Countersign"
}
</script>
<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import Item from './components/item.vue';
import SystemDutys from './components/SystemDutys.vue';
import OrgTree from './components/OrgTree.vue';
// import isChildNode from './components/isChildNode.vue';
import DictSelect from './components/DictSelect.vue';
// import PersonList from './components/ShowPersonList.vue';
import selectProjectOrgByType from './selectProjectOrgByType.vue';
import operateTools from './operateTools';
import useStore from '@/store';

const { app } = useStore();

const props = defineProps({
  assigneeType: {
    type: String,
    default: '非会签'
  }
})


let paramsText = ref<string>('');
let template = ref<string>('workflowSelector.queryApproversAdapter');
let expression = ref<any>(null);
let countersignatureCondition = ref<any>(null);
const countersignatureTypeOptions = [
  { label: '串行会签', value: true },
  { label: '并行会签', value: false }
] // 会签类型
let countersignatureType = ref<string>('串行会签'); // 会签类型
let arr = ref<any[]>([
  {
    expressionType: '', // 表达式类型
    systemDutys: [], // 系统职务
    countersignatureOrgs: null, // 处理单位
    countersignatureProjectOrg: null, // 处理人
    countersignatures: null, // 多处理人
    countersignatureProjectUsers: [], // 项目多处理人
    orgDuty: null, // 组织职责
    userDuty: null, // 人员职责
    selectUserExpression: '' // 自定义表达式
  }
])
let info = ref<any>({
  expressionType: 'sysOrgProcessApproversSelector', // 表达式类型
  systemDutys: [], // 系统职务
  countersignatureOrgs: null, // 处理单位
  countersignatureProjectOrg: null, // 处理人
  countersignatures: null, // 多处理人
  countersignatureProjectUsers: [], // 项目多处理人
  orgDuty: null, // 组织职责
  userDuty: null, // 人员职责
  selectUserExpression: '' // 自定义表达式
})


  const zdy = computed(() => {
    // 当数组为1时才出现
    return arr.value.length === 1
  })

  const haveZDY = computed(() => {
    let flag = false
      for (let i = 0; i < arr.value.length; i++) {
        if (arr.value[i].expressionType === 'zdy') {
          flag = true
          break
        }
      }
      return flag
  })

  // showPersonList组件要用
  function getParentText() {
    dealExpression()
    return paramsText.value
  }

  /** 表达式处理
   * dealExpression
   * 
   * 组织树: workflowSelector.queryApproversAdapter(execution, "sysOrgProcessApproversSelector", "3,4")
   * 组织人员树: workflowSelector.queryApproversAdapter(execution, "sysUserProcessApproversSelector“, "1,2")
   * 组织职责: workflowSelector.queryApproversAdapter(execution, "orgDutyProcessApproverSelector“, "gsld,fgld")
   * 项目组织树: workflowSelector.queryApproversAdapter(execution, "projectOrgProcessApproversSelector“, "1,2")
   * 项目组织人员树: workflowSelector.queryApproversAdapter(execution, "sysUserProcessApproversSelector“, "1,2")
   * 项目职责: workflowSelector.queryApproversAdapter(execution, "projectProcessApproversSelector“, "jldan#zxdw,xmjl#xmzj")
   */
  function dealExpression() {
    const arrList = arr.value.map((it) => {
      let selectType = it.expressionType
      let selectArgs = '' as string;
      switch(selectType) {
        case 'sysOrgProcessApproversSelector': // 组织树
          if (it.countersignatureOrgs) {
            selectArgs = it.countersignatureOrgs.join(',')
          }
          break;
        case 'sysUserProcessApproversSelector': {
          // 组织人员树、 项目组织人员树【暂时没有、待定】
          let countersignatures = [] as number[]
          if(it.countersignatures) {
            countersignatures = it.countersignatures.map(item => Number(item.replace('user', '')))
          }
          selectArgs = countersignatures.join(',')
          break;
        }
        case 'orgDutyProcessApproversSelector': // 组织职责
          selectArgs = it.systemDutys.join(',')
          break;
        case 'projectOrgProcessApproversSelector': // 项目组织树
          if (it.countersignatureProjectOrg) {
            selectArgs = it.countersignatureProjectOrg.join(',')
          }
          break;
        case 'projectProcessApproversSelector': // 项目职责
          if (it.orgDuty && it.userDuty) {
            selectArgs = it.orgDuty.join('#') + ',' + it.userDuty.join('#')
          }
          break;
        case 'zdy': // 自定义表达式
          break;
      }
      return {selectType, selectArgs}
    })
    if(arrList[0].selectType === 'zdy') {
      expression.value = arr.value[0].selectUserExpression;
    } else if(arrList[0].selectType === '' && arrList[0].selectArgs === '') {
      expression.value = ''
    } else {
      expression.value = `$\{${template.value}(execution,"${arrList[0].selectType}", "${arrList[0].selectArgs}")}`
    }
    console.log(expression.value)
  }

  // 添加模板
  function addItem() {
    arr.value.push({
      ...info.value
    })
    dealExpression()
  }
  // 删除项
  function removeItem(index) {
    arr.value.splice(index, 1)
    dealExpression()
  }
  // 更新
  function update({ currentEle }) {
    // 再进行赋值处理
    const back = getCountersignature(currentEle)
    if (!back) return
    countersignatureCondition.value = back.countersignatureCondition
    // if (!this.isAssigneeEl) {
    //   this.assigneeIds = back.assigneeIds
    // } else {
    //   this.expression = back.assigneeEl
    //   // this.assigneeElTp = [this.assigneeEl]
    // }
    expression.value = back.assigneeEl
    // console.log("expression.value: ", expression.value)
    countersignatureType.value =
      back.countersignatureType === 'true' ? '串行会签' : '并行会签'
    if(expression.value) assigneeElReturnSelect(expression.value)
  }
  /**
   * 会签回选
   */
  function assigneeElReturnSelect(expressionVal) {
    // ${workflowSelector.queryApproversAdapter(execution,"sysOrgProcessApproversSelector", "21,20")}
    // const regex = /((\#|\$)\{(.+?)\})/g // 拿到#|${}
    const match = (str) => expressionVal.indexOf(str + '(') !== -1
    const regex = /\((.+?)\)/g
    regex.test(expressionVal)
    // execution,"zzjgs:391,389"'
    const content = RegExp.$1.replace(/"/g, '').slice(10) // ['sysOrgProcessApproversSelector', '21','20']
    if (match(template.value)) {
      // 新的会签组合的处理
      // | 分割
      const arrL = content.split('/')
      arr.value = arrL.map((it) => {
        const a = it.split(',')
        const selectType = a[0].trim() // 选人方式
        const expression = a.slice(1) // 选择的值

        // console.log("expression: ", expression)
        switch(selectType) {
          case 'sysOrgProcessApproversSelector': // 组织树
          // 当为组织结构树时  ${type},${it.countersignatureOrgs.join(',')}
            return {
              ...info.value,
              expressionType: selectType,
              countersignatureOrgs: expression.map(item => Number(item))
            }
          case 'sysUserProcessApproversSelector': // 组织人员树、 项目组织人员树【暂时没有、待定】
            return {
              ...info.value,
              expressionType: selectType,
              countersignatures: expression.map(item => 'user' + Number(item))
            }
          case 'orgDutyProcessApproversSelector': // 组织职责
            return {
              ...info.value,
              expressionType: selectType,
              systemDutys: expression.map(item => item.trim())
            }
          case 'projectOrgProcessApproversSelector': // 项目组织树
            return {
              ...info.value,
              expressionType: selectType,
              countersignatureProjectOrg: expression.map(item => Number(item))
            }
          case 'projectProcessApproversSelector': // 项目职责
          // 项目职责时 `${type}:${it.orgDuty}|${it.userDuty}`
            return {
              ...info.value,
              expressionType: selectType,
              orgDuty: expression[0].split('#').map(item => item.trim()),
              userDuty: expression[1].split('#').map(item => item.trim())
            }
          default: // 自定义表达式
            // 自定义表达式时  组合时不会出现自定义
            return {
              ...info.value,
              expressionType: 'zdy',
              selectUserExpression: expressionVal
            }
        }
      })
      return
    }
    // // 老版本的数据的兼容
    // oldAssigneeElReturnSelect({
    //   expression,
    //   content,
    //   match
    // })
  }
  // 会签、非会签信息获取
  function getCountersignature(currentEle) {
    if (!currentEle) return
    if(props.assigneeType === '非会签') {
      /**
       * 非会签数据格式
       * <userTask id="Task_1bxymh4" activiti:exclusive="true" activiti:candidateUsers="${workflowSelector.queryApproversAdapter(execution, &#34;sysUserProcessApproversSelector&#34;, &#34;18,71&#34;)}">
          <extensionElements />
       * </userTask>
       */
      // 获取选人的表达式
      const values = currentEle.getAttribute('activiti:candidateUsers');
      const regex = /\((.+?)\)/g
      const judge = regex.test(currentEle.textContent.trim())
      const countersignatureCondition = judge ? RegExp.$1 : ''
      return {
        countersignatureCondition,
        assigneeEl: values
      }
    } else {
      /**
       * 会签数据格式
       * <userTask id="Activity_0njdukv" activiti:candidateUsers="#{assignee}" activiti:exclusive="true">
          <multiInstanceLoopCharacteristics xmlns="" isSequential="false" activiti:elementVariable="assignee" activiti:collection="${workflowSelector.queryApproversAdapter(execution,&quot;orgDutyProcessApproversSelector&quot;, &quot;fgld,fbmld&quot;)}">
            <completionCondition/>
          </multiInstanceLoopCharacteristics>
       * </userTask>
       * 
       */
      // 获取选人具体的元素
      const ele = currentEle.getElementsByTagName('multiInstanceLoopCharacteristics')
      if (!ele || ele.length === 0) return
      // 自定义属性 projectOrgDutys 项目组织职责 现在不使用
      const projectOrgDutys = currentEle.getAttribute('projectOrgDutys')
      // 自定义属性人员职责 projectDutys
      const projectDutys = currentEle.getAttribute('projectDutys')
      const regex = /((#|\$)\{(.+?)\})/g // 拿到#|${}
      const judge = regex.test(currentEle.textContent.trim())
      const countersignatureCondition = judge ? RegExp.$1 : ''

      // 获取选人的表达式
      const collectionEl = ele[0].getAttribute('activiti:collection')
      
      let assigneeIds = [] as any[]
      // const assigneeEl = ''
      const regex1 = /("([0-9|,]*)")/g
      regex1.test(collectionEl)
      assigneeIds = RegExp.$2 ? RegExp.$2.split(',') : []
      return {
        countersignatureCondition,
        collectionEl,
        countersignatureType: ele[0].getAttribute('isSequential'),
        assigneeIds,
        assigneeEl: collectionEl,
        projectOrgDutys,
        projectDutys
      }
    }
  }

  // 保存
  function save({ operateView }) {
    // 先进行表达式的处理
    if(props.assigneeType === '非会签') {
      dealExpression()
      operateView.use(({ currentEle }) => {
        // 移除xmlns属性
        // operateTools.removeAttr({ currentEle, attrname: 'xmlns' })
        // 清除标签内的元素
        operateTools.clearContent({ currentEle })
        // 添加 activiti:candidateUsers 属性【表达式】
        if(expression.value !== '') {
          operateTools.addAttr({ 
            currentEle, 
            attrname: "activiti:candidateUsers", 
            attrvalue: expression.value
          })
        }
      })
      // operateView.trigger()
    } else {
      operateView.use(({ currentEle }) => {
        operateTools.removeAttr({ currentEle, attrname: 'activiti:assignee' })
      })

      const curAttrs = [
        { name: 'candidateUsers', value: '#{assignee}' },
        { name: 'exclusive', value: true }
      ]
      dealExpression()
      const collectionEl = expression.value

      let tagAttrs = [
        {
          name: 'isSequential',
          value: countersignatureType.value === '串行会签'
        },
        { name: 'elementVariable', value: 'assignee' }
      ]
      if(collectionEl !== '') tagAttrs.push({ name: 'collection', value: collectionEl })
      const html = countersignatureCondition.value

      const sonTagAttrs = []
      // 现在不需要考虑异步可能带来的问题的
      operateView.use(({ xml, currentEle }) => {
        operateTools.dealCountersignature({
          xml,
          currentEle,
          curAttrs,
          tagAttrs,
          sonTagAttrs,
          html
        })
      })
      // operateView.trigger()
    }
  }

  /**
   * 针对于之前老的版本的数据的兼容
   *
   */
  function oldAssigneeElReturnSelect({ expression, content, match }) {
    const map = {
      zzryjgs: 'sysUserProcessApproversSelector.queryApprovers',
      zzjgs: 'sysOrgProcessApproversSelector.queryApprovers',
      xmzzjgs: 'projectOrgProcessApproversSelector.queryApprovers',
      xmzz: 'projectProcessApproversSelector.queryApprovers'
    }
    const obj = {
      ...info.value
    }
    if (match(map['zzryjgs'])) {
      // 组织结构人员回选  人员
      obj.expressionType = 'zzryjgs'
      obj.countersignatures = content.split(',').map((it) => `user_${it}`)
    } else if (match(map['zzjgs'])) {
      // 组织结构回选  组织
      obj.expressionType = 'zzjgs'
      obj.countersignatureOrgs = content.split(',').map((it) => `org_${it}`)
    } else if (match(map['xmzzjgs'])) {
      // 项目组织结构回选 项目组织
      obj.expressionType = 'xmzzjgs'
      obj.countersignatureProjectOrg = content.split(',')
    } else if (match(map['xmzz'])) {
      // 项目职责回选
      obj.expressionType = 'xmzz'
      const a = content.split('|')
      obj.orgDuty = a[0]
      obj.userDuty = a[1]
    } else {
      // 自定义
      obj.expressionType = 'zdy'
      obj.selectUserExpression = expression
    }
    arr.value = [obj]
  }

  // 重置初始值
  function resetData() {
    arr.value = [{
      expressionType: '', // 表达式类型
      systemDutys: [], // 系统职务
      countersignatureOrgs: null, // 处理单位
      countersignatureProjectOrg: null, // 处理人
      countersignatures: null, // 多处理人
      countersignatureProjectUsers: [], // 项目多处理人
      orgDuty: null, // 组织职责
      userDuty: null, // 人员职责
      selectUserExpression: null // 自定义表达式
    }]
  }

  defineExpose({
    update,
    save,
    resetData
  })
</script>
<style lang="scss" scoped>
.countersign-container {
  background: var(--el-bg-color-input);
  border-radius: 4px;
  padding: 14px 4px;

  :deep(.el-radio-group) {
    .el-radio-button {
      .el-radio-button__inner {
        padding: 8px 10px;
        // border: none;
        // border-radius: 0;
      }
    }
    // .is-active {
    //   background-color: none;
    //   border-bottom: 3px solid var(--el-color-primary);
    // }
  }

  .el-select, .el-input {
    width: 155px;
  }

  .personL {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 8px;
  }

}


</style>
