<template>
  <div class="table-con-container">
    <!-- 表头 -->
    <div class="table-title" ref="tableTitle">
      <span
        v-for="(item, index) in tableHeader"
        :key="index"
        :class="['header-col', item.width ? 'fixed-width' : 'flex-col']"
        :style="item.width ? { width: item.width } : ''"
      >
        {{ item.label }}
      </span>
    </div>
    
    <!-- 滚动容器 -->
    <div class="scroll-wrapper" :style="{ height: height, overflow: 'hidden' }">
      <div class="scroll-content" :style="{ transform: `translateY(${-scrollTop}px)` }">
        <div
          class="body-row"
          v-for="(item, index) in doubledData"
          :key="index"
          :class="['body-row', getRowClass(index), { 'selected-row': isSelected(index).value }]"
          @click="handleClick(item, index)" 
        >
          <div
            class="body-col"
            v-for="(itemCon, indexCon) in tableHeader"
            :key="indexCon"
            :class="['body-col', itemCon.width ? 'fixed-width' : 'flex-col']"
            :style="itemCon.width ? { width: itemCon.width } : ''"
          >
            <!-- 序号列特殊处理 -->
              <!-- v-if="itemCon.prop === 'CustomSerialNumberField'" -->
            <div
              v-if="itemCon.prop === 'CustomSerialNumberField'"
              class="customfieldClass"
              :style="`width: ${itemCon.width || '50px'};`"
            >
              {{ index % tableData.length + 1 }}
            </div>
            
            <!-- 数据列 -->
            <el-tooltip
              v-else-if="shouldShowTooltip(itemCon, item)"
              popper-class="table-con-pop"
              effect="dark"
              placement="top"
            >
              <template #default> <div style="white-space: nowrap;overflow: hidden;text-overflow: ellipsis;">{{ getCellContent(item, itemCon) }}</div> </template>
              <template #content>{{ getCellContent(item, itemCon) }}</template>
            </el-tooltip>
            
            <span v-else>
              {{ getCellContent(item, itemCon) || '-' }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick, watch } from 'vue';
import { ElTooltip } from 'element-plus';

const props = defineProps({
  tableHeader: { 
    type: Array, 
    default: () => [] 
  },
  tableData: { 
    type: Array, 
    default: () => [] 
  },
  height: { 
    type: String, 
    default: '200px' 
  },
  isActiveRow: { 
    type: Boolean, 
    default: false 
  },
  rowMinHeight: { 
    type: String, 
    default: '35px' 
  }
});

const emits = defineEmits(['handleClickRow']);

// 选中行下标（-1表示未选中）
const selectedIndex = ref(-1);
// 计算属性：当前行是否被选中
const isSelected = (index) => computed(() => selectedIndex.value === index);
const handleClick = (item, index) => {
 if(!props.isActiveRow){return}
 clearInterval(timer); // 点击时先清理现有定时器
 const isCurrentSelected = selectedIndex.value === index;
  if (isCurrentSelected) {
    // 点击已选中行：取消选中，恢复滚动
    selectedIndex.value = -1;
    startAutoScroll(); // 恢复滚动
  } else {
    // 点击新行：选中当前行，停止滚动
    selectedIndex.value = index;
    // clearInterval(timer); // 停止滚动
  }
  // 通知父组件选中状态和行数据
  emits('handleClickRow', { 
    row: item, 
    isSelect: selectedIndex.value !== -1 // 选中状态
  });
}
// 双倍数据实现无缝滚动
const doubledData = computed(() => [...props.tableData, ...props.tableData]);

// 滚动状态
const scrollTop = ref(0);
const rowHeight = ref(Number(props.rowMinHeight.replace('px', '')) || 35);
const totalRows = ref(0);
let timer = null;

// 生命周期钩子
onMounted(() => {
  nextTick(() => {
    totalRows.value = props.tableData.length;
    startAutoScroll();
  });
});

