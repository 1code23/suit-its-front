<template>
  <div class="no-data-value">
    <img src='@/assets/images/intelHighway/noData.png'/>
    <div class="text">暂无数据</div>
  </div>
</template>

<script setup lang="ts">
</script>

<style lang="scss" scoped>
.no-data-value{
  width: 100%;
  height:100%;
  position: relative;
  img{
    width: 30%;
    display: inline-block;
    margin-left: 50%;
    transform: translate(-50%);
  }
  .text{
    text-align: center;
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 12px;
    color: #B4CFFF;
    font-style: normal;
    text-transform: none;
  }
}
</style>