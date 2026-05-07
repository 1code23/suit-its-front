<template>
  <el-drawer v-model="drawerVisible" @close="close" :destroy-on-close="true" :size="'35%'" class="drawerVue">
    <template #header>
      <h4>{{ title }}</h4>
    </template>
    <template #default>
      <div class="container">
        <div class="top">
          <div class="item" v-for="(item, index) in showDataList" :key="index">
            <div class="name">{{ item.name }}</div>
            <div class="value">{{ item.value }}</div>
          </div>
        </div>
        <el-tabs v-model="currentTabPanel" @tab-click="handleClick">
          <el-tab-pane v-for="(item, index) in tabPaneList" :key="index" :label="item.label" :name="item.label">
            <div class="content">
              <MultiyChart v-if="currentTabPanel === item.label" :id="'paneChart'" :xAxisDataList="xAxisDataList" :data="chartData" :yAxisLabels="yAxisLabels" />
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>
    </template>
    <template #footer>
      
    </template>
  </el-drawer>
</template>
<script lang="ts">
export default {
  name: 'DrawerVue'
}
</script>
<script setup lang="ts">
import { computed, PropType, ref } from 'vue';

const props = defineProps({
  title: {
    type: String,
    default: '路段指标趋势'
  },
  visible: {
    type: Boolean,
    default: true
  },
  showDataList: {
    type: Array as PropType<any[]>,
    default: () => [
      {name: '路段', value: 'k12+300+k13+300'},
      {name: '评价月份', value: '2024年6月'},
      {name: '累计救援工单数', value: '80 辆'}
    ]
  },
  tabPaneList: {
    type: Array as PropType<any[]>,
    default: () => [
      {label: '累计救援工单数'}
    ]
  },
  currTabPanel: {
    type: String,
    default: '累计救援工单数'
  },
  xAxisDataList: {
    type: Array as PropType<string[]>,
    default: () => ['2024-1', '2024-3', '2024-5', '2024-7', '2024-9', '2024-11']
  },
  chartData: {
    type: Array as PropType<any[]>,
    default: () => [
    [20, 60, 30, 24, 16, 10],
    [80, 70, 56, 40, 24, 20],
    [60, 50, 44, 30, 20, 10]
  ]
  },
  yAxisLabels: {
    type: Array as PropType<string[]>,
    default: () => ['累计救援工单数', '环比(%)', '同比(%)']
  }
})
const emits = defineEmits(['update:visible', 'tabClickHandle'])

  let drawerVisible = computed(() => {
    return props.visible
  });
  function close() {
    emits('update:visible', false)
  }

  let currentTabPanel = computed(() => {
    return props.currTabPanel
  })

  function handleClick(val: any) {
    emits('tabClickHandle', val)
  }
</script>
<style scoped lang="scss">
.el-drawer {
  .el-drawer__header {
    h4 {
      margin: 0 !important;
    }
  }
  .el-drawer__body {
    background-color: #ffffff;
  }
}

.container {
  width: 100%;
  .top {
    display: flex;
    justify-content: space-between;
    margin-bottom: 20px;
    .item {
      font-size: 12px;
      padding-left: 19px;
      border-left: 1px solid #D9D9D9;
      flex: 1;
      .name {
        color: #8c8c8c;
      }
      .value {
        color: #262626;
      }

      &:first-child {
        border: none;
        padding-left: 0;
      }
    }
  }
  
}

:deep(.el-tabs) {
  border: 1px solid #D9D9D9;

  .el-tabs__header {
    
    .el-tabs__nav-wrap {
      .el-tabs__nav-scroll {
        padding-left: 20px;

        .el-tabs__item {
          width: auto;
        }
      }
    }
  }

  .el-tabs__content {
    width: 100%;
    height: 330px;
    padding: 17px 20px;

    .el-tab-pane {
      width: 100% !important;
      height: 100% !important;

      .content {
        width: 100%;
        height: 100%;

        #paneChart {
          width: 100% !important;
          height: 100% !important;

          & > div {
            width: 100% !important;
            height: 100% !important;

            canvas {
              width: 100% !important;
              height: 100% !important;
            }
          }
        }
      }
    }
  }
}

</style>
<style lang="scss">
.drawerVue {
  .el-drawer__header {
    background: #FAFAFA;
    margin-bottom: 0 !important;
    color: #333333 !important;
    padding-top: 0;
    line-height: 50px;
  }
}
</style>