<template>
   <div>
    <div class="titleContainer" style="margin:16px 0px 0px;">
      <span class="titleClass">{{title}}</span>
      <span class="hrClass"></span>
    </div>
   </div>
  <div class="block-container">
    <div v-for="(item, index) in topData" :key="index" class="item-block">
<!--      <img :src="item.image" alt="Image" class="item-image" />-->
      <div class="item-content">
        <div class="item-title">{{ item.title }}</div>
        <div class="item-info">
          <div class="desc" v-if="item.info3">
            <el-tooltip class="item-tooltip" effect="dark" :content="item.info3">
              <el-icon color="#4f7aff"><QuestionFilled /></el-icon>
            </el-tooltip>
          </div>
          <div class="uniClass">
            <span :style="{color: item.textcolor ? item.textcolor : '#ff0000'}">{{ item.info }}</span>
            <span class="danwei">{{ item.info2 }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
<!--  <span class="hrClass"></span>-->
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ElTooltip, ElIcon } from 'element-plus';
import { QuestionFilled } from '@element-plus/icons-vue';

// 定义数据类型
interface TopDataItem {
  image: string;
  title: string;
  info: string;
  info2?: string;
  info3?: string;
}
// 定义 props
const props = defineProps<{
  topData: TopDataItem[];
  title: string;
}>();
</script>

<style scoped lang="scss">
.hrClass{
  width: 100%;
  height: 0px !important;
  border: 1px solid #bfbfbf;
  display: inline-block;
}
.block-container{
    display: flex;
    align-items: center;
    justify-content: space-around;
    // margin: 0px 25px;
    margin-top: 10px;
}
.item-content{
    display: flex;
    align-items: center;
}
.item-block {
    background-color: #d9edff;
    border-radius: 7px;
    display: flex;
    align-items: center;
    padding: 10px 37px;
    margin: 10px 0;
  }
  .item-title{
    font-size: 16px;
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    font-weight: 400;
    text-align: left;
    color: #2c2c2c;
  }
  .item-image {
    width: 24px;
    height: 24px;
    margin-right: 12px;
  }

  .item-info-container {
    display: flex;
    align-items: center;
  }

  .item-info {
    display: flex;
    margin-right: 12px;
  }
  .desc{
    margin: 0 0px  0px 5px;
  }
  .uniClass{
    font-weight: 700;
    color: #ff0000;
    font-size: 16px;
    margin-left: 24px;
  }
  .danwei{
    font-weight: 400;
    font-size: 12px;
    color: #2c2c2c;
    margin-left: 4px;
  }
  .titleClass{
    font-size: 16px;
    font-weight: 400;
    color: #4f7aff;
    padding-bottom: 10px;
    border-bottom: 4px solid #4f7aff;
    margin: 0 0 0 25px;
  }
.markLine {
  width: 0;
  height: 10px;
  border-left: 3px solid #4f7aff; // 使用 border-left 来实现标记线
  margin-right: 8px; // 标记线与标题之间的间距
  margin-top: 6px;
}
</style>
