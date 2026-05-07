<template>
  <div class="tree-search">
    <!-- <template v-if="propsConfig.styleGroup === 1">
      <div class="top-search">
        <div class="title">{{ title }}</div>
        <el-select @change="changeSelect" v-model="selectValue" :placeholder="`请选择${title}`">
          <el-option v-for="(item, index) in selectList" :key="index" :label="item[propsConfig.selectLabel || 'label']" :value="propsConfig.selectValue ?item[propsConfig.selectValue] : item" />
        </el-select>
      </div>

      <div class="search-input">
        <input @input="changeInput" :value="modelValue" type="text" :placeholder="placeholder" />
        <svg @click="search" t="1732514094631" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4257" width="14" height="14"><path d="M757.372928 734.871552l260.227072 218.35776a0.512 0.512 0 0 1 0.063488 0.720896l-38.887424 46.343168a0.512 0.512 0 0 1-0.720896 0.063488L713.900032 778.704896c-75.71456 66.17088-174.798848 106.26048-283.246592 106.26048C192.809984 884.9664 0 692.13184 0 454.259712 0 216.38656 192.809984 23.552 430.65344 23.552s430.65344 192.83456 430.65344 430.706688c0 107.191296-39.15264 205.236224-103.933952 280.612864z m-326.719488 88.56576c203.866112 0 369.13152-165.286912 369.13152-369.178624 0-203.890688-165.265408-369.1776-369.13152-369.1776-203.866112 0-369.13152 165.286912-369.13152 369.1776 0 203.891712 165.265408 369.1776 369.13152 369.1776z" fill="#D9D9D9" p-id="4258"></path></svg>
      </div>
    </template>
    <template v-else-if="propsConfig.styleGroup === 2">
      <div class="search-content">
        <div class="search-input">
          <input @input="changeInput" :value="modelValue" type="text" :placeholder="placeholder" />
          <svg @click="search" t="1732514094631" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4257" width="14" height="14"><path d="M757.372928 734.871552l260.227072 218.35776a0.512 0.512 0 0 1 0.063488 0.720896l-38.887424 46.343168a0.512 0.512 0 0 1-0.720896 0.063488L713.900032 778.704896c-75.71456 66.17088-174.798848 106.26048-283.246592 106.26048C192.809984 884.9664 0 692.13184 0 454.259712 0 216.38656 192.809984 23.552 430.65344 23.552s430.65344 192.83456 430.65344 430.706688c0 107.191296-39.15264 205.236224-103.933952 280.612864z m-326.719488 88.56576c203.866112 0 369.13152-165.286912 369.13152-369.178624 0-203.890688-165.265408-369.1776-369.13152-369.1776-203.866112 0-369.13152 165.286912-369.13152 369.1776 0 203.891712 165.265408 369.1776 369.13152 369.1776z" fill="#D9D9D9" p-id="4258"></path></svg>
        </div>
        <div @click="emits('clickBtn')" v-if="btnText" class="search-btn">{{ btnText }}</div>
      </div>
    </template> -->

    <div ref="treeListRef" class="tree-list" :style="{height: `calc(100% - ${propsConfig.styleGroup === 1 ? '121' : propsConfig.styleGroup === 2 ? '15' : '0'}px)`}">
    <!-- <div ref="treeListRef" class="tree-list" :style="{height: `calc(100% - ${propsConfig.styleGroup === 1 ? '121' : propsConfig.styleGroup === 2 ? '55' : '0'}px)`}"> -->
      <div v-for="(item, index) in dataList" :key="index" class="tree-item level-1" :data="index">
        <div @click.stop="(!item[props.propsConfig.children || 'children'] || !item[props.propsConfig.children || 'children'].length) && nodeClick($event, item)" :id="`${index}-data`" :class="[item[props.propsConfig.children || 'children']?.length ? '' : 'cursor-pointer']" class="tree-item-content">
          <div class="icon">
            <svg @click.stop="!clickIds.has(String(index)) && changeUnfoldState($event, item, true)" :id="`${index}-svg1`" :class="[item[props.propsConfig.children || 'children']?.length ? '' : 'hidden']" t="1732598816938" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4268" width="22" height="22"><path d="M828.02 196.518C743.477 112.384 631.108 66.05 511.546 66.05c-119.558 0-231.954 46.333-316.5 130.467-84.578 84.162-131.17 196.112-131.17 315.195 0 119.112 46.592 231.028 131.135 315.189 84.548 84.133 196.946 130.467 316.507 130.467 119.56 0 231.96-46.334 316.474-130.467 84.611-84.19 131.198-196.14 131.169-315.222 0.03-119.086-46.529-231-131.141-315.162z m-92.63 347.167H543.525v191.863c0 17.683-14.326 31.975-31.98 31.975-17.646 0-31.973-14.292-31.973-31.975V543.685H287.711c-17.648 0-31.972-14.324-31.972-31.972 0-17.653 14.324-31.98 31.972-31.98h191.863v-191.86c0-17.649 14.326-31.975 31.973-31.975 17.654 0 31.98 14.326 31.98 31.974v191.861h191.862c17.682 0 31.973 14.327 31.973 31.98 0 17.648-14.291 31.972-31.973 31.972z m0 0" fill="#7f7f7f" p-id="4269"></path></svg>
            <svg :id="`${index}-svg2`" class="hidden" t="1732598843035" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5392" width="22" height="22"><path d="M511.3 63.9c-247.2 0-447.6 200.4-447.6 447.6s200.4 447.6 447.6 447.6 447.6-200.4 447.6-447.6S758.5 63.9 511.3 63.9z m244.2 488.3H267.2c-22.5 0-40.7-18.2-40.7-40.7s18.2-40.7 40.7-40.7h488.3c22.5 0 40.7 18.2 40.7 40.7s-18.2 40.7-40.7 40.7z" fill="#7f7f7f" p-id="5393"></path></svg>
          </div>
          <div class="title">{{ item[propsConfig.label || 'label'] }}</div>
          <div v-if="propsConfig.styleGroup === 1" class="num">（{{ item[propsConfig.children || 'children']?.length || 0 }}）</div>
          <!-- 一级右侧操作按钮 -->
          <div v-else-if="propsConfig.styleGroup === 2" @click.stop="changeMenuState($event, item, true)" :id="`${index}-svg3`" class="after-icon">
            ({{item.count}})
            <!-- <svg t="1732515188368" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4284" width="14" height="14"><path d="M512 0a113.778 113.778 0 0 0-113.778 113.778A113.778 113.778 0 0 0 512 227.556a113.778 113.778 0 0 0 113.778-113.778A113.778 113.778 0 0 0 512 0zM398.222 910.222A113.778 113.778 0 0 0 512 1024a113.778 113.778 0 0 0 113.778-113.778A113.778 113.778 0 0 0 512 796.444a113.778 113.778 0 0 0-113.778 113.778z m0-398.222A113.778 113.778 0 0 0 512 625.778 113.778 113.778 0 0 0 625.778 512 113.778 113.778 0 0 0 512 398.222 113.778 113.778 0 0 0 398.222 512z" p-id="4285" fill="#696969"></path></svg> -->
          </div>
        </div>
      </div>
    </div>

    <div ref="menuListRef" class="menu-list" :style="{display: isShowMenu ? 'initial' : 'none'}">
      <div v-for="(item, index) in menuList" :key="index" :style="{color: item.color || 'inherit'}" @click="handleClickMenuItem(item)" class="menu-item">{{ item.name }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";
const emits = defineEmits(['update:modelValue', 'search', 'nodeClick', 'changeSelect', 'clickBtn', 'handleClickMenuItem', 'clickMenu'])
const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  modelSelectValue: {
    type: String,
    default: ''
  },
  title: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: '请输入'
  },
  dataList: {
    type: Array,
    default: () => [] as Array<any>
  },
  selectList: {
    type: Array,
    default: () => [] as Array<any>
  },
  propsConfig: {
    type: Object,
    default: () => ({})
  },
  btnText: {
    type: String,
    default: ''
  },
  menuList: {
    type: Array,
    default: () => [] as Array<any>
  }
})
const clickIds = ref<Set<any>>(new Set())
const selectValue = ref<any>(null)
const treeListRef = ref<any>(null)
const menuListRef = ref<any>(null)
const isShowMenu = ref<boolean>(false)
let currNode = null as any

