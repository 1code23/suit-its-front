<template>
    <div class="infinite-scroll-container">
      <!-- @scroll="handleScroll" -->
     <!-- <el-scrollbar style="height: calc(100vh - 660px);"> -->
     <div
       v-for="(item,index) in listData"
       :key="item.id"
       class="list-item"
       @click="handleDetail(item)"
     >
       <div class="list-item-title">
        <span class="title-index">{{index+1}}</span>
        <span class="list-item-title-text">
          <span class="text" :title="`${item.name}(${item.startMileage}~${item.endMileage})`">{{ item.name }}({{ item.startMileage }}~{{ item.endMileage }})</span>
          <el-tag style="color: #fff;" :color="`${item.opAlertList?.length > 0?'#ff3338':'#15af15'}`">{{ item.opAlertList?.length > 0?'报警':'正常' }}</el-tag>
        </span>
       </div>
       <div class="list-item-content">
         <span class="list-item-content-item-text">实时温度：</span>
         <span class="list-item-content-item-value">
           {{ item.weatherData?.airTemperature?.toFixed(0)||'--'}}℃
           </span>
           <span class="list-item-content-item-text">降雨量：</span>
           <span class="list-item-content-item-value">
           {{ item.weatherData?.hourlyRainfall?.toFixed(0)||'--'}}mm
           </span>
           <span class="list-item-content-item-text">风力：</span>
           <span class="list-item-content-item-value">
           {{ item.weatherData?.windSpeed?.toFixed(0)||'--' }}km/s
           </span>   <span class="list-item-content-item-text">能见度：</span>
           <span class="list-item-content-item-value">
           {{ item.weatherData?.visibility?.toFixed(0)||'--'}}m
           </span>
       </div>

     </div>
     <!-- 加载状态 -->
     <div v-if="loading" class="loading">加载中...</div>
       <!-- 没有更多数据 -->
       <div v-if="noMoreData" class="no-more-data">没有更多数据了</div>
   <!-- </el-scrollbar> -->
   </div>
   </template>
   <script setup lang="ts">
   import { PropType } from 'vue';
   import { debounce } from 'lodash-es';
   // 定义接口类型
   interface AlarmItem {
     id: number;
     name: string;
     airTemperature:string;
     startMileage: string;
     endMileage:string;
     time: string;
     content: string;
     location: string;
     lng: number;
     lat: number;
     iconSrc: string;
     weatherData:any;
     color: string;
     opAlertList:any
   }
   const props = defineProps({
     listData: {
       type: Array as PropType<AlarmItem[]>,
       default: () => [],
       required: true
     }
   });
   const page = ref(1); // 当前页码
   const loading = ref(false); // 是否正在加载
   const noMoreData = ref(false); // 是否没有更多数据
   const newList = ref<AlarmItem[]>([]);
   const disabled = computed(() => loading.value || noMoreData.value);
   watch(props, (newVal) => {
     newList.value = newVal.listData.slice(0, page.value * 10);//初始化假如一页十条数据

   }, { deep: true, immediate: true });
   const emit = defineEmits(['itemClick']);
   const handleDetail = (item: any) => {
     emit('itemClick', item);
   };
   const newlistData = ref<any>([
  //  {
  //    id: 7,
  //    title: 'xxxx高速 K12+300 - K12+500路段',
  //    time: '2024-03-01 10:00:00',
  //    location: '飞安隧道> 上行> 空间001（K4+101）',
  //    lng: 111.676333,
  //    lat: 22.284616,
  //    color: 'gray'
  //  },
  //  {
  //    id: 8,
  //    title: 'xxxx高速 K12+300 - K12+500路段',
  //    time: '2024-03-01 10:00:00',
  //    location: '飞安隧道> 上行> 空间001（K4+101）',
  //    lng: 111.676333,
  //    lat: 22.284616,
  //    color: 'gray'
  //  },
 ])
  // 加载更多的逻辑
  const loadMore = () => {
       if (disabled.value) return; // 如果正在加载或没有更多数据，则返回
       loading.value = true;
       // 模拟 API 请求
       setTimeout(() => {
         const newData = props.listData.slice(newList.value.length, newList.value.length + 10); // 获取下一页数据
         newList.value = [...newList.value, ...newlistData.value]; // 追加新数据
         // if (newData.length > 0) {

         //   page.value += 1; // 页码加 1
         // } else {
         //   noMoreData.value = true; // 没有更多数据
         // }
         loading.value = false;
       }, 1000);
     };
 //防抖加载更多
 const debounceList=debounce(() => {
       loadMore();
       } ,1000)
  // 手动监听滚动事件
  const handleScroll = (event: Event) => {
   console.log('滚轮事件')
       const container = event.target as HTMLElement;
       const { scrollTop, scrollHeight, clientHeight } = container;
       const threshold = 5; // 距离底部的阈值（单位：px）
       // 判断是否滚动到底部
       if (scrollHeight - (scrollTop + clientHeight) <= threshold) {
         debounceList()
     }
     };

   </script>
   <style lang="scss" scoped>
   .list-item {
         width: 100%;
         padding: 10px 20px;
         background: linear-gradient(114deg, #f2f7ff 8%, #e0ecfc 91%);
         border-radius: 6px;
         box-shadow: 3px 3px 6px 0px rgba(0, 0, 0, 0.07);
         margin-top: 12px;
         margin-bottom: 8px;
         cursor: pointer;
         .title-index{
           color:#4f7aff;
           font-size:16px
         }
         .list-item-title {
           display: flex;
           align-items: center;
           margin-bottom: 12px;
           .list-item-title-text {
             font-size: 13px;
             font-family: Microsoft YaHei, Microsoft YaHei-Bold;
             font-weight: 500;
             text-align: left;
             color: #262626;
             margin: 0 10px;
             white-space: nowrap; /* 防止内容换行 */
            .text{
              display: inline-block;
              vertical-align: middle;
              width:270px;
              overflow: hidden;
              white-space: nowrap;
              text-overflow: ellipsis;
            }
           }

           .list-item-time {
             font-size: 12px;
             font-family: Microsoft YaHei, Microsoft YaHei-Regular;
             font-weight: 400;
             text-align: left;
             color: #979797;
           }
         }

         .list-item-content {
           display: flex;
           align-items: center;
           font-size: 12px;
           font-family: Microsoft YaHei, Microsoft YaHei-Regular;
           font-weight: 400;
           text-align: left;
           margin-bottom: 3px;
           flex-wrap: wrap;
           .list-item-content-item-text {
             color: #979797;
           }

           .list-item-content-item-value {
           margin-right:5px ;
             color: #262626;
             overflow: hidden;
           }

           &:last-child {
             margin-bottom: 0;
           }
         }
       }
 .infinite-scroll-container {
   height: calc(100vh - 440px);
   width: 100%;
   max-width: 600px;
   margin: 0 auto;
   overflow-y: auto;
   // 自定义滚动条样式
   &::-webkit-scrollbar {
     width: 6px;
     background-color: transparent;
   }

   &::-webkit-scrollbar-thumb {
     background-color: #c7c9cc;
     border-radius: 3px;
   }

   &::-webkit-scrollbar-track {
     background-color: transparent;
     border-radius: 3px;
   }
 }
 .loading,
 .no-more-data {
   text-align: center;
   padding: 10px;
   color: #888;
 }
   </style>
