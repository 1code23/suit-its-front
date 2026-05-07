<template>
  <div class="table-con-container">
    <!-- 表头 -->
    <div class="table-title" ref="tableTitle">
      <span 
        v-for="(item, index) in tableHeader" 
        :key="index" 
        :style="item.width ? { width: item.width } : 'flex:1'"
      >
        {{ item.label }}
      </span>
    </div>
    
    <!-- 滚动容器 -->
    <div 
      class="scroll-wrapper" 
      :style="{ height: height, overflow: 'hidden' }"
    >
      <div 
        class="scroll-content" 
        :style="{ transform: `translateY(${-scrollTop}px)` }"
      >
        <!-- 双倍渲染实现无缝循环 -->
        <div 
          class="body-row" 
          v-for="(item, index) in doubledData" 
          :key="index"
          :class="getRowClass(index)"
        >
          <span 
            class="body-col" 
            v-for="(itemCon, indexCon) in tableHeader" 
            :key="indexCon"
            :style="`width:${itemCon.width ? itemCon.width : 'auto'}`"
          >
            <span v-if="itemCon.prop=='CustomSerialNumberField'" style="padding-left:15px">{{index % tableData.length + 1}}</span>
            <el-tooltip 
              v-else-if="shouldShowTooltip(itemCon, item)" 
              popper-class="table-con-pop" 
              effect="dark" 
              placement="top"
            >
              <template #default>
                {{ getCellContent(item, itemCon) }}
              </template>
              <template #content>
                {{ getCellContent(item, itemCon) }}
              </template>
            </el-tooltip>
            <span v-else>
              {{ getCellContent(item, itemCon) || '-' }}
            </span>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick, watch } from 'vue';
import { ElTooltip } from 'element-plus';

const props = defineProps({
  tableHeader: { type: Array, default: () => [] },
  tableData: { type: Array, default: () => [] },
  height: { type: String, default: '200px' },
  isShowIndex: { type: Boolean, default: false },
  rowMinHeight: { type: String, default: '35px' },
  oneColumnName: { type: String, default: '序号' },
});

const emits = defineEmits(['handleClickRow']);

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

// 优化后的自动滚动逻辑
const startAutoScroll = () => {
  if (totalRows.value === 0) return;
  
  // 计算可见行数
  const visibleRows = Math.floor(parseInt(props.height) / rowHeight.value);
  
  timer = setInterval(() => {
    const currentScroll = scrollTop.value;
    const nextScroll = currentScroll + rowHeight.value;
    
    // 当滚动到第二份数据的可见区域前，平滑重置回顶部
    if (nextScroll >= totalRows.value * rowHeight.value - visibleRows * rowHeight.value) {
      scrollTop.value = nextScroll;
      
      // 等待过渡动画完成后，无动画地跳回顶部
      setTimeout(() => {
        scrollTop.value = nextScroll - totalRows.value * rowHeight.value;
      }, 500); // 与CSS过渡时间匹配
    } else {
      scrollTop.value = nextScroll;
    }
  }, 2000); // 滚动间隔
};

// 监听数据变化
watch(() => props.tableData, () => {
  clearInterval(timer);
  totalRows.value = props.tableData.length;
  scrollTop.value = 0;
  startAutoScroll();
}, { deep: true });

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
  
  .table-title {
    display: flex;
    align-items: center;
    min-height: 35px;
    background: rgba(19, 84, 133, 0.4);
    color: #DCEEFF;
    font-weight: 400;
    font-size: 12px;
    
    span {
      padding: 0 8px;
      text-align: center;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      border-right: 1px solid rgba(255, 255, 255, 0.1);
      
      &:last-child {
        border-right: none;
      }
    }
  }

  .scroll-wrapper {
    height: inherit;
    overflow: hidden;
    position: relative;
    
    .scroll-content {
      transition: transform 0.5s ease-in-out; // 平滑过渡
      will-change: transform;
      
      .body-row {
        height: v-bind('rowMinHeight');
        display: flex;
        align-items: center;
        cursor: pointer;
        
        &:hover {
          background: rgba(3, 40, 77, 0.6);
        }

        .body-col {
          padding: 0 18px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          color: #fff;
          flex: 1;
          text-align: left;
        }
      }

      .odd-row {
        background: rgba(19, 84, 133, 0.1);
      }

      .even-row {
        background: rgba(19, 84, 133, 0.3);
      }
    }
  }
}

/* 隐藏滚动条 */
::-webkit-scrollbar {
  display: none;
}
</style>