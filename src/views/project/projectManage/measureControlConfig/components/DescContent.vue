<template>
  <div class="desc-content">
    <div class="title">{{ title }}</div>
    <!-- <div class="item-content">
      <div>大类名称</div>
      <div>{{ name }}</div>
    </div>
    <div class="item-content">
      <div>大类描述</div>
      <div>{{ desc }}</div>
    </div> -->
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  name: {
    type: String,
    default: ''
  },
  desc: {
    type: String,
    default: ''
  }
})
</script>

<style scoped lang="scss">
.desc-content {
  background: #fff;
  border-bottom: 0.5px solid #D9D9D9;
  padding: 20px 24px 18px;
  line-height: 14px;
  font-size: 14px;
  .title {
    font-weight: bold;
    color: #262626;
  }
  .item-content {
    margin-top: 13px;
    font-weight: 350;
    display: flex;
    align-items: center;
    > div {
      &:nth-of-type(1) {
        color: #8c8c8c;
      }
      &:nth-of-type(2) {
        margin-left: 10px;
        color: #262626;
      }
    }
  }
}
</style>
