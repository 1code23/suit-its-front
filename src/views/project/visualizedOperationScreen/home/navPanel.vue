<template>
  <div class="app-function-hover">
    <div class="app-function-hover-list" :class="{ 'active': navButtonIndex === index }"  v-for="(item,index) in navButtonDataSource" :key="index" @click="navButtonClick(item,index)" :id="`navButton${index}`">
      <div class="app-function-hover-list-item" :class="{'special-class': index === 3 }">
        <div class="app-function-hover-list-item-icon">
          <div class="app-function-hover-list-item-icon-img" :style="{ backgroundImage: navButtonIndex === index ? `url(${item.activeIcon})` : `url(${item.icon})` }"></div>
        </div>
        <div class="app-function-hover-list-item-text">{{ item.name }}</div>
      </div>
      <div v-if="index === 3" class="app-function-hover-list-item-line"></div>
    </div>
    <!-- 专项管理下拉列表 -->
    <ItemList v-if="focusAreaVisible"  :data-source="importAreaList" @item-click="focusAreaItemClick"/>
    <!-- 地图图层 -->
    <LayerList id="content" v-if="layerVisible" :layer-data="layerData" :class="{ collapsed: isContentCollapsed}" @layerClick="layerClick" @deCheckAllLayers="deCheckAllLayers"/>
  </div>
</template>
<script setup lang="ts">
import { ref, reactive, watch, inject } from 'vue';
import router from "@/router";
import {
  NavButtonCodes,
  navButtonsData,
  specialManageData
} from "@/views/project/visualizedOperationScreen/components/navbar";
import {layers} from "@/views/project/visualizedOperationScreen/components/layer";
import ItemList from "@/views/project/visualizedOperationScreen/home/itemList.vue";
import useStore from "@/store";
import LayerList from "@/views/project/visualizedOperationScreen/home/layerList.vue";
import {Layer} from "@/types";
import {LayerEnum} from "@/views/project/visualizedOperationScreen/components/layerEnum";
const { visualScreen } = useStore();
const emit = defineEmits(['layerClick', 'deCheckAllLayers']);
const props = defineProps<{
  isScreenHome: boolean | true;
}>();

// 导航按钮数据
// 事件详情相关按钮操作通知可视化操控屛主页面的方法
const notifyVisualizedScreen:any = inject('notifyVisualizedScreen');
const navButtonDataSource = reactive(navButtonsData.filter(item => item.code !== (props.isScreenHome ? NavButtonCodes.MAP_HOME : NavButtonCodes.MAP_LAYER)));
const navButtonIndex = ref<number>(-1)
const navButtonClick = (item: any, index: number) => {
  navButtonIndex.value = navButtonIndex.value === index ? -1 : index;
  if(item.code === NavButtonCodes.SPECIAL_MANAGE){
    focusAreaVisible.value = !focusAreaVisible.value;
    layerVisible.value = false;
  }else if(item.code === NavButtonCodes.MAP_LAYER){
      // 点击地图图层面板之外的地方关闭面板
      document.addEventListener("click", (e:any) => {
      //地图图层面板区域
      const flagContent = document.getElementById("content")?.contains(e.target);
      //控制地图图层面板按钮
      const flagnavButton=document.getElementById(`navButton${index}`)?.contains(e.target);
      if (!flagContent&&!flagnavButton) {
        layerVisible.value = false;
      }
    });
    layerVisible.value = !layerVisible.value;
    focusAreaVisible.value = false;
  }else if(item.code === NavButtonCodes.MAP_HOME||item.code === NavButtonCodes.HOLO_TUNNEL){
    router.push({ path: item.route });
  }else if(item.code === NavButtonCodes.REPORT_EVENT){
    notifyVisualizedScreen('emitEditEvents', {eventFlag: 'add'})//console.log('事件上报点击');
  } else {
    layerVisible.value = false;
    focusAreaVisible.value = false;
    if(item.route){
      router.push({path: item.route})
    }
  }
};// navButton的点击事件

