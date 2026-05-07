<!-- 应急事件--事件处置 -->
<template>
  <div class="disposal-process">
    <!-- <ContentItem title='通知交通执法中队' text="微信群里通知交通执法中队">
      <template #btn>
        <span class="btn">立即派单</span>
        <span class="btn active">完成</span>
      </template>
    </ContentItem>
    <ContentItem title='处置现场车辆和环境' text="现场人员去现场进行围挡和交通疏解">
      <template #btn>
        <span class="btn">立即派单</span>
        <span class="btn active">完成</span>
      </template>
    </ContentItem>
    <ContentItem title='处置事故车辆' text="现场人员根据实际情况处理车辆:自离、内拖、外拖">
      <template #btn>
        <span class="btn">立即派单</span>
        <span class="btn active">完成</span>
      </template>
    </ContentItem>
    <ContentItem title='病害维修' text="内容">
      <template #btn>
        <span class="btn">立即派单</span>
        <span class="btn active">完成</span>
      </template>
    </ContentItem>
    <ContentItem title='确认救援到达' text="确认救援是否到达">
      <template #btn>
        <span class="btn active">完成</span>
      </template>
    </ContentItem> -->
  <div v-for="(item, index) in eventProgressList" :key="index">
    <ContentItem :title='item.name' :text="item.content">
    <template #btn>
        <template v-for="(btnIte, btnInd) in buttonShowList(item)" :key="btnInd">
        <span class="btn active">{{btnIte.name}}</span>
      </template>
    </template>
  </ContentItem>
  </div>
  </div>
</template>

<script lang="ts" setup>
import ContentItem from '../ContentItem/index.vue'
import { ref,onMounted,computed } from 'vue'
import useStore from '@/store';
const { intelHighway } = useStore();
const eventProgressList=ref([])
onMounted(() => {
  eventProgressList.value=intelHighway?.execute?.event_deal||[]
// console.log(intelHighway.execute,'我是全局事件进展数据');
})
// 计算属性来根据item.status返回按钮列表
const buttonShowList = computed(() => (item) => {
  if(!item.ruleConfig){
    return []
  }
  const ruleConfig = JSON.parse(item.ruleConfig);
  return item.status === 'undealed' ? ruleConfig.preExecution : ruleConfig.postExecution;
});
</script>

<style lang="scss" scoped>
.disposal-process{
  width: 293px;
  background: radial-gradient( 0% 54% at 16% 93%, #34BBFF 0%, rgba(0,43,83,0) 100%), rgba(1,38,62,0.8);
  box-shadow: inset 0px 0px 10px 2px rgba(29,68,119,0.3);
  border-radius: 3px 3px 3px 3px;
  padding: 4px;
  .btn{
    height: 20px;
    padding: 0 3px;
    font-size: 12px;
    display: inline-block;
    background: linear-gradient( 180deg, #00A1FF 0%, #075189 37%, #075189 69%, #00A1FF 100%);
    border-radius: 2px 2px 2px 2px;
    border: 1px solid #0099FF;
    margin-right: 8px;
    &:last-child{
      margin-right: 0;
    }
    &.active{
      
      color: #00FFF2;
      background: linear-gradient( 180deg, #00EAFF 0%, #077E89 37%, #068F9B 69%, #00EAFF 100%);
      border: 1px solid #00FFF2;
    }
  }
}
</style>