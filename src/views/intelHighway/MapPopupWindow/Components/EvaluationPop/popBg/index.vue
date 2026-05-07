<!-- 弹框背景 -->
<template>
  <div class='pop-bg-con'>
    <div class="title-top" >
      <span class="text">{{title}}</span>
      <div class="text-right">
        <slot name='right'></slot>
        <Close class="close" @click="handleClose"></Close>
      </div>
    </div>
    <slot name="con"></slot>
  </div>
</template>

<script setup lang="ts">
import { Close } from '@element-plus/icons-vue'
const handleClose = inject('handleClose')
defineProps({
  title: {
    type: String,
    default: ''
  }
})

</script>

<style lang="scss" scoped>
.pop-bg-con{
  width: 341px;
  height: 319px;
  background: radial-gradient( 0% 54% at 16% 93%, #34BBFF 0%, rgba(0,43,83,0) 100%), rgba(1,38,62,0.8);
  box-shadow: inset 0px 0px 10px 2px rgba(29,68,119,0.3);
  border-radius: 3px 3px 3px 3px;
  padding: 5px;
  .title-top{
    cursor: pointer;
    width: 331px;
    height: 35px;
    line-height: 35px;
    background: linear-gradient( 90deg, #1AC9FF 0%, rgba(7,62,99,0) 100%);
    box-shadow: inset 0px 0px 10px 2px rgba(29,68,119,0.3);
    border-radius: 3px 3px 3px 3px;
    display: flex;
    .text{
      font-family: PingFang SC, PingFang SC;
      font-weight: 500;
      font-size: 14px;
      color: #FFFFFF;
      text-align: left;
      font-style: normal;
      text-transform: none;
      padding-left: 8px;
      &::before{
        content:'';
        display: inline-block;
        vertical-align: middle;
        width: 3px;
        height: 13px;
        background: #18FEDF;
        border-radius: 0px 0px 0px 0px;
        margin-right:8px;
      }
    }
    .text-right{
      flex: 1;
      position: relative;
      .close{
        position: absolute;
        cursor: pointer;
        font-size: 16px;
        width:16px;
        top:10px;
        right:0;
      }
    }
  }
}
</style>