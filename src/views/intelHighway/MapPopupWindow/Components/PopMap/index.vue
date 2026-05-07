<template>
  <div :class="`pop-map-com ${data?.class}`">
    {{data?.text}}
  </div>
</template>

<script lang="ts" setup>
defineProps({
  data:{
    type: Object,
    default: () => ({})
  }
})
</script>

<style lang="scss" scoped>
.pop-map-com{
  border:1px solid red;
  padding: 0 5px;
  height: 26px;
  line-height: 24px;
  border-radius: 4px;

  &.yellow{
    color: #F4EA2A;
    border: 2px solid #99921A;
    background: linear-gradient( 180deg, #606C40 0%, #383206 53%, #6E763C 97%);
  }
  &.green{
    color: #6DF42A;
    border: 2px solid #44991A;
    background: linear-gradient( 180deg, #1F6526 0%, #0C360A 53%, #1F6526 97%)
  }
  &.red{
    color: #D42625;
    border: 2px solid #791C19;
    background: linear-gradient( 180deg, #653b1f 0%, #36280a 53%, #65471f 97%)
  }
  &.darkRed{
    color: #f3e6e6;
    border: 2px solid #814644;
    background: linear-gradient( 180deg, #ec734e 0%, #e0642a 53%, #f15f1b 97%)
  }
  &.blue{
    color: #05DEFF;
    border: 2px solid #004794;
    background: linear-gradient( 180deg, #1f4965 0%, #0a0e36 53%, #1f2665 97%)
  }
  &.babyBlue{
    color: #00FFF2;
    border: 2px solid #95ecfb;
    background: linear-gradient( 180deg, #95ecfb 0%, #068F9B 53%, #05DEFF 97%)
  }
}
</style>