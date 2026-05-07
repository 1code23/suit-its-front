<template>
  <div class="line-no-data" :style="`height:${height}`">
    <span class="text" v-if="isShowtext">{{ text }}</span>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps({
  height:{
    type:String,
    default:'250px'
  },
  text:{
    type:String,
    default:'暂无数据'
  },
  isShowtext:{
    type:Boolean,
    default:true
  }
})
</script>

<style lang="scss" scoped>
.line-no-data{
  position: relative;
  width:100%;
  background: url("@/assets/img/transfer0.png") no-repeat center;
  .text{
    position: absolute;
    bottom:30px;
    font-size: 14px;
    font-weight: 400;
    color: var(--el-color-primary);
    text-align: center;
    width:100%;
    left:50%;
    transform: translateX(-50%);
  }
}
</style>