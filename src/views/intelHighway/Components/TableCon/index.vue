<template>
  <!-- 表格 -->
  <div class="table-con-container">
    <div class="table-title" ref="tableTitle">
      <span v-show="isShowIndex" style="width: 50px">{{ oneColumnName }}</span>
      <span v-for="(item, index) in tableHeader" :key="index" :style="item.width ? { width: item.width } : 'flex:1'">
        {{ item.label }}
      </span>
    </div>
    <!-- v-load="handleScroll" -->
    <!-- <el-scrollbar :style="`height:${height}`" v-load="handleScroll" v-if="tableData.length"  ref="tableBodyRef" @mouseout="scrollResume" @mouseover="scrollPause" style="border:1px solid red"> -->
      <!-- @scroll="handleScroll" -->
    <div class="wrap-table" :style="`height:${height}px;overflow-y:auto`" ref="tableBodyRef" v-if="tableData.length"  @mouseout="scrollResume" @mouseover="scrollPause">
      <div class="table-body"  >
        <div
          class="body-row"
          :class="`${activeIndex == index + 1 ? 'active' : ''}`"
          v-for="(item, index) in tableData"
          :key="index"
          @click="isActiveRow ? handleClick(item, index) : ''">
          <span class="body-col" v-show="isShowIndex" :style="`width:${indexWidth}px`">{{ index + 1 }}</span>
          <span class="body-col" v-for="(itemCon, indexCon) in tableHeader" :key="indexCon" :style="`width:${itemCon.width ? itemCon.width : 'auto'}`">
            <el-tooltip popper-class="table-con-pop" v-if="itemCon.render && !itemCon.noTooltip" class="box-item" effect="dark" placement="top">
              <span v-if="itemCon.render">
                <ex-slot :render="itemCon.render" :row="item" :index="index" :column="itemCon" />
              </span>
              <template #content>
                <ex-slot :render="itemCon.render" :row="item" :index="index" :column="itemCon" />
              </template>
            </el-tooltip>
            <div v-else-if="itemCon.render">
              <ex-slot :render="itemCon.render" :row="item" :index="index" :column="itemCon" />
            </div>
            <el-tooltip
              popper-class="table-con-pop"
              v-else-if="!itemCon.tooltip"
              class="box-item"
              effect="dark"
              :content="item[itemCon.prop] + ''"
              placement="top">
              <span>
                {{ item[itemCon.prop] || '-' }}
              </span>
            </el-tooltip>
            <div v-else>
              {{ item[itemCon.prop] || '-' }}
            </div>
          </span>
        </div>
        <slot></slot>
      </div>
    </div>
    <!-- </el-scrollbar> -->
    <div class="no-data" :style="`height:${height}px`" v-else>
      <noData/>
    </div>
  </div>
</template>

<script setup>
  import noData from '@/views/intelHighway/Components/NoData/index.vue'
  import { h, nextTick, onMounted, reactive, ref } from 'vue'
  import { ElScrollbar, ElTooltip } from 'element-plus'
  import { useIntervalFn } from '@vueuse/core'
  import {smoothScrollTo} from '@/utils'

  const props = defineProps({
    maxNumber: {
      type: Number,
      default: 1
    },
    tableHeader: {
      type: Array,
      default: () => []
    },
    tableData: {
      type: Array,
      default: () => []
    },
    height: {
      type: Number,
      default: 432
    },
    isActiveRow: {
      // 是否可以选择
      type: Boolean,
      default: false
    },
    isShowIndex: false,
    oneColumnName: {
      type: String,
      default: '序号'
    },
    marginBottom: {
      type: Number,
      default: 5
    },
    // rowMinHeight: {
    //   type: String,
    //   default: '35px'
    // },
    rowHeight: {
      type: Number,
      default: 35
    },
  })
  const exSlot = (props, context) => {
    const params = {
      row: props.row,
      index: props.index
    }
    if (props.column) params.column = props.column
    return props.render(h, params)
  }
  exSlot.props = {
    row: Object,
    render: Function,
    index: Number,
    numIndex: [Number, String],
    column: {
      type: Object,
      default: null
    }
  }
  const tableBodyRef = ref(null)
  const vLoad = {
    mounted: (el, binding, vnode) => {
      const selectWrap = el.querySelector('.el-scrollbar__wrap')
      let timer
      selectWrap.addEventListener(
        'scroll',
        function () {
          const sign = 1
          const scrollDistance = this.scrollHeight - this.scrollTop - this.clientHeight
          if (scrollDistance <= sign) {
            if (timer) {
              clearTimeout(timer)
            }
            timer = setTimeout(function () {
              timer = undefined
              binding.value()
            }, 500)
          }
        },
        true
      )
    }
  }
  const indexWidth = ref(null)
  const emits = defineEmits(['handleClickRow', 'handleLoadMore'])
  const state = reactive({
    indexActive: null // 选中的选项
  })
  const tableTitle = ref(null)
  const activeIndex = defineModel('activeIndex')
  // methods

  const handleClick = (item, index,isAutoScroll=false) => {
    if (state.indexActive != index + 1) {
      state.indexActive = index + 1
    } else {
      state.indexActive = null
    }
    activeIndex.value = null
    nextTick(() => {
      activeIndex.value = state.indexActive
    })

    emits('handleClickRow', { row: item, index, isSelect: !!state.indexActive,isAutoScroll })
  }
  
