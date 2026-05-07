<template>
  <div class="viewpointList" >
    <div class="left" @click="moveHandle(-50)">
      <i class="iconfont icon-you"></i>
    </div>
    <div class="pano_viewpoint_list" id="pano_viewpoint_list">
      <!-- 添加 -->
      <div 
        class="viewpoint"
        :class="currentViewpointId === item.id ? 'is_active' : ''" 
        v-for="(item, index) in dataList" 
        :key="index" 
        :style="{backgroundImage: 'url(' + app.fileUrl + 'img/' + item.img + '?size=100*100' + ')'}" 
        @click="clickViewpoint(item)"
      >
        <div class="tooltip">
          <!-- 名称 -->
          <span class="title" :title="item.name">{{ item.name }}</span>
          <!-- 删除 -->
          <i class="iconfont icon-a-lujing20369" @click.stop="deleteViewpoint(item.id)"></i>
        </div>
      </div>
      <div class="add" @click="addViewpoint()">
        <div>
          <i class="iconfont icon-tianjia2"></i>
        </div>
        <span>添加视口</span>
      </div>
    </div>
    <div class="right" @click="moveHandle(50)">
      <i class="iconfont icon-you"></i>
    </div>
  </div>
</template>
<script lang="ts">
export default {
  name: 'PanoViewpointList'
}
</script>
<script setup lang="ts">
import { getCurrentInstance, onMounted, PropType, ref, watch } from 'vue';
import { api } from '@/api/api';
import { ElMessage, ElMessageBox } from 'element-plus';
import { sessionStorage } from '@/utils/storage';
import useStore from '@/store';
const { app } = useStore();
const {proxy}:any = getCurrentInstance();

const props = defineProps({
  dataList: {
    type: Array as PropType<api.PanoramaViewpoint[]>,
    default: () => []
  },
  viewpointForm: {
    type: Object as PropType<api.PanoramaViewpoint>,
    default: () => {}
  },
  drawerVisible: {
    type: Boolean,
    default: false
  },
  panelType: {
    type: String,
    default: 'viewpoint'
  },
  imgUrl: {
    type: String,
    default: ''
  }
})
const emits = defineEmits(['update:viewpointForm', 'update:drawerVisible', 'update:panelType', 'update:imgUrl', 'flyTo', 'getViewpointList'])

  let pano_viewpoint_list: any = document.getElementById('pano_viewpoint_list');
  let currentViewpointId = ref<number | undefined>(undefined);
  let panorama = ref<any>({});
  onMounted(() => {
    nextTick(() => {
      pano_viewpoint_list = document.getElementById('pano_viewpoint_list');
      pano_viewpoint_list?.addEventListener("wheel", function (e: any) {
        const dundong = -e.wheelDelta;
        if(pano_viewpoint_list) pano_viewpoint_list.scrollLeft = pano_viewpoint_list.scrollLeft + (dundong / 4);
      });
      panorama.value = sessionStorage.get('panoramaImgMsg');
    })
  })

  watch(
    () => props.drawerVisible,
    (newVal) => {
      if(!newVal) currentViewpointId.value = undefined;
    },
    {
      deep: true,
      immediate: true
    }
  )

  // 点击视口
  function clickViewpoint(viewp: api.PanoramaViewpoint) {
    currentViewpointId.value = viewp.id;
    emits('update:imgUrl', app.fileUrl + 'img/' + viewp.img + '?size=250*200');
    addViewpoint(viewp);
    flyToHandle(viewp.viewpoint);
  }

  // 删除视口
  function deleteViewpoint(id?: number) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async() => {
        if(id) {
          const api = await proxy.$api();
          const res = await api.api.panoramaRest.deleteViewpoint.request({id: id});
          if(res && res.success) {
            ElMessage.success(res.message);
            currentViewpointId.value = undefined;
            emits('getViewpointList', panorama.value.id);
          }
        }
      })
  }

  // 添加视口
  function addViewpoint(form?: api.PanoramaViewpoint) {
    emits('update:viewpointForm', form ? form :{});
    emits('update:panelType', 'viewpoint');
    emits('update:drawerVisible', true);
  }

  function flyToHandle(viewp?: string) {
    if(viewp) {
      const viewpoint = JSON.parse(viewp);
      emits('flyTo', viewpoint);
    }
  }

  // 视图列表滚动
  function moveHandle(distance: number) {
    if(pano_viewpoint_list) pano_viewpoint_list.scrollLeft = pano_viewpoint_list.scrollLeft + distance;
  }
</script>
<style lang="scss" scoped>
// @use '@/styles/variables.module.scss' as *;
.viewpointList {
  width: 100%;
  height: 120px;
  background: rgba(245,248,255,0.6);
  border-radius: 15px;
  box-shadow: 0px 3px 6px 0px var(--box-shadow-primary);
  padding: 12px 9.5px;
  display: flex;
  justify-content: space-between;

  .pano_viewpoint_list {
    display: flex;
    justify-content: flex-start;
    flex-wrap: nowrap;
    max-width: calc(100% - 50px);
    min-width: calc(100% - 50px);
    overflow-x: auto;
    overflow-y: hidden;

    &>div {
      flex-shrink: 0;
      width: 96px;
      height: 96px;
      border-radius: 5px;
      cursor: pointer;
    }

    &>.is_active {
      border: 1px solid var(--el-color-primary);
      box-shadow: 0px 0px 6px 0px var(--el-color-primary-light-3); 
    }

    .viewpoint {
      background-size: 100% 100%;
      position: relative;
      margin-right: 20px;

      &:hover {
        .tooltip {
          i {
            display: inline;
          }
          .title {
            display: none;
          }
        }
      }

      .tooltip {
        width: 100%;
        line-height: 24px;
        background: rgba(0,0,0,0.5);
        border-radius: 4px;
        position: absolute;
        bottom: 0;
        text-align: center;
        font-size: 14px;
        font-family: var(--el-font-family-bold);
        color: var(--el-text-color-base);
        letter-spacing: 0.7px;
        text-shadow: 0px 0px 6px 0px var(--box-shadow-primary); 
        white-space: nowrap;
        text-overflow: ellipsis;
        overflow: hidden;
        padding: 0 5px;

        &:hover {
          span {
            display: inline-block;
            animation: move 5s infinite alternate linear;
            animation: name duration timing-function delay iteration-count direction fill-mode;
          }
        }

        i {
          display: none;
          font-size: 15px;
        }
      }
    }

    .add {      
      background: rgba(32,151,255,0.07);
      border: 2px solid #ffffff;
      padding-top: 10px; 

      &>div {
        width: 100%;
        text-align: center;

        i {
          color: var(--el-text-color-base);
          font-size: 54px;
        }
      }  

      span {
        font-size: 14px;
        font-weight: 400;
        color: var(--el-text-color-base);
        letter-spacing: 0.7px;
        text-shadow: 0px 0px 6px 0px var(--box-shadow-primary);
        display: inline-block;
        width: 100%;
        text-align: center;
        // margin-top: 5px;
      }
    }
  }

  .left, .right {
    width: 15px;
    line-height: 94px;
    border-radius: 10px;
    background: rgba(172,191,206,0.4);
    cursor: pointer;

    i {
      color: var(--el-color-primary);
      font-size: 16px;
      display: inline-block;
      width: 16px;
    }
  }

  .left i {
    transform: rotate(-90deg);
    margin-top: 7px;
  }
  .right i {
    transform: rotate(90deg);
  }
}
</style>