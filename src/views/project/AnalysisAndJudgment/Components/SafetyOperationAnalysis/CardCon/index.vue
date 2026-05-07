<template>
  <div class="SafetyOperationAnalysis-card-con">
    <div :class="`overview-card ${detail?.color||'blue'}`">
      <div class="title-row">
        <span class="title">{{detail?.name||'--'}}</span>
        <span class="value">{{ detail?.number||'0' }}<span class="unit">{{ detail?.unit }}</span></span>
      </div>
      <!-- <div class="compare-row">
        <div :class="`compare-item ${detail?.ringNum>0?'compare-item-red':''}`">
          <div class="arrow-wrap">
            <span class="arrow up"></span>
            <span class="arrow down"></span>
          </div>
          <span class="label">环比</span>
          <span class="percent down">{{detail?.ringNum||0}}%</span>
        </div>
        <div :class="`compare-item ${detail?.sameNum>0?'compare-item-red':''}`">
          <div class="arrow-wrap">
            <span class="arrow up"></span>
            <span class="arrow down"></span>
          </div>
          <span class="label">同比</span>
          <span class="percent down">{{detail?.sameNum||0}}%</span>
        </div>
      </div> -->
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  detail:{
    type:Object,
    default:()=>{}
  }
})
</script>

<style scoped lang="scss">
.SafetyOperationAnalysis-card-con{
  .overview-card {
    border-radius: 2px;
    padding: 9px;
    height: 70px;
    width: 100%;
    box-sizing: border-box;
    font-family: "PingFang SC", Arial, sans-serif;
    &.blue{
      background: linear-gradient(90deg, #f3f6fd 0%, #e6f0ff 100%);
      .value{
        color: #4d8aff;
      }
    }
    &.yellow{
      background: linear-gradient( 90deg, #FFFAF0 0%, #FEE1B1 100%);
      .value{
        color: #FFA100;
      }
    }
    &.red{
      background: linear-gradient( 90deg, #FFF9F9 0%, #FFE2E2 100%);
      .value{
        color: #FF3338;
      }
    }
    &.purple{
      background: linear-gradient( 90deg, #FEF0FF 0%, #EAC9FF 100%);
      .value{
        color: #CE00FF;
      }
    }
    &.green{
      background: linear-gradient( 90deg, #F3FFF6 0%, #DBFFEC 100%);
      .value{
        color: #00D318;
      }
    }
    &.lightYellow{
      background: linear-gradient( 90deg, #FFFEF3 0%, #FFF8DB 100%);
      .value{
        color:#D0B000
      }
    }
  }
  .title-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 100%;
    font-weight: border;
  }
  .title {
    color: #262626;
    font-size: 16px;
    font-weight: 500;
  }
  
  .value {
    font-size: 20px;
    font-weight: bold;
  }
  .unit {
    font-size: 12px;
    color: #262626;
    margin-left: 2px;
  }
  // .compare-row {
  //   display: flex;
  //   justify-content: space-between;
  //   margin-top: 7px;
  // }
  // .compare-item {
  //   display: flex;
  //   align-items: center;
  //   gap: 2px;
  //   &.compare-item-red{
  //     .arrow.up {
  //       border-top: 8px solid red;
  //       transform: rotate(180deg);
  //       margin-bottom: 5px;
  //     }
  //     .arrow.down {
  //       border-top: 8px solid #D8D8D8;
  //     }
  //     .percent.down {
  //       color: red;
  //       font-size: 15px;
  //       font-weight: 500;
  //     }
  //   }
  // }
  // .arrow-wrap{
  //   width: 15px;
  //   dusplay:flex;
  //   flex-direction: column;
  // }
  // .arrow {
  //   display:block;
  //   width: 0;
  //   height: 0;
  //   border-left: 6px solid transparent;
  //   border-right: 6px solid transparent;
  //   margin-right: 2px;
  // }
  // .arrow.up {
  //   border-top: 8px solid #D8D8D8;
  //   transform: rotate(180deg);
  //   margin-bottom: 5px;
  // }
  // .arrow.down {
  //   border-top: 8px solid #4ecb73;
  // }
  
  // .label {
  //   color: #666;
  //   font-size: 14px;
  //   margin-right: 2px;
  // }
  // .percent.down {
  //   color: #4ecb73;
  //   font-size: 15px;
  //   font-weight: 500;
  // }
}
</style>
