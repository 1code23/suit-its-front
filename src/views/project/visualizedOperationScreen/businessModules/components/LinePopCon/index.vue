<template>
  <div class="line-pop-con-analy" :style="dialogStyle">
    <div class="content">
      <div>
        {{ dialogInfo?.name?name(dialogInfo?.name):'--' }}
      </div>
      <div>
        事件数量:{{dialogInfo?.spatialUnitHeatmap.reduce((total,item,index)=>total+item.countNum,0)}}
      </div>
    </div>
    
  </div>
</template>

<script lang="ts" setup>
const props = defineProps({
  dialogStyle: {
    type: Object,
    required: true
  },
  dialogInfo: {
    type: Object,
    required: true,
    default:()=>{}
  }
});
const name = computed(()=>{
  return (name:string)=>{
    return name.split('_').slice(-2).join('>')
  }
})
onMounted(()=>{})
</script>

<style lang="scss" scoped>
.line-pop-con-analy{
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  background-color: white;
  .content{
    padding: 20px;
  }

}
</style>