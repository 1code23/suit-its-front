<template>
  <div class="view_list_container" id="view_list">
    <!-- 向上移动箭头 -->
    <div class="top" v-if="topBtnVisible" @click="scrollHandle(-1)">
      <i class="iconfont icon-you"></i>
    </div>
    <!-- 列表 -->
    <div class="list" :style="listStyle">
      <div 
        class="view" 
        v-for="(item, index) in showViewList" 
        :key="index" 
        :class="currentSelectViewId === item.id ? 'view_isactive' : ''"
        @click="clickHandle(item)"
      >
        <img :src="getImageUrl(item)" alt="">
        <div class="name">
          <span :title="item.name">{{ item.name }}</span>
        </div>
      </div>
    </div>
    <!-- 向下移动箭头 -->
    <div class="bottom" v-if="bottomBtnVisible" @click="scrollHandle(1)">
      <i class="iconfont icon-you"></i>
    </div>
  </div>
</template>
<script lang="ts">
export default {
  name: 'ViewList'
}
</script>
<script setup lang="ts">
import { computed, getCurrentInstance, onMounted, PropType, reactive, ref, watch } from 'vue';
import { BimViewItem, BimViewPageResult, bimViewQueryParam, View } from '@/types';
import { ElMessage } from 'element-plus';
import { sessionStorage } from '@/utils/storage';
import useStore from '@/store';
import { handleViewInfo } from '@/utils';
const {proxy}:any = getCurrentInstance();
const { app } = useStore();

const props = defineProps({
  height: {
    type: Number,
    default: 500
  },
  view: {
    type: Object as PropType<View>,
    default: () => {}
  }
})
const emits = defineEmits(['update:view', 'displayView']);

const state = reactive({
  queryParams: {
    currPage: 1,
    pageSize: 6,
    params: {
      name: null,
      projectId: null
    },
    sortRule: 'createDate:desc'
  } as bimViewQueryParam,
})

  let bodyHeight = ref<number>(0);
  let listHeight = ref<number>(0);
  let viewNumber = ref<number>(0);
  let bottomBtnVisible = ref<boolean>(true)
  let topBtnVisible = ref<boolean>(false)
  let viewList = ref<BimViewItem[]>([]);
  let showViewList = ref<BimViewItem[]>([]);
  let currentSelectViewId = ref<number | null>(null);
  let total = ref<number>(0);
  onMounted(() => {
    state.queryParams.params.projectId = app.projectId;
    nextTick(() => {
      const doc = document.getElementById('view_list') as any;
      bodyHeight.value = doc.clientHeight;      
      getViewList();
    })
    
  })  

  topBtnVisible = computed(() => {
    return state.queryParams.currPage > 1
  });

  nextTick(() => {
    // 计算视图列表的高度
    listHeight = computed(() => {
      const topHeight = topBtnVisible.value ? 30 : 0;
      const bottomHeight = bottomBtnVisible.value ? 30 : 0;
      const height = bodyHeight.value - 40 - topHeight - bottomHeight;
      return height
    })
    // 计算可以展示几个视图
    viewNumber = computed(() => {
      return parseInt(String((listHeight.value + 16) / 128))
    })
  })

  // const bottomBtnVisible = computed(() => {
  //   return total.value > state.queryParams.currPage * viewNumber.value
  // })

  watch(
    () => [state.queryParams.currPage, viewNumber.value, total.value],
    () => {
      bottomBtnVisible.value = total.value > state.queryParams.currPage * (viewNumber.value || 0)
    },
    {
      deep: true,
      immediate: true
    }
  )

  // 获取视图列表
  async function getViewList() {
    state.queryParams.pageSize = viewNumber.value + 1;
    const api = await proxy.$api();
    const res = await api.api.bimViewRest.list.request(state.queryParams);
    if (res && res.success) {
      if(viewList.value.length < state.queryParams.currPage * state.queryParams.pageSize) viewList.value.push(...res.result.list);
      if(state.queryParams.currPage === 1) showViewList.value = res.result.list;
      total.value = res.result.total;
    } else {
      if(res) ElMessage.error(res.message);
    }
  }

  // 滚动的加载数据的方法
  async function scrollHandle(num: number) {
    state.queryParams.currPage = state.queryParams.currPage + num;
    if(viewList.value.length < state.queryParams.currPage * state.queryParams.pageSize) {
      await getViewList();
    }
    const start = state.queryParams.currPage === 1 ? 0 : (state.queryParams.currPage - 1) * viewNumber.value;
    const end = state.queryParams.currPage * viewNumber.value + 1;
    showViewList.value = viewList.value.slice(start, end);
  }

  // 加载视图
  function clickHandle(view: BimViewItem) {
    const viewData = props.view;
    currentSelectViewId.value = viewData.id = view.id;
    if(view.viewInfo) {
      const views = handleViewInfo(view.viewInfo)
      viewData.viewInfo = views['bim'];
    } else {
      viewData.viewInfo = {};
    }
    emits('update:view', viewData);
    emits('displayView');
  }

  function getImageUrl(item: BimViewItem) {
    if(item.pic) {
      return app.fileUrl + 'img/' + item.pic + '?size=180*180'
    } else {
      return new URL('/src/assets/img/noPic.png' , import.meta.url).href;
      
    }
  }  

  const listStyle = computed(() => {
    const topHeight = topBtnVisible.value ? 30 : 0;
    const bottomHeight = bottomBtnVisible.value ? 30 : 0;
    const height = topHeight + bottomHeight;
    return {
      height: 'calc(100% - ' + height + 'px)'
    }
  })
</script>
<style lang="scss" scoped>
// @use '@/styles/variables.module.scss' as *;
.view_list_container {
  width: 132px;
  height: 100%;
  opacity: 0.85;
  background: rgba(245,248,255,0.85);
  padding: 20px 10px;
  z-index: 10;

  .top, .bottom {
    width: 94px;
    height: 15px;
    background: rgba(172,191,206,0.40);
    border-radius: 8px;
    margin: 0 auto;
    text-align: center;
    cursor: pointer;

    i {
      color: var(--el-color-primary);
    }
  }

  .top {
    margin-bottom: 15px;
  }
  .bottom {
    margin-top: 15px;

    .icon-you {
      transform: rotate(180deg);
      display: inline-block;
    }
  }

  .list {
    overflow-y: hidden;
    .view {
      width: 112px;
      height: 112px;
      position: relative;
      margin-bottom: 16px;
      border-radius: 4px;
      cursor: pointer;

      img {
        width: 100%;
        height: 100%;
        border-radius: 4px;
      }

      .name {
        width: 100%;
        line-height: 21px;
        background: rgba(0,0,0,0.53);
        border-radius: 0px 0px 4px 4px;
        position: absolute;
        bottom: 0;
        left: 0;
        font-size: 14px;
        font-weight: 400;
        text-align: center;
        color: var(--el-text-color-base);
        letter-spacing: 0.7px;
        white-space: nowrap;
        text-overflow: ellipsis;
        overflow: hidden;
        padding: 0 5px;
      }

      &:last-child {
        margin-bottom: 0;
      }
    }

    .view_isactive {
      border: 2px solid var(--el-color-primary);
      border-radius: 6px;
      box-shadow: 0px 3px 6px 0px var(--box-shadow-primary);
      
      .name {
        background: var(--el-color-primary);
      }
    }
  }
}
</style>