onMounted(() => {
  document.addEventListener("click", clickDocument)
})

onBeforeUnmount(() => {
  document.removeEventListener("click", clickDocument)
})

const clickDocument = () => {
  changeMenuState(null, null, false)
}

const changeInput = (event: Event) => {
  const inputValue = (event.target as HTMLInputElement).value
  emits('update:modelValue', inputValue)
}

const search = () => {
  emits('search', props.modelValue)
}

const nodeClick = (event: any, data: any) => {
  const domList = event.target.closest('.tree-list').querySelectorAll('.tree-item-content.active')
  for (const item of domList) {
    item.setAttribute('class', 'tree-item-content')
  }
  event.target.closest('.tree-item-content').setAttribute('class', 'tree-item-content active')
  emits("nodeClick", data)
}

const changeSelect = () => {
  clearAddDom()
  emits('changeSelect', selectValue.value)
}

const clearAddDom = () => {
  if (treeListRef.value) {
    clickIds.value.clear()
    const domList = treeListRef.value.querySelectorAll('.children-content')
    for (const item of domList) {
      item.remove()
    }
  }
}

const changeUnfoldState = (event: any, data: any, isUnfold: boolean) => {
  event?.stopPropagation()
  clickDocument()
  const parentDom = event.target.closest('.tree-item')
  const indexStr = parentDom.getAttribute('data')
  // 显示....
  if (isUnfold) {
    const length = indexStr.split('-').length
    if (length === 1) {
      clickIds.value.add(indexStr)
    }
    if (parentDom && indexStr && data[props.propsConfig.children || 'children'] && data[props.propsConfig.children || 'children'].length) {
      // 改变当前元素
      document.getElementById(`${indexStr}-svg1`)?.setAttribute('class', 'hidden')
      document.getElementById(`${indexStr}-svg2`)?.setAttribute('class', '')
      if (document.getElementById(`${indexStr}-svg1`)) {
        (document.getElementById(`${indexStr}-svg1`) as any).onclick = null
      }
      if (document.getElementById(`${indexStr}-svg2`)) {
        (document.getElementById(`${indexStr}-svg2`) as any).onclick = event1 => changeUnfoldState(event1, data, false)
      }
      // 添加元素...
      const dom = document.createElement('div')
      dom.className = 'children-content'
      parentDom.append(dom)
      for (const index in data[props.propsConfig.children || 'children']) {
        const item = data.children[index]
        let numDomStr = ''
        let afterIconDomStr = ''
        const iconDomStr = item[props.propsConfig.children || 'children']?.length ? `
          <div class="icon">
            <svg id="${indexStr}-${index}-svg1" class="" t="1732598816938" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4268" width="22" height="22"><path d="M828.02 196.518C743.477 112.384 631.108 66.05 511.546 66.05c-119.558 0-231.954 46.333-316.5 130.467-84.578 84.162-131.17 196.112-131.17 315.195 0 119.112 46.592 231.028 131.135 315.189 84.548 84.133 196.946 130.467 316.507 130.467 119.56 0 231.96-46.334 316.474-130.467 84.611-84.19 131.198-196.14 131.169-315.222 0.03-119.086-46.529-231-131.141-315.162z m-92.63 347.167H543.525v191.863c0 17.683-14.326 31.975-31.98 31.975-17.646 0-31.973-14.292-31.973-31.975V543.685H287.711c-17.648 0-31.972-14.324-31.972-31.972 0-17.653 14.324-31.98 31.972-31.98h191.863v-191.86c0-17.649 14.326-31.975 31.973-31.975 17.654 0 31.98 14.326 31.98 31.974v191.861h191.862c17.682 0 31.973 14.327 31.973 31.98 0 17.648-14.291 31.972-31.973 31.972z m0 0" fill="#7f7f7f" p-id="4269"></path></svg>
            <svg id="${indexStr}-${index}-svg2" class="hidden" t="1732598843035" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5392" width="22" height="22"><path d="M511.3 63.9c-247.2 0-447.6 200.4-447.6 447.6s200.4 447.6 447.6 447.6 447.6-200.4 447.6-447.6S758.5 63.9 511.3 63.9z m244.2 488.3H267.2c-22.5 0-40.7-18.2-40.7-40.7s18.2-40.7 40.7-40.7h488.3c22.5 0 40.7 18.2 40.7 40.7s-18.2 40.7-40.7 40.7z" fill="#7f7f7f" p-id="5393"></path></svg>
          </div>
        ` : ''
        if (props.propsConfig.styleGroup === 1) {
          numDomStr = `<div class="num">（${item[props.propsConfig.children || 'children']?.length || 0}）</div>`
        } else if (props.propsConfig.styleGroup === 2) {
          // 子集折叠右侧操作按钮
          // afterIconDomStr = `
          //   <div id="${indexStr}-${index}-svg3" class="after-icon">
          //     <svg t="1732515188368" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4284" width="14" height="14"><path d="M512 0a113.778 113.778 0 0 0-113.778 113.778A113.778 113.778 0 0 0 512 227.556a113.778 113.778 0 0 0 113.778-113.778A113.778 113.778 0 0 0 512 0zM398.222 910.222A113.778 113.778 0 0 0 512 1024a113.778 113.778 0 0 0 113.778-113.778A113.778 113.778 0 0 0 512 796.444a113.778 113.778 0 0 0-113.778 113.778z m0-398.222A113.778 113.778 0 0 0 512 625.778 113.778 113.778 0 0 0 625.778 512 113.778 113.778 0 0 0 512 398.222 113.778 113.778 0 0 0 398.222 512z" p-id="4285" fill="#696969"></path></svg>
          //   </div>
          // `
          afterIconDomStr = `
            <div id="${indexStr}-${index}-svg3" class="after-icon">
          (${item.count})
            </div>
          `
        }
        const cursor = !iconDomStr ? `style="cursor: pointer;"` : ''
        const tempDom = document.createElement('div')
        tempDom.className = 'tree-item'
        tempDom.setAttribute('data', `${indexStr}-${index}`)
        tempDom.innerHTML = `
          <div id="${indexStr}-${index}-data" class="tree-item-content" ${cursor}>
            <div style="width: ${length *22}px; height: 100%;"></div>
            ${iconDomStr}
            <div class="title">${item[props.propsConfig.label || 'label']}</div>
            ${numDomStr}
            ${afterIconDomStr}
          </div>
        `
        dom.append(tempDom)
        // 不是最后一级
        if (iconDomStr) {
          if (document.getElementById(`${indexStr}-${index}-svg1`)) {
            (document.getElementById(`${indexStr}-${index}-svg1`) as any).onclick = event1 => changeUnfoldState(event1, item, true)
          }
        }
        // 没有子项
        else {
          if (document.getElementById(`${indexStr}-${index}-data`)) {
            (document.getElementById(`${indexStr}-${index}-data`) as any).onclick = event => nodeClick(event, item)
          }
        }
        if (props.propsConfig.styleGroup === 2) {
          if (document.getElementById(`${indexStr}-${index}-svg3`)) {
            (document.getElementById(`${indexStr}-${index}-svg3`) as any).onclick = event => changeMenuState(event, item, true)
          }
        }
      }
      parentDom.append(dom)
    }
  }
  // 收起
  else {
    if (parentDom) {
      // 改变当前元素
      document.getElementById(`${indexStr}-svg1`)?.setAttribute('class', '')
      document.getElementById(`${indexStr}-svg2`)?.setAttribute('class', 'hidden')
      if (document.getElementById(`${indexStr}-svg1`)) {
        (document.getElementById(`${indexStr}-svg1`) as any).onclick = event1 => changeUnfoldState(event1, data, true)
      }
      if (document.getElementById(`${indexStr}-svg2`)) {
        (document.getElementById(`${indexStr}-svg2`) as any).onclick = null
      }
      // 删除子级dom
      parentDom.querySelector('.children-content')?.remove()
    }
  }
}

