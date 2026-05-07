// import { getExpressionMap, getOrgDutyTreeData } from '@/api/flowchart'
// 获取系统级的组织职责是这个 /meta-web/rest/org/orgDutyList接口

const fixElemnet = 'adaptationProcessApproversSelector.queryApprover'
// flag:底座已用
export const interactionValue = {
  // countersignatureTreeList: [], // 会签的组织人员结构树
  countersignatures: [] as any, // 会签多处理人
  projectOrgDutys: [] as any, // 项目组织职责
  projectDutys: [] as any, // 人员职责
  // countersignatureOrgTreeList: [], // 会签组织树
  countersignatureOrgs: [] as any, // 会签组织
  countersignatureProjectOrg: [] as any, // 会签项目组织
  expressionType_no: '', // 非会签表达式类型
  // no_OrgDuty: '', // 非会签组织职责
  userOrgDutyOptions: [] as any,
  selectUserExpression: '', // 会签自定义选人表达式
  // nocountersignatureProjectOrg: [], // 非会签项目组织
  noJavaClassOptions: [
    'orgDutyProcessApproversSelector.queryApprover(',
    'projectProcessApproverSelector.queryApprover(',
    'sysUserProcessApproversSelector.queryApprovers(', // 非会签处理人
    'sysOrgProcessApproversSelector.queryApprovers(',
    'projectOrgProcessApproversSelector.queryApprovers(' // 非会签项目组织
  ], // 非会签处理类
  // countersignaturesNormalizer(node) {
  //   return {
  //     id: node.typeId,
  //     label: node.name,
  //     children: node.children,
  //     realId: node.id
  //   }
  // },
  nocountersignaturesNormalizer(node) {
    return {
      id: node.typeId,
      label: node.name,
      children: node.children,
      realId: node.id
    }
  },
  countersignatureCondition: '', // 会签条件
  countersignConditionOptions: [] as any,
  inputText: '' // 非会签的输入框
}
export const interaction = {
  interactionMounted() {
    // this.getUserOrgDuty()
    // 拿到树的数据
    // this.getTree()
    // this.getExpressionMap()
  },
// flag:底座已用
  getExpressionTypes() {
    return [
      {
        name: '组织结构树',
        code: 'zzjgs'
      },
      {
        name: '组织人员结构树',
        code: 'zzryjgs'
      },
      {
        name: '项目组织结构树',
        code: 'xmzzjgs'
      },
      {
        name: '项目职责',
        code: 'xmzz'
      },
      {
        name: '自定义表达式',
        code: 'zdy'
      }
    ]
  },
  /** ************************** 外部接口 ********************************* */
  // treeListUtil(data, typeParentID) {
  //   const itemArr: any = []
  //   for (let i = 0; i < data.length; i++) {
  //     const node = data[i]
  //     if (node.typeParentID === typeParentID) {
  //       node.children = this.treeListUtil(data, node.typeId)
  //       if (!node.children || node.children.length === 0) delete node.children
  //       itemArr.push(node)
  //     }
  //   }
  //   return itemArr
  // },
  // // 非会签处理
  // noCountersignFun(e) {
  //   if (!e) return
  //   this._removeAttr('activiti:candidateUsers') // 删除指定组织指定人
  //   this._addAttr('activiti:candidateUsers', e)
  // },
  // // 获取结果
  // getRes(prop, val, code) {
  //   let res = ''
  //   if (code) {
  //     res = code + '|'
  //   }
  //   return prop + ':' + res + (val instanceof Array ? val.join(',') : val)
  // },
  // // 非会签项目岗位--保存到xml中
  // projectWorkChange(obj) {
  //   this.publicSaveFun(obj)
  // },
  // publicSaveFun(obj) {
  //   if (!obj.val && !obj.flag) return
  //   let index = 0
  //   let arr = []
  //   if (obj.num !== undefined) {
  //     // index = this.getTempNum(obj.num)
  //     index = obj.index
  //   } else {
  //     index = 0
  //   }
  //   arr = this.inputText.split('/')
  //   arr[index] = this.getRes(obj.prop, obj.val)
  //   this.inputText = arr.join('/')
  //   setTimeout(() => {
  //     const approveTip = this.$refs.noAssigneeRefs?.showApprovelTip
  //       ? '?' + this.$refs.noAssigneeRefs?.showApprovelTip
  //       : ''
  //     const assignee = `\$\{${fixElemnet}(execution,"${
  //       this.inputText + approveTip
  //     }")\}`
  //     this.noCountersignFun(assignee)
  //   }, 500)
  // },
  // publicClass(assignee) {
  //   this._removeAttr('activiti:assignee') // 删除另一个属性
  //   this._addAttr('activiti:candidateUsers', assignee)
  // },
  // // 非会签组织岗位(系统职务)--保存到xml中
  // dealAssigneeEl_no(obj) {
  //   this.publicSaveFun(obj)
  // },
  // // 组织结构树指定部门指定人  (弃用)
  // appointFun_no(e) {
  //   const param = `\$\{sysUserProcessApproverSelector.queryApprover(execution,"${e.id}")\}`
  //   this.noCountersignFun(param)
  // },
  // // 非会签组织人员结构树存入XML
  // countersignaturesInput_no(obj) {
  //   // 当类型为组织的话是不能够进行勾选的
  //   setTimeout(() => {
  //     if (!obj.val && !obj.flag) return
  //     let index = 0
  //     let arr = []
  //     if (obj.num !== undefined) {
  //       // index = this.getTempNum(obj.num)
  //       index = obj.index
  //     } else {
  //       index = 0
  //     }
  //     arr = this.inputText.split('/')
  //     const result = obj.val
  //       .map((item) => {
  //         return item.split('_')[1]
  //       })
  //       .join(',')
  //     arr[index] = this.getRes(obj.prop, result)
  //     this.inputText = arr.join('/')
  //     setTimeout(() => {
  //       const approveTip = this.$refs.noAssigneeRefs?.showApprovelTip
  //         ? '?' + this.$refs.noAssigneeRefs?.showApprovelTip
  //         : ''
  //       const assignee = `\$\{${fixElemnet}(execution,"${
  //         this.inputText + approveTip
  //       }")\}`

  //       // 删除另一个属性
  //       this.publicClass(assignee)
  //     }, 500)
  //   }, 40)
  // },
  // //  非会签 -- 组织结构树选择存入xml
  // countersignatureOrgsInput_no(obj) {
  //   setTimeout(() => {
  //     if (!obj.val && !obj.flag) return
  //     let index = 0
  //     let arr = []
  //     if (obj.num !== undefined) {
  //       index = obj.index
  //     } else {
  //       index = 0
  //     }
  //     arr = this.inputText.split('/')
  //     const result = obj.val
  //       .map((item) => {
  //         return item.split('_')[1]
  //       })
  //       .join(',')
  //     arr[index] = this.getRes(obj.prop, result, obj.code)
  //     this.inputText = arr.join('/')
  //     setTimeout(() => {
  //       const approveTip = this.$refs.noAssigneeRefs?.showApprovelTip
  //         ? '?' + this.$refs.noAssigneeRefs?.showApprovelTip
  //         : ''
  //       const assignee = `\$\{${fixElemnet}(execution,"${
  //         this.inputText + approveTip
  //       }")\}`
  //       this.publicClass(assignee)
  //     }, 500)
  //   }, 40)
  // },
  // dealAssigneeElChild_no(obj) {
  //   this.countersignatureOrgsInput_no(obj, obj.code)
  // },
  // // 系统角色和项目角色
  // dealRoles(obj) {
  //   this.publicSaveFun(obj)
  // },
  // // 处理非会签的项目职责保存到xml
  // projectDutyFun_no(obj) {
  //   if (!obj.flag && !obj.val.xm && !obj.val.ry) return
  //   let projectOrgDuty_no = ''
  //   let projectDuty_no = ''
  //   let index = 0
  //   let arr = []
  //   if (obj.num !== undefined) {
  //     // index = this.getTempNum(obj.num)
  //     index = obj.index
  //     if (!obj.flag) {
  //       // 操作时
  //       projectOrgDuty_no =
  //         this.$refs['noAssigneeRefs'].$refs['template' + obj.num][0].modelObj[
  //           `projectOrgDuty_no${obj.num}`
  //         ] || ''
  //       projectDuty_no =
  //         this.$refs['noAssigneeRefs'].$refs['template' + obj.num][0].modelObj[
  //           `projectDuty_no${obj.num}`
  //         ] || ''
  //     } else {
  //       // 点击加号时
  //       projectOrgDuty_no = obj.val.xm
  //       projectDuty_no = obj.val.ry
  //     }
  //   } else {
  //     index = 0
  //     projectOrgDuty_no = obj.val.xm || ''
  //     projectDuty_no = obj.val.ry || ''
  //   }
  //   arr = this.inputText.split('/')
  //   arr[index] = this.getProjectRes(obj.prop, projectOrgDuty_no, projectDuty_no)
  //   this.inputText = arr.join('/')
  //   setTimeout(() => {
  //     const approveTip = this.$refs.noAssigneeRefs?.showApprovelTip
  //       ? '?' + this.$refs.noAssigneeRefs?.showApprovelTip
  //       : ''
  //     const assignee = `\$\{${fixElemnet}(execution,"${
  //       this.inputText + approveTip
  //     }")\}`
  //     this.noCountersignFun(assignee)
  //   }, 500)
  // },
  // // 存储项目职责
  // getProjectRes(prop, val1, val2) {
  //   return prop + ':' + val1 + '|' + val2
  // },
  // // 保存项目组织结构树到xml
  // countersignatureProjectOrgsInput_no(obj) {
  //   setTimeout(() => {
  //     if (!obj.val) return
  //     let index = 0
  //     let arr = []
  //     if (obj.num !== undefined) {
  //       index = obj.index
  //     } else {
  //       index = 0
  //     }
  //     arr = this.inputText.split('/')
  //     arr[index] = this.getRes(obj.prop, obj.val)
  //     this.inputText = arr.join('/')
  //     setTimeout(() => {
  //       const approveTip = this.$refs.noAssigneeRefs?.showApprovelTip
  //         ? '?' + this.$refs.noAssigneeRefs?.showApprovelTip
  //         : ''
  //       const assignee = `\$\{${fixElemnet}(execution,"${
  //         this.inputText + approveTip
  //       }")\}`
  //       this.publicClass(assignee)
  //     }, 500)
  //   }, 40)
  // },

  // // 非会签自定义表达式存入xml
  // selectUserExpressionFun_no(e) {
  //   if (e && !/((\#|\$)\{(.+?)\})/.test(e)) {
  //     this.$message('请按照提示输入表达式')
  //     return
  //   }
  //   if (this.inputText) {
  //     const arr = this.inputText.split('/')
  //     arr[0] = this.getRes('zdy', e)
  //     this.inputText = arr.join('/')
  //   } else {
  //     this.inputText = this.getRes('zdy', e)
  //   }
  //   // 存储
  //   this.noCountersignFun(e)
  // },
  // // 正则过滤
  // regularFilter(el) {
  //   // 获取括号里面的内容
  //   const back1 = el.match(/\(([^)]+)\)/)[0]
  //   // 获取双引号的内容
  //   return back1.match(/"(.*?)"/)
  //   // 自定义表达式需要组合时候的需求
  //   // const back1 = el.match(/\((\S*)\"\)\}/)[1]
  //   // return back1.match(/\"(\S*)/)
  // },
  // // 给inputText赋初始值
  // initInputText(el) {
  //   if (!el) return
  //   // 获取双引号的内容--后来增加了审批提示
  //   this.inputText = this.regularFilter(el)[1].split('?')[0]
  //   this.resOrinText = this.regularFilter(el)[1]
  //   console.log('原始的input', this.inputText)
  // },
  // // 非会签的回选处理*#*#*
  // noCountersignReturnSelect(assigneeEl) {
  //   if (!assigneeEl) {
  //     // 自定义表达式需要清空
  //     this.$refs.noAssigneeRefs?.clearAll()
  //     return
  //   }
  //   let el = null
  //   // 兼容旧的，但是以后新加的全部都是新的. true说明是新的
  //   const judgeOld = assigneeEl.includes(fixElemnet)
  //   const regex = /((\#|\$)\{(.+?)\})/g // 拿到#|${}
  //   regex.test(assigneeEl)
  //   el = RegExp.$3
  //   // }
  //   // 自定义和原来的回选走在儿
  //   if (!el.includes('queryApprover') || !judgeOld) {
  //     this.inputText = ''
  //     this.resOrinText = ''
  //     this.$refs.noAssigneeRefs?.clearVar()
  //     this.dealOldClass(el, assigneeEl)
  //     return
  //   }
  //   // 初始化inputText--回显存入
  //   this.inputText = ''
  //   this.initInputText(el)
  //   // 渲染输入框组合--回显template
  //   this.$refs?.noAssigneeRefs?.renderTemplate(this.inputText)
  //   // 只要第一个，其它的在template反选的时候已经回显了
  //   const arr = this.inputText.split('/')
  //   const resCode = arr[0].split(':')[0]
  //   this.dealDisplay(el, resCode, assigneeEl)
  // },
  // ok
  // dealOldClass(el, assigneeEl) {
  //   if (el && el.indexOf(this.noJavaClassOptions[0]) !== -1) {
  //     // 组织岗位回选
  //     this.dealAssigneeEl_noReturnSelect(el)
  //   } else if (el && el.indexOf(this.noJavaClassOptions[1]) !== -1) {
  //     // 项目职责回选
  //     this.projectDutyFun_noReturnSelect(el)
  //   } else if (el && el.indexOf(this.noJavaClassOptions[2]) !== -1) {
  //     // 指定部门指定人回选
  //     this.assigneeElReturnSelect_no(assigneeEl)
  //   } else if (el && el.indexOf(this.noJavaClassOptions[3]) !== -1) {
  //     // 处理组织回选
  //     this.assigneeOrgElReturnSelect_no(assigneeEl)
  //   } else if (el && el.indexOf(this.noJavaClassOptions[4]) !== -1) {
  //     // 处理项目组织回选
  //     this.assigneeProjectOrgElReturnSelect_no(assigneeEl)
  //   } else {
  //     // 自定义表达式的回选  目前先这样 也一定的风险
  //     this.noReturSelectUserExpression(assigneeEl)
  //   }
  // },
  // // 原来输入框处理最初的回选 --- 没有改原来输入框的渲染--新的
  // dealDisplay(el, code, assigneeEl) {
  //   this.expressionType_no = code
  //   switch (code) {
  //     case 'xmgw':
  //       this.$refs.noAssigneeRefs?.projectWorkShow(this.inputText)
  //       break
  //     case 'xtzw':
  //       this.$refs.noAssigneeRefs?.dealZzgwShow(this.inputText)
  //       break
  //     case 'zzjgs':
  //       this.$refs.noAssigneeRefs?.dealOrgTreeShow(this.inputText)
  //       break
  //     case 'zzryjgs':
  //       this.$refs.noAssigneeRefs?.dealOrgPersonTreeShow(this.inputText)
  //       break
  //     case 'xmzzjgs':
  //       this.$refs.noAssigneeRefs?.dealOrgConstructShow(this.inputText)
  //       break
  //     case 'xmzz':
  //       this.$refs.noAssigneeRefs?.dealProjectDutyShow(this.inputText)
  //       break
  //     case 'zdy':
  //       this.noReturSelectUserExpression(assigneeEl) // 自定义走原来的回显
  //       break
  //     case 'xmjs':
  //       this.$refs.noAssigneeRefs?.dealProjectRole(this.inputText)
  //       break
  //     case 'xtjs':
  //       this.$refs.noAssigneeRefs?.dealSystemRole(this.inputText)
  //       break
  //   }
  // },
  // // 组织岗位回选 --- 旧的
  // dealAssigneeEl_noReturnSelect(el) {
  //   this.expressionType_no = 'xtzw'
  //   const regex1 = /\((.+?)\)/g
  //   regex1.test(el)
  //   console.log(RegExp.$1)
  //   const expression = RegExp.$1
  //   if (!expression) return
  //   // 先利用逗号进行分割   "execution,"sjdw#jsdw","xmzj""
  //   const expressionArr = expression.split(',')
  //   // this.no_OrgDuty = expressionArr[1].replace(/\"/g, '')
  //   this.$refs.noAssigneeRefs.no_OrgDuty = expressionArr[1].replace(/\"/g, '')
  // },
  // // 指定部门指定人回选 现在修改为多选
  // assigneeElReturnSelect_no(el) {
  //   // 清空
  //   this.$refs.noAssigneeRefs?.clearClass()
  //   const regex1 = /\((.+?)\)/g
  //   regex1.test(el)
  //   const countersignaturesStr = RegExp.$1.replace(/\"/g, '')
  //   this.expressionType_no = 'zzryjgs'
  //   countersignaturesStr.split(',').map((item, index) => {
  //     if (index !== 0) {
  //       this.$refs.noAssigneeRefs.nocountersignature.push('user' + '_' + item)
  //     }
  //   })
  // },
  // // 指定组织结构树回选 -- 旧的
  // assigneeOrgElReturnSelect_no(el) {
  //   // 清空
  //   this.$refs.noAssigneeRefs?.clearClass()
  //   const regex1 = /\((.+?)\)/g
  //   regex1.test(el)
  //   const countersignaturesStr = RegExp.$1.replace(/\"/g, '')
  //   this.expressionType_no = 'zzjgs'
  //   countersignaturesStr.split(',').map((item, index) => {
  //     if (index !== 0) {
  //       this.$refs.noAssigneeRefs.nocountersignatureOrg.push('org' + '_' + item)
  //     }
  //   })
  // },
  // // 处理项目组织单位的回选
  // assigneeProjectOrgElReturnSelect_no(el) {
  //   // 清空
  //   this.$refs.noAssigneeRefs?.clearClass()
  //   const regex1 = /\((.+?)\)/g
  //   regex1.test(el)
  //   const countersignaturesStr = RegExp.$1.replace(/\"/g, '')
  //   this.expressionType_no = 'xmzzjgs'
  //   countersignaturesStr.split(',').map((item, index) => {
  //     if (index !== 0) {
  //       this.$refs.noAssigneeRefs.nocountersignatureProjectOrg.push(
  //         Number(item)
  //       )
  //     }
  //   })
  // },
  // // 项目职责
  // projectDutyFun_noReturnSelect(el) {
  //   this.expressionType_no = 'xmzz'
  //   const regex1 = /\((.+?)\)/g
  //   regex1.test(el)
  //   console.log(RegExp.$1)
  //   const expression = RegExp.$1
  //   if (!expression) return
  //   // 先利用逗号进行分割   "execution,"sjdw#jsdw","xmzj""
  //   const expressionArr = expression.split(',')
  //   this.$refs.noAssigneeRefs.projectOrgDuty_no = expressionArr[1].replace(
  //     /\"/g,
  //     ''
  //   )
  //   this.$refs.noAssigneeRefs.projectDuty_no = expressionArr[2].replace(
  //     /\"/g,
  //     ''
  //   )
  // },
  // // 自定义表达式回选
  // noReturSelectUserExpression(assigneeEl) {
  //   this.expressionType_no = 'zdy'
  //   // const str = this.judgeExpression(assigneeEl) // 存在说明是组合，并且组合里面有自定义--不会组合
  //   // if (str) {
  //   // this.selectUserExpression_no = str.split('/')[0].split(':')[1]
  //   // } else {
  //   this.$refs.noAssigneeRefs.selectUserExpression_no = assigneeEl
  //   this.inputText = this.getRes('zdy', assigneeEl) // 如果str存在时，这个在最初的回选时就已经存入了
  //   // }
  // },
  // // getTree
  // getTree() {
  //   getOrgDutyTreeData({}).then((res) => {
  //     this.treeData = res.result
  //     let counter = 0
  //     this.treeList = this.treeListUtil(
  //       res.result.map((item) => {
  //         let typeParentID = ''
  //         // type为expression的  parentId 在 type为expression的数据中找   其余的parentId均在org中找
  //         if (item.parentId) {
  //           if (item.type !== 'expression') {
  //             typeParentID = 'org' + '_' + item.parentId
  //           } else {
  //             typeParentID = 'expression' + '_' + item.parentId
  //           }
  //         }

  //         /**
  //          * 如果 type==='org'   expression = ``
  //          */
  //         let expression = ''
  //         if (item.type === 'org') {
  //           expression = `\$\{processAssigneeServiceImpl.querySystemOrgByDuty(execution,"${item.id}","")\}`
  //         } else if (item.type === 'duty') {
  //           expression = `\$\{processAssigneeServiceImpl.querySystemOrgByDuty(execution,"${item.parentId}","${item.entity.duty}")\}`
  //         } else if (item.type === 'expression') {
  //           expression = item.entity ? item.entity.expression : ''
  //           // 存在expression为空  此时 expression为树的节点id  不能为空
  //           if (!expression) {
  //             expression = `NULL_${counter++}}`
  //           }
  //         }
  //         // 字典表的处理
  //         let name = item.name
  //         const find = this.dictMap['user_org_duty'].find(
  //           (inner) => inner.code === item.name
  //         )
  //         if (find) {
  //           name = find.name
  //         }
  //         return {
  //           ...item,
  //           typeId: item.type + '_' + item.id,
  //           name,
  //           typeParentID,
  //           expression
  //         }
  //       }),
  //       ''
  //     )
  //   })
  // },

  // // 树形表格的处理
  // countersignaturesInput(val) {
  //   // 当类型为组织的话是不能够进行勾选的
  //   setTimeout(() => {
  //     this.dealAssigneeEl(this.countersignatures)
  //   }, 40)
  // },
  // countersignaturesSelect(val) {
  //   if (val.type === 'org') {
  //     setTimeout(() => {
  //       this.countersignatures = this.countersignatures.filter((item) => {
  //         return item !== val.typeId
  //       })
  //     }, 20)
  //   }
  // },
  // countersignatureOrgsInput(val) {
  //   // 当类型为组织的话是不能够进行勾选的
  //   setTimeout(() => {
  //     this.dealAssigneeOrgEl(this.countersignatureOrgs)
  //   }, 40)
  // },
  // // 组织人员结构树处理会签表达式
  // dealAssigneeEl(countersignatures) {
  //   // 项目组织人员处理里面的自定义属性进行清空处理 自定义属性是不能够使用的
  //   // this._clearProjectOrgAttrs()
  //   // 处理会签表达式  将typeId转换为id
  //   if (countersignatures && countersignatures.length > 0) {
  //     const result = countersignatures
  //       .map((item) => {
  //         return item.split('_')[1]
  //       })
  //       .join(',')
  //     this.assigneeEl = `\$\{sysUserProcessApproversSelector.queryApprovers(execution,"${result}") \}`
  //   } else {
  //     this.assigneeEl = null
  //   }
  // },
  // // 处理会签项目组织选择
  // countersignatureProjectOrgsInput(val) {
  //   setTimeout(() => {
  //     const result = val
  //     this.assigneeEl = `\$\{projectOrgProcessApproversSelector.queryApprovers(execution,"${result}") \}`
  //   }, 40)
  // },

  // // 组织结构树处理会签表达式
  // dealAssigneeOrgEl(countersignatures) {
  //   if (countersignatures && countersignatures.length > 0) {
  //     const result = countersignatures
  //       .map((item) => {
  //         return item.split('_')[1]
  //       })
  //       .join(',')
  //     this.assigneeEl = `\$\{sysOrgProcessApproversSelector.queryApprovers(execution,"${result}") \}`
  //   } else {
  //     this.assigneeEl = null
  //   }
  // },
  // // 会签自定义表达式
  // selectUserExpressionFun(e) {
  //   if (e && !/((\#|\$)\{(.+?)\})/.test(e)) {
  //     this.$message('请按照提示输入表达式')
  //     return
  //   }
  //   this.assigneeEl = e
  // },

  // // 项目组织结构树

  // // 表达式回选  orgTreeReturnSelect
  // assigneeElReturnSelect(assigneeEl) {
  //   const regex = /((\#|\$)\{(.+?)\})/g // 拿到#|${}
  //   regex.test(assigneeEl)
  //   const el = RegExp.$3
  //   // 如果表达式中有sysUserProcessApproversSelector.queryApprovers 这个代表是组织结构人员树的
  //   if (
  //     el &&
  //     el.indexOf('sysUserProcessApproversSelector.queryApprovers(') !== -1
  //   ) {
  //     this.orgTreeReturnSelect(el)
  //   } else if (
  //     el &&
  //     el.indexOf('sysOrgProcessApproversSelector.queryApprovers(') !== -1
  //   ) {
  //     this.orgTreeOrgReturnSelect(el)
  //   } else if (
  //     el &&
  //     el.indexOf('projectOrgProcessApproversSelector.queryApprovers(') !== -1
  //   ) {
  //     this.orgTreeProjectOrgReturnSelect(el)
  //   } else if (
  //     el &&
  //     el.indexOf('projectProcessApproversSelector.queryApprovers(') !== -1
  //   ) {
  //     this.expressionType = 'xmzz'
  //     this.projectUserReturnSelect(el)
  //   } else {
  //     // 自定义
  //     this.expressionType = 'zdy'
  //     this.selectUserExpression = assigneeEl
  //   }
  // },
  // // 组织结构人员回选  人员
  // orgTreeReturnSelect(el) {
  //   const regex1 = /\((.+?)\)/g
  //   regex1.test(el)
  //   const countersignaturesStr = RegExp.$1.replace(/\"/g, '')

  //   this.expressionType = 'zzryjgs'
  //   // if (!countersignaturesStr) {
  //   //   this.countersignatures = []
  //   // } else {
  //   // 参数分割后添加上type execution这个参数是肯定存在的 第一个参数的
  //   countersignaturesStr.split(',').map((item, index) => {
  //     if (index !== 0) {
  //       this.countersignatures.push('user' + '_' + item)
  //     }
  //   })
  //   // }
  // },
  // // 组织结构回选  组织
  // orgTreeOrgReturnSelect(el) {
  //   const regex1 = /\((.+?)\)/g
  //   regex1.test(el)
  //   const countersignaturesStr = RegExp.$1.replace(/\"/g, '')
  //   this.expressionType = 'zzjgs'
  //   // 参数分割后添加上type execution这个参数是肯定存在的 第一个参数的
  //   countersignaturesStr.split(',').map((item, index) => {
  //     if (index !== 0) {
  //       this.countersignatureOrgs.push('org' + '_' + item)
  //     }
  //   })
  // },
  // // 项目组织结构回选 项目组织
  // orgTreeProjectOrgReturnSelect(el) {
  //   const regex1 = /\((.+?)\)/g
  //   regex1.test(el)
  //   const countersignaturesStr = RegExp.$1.replace(/\"/g, '')
  //   this.expressionType = 'xmzzjgs'
  //   // 参数分割后添加上type execution这个参数是肯定存在的 第一个参数的
  //   countersignaturesStr.split(',').map((item, index) => {
  //     if (index !== 0) {
  //       this.countersignatureProjectOrg.push(item)
  //     }
  //   })
  // },
  // // 项目人员回选
  // projectUserReturnSelect(el) {
  //   const regex1 = /\((.+?)\)/g
  //   regex1.test(el)
  //   console.log(RegExp.$1)
  //   const expression = RegExp.$1
  //   if (!expression) return
  //   // 先利用逗号进行分割   "execution,"sjdw#jsdw","xmzj""
  //   const expressionArr = expression.split(',')
  //   // 拿到第二项 代表的是 projectOrgDutys
  //   // 拿到第三项 代表的是 projectDutys
  //   // 先清除掉外层的 ""  再利用分割符#切割
  //   const projectOrgDutys = expressionArr[1]
  //     ? expressionArr[1].replace(/\"/g, '').split('#')
  //     : []
  //   const projectDutys = expressionArr[2]
  //     ? expressionArr[2].replace(/\"/g, '').split('#')
  //     : []
  //   // 当为空字符串的时候置为null
  //   this.projectOrgDutys = projectOrgDutys[0] ? projectOrgDutys : null
  //   this.projectDutys = projectDutys[0] ? projectDutys : null
  // },
  // //  添加项目组织职责
  // _addprojectOrgDutys() {
  //   this.dealProjectOrgExpression()
  // },
  // // 添加项目人员职责
  // _addprojectDutys() {
  //   this.dealProjectOrgExpression()
  // },
  // _clearProjectOrgAttrs() {
  //   this.removeAttrs(['projectOrgDutys', 'projectDutys'])
  // },
  // // 处理项目职责人员表达式
  // dealProjectOrgExpression() {
  //   const projectOrgDutysStr = this.projectOrgDutys.join('#')
  //   const projectDutysStr = this.projectDutys.join('#')
  //   this.assigneeEl = `\$\{projectProcessApproversSelector.queryApprovers(execution,"${projectOrgDutysStr}","${projectDutysStr}")\}`
  // }
}
