import { h } from "vue"

/*
 * @Description
 * @Autor 朱俊
 * @Date 2020-04-18 21:56:31
 * @LastEditors 朱俊
 * @LastEditTime 2020-11-25 11:32:25
 */
function deepCloneArray(arr: any) {
    const arrStr = JSON.stringify({
      arr
    })
    arr = JSON.parse(arrStr).arr
    return arr
  }
  
  class TreeTableSearch {
    data = [] as Array<any>
    searchData = [] as Array<any>
    key = ''
    filterNodes = [] as Array<any>
    parentNodes = [] as Array<any>
    childrenNodes = [] as Array<any>
    color = 'red'
    filterAttrs = ['name', 'code']
    constructor(options: any) {
      if (options.color) {
        this.color = options.color
      }
      if (options.filterAttrs) {
        this.filterAttrs = options.filterAttrs
      }
    }
    // 工具处理变化后的 内容的提取
    getTextContent(htmlStr: string) {
      const ele = document.createElement('div')
      ele.innerHTML = htmlStr
      return ele.innerText
    }
  
    // 过滤出关键节点
    filter(data: Array<any>, key: any) {
      const filterNodes = data.filter((item) => {
        let flag = false
        for (let index = 0; index < this.filterAttrs.length; index++) {
          const attr = this.filterAttrs[index]
          if (item[attr] && item[attr].indexOf(key) !== -1) {
            flag = true
            break
          }
        }
        return flag
      })
      return filterNodes
    }
    // 给关键节点添加样式
    light(filterNodes: any, key: any) {
      filterNodes = filterNodes.map((node: any) => {
        this.filterAttrs.forEach((attr) => {
          if (node[attr] && node[attr].indexOf(key) !== -1) {
            // 如果存在多个关键字失效
            // const keyHtml = `<span style='color:${this.color}'>${key}</span>`
            // node[attr] = arr[0] + keyHtml + arr[1]
            // node[attr] = node[attr].replaceAll(this.key, `<span style='color:${this.color}'>${key}</span>`)
            // replaceAll 针对旧版本的chrome并不支持
            const reg = new RegExp(key, 'g')
            const content = node[attr].replace(
              reg,
              `<span style='color:${this.color}'>${key}</span>`
            )
            node[attr] = h('div', { innerHTML: content });
          }
        })
        return node
      })
      return filterNodes
    }
    // 找父节点
    findParentNodes(data: Array<any>, filterNodes: any) {
      // 构建孩子节点id 与父节点映射
      const parentNodes = [] as Array<any>      
      const map = {} as any
      data.forEach((node) => {
        const find = data.find((item) => item.id === node.parentId)
        if (find) {
          map[node.id] = find
        }
      })
  
      filterNodes.forEach((filterNode: any) => {
        // 利用循环的方式代替递归
        let parentNode = map[filterNode.id]
        // 父节点的状态为展开
        if (parentNode) {
          // parentNode._expanded = true // 对于老组件树的展开的处理 直接这样的赋值会导致筛选后不能进行关闭
          parentNode = { ...parentNode, _expanded: true }
          // parentNode.expanded = true // 新树  这个目前是传入不进去的 没有作用的
          parentNodes.push(parentNode)
        }
  
        while (parentNode) {
          parentNode = map[parentNode.id]
          // 父节点的状态为展开
          if (parentNode) {
            // parentNode._expanded = true
            parentNode = { ...parentNode, _expanded: true }
            // parentNode.expanded = true // 新树
            parentNodes.push(parentNode)
          }
        }
      })
      return parentNodes
    }
    // 找孩子节点
    findChildrenNodes(data: Array<any>, filterNodes: any) {
      let childrenNodes = [] as Array<any>   
      filterNodes.forEach((filterNode: any) => {
        let children = data.filter((item) => item.parentId === filterNode.id)
        childrenNodes = childrenNodes.concat(children)
        while (children.length > 0) {
          children.forEach((childrenNode) => {
            children = data.filter((inner) => inner.parentId === childrenNode.id)
            childrenNodes = childrenNodes.concat(children)
          })
        }
      })
      return childrenNodes
    }
  
    // 节点合并
    mergeNodes() {
      const data = this.parentNodes
        .concat(this.filterNodes)
        .concat(this.childrenNodes)
      const ids = Array.from(new Set(data.map((item: any) => item.id)))
      const searchData = [] as Array<any>
      ids.forEach((id) => {
        const find = data.find((item: any) => item.id === id)
        searchData.push(find)
      })
      return searchData
    }
    // 主搜索函数
    search(data: Array<any>, key: any) {
      data = deepCloneArray(data)
      if (key) {
        key = key.trim()
      }
      if (!key || key === '') {
        return {
          searchData: data,
          parentNodes: [],
          childrenNodes: []
        }
      }
  
      this.data = data
      this.key = key
  
      // 先找到关键节点
      this.filterNodes = this.filter(data, key)
      // 给关键节点添加样式
      this.filterNodes = this.light(this.filterNodes, key)
      // 向上找父节点
      this.parentNodes = this.findParentNodes(data, this.filterNodes)
      // 向下找孩子节点
      this.childrenNodes = this.findChildrenNodes(data, this.filterNodes)
      // 合并节点 并去重
      this.searchData = this.mergeNodes()
      return {
        searchData: this.searchData,
        parentNodes: this.parentNodes,
        childrenNodes: this.childrenNodes
      }
    }
  }
  
  export default TreeTableSearch
  