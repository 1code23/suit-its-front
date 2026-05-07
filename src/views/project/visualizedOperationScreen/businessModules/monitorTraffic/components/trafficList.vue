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
        <span class="list-item-title-text">{{ item?.section_name||'--' }}{{ item?.startMileage }}{{ item?.endMileage }}</span>
      </div>
      <div class="list-item-content">
        <span class="list-item-content-item-text">服务水平：</span>
        <span class="list-item-content-item-value">
            一级（vc比：{{item?.vc||'--'}}）
          </span>
          <span class="list-item-content-item-text">拥堵度：</span>
          <span class="list-item-content-item-value">
            Ⅳ级（速度：{{item?.avgSpeed||'--'}}km/h）
          </span>
      </div>
    </div>
    <template v-if='!listData.length'>
      <div class="empty-content">
        <img src="@/assets/img/icon-null.png" alt="" />
        <div class="empty-content-text">暂无数据</div>
      </div>
    </template>
    <!-- 加载状态 -->
    <!-- <div v-if="loading" class="loading">加载中...</div> -->
      <!-- 没有更多数据 -->
      <!-- <div v-if="noMoreData" class="no-more-data">没有更多数据了</div> -->
  <!-- </el-scrollbar> -->
  </div>
  </template>
  <script setup lang="ts">
  import { PropType } from 'vue';
  import { debounce } from 'lodash-es';
  // 定义接口类型
  interface AlarmItem {
    id: number;
    title: string;
    time: string;
    content: string;
    location: string;
    lng: number;
    lat: number;
    iconSrc: string;
    color: string;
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
  watch(props.listData, (newVal) => {
    newList.value = newVal.slice(0, page.value * 10);//初始化假如一页十条数据
      
  }, { deep: true, immediate: true });
  const emit = defineEmits(['itemClick']);
  const handleDetail = (item: any) => {
    emit('itemClick', item);
  };
  const newlistData = ref<any>([
  {
    id: 7,
    title: 'xxxx高速 K12+300 - K12+500路段',
    time: '2024-03-01 10:00:00',
    location: '飞安隧道> 上行> 空间001（K4+101）',
    lng: 111.676333,
    lat: 22.284616,
    color: 'gray'
  },
  {
    id: 8,
    title: 'xxxx高速 K12+300 - K12+500路段',
    time: '2024-03-01 10:00:00',
    location: '飞安隧道> 上行> 空间001（K4+101）',
    lng: 111.676333,
    lat: 22.284616,
    color: 'gray'
  },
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
  .infinite-scroll-container{
    .empty-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 50%;
      div {
        margin-top: 5px;
        font-size: 12px;
        font-weight: 400;
        color: #262626;
        line-height: 17px;
      }
      img {
        width: 56px;
      }
    }
  }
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
            font-size: 14px;
            font-family: Microsoft YaHei, Microsoft YaHei-Bold;
            font-weight: 700;
            text-align: left;
            color: #262626;
            margin: 0 10px;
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
  
          .list-item-content-item-text {
            color: #979797;
          }
  
          .list-item-content-item-value {
            color: #262626;
          }
  
          &:last-child {
            margin-bottom: 0;
          }
        }
      }
.infinite-scroll-container {
  height: calc(100vh - 470px);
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
  