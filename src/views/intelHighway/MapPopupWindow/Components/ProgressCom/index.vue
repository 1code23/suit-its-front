<template>
  <div class="progress-com-wrapper" v-if="intelHighway.activePage=='emergencyManagement'&&intelHighway.showEventDetailProgress">
  <!-- <div class="progress-com-wrapper"> -->
    <div class="progress-con">
      <div class="progress-line">
        <div class="progress-line-active" :style="`width: ${25*activeIndex<=100?25*activeIndex:'100'}%;border:1px dashed #00FBFE`"></div>
      </div>
      <ul class="data-list">
        <li class="data-item" v-for="(item, index) in dataList" :key="index" @mouseenter="handleMouseEnter(index)" @mouseleave="handleMouseLeave">
          <span :class="`index ${activeIndex>=index?'active':''}`">{{index+1}}</span>
          <div class="text-con">
            <div class="name">{{ item.name }}</div>
            <div class="time">{{ item.time }}</div>
          </div>
          
          <!-- 修改后的弹出内容容器 -->
          <div class="com" v-if="activeItemIndex === index && isComVisible && index > 0" @mouseenter="keepComVisible" @mouseleave="checkComVisibility" >
            <component :is="objComponents[index]"></component>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import VerifyProcess from './Components/VerifyProcess/index.vue';
import DispatchProcess from './Components/DispatchProcess/index.vue';
import DisposalProcess from './Components/DisposalProcess/index.vue';
import FinishProcess from './Components/FinishProcess/index.vue';
const activeIndex = ref(4);
import useStore from '@/store';
const { intelHighway } = useStore();
import moment from 'moment';
// const dataList = ref([
//   { name: '事件发生', time: intelHighway.eventDetail.occurTime?(moment(intelHighway.eventDetail.occurTime).format('YYYY-MM-DD HH:mm:ss')):'' },
//   { name: '事件核实', time: intelHighway.eventDetail.occurTime?(moment(intelHighway.eventDetail.occurTime).format('YYYY-MM-DD HH:mm:ss')):'', component: VerifyProcess },
//   { name: '事件派遣', time: intelHighway.eventDetail.occurTime?(moment(intelHighway.eventDetail.occurTime).format('YYYY-MM-DD HH:mm:ss')):'', component: DispatchProcess },
//   { name: '事件处置', time: intelHighway.eventDetail.dealTime?(moment(intelHighway.eventDetail.dealTime).format('YYYY-MM-DD HH:mm:ss')):'', component: DisposalProcess },
//   { name: '事件结束', time: intelHighway.eventDetail.emergencyEndTime?(moment(intelHighway.eventDetail.emergencyEndTime).format('YYYY-MM-DD HH:mm:ss')):'', component: FinishProcess }
// ]);
// const dataList = ref([
//   { name: '事件发生', time: '2022-02-10 12:00:19' },
//   { name: '事件核实', time: '2022-02-10 12:00:19', component: VerifyProcess },
//   { name: '事件派遣', time: '2022-02-10 12:00:19', component: DispatchProcess },
//   { name: '事件处置', time: '2022-02-10 12:00:19', component: DisposalProcess },
//   { name: '事件结束', time: '2022-02-10 12:00:19', component: FinishProcess }
// ]);
const dataList = ref([
  { name: '事件发生', time: '' },
  { name: '事件核实', time: '', component: VerifyProcess },
  { name: '事件派遣', time: '', component: DispatchProcess },
  { name: '事件处置', time: '', component: DisposalProcess },
  { name: '事件结束', time: '', component: FinishProcess }
]);
// 计算各类事件的最早完成时间
const timeCheck = computed(() => {
  const eventCheckList = intelHighway?.execute?.event_check || [];
  return getEarliestCompletedTime(eventCheckList);
});

const timedispatch = computed(() => {
  const eventDispatchList = intelHighway?.execute?.event_dispatch || [];
  return getEarliestCompletedTime(eventDispatchList);
});

const timedeal = computed(() => {
  const eventDealList = intelHighway?.execute?.event_deal || [];
  return getEarliestCompletedTime(eventDealList);
});

const timeEnd = computed(() => {
  const eventEndList = intelHighway?.execute?.event_end || [];
  return getEarliestCompletedTime(eventEndList);
});
// 提取公共时间处理函数
const getEarliestCompletedTime = (list: any[]) => {
  const completedItems = list.filter(item => 
    item.status === 'completed' && item.recordUpdateDate
  );
  if (!completedItems.length) return '';
  
  const sortedItems = completedItems.sort((a, b) => 
    new Date(a.recordUpdateDate).getTime() - new Date(b.recordUpdateDate).getTime()
  );
  return moment(sortedItems[0].recordUpdateDate).format('YYYY-MM-DD HH:mm:ss');
};

// 更新dataList中的时间
const updateDataListTime = () => {
  const occurTime = intelHighway.eventDetail.occurTime 
    ? moment(intelHighway.eventDetail.occurTime).format('YYYY-MM-DD HH:mm:ss') 
    : '';
  dataList.value = [
    { name: '事件发生', time: occurTime },
    { name: '事件核实', time: timeCheck.value, component: VerifyProcess },
    { name: '事件派遣', time: timedispatch.value, component: DispatchProcess },
    { name: '事件处置', time: timedeal.value, component: DisposalProcess },
    { name: '事件结束', time: timeEnd.value, component: FinishProcess }
  ];
};

