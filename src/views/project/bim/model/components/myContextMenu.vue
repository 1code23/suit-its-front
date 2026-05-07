<!-- 右键菜单 -->
<template>
  <ul class="myContextMenu" v-show="isShow||show" ref="myContextMenu">
    <li
      v-for="(item, index) in menuList"
      @click="item.click(item.param)"
      :key="index"
      :class="item.class ? item.class : 'normal'"
    >
      <span><i :class= "`icon iconfont ${iconObj[item.name]}`"></i></span>
      {{ item.name.substr(0,2) }}
    </li>
  </ul>
</template>
<script lang="ts">
export default {
  name: 'MyContextMenu',
}
</script>
<script setup lang="ts">
import { onMounted, PropType, reactive, toRefs, watch } from 'vue'

interface IconObj{
  [propName:string] : any
}

const iconObj:IconObj = {
  "上移":"icon-a-shangyi1",
  "下移":"icon-xiayi1",
  "升级" : 'icon-shengji',
  "降级" : "icon-a-xiayi1",
  "新建子文件夹" : "icon-xinjian",
  "新增" : "icon-xinzeng-tianjia",
  "置顶" : "icon-zhiding",
  "置底" : "icon-zhidi",
  "修改" : "icon-xiugai",
  "删除" : "icon-a-zu18621"
}
const props = defineProps({
  menuList: {
    type: Array as PropType<Array<any>>,
    default: () => []
  },
  show: {
    type: Boolean,
    default: false
  }
})
const emit = defineEmits(['update:show'])
const state = reactive({
  isShow: false,
})

const {
  isShow
} = toRefs(state)

  watch(
    () => props.show,
    (newVal:boolean) => {
      state.isShow = newVal
    },
    {
      deep: true,
      immediate: true
    }
  )

  // 初始化
  onMounted(() => {
    window.addEventListener('click', (e) => {
      state.isShow = false;
      emit('update:show', false);
    })
  })
</script>
<style lang="scss" scoped>
// @use '@/styles/variables.module.scss' as *;
.myContextMenu {
  width: auto;
  height: auto;
  overflow: hidden;
  padding: 0px;
  margin: 0px;
  position: fixed;
  top: 600px;
  left: 300px;
  z-index: 1000000;
  background: var(--el-bg-color);
  list-style-type: none;
  border: 1px solid #e8eaec;
  padding: 4px 0;
  box-shadow: 0px 2px 6px 1px var(--box-shadow-primary);
  border-radius: 5px;
  background: var(--el-bg-color);
  opacity: 1;
  li {
    width: 106px;
    height: 43px;
    min-width: 106px;
    max-width: 250px;
    line-height: 43px;
    margin: 0px;
    border-bottom: 1px solid var(--el-border-color-light);
    color: var(--el-text-color-secondary);
    font-size: 14px;
    cursor: pointer;
    display: list-item;
    text-align: left;

    span {
      display: inline-block;
      overflow: visible;
      width: 13.5px;
      height: 12.27px;
      margin-left: 20px;
      margin-right: 5px;
      i{
        font-size: 14px;
      }
      .icon-shengji, .icon-a-xiayi1{
        display: inline-block;
        transform: scale(0.8);
        font-weight: bolder;
      }
      .icon-xinjian, .icon-a-zu18621 {
        font-weight: bold;
      }
    }
  }
  li:last-child {
    border: none;
  }
  li:hover {
    color: var(--el-color-primary);
    background: rgba(24, 144, 255, 0.25);
  }
  .disable-li {
    background-color: var(--el-bg-color-list);
    color: var(--el-color-placeholder);
    cursor: not-allowed;
    &:hover {
      background-color: var(--el-bg-color-list);
      color: var(--el-color-placeholder);
    }
  }
}
</style>
