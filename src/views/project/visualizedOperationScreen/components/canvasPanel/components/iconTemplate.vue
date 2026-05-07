<template>
    <el-popover
        popper-class="popperStyle2"
        :offset="20"
        placement="top-start"
        trigger="hover"
        :content="name">
        <!--弹出框内容-->
        <template v-slot:default>
            <div v-if="url" style="position: relative">
                <img  width="250px" height="150px" alt="" :src="img"/>
                <div style="position: absolute;width: 100%;text-align: center;bottom: 0;height: 34px;background: rgba(0,0,0,0.5);line-height: 34px;">
                    {{ name }}</div>
            </div>
            <div style="width: fit-content; text-align: center;min-width: 80px" v-else-if="!repetitive && name">
                <div style="width: 100%">{{ name }}</div>
            </div>
            <div v-else-if="repetitive" style="width: fit-content;margin: auto;height: fit-content;display: flex;flex-direction: column;align-items: flex-start;justify-content: center">
                <el-button size="small" style="margin-left: 0;width: 100%" :style="{'margin-top': i === 0 ? 0 : '10px'}" type="primary" v-for="(groupItem, i) in repetitive" :key="i + 'group'" @click="BtnItem(groupItem)">
                    {{ groupItem.name }}
                </el-button>
            </div>
        </template>
        <!--占位内容-->
        <template v-slot:reference>
            <!-- top leftOffset 控制显示位置 -->
          <div  class="m-marker" :style="{left: leftOffset, top: d === 0 ? (top ? top : '14px') : (bottom ? bottom : '111px')}">
            <template v-if="render">
              <custom-render :vnode="h(render, {param: props} as any)" @clickItem="(it) => emit('clickItem', it)"></custom-render>
            </template>
            <template v-else>
                <!-- 上下排列的图标显示 -->
              <!-- <img @click="clickBtnItem(undefined)"
                   :style="{width: imgWidth ? `${imgWidth}px` : '',transform: ''}"
                   :alt="name"  :src="img"/> -->
                <div style="display:flex;width:60px" @click="clickBtnItem(row)">
                <span :class="{ 'selected-background': isSelected }" :style="{width: imgWidth ? `${imgWidth+30}px` : '', transform: '', display: 'inline-block', height: '32.38px', overflow: 'hidden', 'text-overflow': 'ellipsis', 'white-space': 'nowrap'}">{{name}}</span><span class="flagClass" :class="getClass(2)"></span>
               </div>
            </template>
            <div class="circle"
                 v-if="repetitive"><span>{{ repetitive.length }}</span></div>
          </div>
<!--            <img class="m-marker" @click="clickBtnItem"-->
<!--                 :style="{left: leftOffset, top: d === 0 ? (top ? top : '14px') : (bottom ? bottom : '101px'), width: imgWidth ? `${imgWidth}px` : '',transform: ''}"-->
<!--                 :alt="name"  :src="img"/>-->
<!--            <div class="circle" v-if="repetitive"><span>{{ repetitive.length }}</span></div>-->
        </template>
    </el-popover>
</template>

<script setup lang="ts">
import {onMounted, h, defineComponent,inject,computed} from "vue";
const props = defineProps(['imgWidth', 'leftOffset', 'd', 'bottom', 'url', 'name', 'repetitive', 'top', 'img', 'onclick', 'render', 'flag', 'row', 'selectedId'])
// const props = defineProps(['imgWidth', 'leftOffset', 'd', 'bottom', 'url', 'name', 'repetitive', 'top', 'img', 'onclick', 'render', 'flag'])
const emit = defineEmits(['clickItem'])
const customRender = defineComponent({
  name: "customRender",
  props: {
    vnode: {}
  },
  setup(props, ctx) {
    return () => props.vnode
  }
})
// 注入爷组件提供的方法
const markClickItem = inject('markClickItem');
const markClickClassItem = inject('markClickClassItem');

// 计算当前项是否被选中
const isSelected = computed(() => {
  return props.selectedId === props.row?.id;
});
const clickBtnItem = function (row){
//   if(props.onclick){
//     (row ?? props).onclick(row ?? props)
//   }else{
//     emit('clickItem', row ?? props)
//   }
if (markClickItem) {
    markClickItem(row);
    markClickClassItem(row);
  }
}
const getClass = (curAddType) => {
  switch (curAddType) {
    case 1:
      return 'red';
    case 2:
      return 'green';
    case 3:
      return 'grey';
    default:
      return '';
  }
};
onMounted(() => {
})
</script>
<style scoped lang="scss">
// @import "../../../style/bs-base";
@import "./bs-base.scss";
:deep(.el-popover__reference-wrapper){
    position: relative;
}

.highlight-l{
    list-style: none;
    margin: 0;
    padding: 0;
    position: absolute;
    top: 0;
    li{
        width: 1.5px;
        height: 7px;
        background: white;
        position: absolute;
        animation: highlight-l cubic-bezier(0.2, -0.08, 0.09, 1.2) 1s infinite;
    }
    &>li:first-child{
        left: 8px;
        top: -6px;
        transform: rotate(41deg);
    }
    &>li:nth-child(2){
        left: 15px;
        top: -4px;
        //transform: rotate(41deg);
    }
    &>li:last-child{
        left: 22px;
        transform: rotate(-46deg);
        top: -6px;
    }
}
.m-marker{
    width: 27px;
    position: absolute;
    .flagClass{
        width: 10px;
        height: 10px;
        border-radius: 50%;
        display: inline-block;
    }
}
.circle {
    display: inline-block;
    border-radius: 50%;
    min-width: 14px;
    min-height: 14px;
    padding: 0px;
    background: red;
    color: white;
    text-align: center;
    line-height: 1;
    box-sizing: content-box;
    white-space: nowrap;
    right: -9px;
    z-index: 7;
    // top: -122%;
    top: -38%;
    position: absolute;
}
.circle:before {
    content: "";
    display: inline-block;
    vertical-align: middle;
    padding-top: 100%;
    height: 0;
}
.circle span {
    display: inline-block;
    vertical-align: middle;
    font-size: 12px;
}

.fj-anime{
    position: absolute;
    animation: rotation 1s linear infinite;
    left: 1px;
    //top: 2px;
    width: 25px;
    pointer-events: none;
}
.fsfx{
    position: absolute;
    pointer-events: none;
    top: 6px;
    font-size: 13px;
    left: 1px;
    font-family: $bs-PangMenZhengDao;
}

@-webkit-keyframes rotation {
    from {
        -webkit-transform: rotate(0deg);
    }
    to {
        -webkit-transform: rotate(360deg);
    }
}
@keyframes highlight-l {
    from {
        opacity: .3;
    }
    to {
        opacity: 1;
        box-shadow: 0px 0px 9px 2px #96eef3;
    }
}

:deep(.el-popover__reference-wrapper){
  position: relative;
}
.red{
    background-color: #FF3338;
}
.green{
    background-color: #15AF15;
}
.grey{
    background-color: #B5B5B5;
}
.selected-background {
  background-color: rgba(229, 239, 253);
  border-radius: 4px;
  padding: 0 3px;
}
</style>