// 初始化数据并监听更新（优化后的watch）
watch(
  [
    () => intelHighway?.execute?.event_check,
    () => intelHighway?.execute?.event_dispatch,
    () => intelHighway?.execute?.event_deal,
    () => intelHighway?.execute?.event_end,
    () => intelHighway.eventDetail
  ],
  () => updateDataListTime(),
  { deep: true, immediate: true }
);
// 跟踪当前活动项的索引
const activeItemIndex = ref<number | null>(null);
// 跟踪组件显示状态
const isComVisible = ref(false);

const objComponents = {
  1: VerifyProcess,
  2: DispatchProcess,
  3: DisposalProcess,
  4: FinishProcess
};

// 鼠标进入数据项
const handleMouseEnter = (index: number) => {
  activeItemIndex.value = index;
  // isComVisible.value = true;
  isComVisible.value = index > 0;
};

// 鼠标离开数据项
const handleMouseLeave = () => {
  // 不立即隐藏，等待 checkComVisibility 判断
};

// 鼠标进入弹出组件，保持显示
const keepComVisible = () => {
  isComVisible.value = true;
};

// 鼠标离开弹出组件，检查是否应该隐藏
const checkComVisibility = (e: MouseEvent) => {
  // 检查鼠标是否真的离开了整个数据项
  const relatedTarget = e.relatedTarget as HTMLElement | null;
  const isLeavingToDataItem = relatedTarget?.closest('.data-item');
  
  if (!isLeavingToDataItem) {
    isComVisible.value = false;
    activeItemIndex.value = null;
  }
};
</script>

<style lang="scss" scoped>
.progress-com-wrapper{
  
  width: 918px;
  height: 104px;
  background: rgba(1,49,81,0.8);
  border-radius: 100px 100px 100px 100px;
  
  .progress-con{
    position:relative;
    width: 80%;
    height: 104px;
    margin: auto;
    .progress-line,.data-list{
      position:absolute;
      width: 100%;
      top:30%;
      transform: translateY(-50%);
    }
    .progress-line{
      border:1px dashed #154D81;
      height: 1px;
      .progress-line-active{
        height: 1px;
        position: absolute;
        top: 0;
      }
    }
    .data-list{
      display: flex;
      justify-content: space-between;
      li.data-item{
        position: relative;
       
       
        border-radius: 0px 0px 0px 0px;
        border-radius: 50%;
        font-family: PingFang SC, PingFang SC;
        font-weight: 500;
        font-size: 12px;
        color: #FFFFFF;
        text-align: center;
        font-style: normal;
        text-transform: none;
        .index{
          
          display: inline-block;
          width: 26px;
          height: 26px;
          line-height: 26px;
          border-radius: 50%;
          background: #124F78;
          &.active{
            cursor: pointer;
            background: #004550;
            box-shadow: 0px 4px 4px 0px rgba(0,251,254,0.25);
            border: 1px solid #00FBFE;
          }
        }
      
        .text-con{
          position: absolute;
          left:-90px;
          top:30px;
          .name,.text{
            font-family: PingFang SC, PingFang SC;
            font-weight: 500;
            
            line-height: 20px;
            text-align: center;
            font-style: normal;
            text-transform: none;
            width:200px;
          }
          .name{
            color: #9FD8FF;
            font-size: 14px;
          }
          .text{
            color: #7CB5DB;
            font-size: 12px;
          }
        }
        .com{
          text-align: left;
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          top: 90px;
        //   // 新增样式start
        //   z-index: 10; // 确保在其他元素之上
        //   background-color: rgba(1, 49, 81, 0.9); // 添加背景色，方便用户识别
        //   border-radius: 4px;
        //   padding: 10px;
          width: 305px; // 设置宽度，避免内容溢出
          max-height: 400px; // 设置最大高度
          overflow-y: auto; // 添加垂直滚动条
          overflow-x: auto;
          // // 美化滚动条
          // ::-webkit-scrollbar {
          //   width: 4px;
          //   background: #0077b6 !important;
          // }
          // ::-webkit-scrollbar-track {
          //  background: #0077b6 !important;
          // }
          // ::-webkit-scrollbar-thumb {
          //   background: #0077b6 !important;
          //   border-radius: 2px;
          // }

          /* Webkit browsers (Chrome, Safari) */
          // &::-webkit-scrollbar {
          //   width: 4px !important; /* 滚动条宽度 */
          // }

          // &::-webkit-scrollbar-track {
          //   background: #0077b6; /* 滚动条轨道背景颜色 */
          // }

          // &::-webkit-scrollbar-thumb {
          //   background: red !important; /* 滚动条滑块的颜色 */
          //   border-radius: 4px; /* 滑块圆角 */
          // }

          // &::-webkit-scrollbar-thumb:hover {
          //   background: red !important; /* 滑块悬停时的颜色 */
          // }
          /* Firefox */
          scrollbar-width: thin; /* 滚动条宽度 */
          scrollbar-color: #07385c #a3cae9 !important; /* 滑块颜色 轨道颜色 */
        //  // 新增样式end
        }
      }
    }
  }
 
}
</style>