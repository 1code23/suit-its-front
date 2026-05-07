// import { toSingleQuotes } from './regExpUtils'

class OperateTools {
  // 判断数据类型是否为数组
  isArray(o: any) {
    return (
      o &&
      typeof o === 'object' &&
      typeof o.length === 'number' &&
      typeof o.splice === 'function' &&
      // 判断length属性是否是可枚举的 对于数组 将得到false
      !Object.prototype.propertyIsEnumerable.call(o, 'length')
    )
  }

  XML2String(xmlObject) {
    // for IE
    if ((window as any).ActiveXObject) {
      return xmlObject.xml
    } else {
      // for other browsers
      return new XMLSerializer().serializeToString(xmlObject)
    }
  }

  // 添加属性
  addAttr({ currentEle, attrname, attrvalue }) {
    currentEle.setAttribute(attrname, attrvalue)
  }

  // 属性移除操作
  removeAttr({ currentEle, attrname }) {
    currentEle.removeAttribute(attrname)
  }
  // 属性批量移除
  removeAttrs({ currentEle, attrnames }) {
    attrnames.forEach((item) => {
      currentEle.removeAttribute(item)
    })
  }
  // 内容清空
  clearContent({ currentEle }) {
    currentEle.innerHTML = ''
  }
  // 添加serviceTask的表达式
  addSeviceTask({ currentEle, type, el }) {
    this.addAttr({
      currentEle,
      attrname: `acitivi${type}`,
      attrvalue: el
    })
  }

  // 添加监听器
  addListener({ xml, listenters, currentEle }) {
    if (!currentEle) return xml
    const start = `<extensionElements>`
    const end = `</extensionElements>`
    let body = '' as any
    let result = ''
    // 两个监听器数组要合并成一个保存的
    // if (listenters.length === 0) return

    listenters.forEach((item) => {
      if (!item.expression) {
        item.expression = ''
      }
      // 将双引号处理成单引号
      // item.expression = toSingleQuotes(item.expression)
      body += `
             <activiti:${item.listenerType} ${item.type}="${item.expression}" event="${item.event}" />
     `
    })
    result = start + body + end
    const exEle = currentEle.getElementsByTagName('extensionElements')
    // if (exEle && exEle[0]) {
    //   // 这种方式会直接导致问题的  对于修改目前保存不了  因此不走这个分支
    //   // 代码注释掉，导致修改不了监听器。暂时未找到问题，先放开了
    //   // 当前存在监听器
    //   exEle[0].innerHTML = body
    // } else {
    // 当前不存在监听器
    if (exEle && exEle[0]) exEle[0].remove()
    currentEle.setAttribute('activiti:exclusive', true)
    currentEle.innerHTML = result + currentEle.innerHTML
    // }

    console.log("监听中的currentEle：", currentEle)
  }

  createXml(xmlStr) {
    let xmlDoc = null as any;
      if (window.DOMParser) {
        // 非IE浏览器
        xmlDoc = (new DOMParser()).parseFromString(xmlStr, "text/xml");
      } else {
        // IE浏览器
        xmlDoc = new (window as any).ActiveXObject("Microsoft.XMLDOM");
        // 或者：xmlDoc = new ActiveXObject("MSXML2.DOMDocument");
        xmlDoc.async = "false"; // 不启用异步，保证加载文件成功之前不会进行下面操作
        xmlDoc.loadXML(xmlStr);
      }
      return xmlDoc;
  }

  // 线的条件的添加
  addFlowCondition({ currentEle, val }) {
    if (currentEle) {
      // 当val为空时 需要不需要将标签移除
      currentEle.innerHTML = `
          <conditionExpression xsi:type="tFormalExpression"><![CDATA[${val}]]></conditionExpression>
      `
    }
  }

  // 添加属性元素  支持两层元素的插入
  /*
   curAttrs [{name:'attr1',value:'value1'}]
   Tag testTag
   tagAttrs [{name:'attr11',value:'value11'}]
   sonTag testSonTag
   sonTagAttrs []
   html 'htmltest'
  */