// 地图图层数据
const layersData = layers.map(item => {

  if(item.children && item.children.length > 0){
    // 过滤掉门架的设备，如果取消过滤，可以注释掉该部分的代码
    item.children = item.children.filter(child => child.code !== LayerEnum.EQUIPMENT_GANTRY);
    // 过滤掉实时事件中机电设备
    if(item.code === LayerEnum.LAYER_OPERATION ){
      const child = item.children.find(item => item.code === LayerEnum.OPERATION_EVENT)
      if(child && child.children)
      child.children = child.children?.filter(childItem => childItem.code !== LayerEnum.EVENT_RESOURCE_EQUIPMENT)
    }
  }
  return item;
})

visualScreen.setLayers(layersData.filter((item: Layer) => item.code !== LayerEnum.LAYER_FOCUS));
const layerData = reactive(visualScreen.layers)
const layerVisible = ref(false);
const isContentCollapsed = ref(false);
const layerClick = (layer: Layer) => {
  let position = ''
  let isCollapsed = false
  if(layer.checked) {
    position = visualScreen.deCheckLayer(layer) // 取消选中图层面板中图层

    if (position === 'right' && visualScreen.rightLayers.length === 0) {
      isCollapsed = true
    }
  } else {
    if(layer.code === LayerEnum.OPERATION_ALARM) {
      visualScreen.addLayersByPosition([layer], 'right') // 选中实时报警图层展示在右侧面板
      position = 'right'
    } else {
      position = visualScreen.checkLayer(layer) // 选中图层面板中图层
    }

    if (position === 'right' && visualScreen.rightLayers.length === 1) {
      isCollapsed = false
    }
  }
  emit('layerClick', position, isCollapsed, layer);
}
const deCheckAllLayers = (layerData: Layer[]) => {
  visualScreen.deCheckAllLayers(layerData) // 选中图层面板中图层
  emit('deCheckAllLayers');
}

// 专项管理数据
const focusAreaVisible = ref(false);
const importAreaList = reactive(specialManageData);
// 专项管理下拉菜单点击事件
const focusAreaItemClick = (item: any) => {
  if(item.route === '/specialManagement/slopeSafety') {
    window.open(import.meta.env.VITE_APP_SLOPE,'_blank')
  } else {
    router.push({path: item.route})
  }
}
watch(layerVisible, (newVal) => {
  if(!newVal&&navButtonIndex.value === 0) {
    navButtonIndex.value = -1
  }
})
</script>
<style scoped lang="scss">
.app-function-hover {
  position: relative;
  width: 464px;
  height: 54px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 20px;
  border-radius: 10px;
  z-index: 2;
  background: #ffffff;
  box-shadow: 0px 3px 6px 0px rgba(0, 0, 0, 0.16);
  .app-function-hover-list {
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    width: 100%;
    height: 100%;
    margin-top: -3%;
    background-repeat: no-repeat;
    background-position: center;
    background-size: contain;
    &:hover {
      .app-function-hover-list-item-text {
        color: #1890ff!important;
      }
    }
    &.active {
      .app-function-hover-list-item-text {
        color: #1890ff!important;
      }
    }
    .app-function-hover-list-item {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      position: relative;
      .app-function-hover-list-item-icon {
        margin: 0 auto;
        width: 100%;
        height: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        .app-function-hover-list-item-icon-img{
          width: 85%;
          height: 85%;
          margin-top: -10%;
          background-repeat: no-repeat;
          background-position: center;
          background-size: contain;
        }
      }
      .app-function-hover-list-item-text {
        font-size: 11px;
        font-family: Microsoft YaHei, Microsoft YaHei-Regular;
        font-weight: 400;
        text-align: center;
        color: #262626;
        position: absolute;
        bottom: -5px;
      }
    }
    .app-function-hover-list-item-line {
      width: 1px;
      height: 50px;
      margin-left: 18px;
      background: rgba(149, 181, 226, .44);
    }
  }
  .special-class{
    margin-right: -20px;
  }

}

</style>