// 自动滚动逻辑
const startAutoScroll = () => {
  if (totalRows.value === 0 || selectedIndex.value !== -1 /* 有选中行 */ ) {
    return;
  }
  // 清理可能存在的旧定时器（确保唯一）
  clearInterval(timer);
  timer = setInterval(() => {
    scrollTop.value = (scrollTop.value + rowHeight.value) % (totalRows.value * rowHeight.value);
  }, 2000); // 固定间隔，避免速度变快
};

// 监听数据变化
watch(() => props.tableData, () => {
  clearInterval(timer);
  totalRows.value = props.tableData.length;
  scrollTop.value = 0;
  startAutoScroll();
}, { deep: true });
// 监听选中状态变化（可选，如需额外逻辑）
watch(selectedIndex, (newVal) => {
  if (newVal === -1) {
    startAutoScroll(); // 取消选中时恢复滚动
  } else {
    clearInterval(timer); // 选中时停止滚动
  }
});
// 清理定时器
onUnmounted(() => clearInterval(timer));

// 单元格内容处理
const getCellContent = (item, itemCon) => {
  if (itemCon.render) {
    return h(itemCon.render, { row: item, column: itemCon });
  }
  return item[itemCon.prop] || '-';
};

// 行样式处理
const getRowClass = (index) => {
  const originalIndex = index % props.tableData.length;
  return `body-row ${originalIndex % 2 === 0 ? 'even-row' : 'odd-row'}`;
};

// 工具提示判断
const shouldShowTooltip = (itemCon, item) => {
  return !itemCon.noTooltip && (itemCon.render || item[itemCon.prop]);
};
</script>

<style lang="scss" scoped>
.table-con-container {
  width: 100%;
  font-family: 'Source Han Sans CN';
  box-sizing: border-box;
  overflow: hidden;

  .table-title {
    display: flex;
    align-items: center;
    min-height: 35px;
    background: rgba(19, 84, 133, 0.4);
    color: #DCEEFF;
    font-size: 12px;
    margin-bottom: 2px;
    border-radius: 4px;
    overflow: hidden;

    .header-col {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0 8px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      border-right: 1px solid rgba(255, 255, 255, 0.1);
      box-sizing: border-box;
      height: 35px;

      &:last-child {
        border-right: none;
      }
    }
  }

  .scroll-wrapper {
    height: inherit;
    overflow: hidden;
    border-radius: 0 0 4px 4px;

    .scroll-content {
      transition: transform 0.5s ease-in-out;
      height: 100%;

      .body-row {
        display: flex;
        height: 35px;
        align-items: center;
        cursor: pointer;
        transition: background-color 0.3s;

        &:hover {
          background: rgba(3, 40, 77, 0.6);
        }

        .body-col {
          display: flex;
          align-items: center;
          padding: 0 8px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          border-right: 1px solid rgba(255, 255, 255, 0.1);
          box-sizing: border-box;
          color: #fff;
          height: 100%;

          &:last-child {
            border-right: none;
          }

          .customfieldClass {
            // display: flex;
            // justify-content: center;
            padding: 0 8px;
            flex-shrink: 0; // 禁止收缩
          }
        }
      }
    }
  }

  // 固定宽度列样式
  .fixed-width {
    flex: none !important; // 固定宽度列禁用弹性布局
  }

  // 弹性列样式
  .flex-col {
    flex: 1 !important; // 自适应列占满剩余空间
    min-width: 0; // 允许最小宽度为0
    display: flex;
    justify-content: center;
  }

  // 行背景色
  .odd-row {
    background: rgba(19, 84, 133, 0.3);
  }

  .even-row {
    background: rgba(19, 84, 133, 0.1);
  }

  // 隐藏滚动条
  ::-webkit-scrollbar {
    display: none;
  }

  // 工具提示样式
  .table-con-pop {
    font-size: 12px;
    background-color: rgba(3, 40, 77, 0.9);
    padding: 4px 8px;
    border-radius: 4px;
    text-align: left;
    max-width: 200px;
    white-space: normal;
  }
  .selected-row {
  background-color: rgba(12, 126, 240, 0.8) !important; // 高亮背景色
  cursor: default; // 禁用指针样式
  }
}
</style>