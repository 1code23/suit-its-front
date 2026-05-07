<template>
  <div class="analy-list-item">
    <div class="content-left">
      <span class="order">{{index+1}}</span>
      <img class="icon" src="@/assets/img/pathIcon.png" alt=""/>
      <span class="name">
        <!-- {{ dataItem?.name?dataItem.name.split('_').shift().join('>'):"--" }} -->
        {{ dataItem?.name?name(dataItem?.name):'--' }}
        {{ dataItem?.startMileage||"--" }}-
        {{ dataItem?.endMileage||"--" }}
        路段
        <!-- XX高速 K2+300-K2+300 路段 -->
      </span>
    </div>
    <div class="content-right">
      <span class="number">{{ dataItem?.countNum || 0 }}</span>起
    </div>
  </div>
</template>

<script lang='ts' setup>
defineProps({
  index:{
    type:Number,
    default:0
  },
  dataItem:{
    type:Object,
    default:()=>{}
  }
})
const name = computed(()=>{
  return (name:string)=>{
    return name.split('_').slice(-2).join('>')
  }
})
</script>

<style lang='scss' scoped>
.analy-list-item{
  width:100%;
  height: 60px;
  background: rgba(79,122,255,0.05);
  box-shadow: 0px 2px 3px 1px rgba(0,0,0,0.07);
  border-radius: 6px 6px 6px 6px;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding:20px 20px 20px 13px;
  cursor:pointer;
  .content-left{
    display: flex;
    align-items: center;
    >span{
      display: inline-block;
    }
    .order{
      font-family: SourceHanSansCN-Bold, SourceHanSansCN-Bold;
      font-weight: normal;
      font-size: 14px;
      color: #4F7AFF;
      line-height: 12px;
      text-align: left;
      font-style: normal;
      text-transform: none;
    }
    .icon{
      // width: 20px;
      // height: 14px;
      // background: #4F7AFF;
      margin-left: 13px;
      margin-right:3px;
    }
    .name{
      padding-left: 20px;
      width: 270px;
      font-family: SourceHanSansCN-Normal, SourceHanSansCN-Normal;
      font-weight: normal;
      font-size: 14px;
      color: #262626;
      // line-height: 12px;
      text-align: left;
      font-style: normal;
      text-transform: none;
    }
  }
  .content-right{
    font-size: 12px;
    .number{
      font-size: 16px;
      color: #4F7AFF;
      font-weight: bold;
    }
  }
}
</style>
