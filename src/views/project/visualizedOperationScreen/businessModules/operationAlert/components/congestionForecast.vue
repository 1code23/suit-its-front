<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-04-24 11:31:09
 * @Description: 
 * @FilePath: \suit-its-front\src\views\project\visualizedOperationScreen\businessModules\operationAlert\components\congestionForecast.vue
 * @LastEditTime: 2025-04-29 17:56:02
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<template>
  <Teleport to="body">
    <div class="main-box">
      <div class="traffic-prediction">
        <div class="prediction-time-list">
          <div class="prediction-title">{{activeName=='congestionWarning'?'拥堵预测':'风险预测'}}</div>
          <el-tag
            v-for="(time, index) in predictionTimes"
            :key="index"
            :color="time.color"
            class="tag-style"
            @click="clickTag(time)"
          >
            {{ time.title }}
          </el-tag>
        </div>
        <!-- <p class="note">
          注：文字底色及数字代表未来路网拥堵预警等级，相应颜色分别代表当前、5分钟后、10分钟后等拥堵路段及拥堵程度
        </p> -->
      </div>
    </div>
  </Teleport>
</template>
<script lang="ts">
export default {
  name: 'congestionForecast'
};
</script>
<script setup lang="ts">
import { ref } from 'vue';
const props = defineProps({
  predictionTimes: { type: Array<predictionTimesType>, default:[] },
  activeName: { type: String, default:'congestionWarning' }
});
//定义predictionTimesType类型
interface predictionTimesType {
  color: string;
  title: string;
}
const emit=defineEmits(['timeTagClick'])
const clickTag=(time)=>{
emit('timeTagClick',time)
}
</script>
<style scoped lang="scss">
.main-box {
  position: fixed;
  left: 0;
  right: 0;
  top: 120px;
  margin: 0 auto;
  width: 400px;
  background-color: aqua;
  text-align: center;
  z-index: 3;
  display: flex;
  justify-content: center;
  align-items: center;
  .traffic-prediction {
    background-color: #f9f9f9;
    padding: 10px 15px;
    border-radius: 5px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
  .prediction-title {
    white-space: nowrap;
  }
  .prediction-time-list {
    display: flex;
    gap: 10px;
    flex-wrap: nowrap;
    margin-top: 5px;
  }
.tag-style{
    color:#ffffff;
    cursor: pointer;
}
  .note {
    font-size: 10px;
    color: #eb0b0b;
    margin-top: 5px;
  }
}
</style>