const handleClickMenuItem = (item: any) => {
  if (item.click) {
    item.click(currNode, item)
  } else {
    emits('handleClickMenuItem', currNode, item)
  }
}

const changeMenuState = (event: any, data: any, isShow: boolean, menuList?: Array<any>) => {
  event?.stopPropagation()
  currNode = data
  if (!menuList) {
    emits('clickMenu', event, data, isShow)
    if (data && (!data[props.propsConfig.children || 'children'] || !data[props.propsConfig.children || 'children'].length)) {
      nodeClick(event, data)
    }
  }
  if (!menuListRef.value || !props.menuList.length) {
    return
  }
  if (!isShow) {
    isShowMenu.value = isShow;
    return;
  }
  isShowMenu.value = isShow;
  const clientHeight = document.body.clientHeight || 0
  const height = props.menuList.length * 26
  let { clientY, clientX } = event
  if (clientY + height >= clientHeight) {
    clientY = clientY - height
  }
  menuListRef.value.style.top = clientY + 'px';
  menuListRef.value.style.left = clientX + 'px';
}

defineExpose({
  changeMenuState,
  clearAddDom
})
</script>

<style scoped lang="scss">
.tree-search {
  height: 100%;
  .top-search {
    height: 30px;
    padding-bottom: 20px;
    display: flex;
    align-items: center;
    box-sizing: content-box;
    border-bottom: 0.5px solid #D9D9D9;
    .title {
      margin-right: 12px;
      font-size: 14px;
      font-weight: 350;
      line-height: 14px;
      color: #262626;
    }
    .el-select {
      width: 200px;
    }
  }
  .search-input {
    margin: 20px 0 22px;
    padding: 0 8px 0 16px;
    border: 1px solid #D9D9D9;
    border-radius: 2px;
    width: 200px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    height: 30px;
    input {
      background: none;
      outline: none;
      border: none;
      font-size: 12px;
      width: calc(100% - 14px);
      &::placeholder {
        color: #8c8c8c;
        font-size: 12px;
      }
    }
    svg {
      flex-shrink: 0;
      cursor: pointer;
    }
  }
  .search-content {
    margin-bottom: 22px;
    display: flex;
    align-items: center;
    height: 30px;
    line-height: 30px;
    .search-input {
      padding: 0 12px 0 16px;
      border: 1px solid #D9D9D9;
      border-radius: 2px;
      width: 200px;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      height: 100%;
      input {
        background: none;
        outline: none;
        border: none;
        width: calc(100% - 14px);
      }
      svg {
        flex-shrink: 0;
        cursor: pointer;
      }
    }
    .search-btn {
      background: #4f7aff;
      padding: 0 13px;
      border-radius: 2px;
      font-size: 12px;
      font-weight: 350;
      color: #FFFFFF;
      margin-left: 20px;
      cursor: pointer;
    }
  }
  :deep(.tree-list) {
    overflow-y: auto;
    padding-left: 10px;
    &::-webkit-scrollbar {
      display: none;
    }
    .cursor-pointer {
      cursor: pointer;
    }
    .tree-item {
      &.level-1 > .tree-item-content {
        background: #fafafa;
      }
      .tree-item-content {
        min-height: 47px;
        line-height: 14px;
        font-size: 14px;
        font-weight: 350;
        color: #262626;
        display: flex;
        align-items: center;
        position: relative;
        &.active {
          background: rgba(219, 228, 255);
          &::before {
            content: "";
            position: absolute;
            left: 0;
            top: 50%;
            width: 4px;
            height: 65%;
            border-radius: 2px;
            transform: translateY(-50%);
            background-color: #a1afff;
          }
        }
        .icon {
          width: 22px;
          flex-shrink: 0;
          svg {
            cursor: pointer;
          }
          .hidden {
            display: none;
          }
        }
        .after-icon {
          margin-right: 10px;
          cursor: pointer;
        }
        .title {
          margin-left: 12px;
          flex: 1;
        }
        .num {
          flex-shrink: 0;
        }
      }
    }
  }
}
.menu-list {
  box-sizing: border-box;
  border: 0.5px solid #DBDBDB;
  border-radius: 2px;
  background: #ffffff;
  position: fixed;
  color: #262626;
  z-index: 2;
  .menu-item {
    white-space: nowrap;
    border-top: 0.5px solid #D9D9D9;
    line-height: 26px;
    font-size: 14px;
    font-weight: 350;
    padding: 0 14px;
    cursor: pointer;
    &:nth-of-type(1) {
      border: none;
    }
  }
}
</style>
