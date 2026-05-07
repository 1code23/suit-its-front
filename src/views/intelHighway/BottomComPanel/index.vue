<template>
  <div class="bottom-com-panel">
    <ul class="bottom-list">
      <li v-for="(item,index) in bottomList" :key="index">
        <div :class="`list-item ${item.code==tabActive?'active':''}`" @click='handleClick(item)'>
          <div :class="`img ${item.code==tabActive?'itemActive':''}`">
            <img :style="index==3?'height:124px':''"  :src="getAssetsFile(`images/intelHighway/bottomPanel/icon${index+1}${item.code==tabActive?'Active':''}.png`)"/>
          </div>
          <!-- <img class="img" :src="getAssetsFile(`images/intelHighway/bottomPanel/icon${index+1}.png`)"/> -->
          <div class="name">{{item.name}}</div>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup lang='ts'>
import useStore from '@/store';
const { intelHighway } = useStore();
import {getAssetsFile} from '@/utils/index'
import { useRouter } from 'vue-router';
const router = useRouter();
const tabActive = ref('comprehensiveOverview')
const bottomList = ref([
  {
    name:'综合概览',
    code:'comprehensiveOverview'
  },{
    name:'交通运行',
    code:'trafficOperation'
  },{
    name:'应急管理',
    code:'emergencyManagement'
  },{
    name:'智慧隧道',
    code:'smartTunnel'
  }
])
const handleClick = (item:any) => {
  if(item.code === "smartTunnel") {
    const baseUrl = window.location.origin;  // 获取当前域名
    const path = '/bigPage/index'
    let childPath = import.meta.env.VITE_APP_PATH
    if(childPath) childPath = `/${import.meta.env.VITE_APP_PATH}`
    window.open(`${baseUrl+childPath}/#${path}`, '_blank');
  } else {
    tabActive.value = item.code
    intelHighway.showEventDetailProgress=false
    intelHighway.activePage = item.code
  }
}
</script>

<style lang='scss' scoped>
*{
  margin: 0;
  padding: 0;
}
ul,li{
  list-style: none;
}
.bottom-com-panel{
  z-index: 1;
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  .bottom-list{
    display: flex;
    li{
      .list-item{
        cursor: pointer;
        display: flex;
        flex-direction: column;
        &.active{
          .name{
            width: 175px;
            height: 71px;
            background: url('@/assets/images/intelHighway/bottomPanel/bottom-bg-active.png') no-repeat center;
          }
        }
        .img{
          position: relative;
          width: 124px;
          height: 134px;
          display: inline-block;
          margin: auto;
          margin-bottom: 5px;
          &.itemActive{
            transform: scale(1.2);
          }
          img{
            position: absolute;
            bottom: 0;
            width: 100%;
            height: 100%;
          }
        }
        .name{
          cursor: pointer;
          width: 175px;
          height: 54px;
          line-height: 54px;
          background: url('@/assets/images/intelHighway/bottomPanel/bottom-bg.png') no-repeat center;
          text-align: center;

          font-family: PingFang SC, PingFang SC;
          font-weight: 500;
          font-size: 20px;
          text-shadow: 0px 4px 4px rgba(0,0,0,0.25);
          text-align: center;
          font-style: normal;
          text-transform: none;
          // background: linear-gradient(90deg, #FFFFFF 0%, #1372D6 100%);
        }
      }

    }
  }
}
</style>
