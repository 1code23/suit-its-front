<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-05-19 10:34:31
 * @Description: 
 * @FilePath: \suit-its-front\src\views\intelHighway\Components\CardBg\index.vue
 * @LastEditTime: 2025-05-28 14:24:14
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<template>
  <div class="card-bg" :style="`height:${height}`">
    <CardBgTitle :icon="icon" :title="title" />
    <div class="right-text">
      <slot name="right"></slot>
    </div>
    <!-- <slot name="right"></slot> -->
    <div class="content">
      <slot name='con'></slot>
    </div>
    
  </div>
</template>

<script lang="ts" setup>
import CardBgTitle from '@/views/intelHighway/Components/CardBgTitle/index.vue'
defineProps({
  title:{
    type:String,
    default:''
  },
  icon:{
    type:String,
    default:''
  },
  height:{
    type:String,
    default:'472px'
  }
})
</script>

<style lang="scss">
.card-bg{
  background: url('@/assets/images/intelHighway/cardBg.png') no-repeat center;
  background-size: 100% 100%;
  position: relative;
  .right-text{
    position: absolute;
    right: 17px;
    top: 10px;
    color: #00FFF3;
  }
  .content{
    padding: 0 14px;
  }
}
</style>