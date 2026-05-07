<!-- 进度条 -->
<template>
  <div class="progress-com-wrapper">
    <div class="progress-con">
      <div class="progress-line">
        <div class="progress-line-active" :style="`width: ${25*activeIndex<=100?25*activeIndex:'100'}%;border:1px dashed #00FBFE`"></div>
      </div>
      <ul class="data-list">
        <li class="data-item" v-for="(item,index) in dataList" :key="index">
          <span :class="`index ${activeIndex>=index?'active':''}`" @mouseenter="handleMouseEnter(index)" @mouseleave="handleMouseLeave">{{index+1}}</span>
          <div class="text-con">
            <div class="name">{{ item.name }}</div>
            <div class="time">{{ item.time }}</div>
          </div>
          <!-- <div class="com" v-if="item.component">
            <component :is="item.component"></component>
          </div> -->
          <div class="com" v-if="isShowCom&&index===mouseIndex">
            <component :is="isShowCom"></component>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script lang="ts" setup>
import VerifyProcess from './Components/VerifyProcess/index.vue'//核实
import DispatchProcess from './Components/DispatchProcess/index.vue'//派遣
import DisposalProcess from './Components/DisposalProcess/index.vue'//处置
import FinishProcess from './Components/FinishProcess/index.vue'//结束
const activeIndex = ref(4);
const dataList = ref([
  {
    name:'事件发生',
    time:'2022-02-10 12:00:19'
  },
  {
    name:'事件核实',
    time:'2022-02-10 12:00:19',
    component:VerifyProcess
  },
  {
    name:'事件派遣',
    time:'2022-02-10 12:00:19',
    component:DispatchProcess
  },
  {
    name:'事件处置',
    time:'2022-02-10 12:00:19',
    component:DisposalProcess
  },
  {
    name:'事件结束',
    time:'2022-02-10 12:00:19',
    component:FinishProcess
  }
])


const isShowCom = shallowRef()
const mouseIndex = ref()
const objComponents = {
  1:VerifyProcess,
  2:DispatchProcess,
  3:DisposalProcess,
  4:FinishProcess
}
// 鼠标进入
const handleMouseEnter =(index)=>{
  mouseIndex.value = index
  isShowCom.value = objComponents[index]
}
// 鼠标离开
const handleMouseLeave =()=>{
  isShowCom.value = null
}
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
        }
      }
    }
  }
 
}
</style>