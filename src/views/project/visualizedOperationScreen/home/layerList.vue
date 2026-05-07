<template>
  <div class="map-layer map-layer-custom">
    <header class="map-layer-header">
      <div class="map-layer-title">地图图层</div>
      <div class="map-layer-close">
        <el-button
          type="primary"
          size="small"
          @click="deCheckAllLayers"
          class="map-layer-close-btn"
          >取消所有选中</el-button
        >
      </div>
    </header>
    <div class="map-layer-content">
      <div class="map-layer-content-item" v-for="item in layerData" :key="item.code">
        <div class="map-layer-content-item-title">{{ item.name }}</div>
        <el-row justify="start">
          <el-col :span="6" v-for="child in item.children" :key="child.code">
            <div
              class="map-layer-content-item-content"
              :class="{ active: child.checked }"
              @click="layerClick(child)"
              >{{ child.name }}</div
            >
          </el-col>
        </el-row>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import {Layer} from "@/types";
import {PropType} from "vue";

const props = defineProps({
  layerData: {
    type: Array as PropType<Layer[]>,
    default: () => [],
    required: true,
  }
});
const emit = defineEmits(['layerClick', 'deCheckAllLayers']);
const layerClick = (child: any) => {
  emit('layerClick', child);
};
const deCheckAllLayers = () => {
  emit('deCheckAllLayers', props.layerData);
};
onMounted(()=>{
})
</script>
<style scoped lang="scss">
.map-layer {
  position: absolute;
  top: 93px;
  right: 0;
  width: 463px;
  height: 500px;
  background: #ffffff;
  border-radius: 4px;
  z-index: 2;
  box-shadow: 0 3px 6px 0 rgba(0, 0, 0, 0.16);
}
.map-layer-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  height: 40px;
  width: 100%;
  background: #4f7aff;
  border-radius: 4px 4px 0 0;
  .map-layer-title {
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    font-size: 16px;
    font-weight: 400;
    text-align: left;
    color: #ffffff;
    line-height: 24px;
  }
  .map-layer-close-btn {
    font-size: 12px !important;
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    text-align: center;
    color: #ffffff;
    height: 22px;
    background: rgba(30, 106, 206, 0.5);
    border-radius: 5px;
    outline: none;
    width: auto;
    border: none;
    padding-left: 10px;
    padding-right: 10px;
    &:hover {
      background: rgba(30, 106, 206, 1);
    }
  }
}
.map-layer-content {
  width: 100%;
  height: calc(100% - 40px);
  padding: 0 20px;
  .map-layer-content-item {
    margin-top: 14px;
  }
  .map-layer-content-item-title {
    font-size: 12px;
    font-family: Microsoft YaHei, Microsoft YaHei-Bold;
    font-weight: 700;
    text-align: left;
    color: #262626;
  }
  .map-layer-content-item-content {
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    font-size: 12px;
    text-align: center;
    color: #262626;
    background: #e5ebff;
    border-radius: 6px;
    width: 94px;
    height: 30px;
    line-height: 30px;
    margin-top: 6px;
    cursor: pointer;
    &.active {
      color: #ffffff;
      background: #4f7aff;
    }
  }
}
.map-layer-custom {
  transition: transform 0.3s ease-in-out;
  &.collapsed {
    transform: translateX(calc(100% - 20px));
  }
}
</style>
