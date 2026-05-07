<template>
  <div v-if="modelVisible" class="explain">
    <div class="title">{{ props.title }}</div>
    <div class="desc">{{ props.desc }}</div>
    <div @click="changeVisibleState(false)" class="close-content">
      <svg t="1732517733411" class="close" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5373" width="15" height="15"><path d="M576 512l277.333333 277.333333-64 64-277.333333-277.333333L234.666667 853.333333 170.666667 789.333333l277.333333-277.333333L170.666667 234.666667 234.666667 170.666667l277.333333 277.333333L789.333333 170.666667 853.333333 234.666667 576 512z" fill="#4f7aff" p-id="5374"></path></svg>
      <div class="tips">不再显示</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
const emits = defineEmits(['update:modelVisible'])
const props = defineProps({
  title: {
    type: String,
    default: '功能说明'
  },
  desc: {
    type: String,
    default: ''
  },
  modelVisible: {
    type: Boolean,
    default: true
  }
})

const changeVisibleState = (isVisible: boolean) => {
  emits('update:modelVisible', isVisible)
}
// const visible = ref<boolean>(true)
</script>

<style scoped lang="scss">
.explain {
  height: 120px;
  display: flex;
  align-items: center;
  border-radius: 2px;
  position: relative;
  .title {
    flex-shrink: 0;
    width: 96px;
    font-size: 24px;
    font-weight: bold;
    padding: 0 24px;
    line-height: 33px;
    color: #fff;
    background: #b8c9ff;
    display: flex;
    align-items: center;
    height: 100%;
  }
  .desc {
    background: #dbe4ff;
    flex: 1;
    padding: 0 28px;
    font-size: 24px;
    color: #4f7aff;
    line-height: 33px;
    display: flex;
    align-items: center;
    height: 100%;
  }
  .close-content {
    position: absolute;
    top: 13px;
    right: 13px;
    &:hover .tips {
      display: block;
    }
    .close {
      cursor: pointer;
    }
    .tips {
      display: none;
      position: absolute;
      background: #FFFFFF;
      border-radius: 2px;
      line-height: 26px;
      padding: 0 10px;
      white-space: nowrap;
      transform: translateX(-50%);
    }
  }
}
</style>
