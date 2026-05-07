<template>
  <div class="cameraContainer">
    <el-dialog title="ARCamera预览" :modelValue="visible" :close-on-click-modal="false" @update:modelValue="updateShow" draggable class="el-dialog_two" @close="stopAR()">
      <div v-if="isARcamera">
        <suit-cesium ref="cesium" @getViewer="getViewer" style="width: 100%;height: 635px;"></suit-cesium>
        <video ref="video" id="trailer" class="video-js vjs-default-skin" controls muted data-setup='{}'>
        <!-- <video ref="video" id="trailer" class="video-js vjs-default-skin" controls autoplay muted data-setup='{}'> -->
          <!-- <source src="http://ypdq.justonetech.com/vid/hls/49.m3u8" type="application/x-mpegURL"> -->
          <!-- <source src="http://npdq.justonetech.com/vid/hls/52.m3u8" type="application/x-mpegURL"> -->
        </video>
      </div>
      <div v-else>
        <video ref="video" id="noARcameraVideo" class="video-js vjs-default-skin" controls muted data-setup='{}' style="width: 100%;height: 635px;"></video>
      </div>
    </el-dialog>
  </div>
</template>
<script lang="ts">
export default {
  name: 'ARCamera'
}
</script>
<script setup lang="ts">
import { getCurrentInstance, onMounted, PropType, reactive, ref, toRefs, watch } from 'vue';
import videojs from 'video.js';
import "video.js/dist/video-js.css";
import { CameraOuterItem, InternalParams, OuterParams } from '@/types';
import { ElMessage } from 'element-plus/es';
import { getNameByCode } from '@/utils';

const { proxy }: any = getCurrentInstance()

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  cameraOuter: {
    type: Object as PropType<CameraOuterItem>,
    default: () => {}
  }
})
const emit = defineEmits(['update:visible'])

const state = reactive({
  player: {} as any,
  playerOptions: {
    autoplay: false,
    muted: true,
    controls: true,
    sources: [
      {
        src:'', // cameraUrl
        type: 'application/x-mpegURL'
      }
    ]
  },
  currentViewer: {} as any,
  arCamera: {} as any,
  outline: {} as any,
  quadtreeManager: null as any,
  originalMatrix: null,
  domOptions: {} as any,
  internalParams: { // 相机内参
    width: 0,
    height: 0,
    cameraMatrix: [], // 相机内参矩阵（包括焦距在xy方向的偏移及中心点在xy方向的偏移）
    distMatrix: [] // 相机畸变参数矩阵
  } as InternalParams,
  viewInfo: {} as OuterParams, //外参
  viewInfo2: {
    initialPos: [ 96.6202621, 1789.85498, 12.2424603 ],
    initialRot: [ -2.194, 108.689384, -0.681],
    adjustPos: [0.0, 0.0, 0.0],
    adjustRot: [0.9000001, -4.399998, 0.0],
    fov: 34.6040154,
    zoomPix: 1.36086357
  } as OuterParams,
  accessToken: "at.3f3meayicj14dz8x3z7qk0wd7j7z6ncg-1oujvqlyw1-1elquhl-0xdoyuiv5",  //授权过程获取的access_token
  deviceSerial: "F67187738",  //设备序列号
  isARcamera: true
})

