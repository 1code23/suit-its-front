import { leftShift } from "mathjs"

class OperateViewCore {
  bpmnModeler: any
  funs: any
  queue: any
  done: boolean
  newId: any
  currentId: any
  doneCallBack: any

  constructor(bpmnModeler) {
    this.bpmnModeler = bpmnModeler
    this.funs = []
    this.queue = [] // 触发缓冲队列
    this.done = true // 执行完成标识
    this.newId = null // 鼠标点击的点
    this.currentId = null // 当前执行保存信息的点
    this.doneCallBack = null // trigger完成回调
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
  XML2String(xmlObject) {
    // for IE
    if ((window as any).ActiveXObject) {
      return xmlObject.xml
    } else {
      // for other browsers
      return new XMLSerializer().serializeToString(xmlObject)
    }
  }
  async getAllXML() {
    const XML = await this.bpmnModeler.saveXML({ format: true })
    if (XML && XML.xml) {
      return XML.xml
    } else {
      return ''
    }
  }
  setEleId(id) {
    this.newId = id
    if (this.done) {
      // 当前状态无信息正在保存
      this.currentId = id
    }
  }

  // 中间件
  use(fun) {
    this.funs.push(fun)
  }
  async core() {
    const id = this.currentId
    // 拿到当前的xmlstr
    let xmlstr = await this.getAllXML()
    // 将xmlstr转换为xml
    const xml = this.createXml(xmlstr)
    const currentEle = xml.getElementById(id)
    if (!currentEle) return
    this.funs.forEach((fun) => {
      fun({
        xml,
        currentEle,
        id
      })
    })
    this.funs = [] // funs 执行完成立即置为空
    // 将得到的xml转换为 xmlstr
    xmlstr = this.XML2String(xml)
    console.log("xmlstr: ", xmlstr)
    // 再将xml文档导入图中 与页面进行同步
    await this.bpmnModeler.importXML(xmlstr)
  }
  /**
   * 需要设置一个缓冲的队列
   */
  async triggerList() {
    await this.core()
    this.queue = this.queue.slice(1)
    if (this.queue.length !== 0) {
      await this.triggerList()
    } else {
      this.complete()
    }
  }
  // 当执行完成
  complete() {
    this.done = true
    this.currentId = this.newId // 将新点置为当前点
    this.doneCallBack && this.doneCallBack()
    this.doneCallBack = null
  }
  // 当操作完成的监听
  completeListener(cb) {
    cb && (this.doneCallBack = cb)
  }
  // 触发器
  async trigger() {
    this.queue.push({})
    if (this.done) {
      this.done = false
      await this.triggerList()
    }
  }
}

export default OperateViewCore
