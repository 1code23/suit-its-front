<template>
  <el-dialog v-model="isVisible" :show-close="false" width="50%" draggable>
    <template #header="{ close, titleId, }">
      <div class="disfr jsb">
        <div :id="titleId" class="disfr ac">{{title}}</div>
        <div class="disfr ac"><el-icon @click="isVisible=false"><Close /></el-icon></div>
      </div>
    </template>
   <div style="padding-bottom: 40px;"> <div v-for="(item, index) in data" :key="index" class="item">
      <div class="item-top">
        <div class="item-top-left">
          <img :src="item.topLeftImg" alt="Top Left Image" class="top-left-img" />
          <span class="top-left-text">{{ item.topLeftText }}</span>
          <el-tooltip placement="top">
            <template #content>{{ item.topLeftDescription }}</template>
            <span class="item-bottom-left-content top-left-description">{{ item.topLeftDescription }}</span>
            </el-tooltip>
        </div>
        <div class="item-top-right">
          <img :src="item.topRightImg" alt="Top Right Image" class="top-right-img" />
          <span class="top-right-page">{{ item.curpage }}</span><span v-if="item.totalpage">/</span><span class="totalpage">{{ item.totalpage }}</span>
        </div>
      </div>
      <div class="item-bottom">
        <div class="item-bottom-left">
            <el-tooltip placement="top">
            <template #content>{{ item.bottomLeftText }}{{ item.chedao }}{{ item.chixu }}{{ item.kim }} {{item.bottomText}}</template>
            <div class="item-bottom-left-content"><span class="">{{ item.bottomLeftText }}</span><span class="colour4f7">{{ item.chedao }}</span><span class="">{{ item.chixu }}</span><span class="totalpage">{{ item.kim }}</span><span class="bottom-left-text">{{ item.bottomText }}</span></div>
            </el-tooltip>
        </div>
        <div class="item-bottom-right">
          <img :src="item.bottomRightImg" alt="Bottom Right Image" class="bottom-right-img" />
          <span class="bottom-right-page">{{ item.bottomRightPage }}</span>
        </div>
      </div>
    </div></div>
    <!-- <template #footer>
      <span class="dialog-footer">
        <el-button @click="isVisible = false">关闭</el-button>
      </span>
    </template> -->
  </el-dialog>
</template>

<script setup>
import { ref, defineProps } from 'vue';
import { ElDialog, ElButton } from 'element-plus';

const props = defineProps({
  data: {
    type: Array,
    required: true
  },
  title: {
    type: String,
  }
});

const isVisible = ref(false);

defineExpose({
  show: () => {
    isVisible.value = true;
  },
  hide: () => {
    isVisible.value = false;
  }
});
</script>

<style scoped lang="scss">
.item {
  margin-bottom: 8px;
  background: linear-gradient(114deg,#f2f7ff 8%, #e0ecfc 91%);
border-radius: 6px;
box-shadow: 3px 3px 6px 0px rgba(0,0,0,0.07); 
color: #262626;
font-size: 12px;
padding: 10px 29px 10px 18px;            
}

.item-top, .item-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.item-top{
    margin-bottom: 15px;
}
.item-top-left, .item-top-right, .item-bottom-left, .item-bottom-right {
  display: flex;
  align-items: center;
}

.top-left-img, .top-right-img, .bottom-right-img {
  width: 20px;
  height: 20px;
  margin-right: 8px;
}

.top-right-page, .bottom-right-page {
  margin-left: 0px;
  color: #262626;
}

.bottom-left-text {
  margin-right: 10px;
}
.totalpage{
   color: red; 
}
.top-left-description{
color: #979797;
margin-left: 18px;
}
.color26{
    color: #262626;
}
.colour4f7{
    color: #4f7aff;
}
.item-top-right{
    width: 50px;
    text-align: right;
    display: flex;
    justify-content: flex-start;
}
.item-bottom-right{
    width: 50px;
    text-align: right;
    display: flex;
    justify-content: flex-start;
}
.item-bottom-left-content{
    width: 180px;
    overflow: hidden; 
    text-overflow: ellipsis; 
    white-space: nowrap; 
}
.disfr{
  display: flex;
}
.ac{
  align-items: center;
}
.jc{
  justify-content: center;
}
.jsb{
  justify-content: space-between;
}
</style>
