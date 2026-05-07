<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-05-14 10:31:20
 * @Description: 
 * @FilePath: \suit-its-front\src\views\intelHighway\index.vue
 * @LastEditTime: 2025-05-29 14:14:10
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<script setup lang="ts">
import TopComPanel from './TopComPanel/index.vue'
import LeftComPanel from './LeftComPanel/index.vue'
import RightComPanel from './RightComPanel/index.vue'
import BottomComPanel from './BottomComPanel/index.vue'
import MapPanel from './mapPanel/index.vue'
import panelCom from './panelCom/index.vue'
// import useBaiduMap from '@/views/intelHighway/useBaiduMap';

// const mapBaiduMethods = useBaiduMap('intelHighway',{
//   center: { lng: 111.388205, lat: 22.248484 },
//   autoInit:true
// })
</script>

<template>
  <div class="intelHighway"  id="popUpRoot" >
    <div class="left-border"></div>
    <div class="right-border"></div>
    <div class="top-border"></div>
    <div class="bottom-border"></div>
    <MapPanel/>
    <!-- 顶部 -->
    <TopComPanel/>
    <!-- 左侧 -->
    <LeftComPanel/>
    <!-- 右侧 -->
    <RightComPanel/>
    <!-- 底部 -->
    <BottomComPanel/>
    <!-- 中间 -->
     <panelCom/>
     
  </div>
</template>

<style scoped lang="scss">

.intelHighway{
  width: 1920px;
  min-height:1080px;
  color: #fff;
  
  &::after{
    content: '';
    display:inline-block;
    width: 1544px;
    height: 71px;
    position: absolute;
    bottom: 0;
    left:50%;
    transform: translateX(-50%);
    background: url('@/assets/images/intelHighway/perception/bottomImg.png') no-repeat center;
    z-index: 0;
  }
  .left-border,.right-border{
    width: 10px;
    height: 1080px;
    position: absolute;
    z-index: 1;
  }
  .left-border{
    left: 0;
    top: 0;
    background: url('@/assets/images/intelHighway/leftBorder.png') no-repeat center;
    background-size: 100% 100%;
  }
  .right-border{
    right: 0;
    top: 0;
    background: url('@/assets/images/intelHighway/rightBorder.png') no-repeat center;
    background-size: 100% 100%;
  }
  .top-border,.bottom-border{
    width: 100%;
    height: 14px;
    position: absolute;
    z-index: 1;
  }
  .top-border{
    left: 0;
    top: 0;
    background: url('@/assets/images/intelHighway/topBorder.png') no-repeat center;
    background-size: 100% 100%;
  }
  .bottom-border{
    left: 0;
    bottom: 0;
    background: url('@/assets/images/intelHighway/bottomBorder.png') no-repeat center;
    background-size: 100% 100%;
  }
}
</style>
