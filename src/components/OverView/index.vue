<template>
  <div class="overView" :style="{width: width}">
    <div v-if="title" class="title" :style="{background: titleBackground}">
      {{ title }}
    </div>
    <div class="list" :style="{width: width, height: height}">
      <div
        v-for="(item, index) in dataList"
        :key="index"
        class="item"
        :style="itemStyle"
      >
        <!-- 背景上的图标 -->
        <i class="icon iconfont" :class="iconClass"></i>
        <div class="content" :style="contentStyle">
          <div class="name">
            <div>{{ item.name }}</div>
            <div class="valueUnit">
              <span class="value" :style="{color: titleBackground}">{{ item.value }}</span>
              <span class="unit">{{ item.unit }}</span>
            </div>
          </div>
          <div class="ratioList">
            <div class="ratio" v-for="(itm, idx) in item.ratioList" :key="idx">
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

</template>
<script lang="ts">
export default {
  name: 'OverView'
}
</script>
<script setup lang="ts">
import { computed, PropType } from 'vue';

const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  titleBackground: { // title的背景颜色、value的color
    type: String,
    default: ''
  },
  width: {
    type: String,
    default: '245.76px'
  },
  height: {
    type: String,
    default: '26vh'
  },
  itemWidth: {
    type: String,
    default: '245.76px'
  },
  itemHeight: {
    type: String,
    default: '8vh'
  },
  dataList: {
    type: Array as PropType<Array<any>>,
    default: () => []
  },
  itemBackground: {
    type: Array as PropType<Array<string>>,
    default: () => ['#e9efff', '#bfcfff']
  },
  iconClass: {
    type: String,
    default: ''
  },
  contentWidth: {
    type: String,
    default: '205.44px'
  },
  contentHeight: {
    type: String,
    default: '5.5vh'
  },
  paddingHor: {
    type: Number,
    default: 16
  },
  paddingVer: {
    type: Number,
    default: 24
  },
  itemStyleObj: {
    type: Object,
    default: () => ({})
  }
})

  const itemStyle = computed(() => {
    return {
      width: props.itemWidth,
      height: props.itemHeight,
      backgroundImage: 'linear-gradient(90deg,' + props.itemBackground.join(',') + ')',
      ...props.itemStyleObj,
    }
  })

  const contentStyle = computed(() => {
    return {
      width: props.contentWidth,
      height: props.contentHeight
    }
  })
</script>
<style lang="scss" scoped>
.overView {
  .title {
    color: #FFFFFF;
    line-height: 23px;
    text-align: center;
    border-radius: 2px 2px 0px 0px;
    margin-bottom: 8px;
  }

  .list {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    .item {
      position: relative;
      // padding: 18px 16px;
      display: flex;
      justify-content: center;
      align-items: center;
      box-sizing: border-box;

      & > .iconfont {
        font-size: 61px;
        color: rgb(255, 255, 255, 0.24);
        // margin: auto 0 0 auto;
        position: absolute;
        right: 0;
        bottom: 0;
      }

      .content {
        display: flex;
        flex-flow: column;
        justify-content: space-between;
        z-index: 1;
        // flex-shrink: 0;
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

        .ratioList {
          display: flex;
          justify-content: space-between;
          align-items: center;

          .ratio {
            display: flex;
            align-items: center;
            justify-content: center;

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
          }

          .name, .value {
            font-size: 12px;
            letter-spacing: -0.07px;
            line-height: 16px;
          }

          .name {
            color: #262626;
            margin-right: 2px;
          }
        }
      }
    }
  }
}
</style>