  addAttrsAndEles({
    xml,
    currentEle,
    curAttrs,
    Tag,
    tagAttrs,
    sonTag,
    sonTagAttrs,
    html
  }) {
    const noActiviti = ['isSequential']
    // 处理属性方法
    const dealAttrs = (attrs, ele) => {
      if (!attrs) return
      if (!this.isArray(attrs)) {
        attrs = [attrs]
      }
      if (attrs.length !== 0) {
        let attrname = null as any
        attrs.forEach((item, index) => {
          attrname = `activiti:${item.name}`
          if (noActiviti && noActiviti.indexOf(item.name) !== -1) {
            attrname = item.name
          }
          ele.setAttribute(attrname, item.value)
        })
      }
    }
    // 当前元素是否存在标签名为tagName的标签
    const isExistTag = (currentEle, tagName) => {
      const tagEles = currentEle.getElementsByTagName(tagName)
      if (tagEles && tagEles[0]) {
        return true
      } else {
        return false
      }
    }
    const addNode = (node, sonNode, sonNodeName?: any) => {
      if (isExistTag(node, sonNodeName)) {
        // 先移除
        node.removeChild(node.getElementsByTagName(sonNodeName)[0])
      }
      // 插入
      node.appendChild(sonNode)
    }
    // 处理当前的元素属性
    dealAttrs(curAttrs, currentEle)
    // 处理插入的标签
    /**
     * 如果当前元素没有这个标签的话 需要进行生成后  append
     * 如果当前元素在有这个标签的话 在原有的标签上进行操作
     */
    let tagEle = xml.createElement(Tag) // 这里出现的问题是 document.createElement 会将大写转换为小写
    const flag = isExistTag(currentEle, Tag)
    if (flag) {
      tagEle = currentEle.getElementsByTagName(Tag)[0]
    }
    // 处理属性
    dealAttrs(tagAttrs, tagEle)
    // 孩子节点
    if (sonTag) {
      let sonTagEle = xml.createElement(sonTag)
      const flag1 = isExistTag(tagEle, sonTag)
      if (flag1) {
        sonTagEle = tagEle.getElementsByTagName(sonTag)[0]
      }
      // 处理属性
      dealAttrs(sonTagAttrs, sonTagEle)
      // 插入html片断
      // sonTagEle.innerHTML += html

      if (html) {
        sonTagEle.innerHTML = html
      } else {
        sonTagEle.innerHTML = ''
      }
      addNode(tagEle, sonTagEle)
    }
    // 当前元素插入
    // addNode(currentEle, tagEle)

    /** 获取到的innerHTML带有xmlns属性，所以暂时先换成appendChild() */
    // currentEle.innerHTML = ''
    // if(currentEle.innerHTML === '') {
    //   currentEle.innerHTML = this.XML2String(tagEle)
    // } else {
    //   currentEle.innerHTML += this.XML2String(tagEle)
    // }
    currentEle.appendChild(tagEle)
    console.log("最新的currentEle：", currentEle)
  }

  // 添加会签
  addCountersignature({
    xml,
    currentEle,
    curAttrs,
    tagAttrs,
    sonTagAttrs,
    html
  }) {
    const Tag = 'multiInstanceLoopCharacteristics'
    const sonTag = 'completionCondition'
    this.addAttrsAndEles({
      xml,
      currentEle,
      curAttrs,
      Tag,
      tagAttrs,
      sonTag,
      sonTagAttrs,
      html
    })
  }

  // 会签处理函数
  dealCountersignature({
    xml,
    currentEle,
    curAttrs,
    tagAttrs,
    sonTagAttrs,
    html
  }) {
    const Tag = 'multiInstanceLoopCharacteristics'
    const sonTag = 'completionCondition'
    this.addAttrsAndEles({
      xml,
      currentEle,
      curAttrs,
      Tag,
      tagAttrs,
      sonTag,
      sonTagAttrs,
      html
    })
  }
}

export default new OperateTools()