const {
  player,
  playerOptions,
  currentViewer,
  arCamera,
  outline,
  quadtreeManager,
  originalMatrix,
  domOptions,
  internalParams,
  viewInfo,
  viewInfo2,
  accessToken,
  deviceSerial,
  isARcamera
} = toRefs(state)

  const Cesium = (window as any).Cesium;

  function updateShow(val: boolean) {
    emit('update:visible', val)
  }

  onMounted(() => {

  })

  watch(
    () => props.visible,
    async (val) => {
      if(val) {
        await getCameraParams();
        if(state.isARcamera) {
          await loadBimRunModel();
        } else {
          await initPlayer()
        }
      }
    },
    {
      deep: true,
      immediate: true
    }
  )

  // 获取摄像机及外参
  async function getCameraParams() {
    const api = await proxy.$api();
    const res = await api.api.cameraRest.cameraParamInfo.request({id: props.cameraOuter.id});
    if(res && res.success) {
      state.isARcamera = res.result.outerConfig.arCamera;
      state.playerOptions.sources[0].src = res.result.cameraUrl;
      if(state.isARcamera) {
        if(res.result.outerConfig.outerParam) state.viewInfo = JSON.parse(res.result.outerConfig.outerParam);
        const innerParam = JSON.parse(res.result.innerConfig.innerParam)
        state.internalParams.cameraMatrix = innerParam.cameraMatrix_ZoomMin;
        state.internalParams.distMatrix = innerParam.distMetrix;
        const resolutionRatio = getNameByCode(res.result.innerConfig.resolutionRatio, 'resolution_ratio');
        const pattern = /\d+/g; //匹配所有包含一个或多个数字的实例
        const list = resolutionRatio.match(pattern); //所有匹配组成的数组
        if(list && list.length > 0) {
          state.internalParams.width = Number(list[0]);
          state.internalParams.height = Number(list[1]);
        }
      }
    } else {
      ElMessage.error(res.message);
    }
  }


  // 获取viewer对象
  const cesium = ref()
  const video = ref()
  function getViewer(viewer: any) {
    state.currentViewer = viewer;
    state.arCamera = cesium.value.arCamera();
    state.outline = cesium.value.outline();
  }

  function initPlayer() {
    state.player = videojs(video.value, state.playerOptions, () => {
      state.player.play();
    });
  }

  function loadBimRunModel(){
    initPlayer();
    const options = {
      scene: state.currentViewer.scene,
      enableOcclusion: true,
      quadtreeUrl:
          "http://bimrun.com/bim/webgl/projectsInTiles",
      tilesetUrl:
          "http://bimrun.com/bim/webgl/tilesetCache",
      manifestContentUrl:
          "http://bimrun.com/bim/webgl/manifestWithBatchTable",
      projectIds: [34622722],
      oglServerUrl: "http://bimrun.com/bim/resource/",
      viewEngine: null
    };

    const viewEngine = new Cesium.Suitcim3DTileViewEngine({
        enable : true,
        optimizeOptions: 'replaceContent'
    });
    options.viewEngine = viewEngine;

    if (!state.quadtreeManager) {
      state.quadtreeManager = new Cesium.BimrunQuadtreeManager(options);

      state.quadtreeManager.readyPromise.then( (quadtreeTileset: any) => {
        state.currentViewer.scene.primitives.add(state.quadtreeManager);
        state.originalMatrix = Cesium.Matrix4.clone(quadtreeTileset.root.computedTransform, new Cesium.Matrix4());
        startAR()
        drawOutline()
      });
    }else {
      startAR()
      drawOutline()
    }

    let Access_Token = "";
    function displayImage(projectId: number, groupId: number, id: number) {
      if (Access_Token === "") {
        const data = {
            password: "xrw123456",
            rememberMe: true,
            username: "xuanrenwu@suitbim.com",
        };
        Cesium.Resource.post({
          url: "http://www.bimrun.com/apis/user-portlet/api/login",
          data: JSON.stringify(data),
          headers: {
          "Content-Type": "application/json",
          },
        }).then(function (body: any) {
          Access_Token = JSON.parse(body).token;
          processImageData(Access_Token, projectId, groupId, id);
        });
      } else {
        processImageData(Access_Token, projectId, groupId, id);
      }
    }
    function processImageData(token: string, projectId: number, groupId: number, id: number) {
      Cesium.Resource.post({
        url: `http://www.bimrun.com/apis/view-image-portlet/api/get-viewImage-by-ids?projectId=${projectId}&groupId=${groupId}`,
        data: JSON.stringify([id]),
        headers: {
            Authorization: token,
            "Content-Type": "application/json;charset=UTF-8",
        },
      }).then(function (data: any) {
        const viewInfo = JSON.parse(data)[0];
        const cameraPosition = JSON.parse(viewInfo.cameraPosition);
        const models = JSON.parse(viewInfo.viewInfo).models;
        let viewModels: any[] = [];
        for (const viewKey in models) {
          if (Object.prototype.hasOwnProperty.call(models, viewKey)) {
            viewModels = viewModels
              .concat(models[viewKey])
              .map(function (it) {
                  return Number(it);
              });
          }
        }

        Cesium.Resource.fetch({
          url: `http://bimrun.com/apis/project-portlet/api/project-info?projectId=${projectId}`,
          data: JSON.stringify([id]),
          headers: {
            Authorization: token,
            "Content-Type": "application/json;charset=UTF-8",
          },
        }).then(function (projectInfo: any) {
          let projectTransform;
          const project = JSON.parse(projectInfo);
          if (!project.matrix) {
            const location = JSON.parse(project.location);
            const position = Cesium.Cartesian3.fromDegrees(
              location.longitude,
              location.latitude,
              location.height
            );
            projectTransform = Cesium.Transforms.eastNorthUpToFixedFrame(
              position
            );
            projectTransform = Cesium.Matrix4.transpose(
              Cesium.Matrix4.unpack(projectTransform),
              new Cesium.Matrix4()
            );
          } else {
            projectTransform = JSON.parse(project.matrix);
          }

          const view = new Cesium.Suitcim3DTileView({
            modelIds: viewModels,
          });
          view.show = true;
          view.setCameraPosition(cameraPosition, projectTransform);
          viewEngine.addViews(view);
        });
      });
    }

    displayImage(34622722, 439949, 8600904);
  }

  function drawOutline() {
    state.outline.drawOutline();
  }

  function removeOutline() {
    state.outline.removeOutline();
  }

  let adjustCamera = (viewport: any) => {
    var request = new XMLHttpRequest();
    request.open("POST", "https://open.ys7.com/api/lapp/device/preset/move", true);
    request.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
    request.send(`accessToken=${accessToken}&deviceSerial=${deviceSerial}&channelNo=1&index=${viewport}`);
  }

  function startAR() {
    state.domOptions = {
      videoElement: video.value,
      quadtreeManager: state.quadtreeManager,
      originalMatrix: state.originalMatrix
    }
    state.arCamera.beginAR(
      state.domOptions,
      // adjustCamera,
      // 1,
      state.internalParams,
      state.viewInfo
    );
  }

  function transparentDuring() {
    let i = 1;
    setInterval(() => {
      let str = `color('rgba(255,255,255,${i})')`;
      state.quadtreeManager.style = new Cesium.Cesium3DTileStyle({
          color: str,
      });
      console.log('透明度变化：',i, str)
      console.log(state.quadtreeManager.style)
      i -= 0.1
      if (i <= 0 ) {
          i = 1
      }
    }, 3000)
  }

  function changeAR() {
    state.arCamera.changeARViewpoint(state.internalParams, state.viewInfo2)
    // state.arCamera.changeARViewpoint(adjustCamera, 2, state.internalParams, state.viewInfo2)
  }
  function stopAR() {
    // state.player.pause(); // 暂停
    if(state.player && state.player.player_) {
      state.player.dispose()  //销毁
    }
    if(state.isARcamera) {
      removeOutline()
      state.arCamera.stopAR()
    }
  }

</script>
<style rel="stylesheet/scss" lang="scss" scoped>
.cameraContainer {
  :deep(.el-dialog__body) {
    padding-bottom: 30px !important;
  }
  #trailer {
    width: 100%;
    height: 100%;
    display: none;
  }
}
</style>
