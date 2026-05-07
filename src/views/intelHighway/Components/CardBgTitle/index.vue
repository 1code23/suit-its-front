<template>
  <div class="card-bg-title">
    <img :src="icon" alt="">
    <div class="title">{{title}}</div>
  </div>
</template>

<script lang="ts" setup>
defineProps({
  title:{
    type:String,
    default:''
  },
  icon:{
    type:String,
    default:''
  }
})
</script>

<style lang="scss">
.card-bg-title{
  height: 47px;
  line-height: 47px;
  background: url('@/assets/images/intelHighway/cardBgTitle.png') no-repeat center;
  background-size: 100% 100%;
  padding-left: 15px;
 
  font-family: PangMenZhengDao, PangMenZhengDao;
  font-weight: 400;
  font-size: 28px;
  text-shadow: 0px 4px 4px rgba(0,15,31,0.5);
  text-align: left;
  font-style: normal;
  text-transform: none;
  // background: linear-gradient(93.82019920843713deg, #FFFFFF 61%, #7DCDFF 100%);
  img{
    display: inline-block;
    vertical-align: middle;
    margin-right: 14px;
    margin-top: 8px;
  }
  .title{
    display: inline-block;
    vertical-align: middle;
  }
}
</style>