<template>
  <el-dialog title="视口配置" :modelValue="visible" append-to-body @close="close" class="el-dialog_preview">
    <template #header>
      <div class="my-header">
        <i class="icon iconfont icon-yulan1"></i>
        <h4>预览</h4>
      </div>
    </template>
    <div class="viewpoint_config_Container" v-if="visible">
      <CesiumViewer
        ref="suitCim"
        :suitBaseSettings="false" 
        :suitMeasure="false" 
        :suitClippings= "false"
        @createViewer="viewerCreated"
        v-if="visible"
      />
      <!-- 视图列表 -->
      <viewList class="view_l" v-model:view="view" @displayView="displayView"/>
      <!-- 右侧面板构件属性 -->
      <Drawer
        :display="visible"
        :inner="true"
        :mask="false"
        position="right"
        class="rightdrawer"
      >
        <!-- 属性 -->
        <attribute></attribute>
      </Drawer>
      <!-- 按钮 -->
      <div class="btns">
        <el-button :disabled="disabled" @click="resetViewpoint">恢复</el-button>
        <el-button type="primary" :disabled="disabled" @click="saveViewpoint">保存</el-button>
      </div>
    </div>
  </el-dialog>
</template>
<script lang="ts">
export default {
  name: 'ViewpointConfig'
}
</script>
<script setup lang="ts">
import { getCurrentInstance, onMounted, onUnmounted, PropType, ref, watch } from 'vue';
import { sessionStorage } from '@/utils/storage';
import viewList from '../viewList/index.vue';
import attribute from '../attribute/index.vue';
import { api } from '@/api/api';
import { ProjectDeviceItem, View } from '@/types';
import { ElMessage } from 'element-plus';
import useStore from '@/store';
import { getCIMInfos } from '@/api/system/bimFolder';

const { cesium, bim, app } = useStore();
const { proxy }: any = getCurrentInstance();

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  device: {
    type: Object as PropType<ProjectDeviceItem>,
    default: () => {}
  },
  type: {
    type: String,
    default: 'device'
  }
})
const emits = defineEmits(['update:visible', 'update:device']);

  let bimProjectId = ref<number>(0);
  let view = ref<View>({});
  let disabled = ref<boolean>(true);
  let deviceViewpointForm = ref<api.ViewpointUpdateDto>({id: 0});
  onMounted(async () => {
    if(app.projectId) {
      await getBimProjectId(app.projectId);
      await setViewCamera();
    }
    deviceViewpointForm.value.id = props.device.id;
  })

  // 获取bimurn项目id
  async function getBimProjectId(projectId: number) {
    const api = await proxy.$api();
    const res = await api.api.bimTransRest.bimProjectId.request({projectId: projectId});
    if(res && res.success) {
      view.value.projectId = bimProjectId.value = res.result;
    } else {
      ElMessage.error(res.message);
    }
  }

  function viewerCreated() {
    cesium.setSuitCim(suitCim.value)
  }

  // 配置视口
  function setViewCamera() {
    if(props.device.viewpoint && props.device.viewpoint !== '{}') {
      view.value.cameraPose = JSON.parse(props.device.viewpoint);
    } else {
      getCIMInfos(bimProjectId.value, props.device.code, 'MODELCODE').then((response: any) => {
        const position = response[props.device.code];
        view.value.cameraPose = {
          destination: position,
        };
      })
    }
  }

  let currentViewpoint = ref<any>({});
  function getCurrentViewpoint() {
    const viewpoint = cesium.suitCim.saveViewPoint();
    currentViewpoint.value = {
      destination: viewpoint.destination,
      orientation: viewpoint.orientation
    }
  }

  const suitCim = ref();
  async function displayView() {
    bim.setCurrentSelectModelId({});
    // remove上个视图的监听
    cesium.suitCim.removeAllTilesets();
    // 获取当前视角
    getCurrentViewpoint();
    /**
     * 让视角飞完之后再去监听相机变化:
     * (1)displayView的cameraPose使用当前的视角
     * (2)自己调用flyTo()方法，使用complete方法，等视角飞完之后再执行监听
     */
    let viewInfo = {...view.value};
    viewInfo.cameraPose = currentViewpoint.value;
    // 加载视图
    cesium.suitCim.displayView(viewInfo);
    // 视角飞到对应位置，飞完之后再执行监听
    flyTo(view.value.cameraPose);
    // 根据modelCode获取modelId
    cesium.suitCim.getModelIdByModelcode(props.device.code);
  }

  watch(
    () => cesium.isChangeCamera,
    (newVal) => {
      if(newVal) disabled.value = false;
    },
    {
      immediate: true,
      deep: true
    }
  )

  function close() {
    emits('update:visible', false);
  }

  // 恢复视口
  function resetViewpoint() {
    // remove上个视图的监听
    cesium.suitCim.removeCameraListener();
    disabled.value = true;
    cesium.setIsChangeCamera(false);
    flyTo(view.value.cameraPose);
  }

  // 保存
  async function saveViewpoint() {
    const viewPoint = cesium.suitCim.saveViewPoint();
    const camera = {
      destination: viewPoint.destination,
      orientation: viewPoint.orientation,
    }
    deviceViewpointForm.value.viewpoint = JSON.stringify(camera);
    const api = await proxy.$api();
    let res = {} as any;
    if(props.type === 'device') {
      res = await api.api.deviceRest.updateViewpoint.request(deviceViewpointForm.value); // 设备
    } else {
      res = await api.api.structureRest.updateViewpoint.request(deviceViewpointForm.value); // 设施
    }
    if(res && res.success) {
      disabled.value = true;
      cesium.setIsChangeCamera(false);
      view.value.cameraPose = camera;
    }
  }

  function flyTo(camera: any) {
    cesium.suitCim.flyTo({
      ...camera,
      complete: function() { // 飞完之后再执行监听
        setTimeout(() => {
          cesium.suitCim.addCameraListener();
        }, 100)
      }
    });
  }

  onUnmounted(() => {
    bim.setCurrentSelectModelId({});
    disabled.value = true;
    emits('update:device', {});
  })
</script>
<style rel="stylesheet/scss" lang="scss" scoped>
.viewpoint_config_Container {
  height: 80vh;
  width: 100%;
  margin-bottom: 30px;
  position: relative;
  #cesiumViewer #cesiumContainer{
    width: 100% !important;
    height: 100% !important;
    left: 0;
    top: 0;
  }

  .view_l {
    position: absolute;
    left: 0;
    top: 0;
  }

  .btns {
    position: absolute;
    top: 15px;
    left: 0;
    width: 100%;
    text-align: center;

    .el-button:first-child {
      margin-right: 2px;
    }

    .el-button {
      border: none;
    }

    .is-disabled {
      background-color: var(--el-bg-color-list);
      color: var(--el-text-color-placeholder);

      &:hover {
        background-color: var(--el-bg-color-list);
        color: var(--el-text-color-placeholder);
      }
    }
  }
}
</style>