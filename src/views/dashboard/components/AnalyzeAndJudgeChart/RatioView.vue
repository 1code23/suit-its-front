<template>
  <div class="ratioList">
    <div v-for="(item, index) in dataList" :key="index">
      <!-- title -->
      <div class="title" :style="commonStyle">
        <i class="iconfont" :class="item.titleIcon"></i>
        <span>{{ item.title }}</span>
      </div>
      <div class="item" :style="itemStyle">
        <!-- 背景上的图标 -->
        <i class="icon iconfont" :class="iconClass"></i>
        <div class="content" :style="contentStyle">
          <div class="name">
            <div>{{ item.name }}</div>
            <div class="valueUnit">
              <span class="value" :style="commonStyle">{{ item.value }}</span>
              <span class="unit">{{ item.unit }}</span>
            </div>
          </div>
          <div class="ratios" v-if="false">
            <!-- 占比 -->
            <div class="ratioL">
              <div v-for="(itm, idx) in item.ratioL" :key="idx">
                <div class="name">{{ itm.name }}</div>
                <div class="value" :style="commonStyle">{{ itm.value !== undefined ? itm.value + '%' : ''}}</div>
              </div>
            </div>
            <!-- 环比、同比 -->
            <div class="ratioR">
              <div v-for="(itm, idx) in item.ratioList" :key="idx">
                <!-- 图标 -->
                <div class="iconD">
                  <i class="iconfont icon-xiangshang" :class="itm.value > 0 ? 'positive' : ''"></i>
                  <i class="iconfont icon-xiangxia" :class="itm.value < 0 ? 'negative' : ''"></i>
                </div>
                <div class="name">{{ itm.name }}</div>
                <div class="value" :class="itm.value > 0 ? 'positive' : 'negative'">{{ itm.value > 0 ? '+' : '' }}{{ itm.value }}%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
export default {
  name: 'RatioView'
}
</script>
<script setup lang="ts">
import { computed, PropType } from 'vue';

const props = defineProps({
  dataList: {
    type: Array as PropType<any[]>,
    default: () => []
  },
  iconClass: {
    type: String,
    default: 'icon-a-zu26656'
  },
  bgColors: {
    type: Array as PropType<string[]>,
    default: () => ['#f3faff', '#dbe4ff']
  },
  color: {
    type: String,
    default: '#4F7AFF'
  },
  contentWidth: {
    type: String,
    default: '12vw'
  },
  contentHeight: {
    type: String,
    default: '5.0vh'
  },
  itemHeight: {
    type: String,
    default: '6.5vh'
  }
})

  const itemStyle = computed(() => {
    return {
      height: props.itemHeight,
      backgroundImage: 'linear-gradient(90deg,' + props.bgColors.join(',') + ')',
    }
  })

  const contentStyle = computed(() => {
    return {
      // width: props.contentWidth,
      minWidth: props.contentWidth,
      height: props.contentHeight
    }
  })

  const commonStyle = computed(() => {
    return {
      color: props.color
    }
  })
</script>
<style lang="scss" scoped>
.ratioList {
  .title {
    i {
      margin-right: 4.95px;
      font-size: 12px;
    }
    span {
      font-size: 12px;
    }
  }

  .item {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    box-sizing: border-box;
    border-radius: 2px;
    margin-bottom: 6px;

    // 背景图标
    & > .iconfont {
      font-size: 48px;
      color: rgb(255, 255, 255, 0.24);
      position: absolute;
      right: 0;
      bottom: 0;
    }

    .content {
      display: flex;
      flex-flow: column;
      justify-content: space-between;

      .name {
        display: flex;
        justify-content: space-between;
        align-items: center;

        & > div:first-child {
          font-size: 12px;
          color: #262626;
          letter-spacing: -0.07px;
        }

        .valueUnit {
          .value {
            font-size: 20px;
            letter-spacing: -0.12px;
          }
          .unit {
            font-size: 12px;
            color: #262626;
          }
        }
      }

      .ratios {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .ratioL, .ratioR {
          display: flex;
          justify-content: space-between;
          align-items: center;

          & > div {
            display: flex;
            align-items: center;
            justify-content: center;

            .name, .value {
              font-size: 12px;
              letter-spacing: -0.07px;
              line-height: 16px;
            }

            .name {
              color: #262626;
              margin-right: 6px;
            }
          }
        }

        .ratioR {
          & > div {
            margin-right: 10px;
            .iconD {
              display: flex;
              flex-flow: column;
              margin-right: 2px;

              i {
                display: block;
                font-size: 8px;
                color: #D8D8D8;
              }
            }

            .positive {
              color: #ff3338 !important;
            }

            .negative {
              color: #15af15 !important;
            }

            &:last-child {
              margin-right: 0;
            }
          }
        }
      }
    }
  }
}
</style>
