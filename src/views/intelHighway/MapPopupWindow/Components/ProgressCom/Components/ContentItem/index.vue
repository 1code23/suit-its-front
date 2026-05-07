<template>
  <div class="content-item-process">
    <div class="con-title">
      <span class="text">
        {{title}}
      </span>
      <div>
        <slot name="btn">
        </slot>
      </div>
      
    </div>
    <div class="text-content">
      {{ text }}
    </div>
  </div>
</template>

<script lang="ts" setup>
const props=defineProps({
  title:{
    type: String,
    default: ''
  },
  text:{
    type: String,
    default: ''
  }
})
</script>

<style lang="scss" scoped>
.content-item-process{
  margin: auto;
  width: 100%;
  background: rgba(7,62,99,0.6);
  box-shadow: inset 0px 0px 10px 2px rgba(29,68,119,0.3);
  border-radius: 3px 3px 3px 3px;
  padding:15px 8px;
  margin-bottom: 4px;
  .con-title{
    font-weight: 500;
    font-size: 14px;
    color: #FFFFFF;
    text-align: left;
    font-style: normal;
    text-transform: none;
    display: flex;
    justify-content: space-between;
    .text{
      // max-width: 100px; // 为按钮预留空间
      // overflow: hidden;
      // white-space: nowrap;
      // text-overflow: ellipsis; // 超出显示省略号
      &::before{
        content: '';
        display:inline-block;
        vertical-align: middle;
        width: 3px;
        height: 13px;
        background: #18FEDF;
        margin-right: 5px;
      }
    }

  }
  .text-content{
    padding-top: 5px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 12px;
    color: #9AD6FF;
    text-align: left;
    font-style: normal;
    text-transform: none;
  }
}
</style>