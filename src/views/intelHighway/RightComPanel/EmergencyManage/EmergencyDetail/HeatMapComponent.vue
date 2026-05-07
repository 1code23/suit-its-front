<template>
  <div class="heatmap-container" :style="gridStyle">
    <!-- 左上角角落块 -->
    <div class="corner-block sticky-col sticky-row"></div>
    <LineNoData v-if="xData.length<=0" style="margin-top:-20px"></LineNoData>
    <template v-else>

    <!-- Y轴标签（固定列） -->
    <div v-for="(label, index) in yData" :key="`y-label-${index}`" class="y-axis-label sticky-col" :style="{ 'grid-row': index + 2 }">
      {{ label }}
    </div>
    <!-- X轴标签（固定行） -->
      <el-tooltip 
      v-for="(label, index) in xData" 
      :key="`x-label-${index}`" 
      :content="label" 
      :placement="tooltipPlacement"
      effect="light"
      :disabled="isDisabled"
    >
      <div class="x-axis-label sticky-row" :style="{ 'grid-column': index + 2, width: '60px',height:'20px' }">
        {{ label }}
      </div>
      </el-tooltip>
    <!-- <div v-for="(label, index) in xData" :key="`x-label-${index}`" class="x-axis-label sticky-row" :style="{ 'grid-column': index + 2 }">
      {{ label }}
    </div> -->

    <!-- 网格单元格 -->
   <el-tooltip
      v-for="(value, index) in flatGridData"
      :key="`cell-${index}`"
      :placement="placement"
      effect="light"
      :disabled="isDisabled"
    >
      <template #content>
        <div class="tooltip-content">
          <div class="tooltip-title">路况信息</div>
          <div><span>路段：</span>{{ getTooltipData(index).xLabel }}</div>
          <div><span>时间：</span>{{ getTooltipData(index).yLabel }}</div>
          <div><span>状态：</span>{{ getTooltipData(index).statusText }}</div>
        </div>
      </template>
      <div
        :class="['grid-cell', getStatusClass(value), getRowBorderClass(index)]"
        :style="getCellStyle(index)"
      >
      </div>
    </el-tooltip>
    </template>
  </div>
</template>

<script setup lang='ts'>
import { ref, computed, watch } from 'vue';
import LineNoData from '@/components/LineNoData/index.vue'
// 定义组件接收的props
const props = defineProps({
  xData: {
    type: Array,
    default: () => []
  },
  yData: {
    type: Array,
    default: () => []
  },
  gridData: { //中间网格数据
    type: Array,
    default: () => []
  },
  borderedRows: { //需要添加虚线边框的行索引
    type: Array,
    default: () => []
  },
  tooltipPlacement: { // 提示框配置
    type: String,
    default: 'top'
  },
  isDisabled: { // 是否禁用鼠标悬浮
    type: Boolean,
    default: false
  }
});

// 计算扁平网格数据
const flatGridData = computed(() => props.gridData.flat() || []);

// 计算网格样式
const gridStyle = computed(() => {
  const colCount = props.xData.length;
  const rowCount = props.yData.length;
  return {
    '--col-count': colCount,
    '--row-count': rowCount,
    gridTemplateColumns: `auto repeat(${colCount}, 1fr)`,
    gridTemplateRows: `auto repeat(${rowCount}, 1fr)`,
  };
});

// 获取单元格样式
const getCellStyle = (index: number) => {
  const colCount = props.xData.length;
  if (colCount === 0) return {};
  
  const row = Math.floor(index / colCount) + 2;
  const col = (index % colCount) + 2;
  return {
    'grid-row': row,
    'grid-column': col,
  };
};

// 根据状态值获取样式类名
const getStatusClass = (value: number): string => {
  switch (value) {
    case 4: return 'status-green';
    case 3: return 'status-yellow';
    case 2: return 'status-orange';
    case 1: return 'status-red';
    default: return '';
  }
};
// 获取行边框类
const getRowBorderClass = (index: number): string => {
  const colCount = props.xData.length;
  const rowIndex = Math.floor(index / colCount);
  if (props.borderedRows.includes(rowIndex)) {
    return 'row-border';
  }
  return '';
};

// 监听props数据变化，重新计算相关数据
watch([() => props.xData, () => props.yData, () => props.gridData], () => {
  // 这里不需要显式操作，因为flatGridData和gridStyle都是计算属性，会自动更新
  // console.log('数据已更新，重新渲染热力图',props.xData.length);
});
// 获取提示框数据
const getTooltipData = (index: number) => {
  const colCount = props.xData.length;
  if (colCount === 0) return {
    xLabel: '暂无数据',
    yLabel: '暂无数据',
    statusText: '暂无数据'
  };
  
  const rowIndex = Math.floor(index / colCount);
  const colIndex = index % colCount;
  
  const xLabel = props.xData[colIndex] || `列${colIndex}`;
  const yLabel = props.yData[rowIndex] || `行${rowIndex}`;
  const cellValue = props.gridData[rowIndex]?.[colIndex] || -1;
  // 状态文本映射
  const statusTextMap = {
    4: '畅通',
    3: '轻度拥堵',
    2: '中度拥堵',
    1: '重度拥堵'
  };
  
  return {
    xLabel,
    yLabel,
    statusText: statusTextMap[cellValue] || `未知(${cellValue})`
  };
};
// 计算提示框位置
const placement = computed(() => props.tooltipPlacement);
</script>

<style lang="scss" scoped>
// 样式保持不变，无需修改
.heatmap-container {
  width: 100%;
  height: 250px;
  background-color: #0c2a4d;
  overflow: auto;
  box-sizing: border-box;
  display: grid;
  gap: 8px;
  padding-right: 5px;
  /* Webkit浏览器滚动条样式 */
  &::-webkit-scrollbar {
    width: 4px !important;
  }
  
  &::-webkit-scrollbar-track {
    background: #bad1f3;
  }
  
  &::-webkit-scrollbar-thumb {
    background: #c7c9cc !important;
    border-radius: 4px;
  }
  
  &::-webkit-scrollbar-thumb:hover {
    background: #c7c9cc !important;
  }
  
  /* Firefox滚动条样式 */
  scrollbar-width: thin;
  scrollbar-color: #bad1f3 #f1f1f1 !important;
}

.sticky-col {
  position: sticky;
  left: 0;
  z-index: 1;
  background-color: #0c2a4d;
}

.sticky-row {
  position: sticky;
  top: 0;
  z-index: 1;
  background-color: #0c2a4d;
}

.corner-block {
  grid-row: 1;
  grid-column: 1;
  z-index: 2;
}

.x-axis-label,
.y-axis-label {
  color: #a2b0c4;
  font-family: sans-serif;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
}

.y-axis-label {
  grid-column: 1;
  justify-content: flex-end;
  padding-right: 10px;
}

.x-axis-label {
  grid-row: 1;
  display: flex;
  align-items: center;
  justify-content: start;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.grid-cell {
  // min-width: 10px;
  // min-height: 20px;
  // min-width:120px;
  // min-height:80px;
  width: 60px;
  height: 20px;
  border-radius: 5px;
}

.status-green {
  background-color: #47FF99;
}
.status-yellow {
  background-color: #FFEA47;
}
.status-orange {
  background-color: #FF9147;
}
.status-red {
  background-color: #FF1F1F;
}
.row-border {
  position: relative;
  border: 4px dashed #fff;
  padding: 0px;
}
</style>