let scrollResume = ()=>{}
let scrollPause = ()=>{}

const startAutoScroll = () => {
  const { pause, resume } = useIntervalFn(autoScroll, 2000)
  scrollPause = pause
  scrollResume = resume
}
  const autoScroll = () => {
    if(state.indexActive===null){
      state.indexActive=0
    }
   
    const el = tableBodyRef.value
    // const scrollBottom = el.scrollHeight - (el.scrollTop + el.clientHeight)//距离底部距离
    // if(scrollBottom<=0){//需要回到顶部
    //   state.indexActive = 0
    // }
    if (state.indexActive >= props.tableData.length) {
      state.indexActive = 0
    }
    let scrollTo = state.indexActive * (props.rowHeight + props.marginBottom)
    // gsap.to(el, {
    //   duration: 0.6,
    //   scrollTo: {
    //     y: scrollTo,
    //     autoKill: true // 这个选项设置为 true 时，如果用户在滚动动画进行期间手动滚动，动画会自动停止
    //   }
    // })
    // el.scrollTop = scrollTo
    
    smoothScrollTo(el,scrollTo,500)
    handleClick(props.tableData[state.indexActive], state.indexActive,true)
  }

  // mounted
  onMounted(() => {
    autoScroll()
    startAutoScroll()
    nextTick(() => {
      const newArr = [].slice.call(tableTitle.value.childNodes)
      indexWidth.value = newArr[0].getBoundingClientRect().width
      const newArrSlice = newArr.slice(2, newArr.length - 1)
      const newArrSliceWidth = newArrSlice.map((item) => item.getBoundingClientRect().width)
      props.tableHeader.map((item, index) => {
        item.width = newArrSliceWidth[index] + 'px'
      })
    })
  })
  defineExpose({
    state
  })
</script>
<style lang="scss">
  .table-con-pop {
    font-size: 12px;
  }

</style>
<style lang="scss" scoped>
   
  .table-con-container {
    width: 100%;
    padding: 4px 3px;
    font-family: Alibaba-PuHuiTi;
    font-weight: normal;
    /* 修改滚动条样式 */
    ::-webkit-scrollbar {
      width: 7px;
    }
    ::-webkit-scrollbar-track {
      background-color: #002d53;
      border-radius: 5px;
    }
    ::-webkit-scrollbar-thumb {
      background-color: rgba(42, 156, 252,0.2);
      border-radius: 5px;
    }
    .table-title {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      min-height: 35px;
      margin-bottom: 5px;

      font-family: PingFang SC, PingFang SC;
      font-weight: 400;
      font-size: 12px;
      color: #DCEEFF;
      text-align: center;
      font-style: normal;
      text-transform: none;

      background: rgba(19,84,133,0.4);
      border-radius: 0px 0px 0px 0px;
      span {
        text-align: center;
        white-space: wrap;
        &:last-child {
          margin-right: 0;
        }
      }
    }
    .wrap-table{
      
    }
    .table-body {
      .body-row {
        display: flex;
        justify-content: space-between;
        // min-height: v-bind('rowMinHeight');
        height: v-bind("rowHeight+'px'");
        margin-bottom: v-bind("marginBottom+'px'");
        cursor: pointer;

        // 奇数行
        &:nth-child(odd) {
          background: rgba(19,84,133,0.1);
          border-radius: 0px 0px 0px 0px;
        }

        // 偶数行
        &:nth-child(even) {
          background: rgba(19,84,133,0.3);
          border-radius: 0px 0px 0px 0px;
        }
        &.active {
          background: #005e95;
        }
        .body-col {
          // padding: 16px 2px;
          margin: auto;
          overflow: hidden;

          font-family: 'Source Han Sans CN', 'Source Han Sans CN';
          font-size: 12px;
          font-style: normal;
          font-weight: 400;
          color: #ffffff;
          text-overflow: ellipsis;
          text-transform: none;
          white-space: nowrap;
        }

        // 加载更多
        > span {
          display: inline-block;
          flex-wrap: nowrap;
          font-family: 'Alibaba PuHuiTi';
          font-size: 12px;
          font-style: normal;
          font-weight: 400;
          color: #ffffff;
          text-align: center;
          text-transform: none;
        }
      }
    }
    .no-data {
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      color: #ffffff;
    }
  }

  /* 滚动条样式 */
  :deep(.el-scrollbar__bar) {
    width: 2px; /* y轴滚动条宽度 */
    background-color: #02324e;
  }

  /* 滑块样式 */
  :deep(.el-scrollbar__thumb) {
    background-color: #006190;
    opacity: 1;
  }
</style>
