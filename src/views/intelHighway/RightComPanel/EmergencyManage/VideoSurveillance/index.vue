<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-05-23 17:42:34
 * @Description: 视频监控
 * @FilePath: \suit-its-front\src\views\intelHighway\RightComPanel\EmergencyManage\VideoSurveillance\index.vue
 * @LastEditTime: 2025-05-28 20:13:51
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<!-- 视频监控 -->
<template>
  <CardBg class="card-bg" title='视频监控' :icon="TitleIcon" height="245px">
    <template #con>
      <div class="video-surveillance">
        <!-- <div class="video-box"></div> -->
        <VideoLists/>
      </div>
    </template>
  </CardBg>
</template>

<script lang='ts' setup>
import CardBg from '@/views/intelHighway/Components/CardBg/index.vue'
import TitleIcon from '@/assets/images/intelHighway/rightComPanel/videoSurveillance/titleIcon.png'
import VideoLists from './videoLists.vue'
</script>

<style lang="scss" scoped>
.video-surveillance{
  .video-box{
    width: 100%;
    height: 180px;
    border:1px solid red;
  }
}
</style>