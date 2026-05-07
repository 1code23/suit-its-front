<template>
    <div class="mrContainer">
      <div class="header">
        <div class="attr" v-for="item in attr" :key="item.id" @click="switchtab(item.id)" :class="{attrbg: item.id === attrId}">
          <img :src="item.active ? item.activeSrc : item.inactiveSrc" alt="" style="height:24px;">
        </div>
      </div>
      <el-divider class="divider"/>
      <div class="attrname">
        <span>{{ attr.filter(item => item.id === attrId)[0].name}}</span>
        <div class="searchBarWrapper">
          <div class="barItem">
            <div class="searchItem">
              <el-input v-model="searchKey" placeholder="请输入"></el-input>
            </div>
            <div class="searchButton">
              <el-button type="primary" @click="searchFun">
                <img src="../../../../assets/img/searchBar/search.png" alt="">
              </el-button>
            </div>
          </div>
          <div class="barItem">
            <div class="addButton">
              <el-button :disabled="isAdding" type="primary" @click="createArQrcode">新建</el-button>
            </div>
          </div>
        </div>


      </div>
      <div class="attrlist" v-if="arMarkerInfos.length">
        <!-- <VueQr :margin="5" :size="113" :text="item[1]['ID']"></VueQr> -->
      <!-- <div class="attrlist"> -->
        <mr-card v-for="(mr, index) in arMarkerInfos" :mr-detail="mr" :selected-id="currentArMarkerInfoId" :key="index"
        :arQrcode="arQrcodes.get(mr.id)"
        @updateMr="closeToMr"
        @delMr="delMr"
        @imageClick="imageClick"
        @adjustCurrentQRCodeParam = "adjustCurrentQRCodeParam"
        @updateSuccess="updateSuccess"
        @editStatusChange="editStatusChange"
        ></mr-card>
      </div>
      <!-- <div v-else>
        暂无数据
      </div> -->
    </div>
  </template>
  <script lang="ts">
  export default {
    name: 'Mr'
  }
  </script>
  <script setup lang="ts">
  import useStore from '@/store';
  import { computed, getCurrentInstance, onMounted, onUnmounted, reactive, ref, toRaw, toRefs, watch } from 'vue'
  import { sessionStorage } from '@/utils/storage'
  import { BimMr, FormConfig, Project } from '@/types';
  import MrCard from './mrCard.vue'
  import { ElMessage } from 'element-plus';
  import { getSimpleModelInfo } from '@/api/system/bimFolder';
  import qrcode from '@/assets/img/mr/qrcode.png'
  import bubble from '@/assets/img/mr/bubble.png'
  import backPoint2 from '@/assets/img/mr/backPoint2.png'
  import { dataURLtoBlob } from '@/utils';

  const { proxy }: any = getCurrentInstance();
  const { bim } = useStore();
  const THREE = (window as any).THREE;
  const BIMRUN = (window as any).BIMRUN;
  // 变量定义
  let bimrunProjectId: number;
  // tab标签对应图片
  const tabs = {
    typeActive: new URL('../../../../assets/img/mrActive.png', import.meta.url).href,
    // todo:暂时没有其它tab页面切换，用不上
    typeInactive: new URL('../../../../assets/img/mrActive.png', import.meta.url).href
  }
  const arQrcodes = new Map()
  const arSprites = new Map()
  let currentSprite = null as any
  let currentQRCode = null as any
  let spritesSubContainer = null as any
  // bim viewer 来自store
  const viewer = computed(() => {
    return bim.viewer
  })
  const setting = {
    color: '#f75223',
    size: 50,
    opacity: 1,
    max: 86,
    min: 46,
    time: 500
  };
  // 响应式变量
  const state = reactive({
    isAdding: false,
    // spritesSubContainer: null as any,
    // currentSprite: null as any,
    // currentQRCode: null as any,
    currentQRCodePosition: null as any,
    currentQRCodeQuaternion: null as any,
    currentArMarkerInfoId: 0,
    arMarkerInfos: [] as BimMr[],
    modelId: 0,
    modelProperty: null as any,
    // tab标签
    attr:[
      { id: 1, name: '全部二维码', activeSrc: tabs['typeActive'], inactiveSrc: tabs['typeInactive'], active: true},
    ],
    attrId: 1,
    project: {} as Project,
    searchKey: '',
    params: {
      searchKey: ''
    },
    searchConfig: [
      {
        tag: 'el-input',
        prop: 'searchKey',
        placeholder: '请输入关键字',
        maxlength: '255',
        clearable: true
      }
    ] as FormConfig,
  sparkTimer: null as any,
  })
  const {
    isAdding,
    // spritesSubContainer,
    // currentSprite,
    // currentQRCode,
    currentQRCodePosition,
    currentQRCodeQuaternion,
    // arQrcodes,
    // arSprites,
    currentArMarkerInfoId,
    arMarkerInfos,
    modelProperty,
    attr,
    attrId,
    params,
    searchConfig,
    searchKey,
  } = toRefs(state)

  // 监听是否正在创建mr
  watch(
    () => bim.creatingMr,
    async (newVal) => {
      isAdding.value = newVal
    },
    {
      immediate: true,
      deep: true
    }
  )
  // 监听选中的模型
//   watch(
//   () => bim.currentSelectModelId,
//   async (newVal) => {
//     if (newVal) {
//       state.modelId = newVal.id
//       console.log('state.modelId', state.modelId);
//       if(state.modelId) {
//         await getSimpleModelInfos()
//       }
//     }
//   },
//   {
//     immediate: true,
//     deep: true
//   }
// )

  onMounted(() => {
    console.log('mr mounted')
    bimrunProjectId = sessionStorage.get('bimProjectId')
    state.project = sessionStorage.get('project');
    viewer.value.addEventListener( BIMRUN.Events.LeftClick, handleClick )
    // 二维码放置模型上成功后的回调事件
    viewer.value.addEventListener('QRCodeChanged', qRCodeChanged);
    // 放置模型上的二维码图片
    viewer.value.loadQRCodeImage(qrcode);
    // 创建精灵容器
    spritesSubContainer = viewer.value.addSpritesSubContainer();
    // 精灵的三个事件
    viewer.value.addEventListener('SpriteEnter', spriteEnter);
    viewer.value.addEventListener('SpriteLeave', spriteLeave);
    viewer.value.addEventListener('SpriteClick', spriteClick);
    // 获取mr列表
    freshArQrcode();

  })
  function handleKeyDown(e: any) {
    // 监听键盘事件，当按键ESC时，退出创建二维码的状态
    if(e.event.keyCode === 27) {
      isAdding.value = false;
      bim.setCreatingMr(false)
      viewer.value.removeEventListener(BIMRUN.Events.KeyDown, handleKeyDown);
    }
  }
  // 二维码放置回调事件
  function qRCodeChanged(data: any) {
    document.body.style.cursor = 'default';
    currentQRCode = data.object;
    currentQRCodePosition.value = data.position;
    currentQRCodeQuaternion.value = data.quaternion;
    // 当点击到非模型区域时会生成法向量normal为(0,0,0),偶有点击模型也生成法向量 normal为(0,0,0) 的情况
    // 第一种情况没必要生成二维码，第二种如果生成这样 的法向量模型飞不到正确位置（一般不会生成）
    if (!(data.normal.x || data.normal.y || data.normal.z )) {
      bim.setCreatingMr(false)
      isAdding.value = false;
      ElMessage.info('请选择正确的模型位置')
      return;
    }
    // 二维码放置完成后，创建该位置的二维码气泡，以便相机拉远时能看清其位置
    const tag = {poseInfo: {position: data.position, normal: data.normal}};
    createSprite(data.position, tag);
    // 保存一个二维码对象信息导到后台（如果不是新增，只是加载列表的情况不保存）
    if(state.modelId) {
      addArMarker(data)
    } else {
      ElMessage.info('请选择正确的模型位置')
    }
  }
  // 气泡监听
  function spriteEnter() {
    document.body.style.cursor = 'pointer';
  }
  function spriteLeave() {
    document.body.style.cursor = 'default';
  }
  function spriteClick(e: any) {
    const poseInfo = typeof e.tag.poseInfo === 'string' ? JSON.parse(e.tag.poseInfo) : e.tag.poseInfo;
    const target = new THREE.Vector3(poseInfo.position.x, poseInfo.position.y, poseInfo.position.z);
    const normal = new THREE.Vector3(poseInfo.normal.x, poseInfo.normal.y, poseInfo.normal.z);
    // const position = target.clone().add(normal);
    const position = target.clone().add(normal.clone().multiplyScalar(0.5));
    viewer.value.flyToPositionTarget(position, target);
    let cls;
    arMarkerInfos.value.forEach((item:any) => {
      if (item.id === e.tag.id) {
        cls = '.qrcode' + item.id;
        const element = document.querySelector(cls);
        element && element.scrollIntoView(true);
        currentArMarkerInfoId.value = item.id;
      }
    });
  }
  // 创建气泡
  function createSprite(position: any, tag?: any) {
    const imgSrc = bubble;
    currentSprite = spritesSubContainer.addSprite(position, imgSrc, 0.06, tag);
    return currentSprite;
  }
  // 创建闪烁的sprite
  function createSparkSprite(position: any, tag?: any) {
    let sprite: any;
    spritesSubContainer.children.forEach((it: any) => {
      if (it.tag.id === tag.id) {
        sprite = it;
      }
    });
    const bufferGeometry = new THREE.BufferGeometry();
    bufferGeometry.setFromPoints([position]);
    bufferGeometry.setAttribute('size', new THREE.BufferAttribute(new Float32Array([setting.size]), 1));
    new THREE.TextureLoader().load(backPoint2, function(texture: any) {
      const pointsMaterial = new THREE.PointsMaterial({
        color: setting.color,
        sizeAttenuation: false,
        size: setting.size,
        map: texture,
        opacity: setting.opacity,
        transparent: true,
        depthTest: false
      });
      const points = new THREE.Points(bufferGeometry, pointsMaterial);
      sprite.add(points);

      state.sparkTimer = setInterval(function() {
        const size = Math.abs(Math.sin(performance.now() / setting.time)) * setting.max + setting.size + setting.min;
        points['material'].size = size;
        viewer.value.render();
      }, 100);
      setTimeout(() => {
        clearInterval(state.sparkTimer);
        sprite.remove(points);
      }, 6000);
    });
  }
  // 保存二维码
  async function addArMarker(data: any) {
    const api = await proxy.$api();
    const modelInfo:any = await getSimpleModelInfo(state.modelId)
    let allObj = {} as any
    for(let i in modelInfo) {
      for(let j in modelInfo[i]) {
        if(!['是','','否','无','<无>'].includes(modelInfo[i][j])) {
          allObj[`${i}_${j}`] = modelInfo[i][j]
        }
      }
    }
    // console.log('allObj:',allObj)
    const arMarkerInfo = {
      // id:0,// 不传为新建，如果传0后端报错int - long
      name: allObj['常规_名称'] ? allObj['常规_名称']: '',
      projectId: state.project.id,
      pic: '',
      code: '',
      modelId: state.modelId,
      cameraPosition: JSON.stringify(bim.getCameraInfo()), // 保存法向量
      poseInfo: JSON.stringify({position: data.position, quaternion: data.quaternion, normal: data.normal}), // 保存法向量
      x: currentQRCodePosition.value.x,
      y: currentQRCodePosition.value.y,
      z: currentQRCodePosition.value.z,
      rx: Number(((currentQRCode.rotation['_x'] / Math.PI) * 180).toFixed(2)),
      ry: Number(((currentQRCode.rotation['_y'] / Math.PI) * 180).toFixed(2)),
      rz: Number(((currentQRCode.rotation['_z'] / Math.PI) * 180).toFixed(2)),
      altitude: 0,
      longitude: 0,
      latitude: 0,
      // 资产码默认false
      enableAsset: false
    };
    const formData = new FormData();
    formData.append('attach', dataURLtoBlob(bim.getScreenShot(72,72)));
    formData.append('projectId', String(state.project.id))
    const uploadImgRes = await api.api.docRest.uploadImg.request(formData);
    if(uploadImgRes && uploadImgRes.success) {
      arMarkerInfo.pic = uploadImgRes.result;
    } else {
      ElMessage.error(uploadImgRes.message);
      return
    }
    const res = await api.api.bimMrRest.save.request(arMarkerInfo)
    if(res && res.success) {
        const id = res.result.id
        bim.setCreatingMr(false)
        isAdding.value = false;
        currentArMarkerInfoId.value = id;
        arQrcodes.set(id, currentQRCode);
        arSprites.set(id, currentSprite);
        arMarkerInfos.value = [];
        freshArQrcode();
    } else {
      ElMessage.error(res.message)
    }
  }

  // 点击 新建：创建二维码
  function createArQrcode() {
    if(!bim.eyeOpenedSceneList.length) {
      ElMessage.warning('请先点开场景');
      return
    }
    viewer.value.addEventListener(BIMRUN.Events.KeyDown, handleKeyDown);
    isAdding.value = true;
    viewer.value.createQRCode();
    document.body.style.cursor = 'crosshair';
    bim.setCreatingMr(true);
  }
  // 鼠标点击事件
  function handleClick(e: any) {
    if(bim.creatingMr) {
      const model = viewer.value.getIntersect( { x: e.event.clientX, y: e.event.clientY } )
      if(model) {
        state.modelId = model.model.modelId
      } else {
        state.modelId = 0
      }
    }
  }
  async function searchFun() {
    const api = await proxy.$api();
    const res = await api.api.bimMrRest.list.request({projectId: state.project.id, name: searchKey.value})
    if(res && res.success) {
      arMarkerInfos.value = res.result
      drawQrcodeAndSprite()
    } else {
      ElMessage.error(res.message)
    }
  }
  // 点击图片拉近
  function imageClick(arQrcode: BimMr) {
    const poseInfo = arQrcode.poseInfo && JSON.parse(arQrcode.poseInfo);
    const position = poseInfo.position;
    arQrcode.cameraPosition && bim.setViewpoint(arQrcode.cameraPosition);
    createSparkSprite(position, arQrcode);
  }
  // 删除mr数据刷新列表
  function delMr(id: number) {
    arMarkerInfos.value = arMarkerInfos.value.filter(v => v.id !== id)
    viewer.value.deleteQRCode(arQrcodes.get(id));
    spritesSubContainer.deleteSprites([arSprites.get(id)]);
    arQrcodes.delete(id);
    arSprites.delete(id);
    console.log(arMarkerInfos.value)
    // freshArQrcode()
  }
  // 删除模型中的二维码图标和sprite
  function reset() {
    arQrcodes.forEach((value, key) => viewer.value && viewer.value.deleteQRCode(value));
    spritesSubContainer.deleteAllSprites();
  }
  // 在编辑时拉近模型，找到其视角
  function closeToMr(value: BimMr) {
    const poseInfo = value.poseInfo && JSON.parse(value.poseInfo);
    const target = new THREE.Vector3(poseInfo.position.x, poseInfo.position.y, poseInfo.position.z);
    const normal = new THREE.Vector3(poseInfo.normal.x, poseInfo.normal.y, poseInfo.normal.z);
    // const position = target.clone().add(normal);
    const position = target.clone().add(normal.clone().multiplyScalar(0.5));
    // const position = target.clone().add(normal.clone().multiplyScalar(0.5))
    viewer.value.flyToPositionTarget(position, target);
    // value.cameraPosition && bim.setViewpoint(value.cameraPosition);

    if(value.id) {
      currentArMarkerInfoId.value = value.id;
      currentQRCode = arQrcodes.get(value.id);
    }
    currentQRCodePosition.value = currentQRCode.position.clone();
    currentQRCodeQuaternion.value = currentQRCode.quaternion.clone();
  }
  // 获取mr列表
  async function freshArQrcode() {
    const api = await proxy.$api();
    const res = await api.api.bimMrRest.list.request({projectId: state.project.id})
    if(res && res.success) {
      arMarkerInfos.value = res.result.reverse()
      drawQrcodeAndSprite()
    } else {
      ElMessage.error(res.message)
    }
  }
  // 绘制ar二维码和sprite
  function drawQrcodeAndSprite() {
    arMarkerInfos.value.forEach((arMarkerInfo:BimMr) => {
      if (!arQrcodes.has(arMarkerInfo.id)) {
        if(arMarkerInfo.poseInfo){
          const poseInfo = JSON.parse(arMarkerInfo.poseInfo);
          const position = new THREE.Vector3(poseInfo.position.x, poseInfo.position.y, poseInfo.position.z);
          const quaternion = new THREE.Quaternion(poseInfo.quaternion._x, poseInfo.quaternion._y, poseInfo.quaternion._z, poseInfo.quaternion._w);
          const qrcode = viewer.value.addQRCode(position, quaternion);
          const vector = new THREE.Vector3(0, 0, 1);
          vector.applyQuaternion(quaternion);
          vector.normalize();
          qrcode.normal = vector
          arQrcodes.set(arMarkerInfo.id, qrcode);
          const sprite = createSprite(poseInfo.position, arMarkerInfo);
          arSprites.set(arMarkerInfo.id, sprite);
        }
      }
    });
  }
  // 编辑相关

   // 平移二维码
   function translateArQrcode(x: number, y: number) {
    const valX = x || 0, valY = y || 0;
    viewer.value.translateQRCode(currentQRCode, valX, valY);
  }

  // 旋转二维码
  function rotateArQrcode(angle: number) {
    viewer.value.rotateQRCode(currentQRCode, -angle);
  }

  // 调整当前二维码的位置
  function adjustCurrentQRCodeParam(val:any) {
    resetToOrigin(val);
    translateArQrcode(val.x, val.y);
    rotateArQrcode(val.angle);
  }

  // 更新后刷新二维码
  function updateSuccess() {
    freshArQrcode()
  }
  //
  function editStatusChange(e: any, id: any) {
    if (e === 'update') {
      const arQrcodeObj = arQrcodes.get(id);
      viewer.value.deleteQRCode(arQrcodeObj);
      arQrcodes.delete(id);
      arSprites.delete(id);
      const sprites = spritesSubContainer.children.filter((it: any) => it.tag.id === id);
      spritesSubContainer.deleteSprites(sprites);
      freshArQrcode()
    }
  }

  // 还原二维码初始位置
  function resetToOrigin(val: any) {
    currentQRCode.position.copy(currentQRCodePosition.value);
    currentQRCode.quaternion.copy(currentQRCodeQuaternion.value);
    currentQRCode.updateMatrix();
    currentQRCode.updateMatrixWorld(true);
    viewer.value.render();
  }
  // tab标签切换
  function switchtab(val: any) {
    // 暂时不需要处理
  }
  // 一些公共方法
onUnmounted(() => {
  reset()
  isAdding.value = false;
  document.body.style.cursor = 'auto';
  viewer.value.removeEventListener( BIMRUN.Events.LeftClick, handleClick )
  viewer.value.removeEventListener('QRCodeChanged', qRCodeChanged);
  viewer.value.removeEventListener('SpriteEnter', spriteEnter);
  viewer.value.removeEventListener('SpriteLeave', spriteLeave);
  viewer.value.removeEventListener('SpriteClick', spriteClick);
  viewer.value.removeEventListener(BIMRUN.Events.KeyDown, handleKeyDown);
  bim.setCreatingMr(false)
})

  </script>
  <style rel="stylesheet/scss" lang="scss" scoped>
  .mrContainer {
  height: 100%;
  margin: 16px 20px;
  .header {
    display: flex;
    align-items: center;
    margin-bottom: 10px;
    .attr {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 46px;
      height: 46px;
      // background: var(--el-color-primary);
      border-radius: 4px 4px 4px 4px;
      opacity: 1;
      cursor: pointer;
    }
    .attrbg{
      background: var(--el-color-primary);
    }
  }
  .divider {
    height: 1px;
    background: var(--el-bg-color-base);
    opacity: 1;
    margin: 0;
  }
  .attrname {
    font-size: 14px;
    font-weight: bold;
    color: var(--el-text-color-primary);
    margin: 15px 0 5px;

  }
  .searchBarWrapper {
    margin: 14px 0;
    display: flex;
    justify-content: space-between;
    .barItem {
      display: flex;
    }
    .barItem:first-child {
      margin-right: 16px;
    }
    .searchItem {
      width: 158px;
      .el-input {
        border-right: 0;
        border-radius: 4px 0 0 4px;
        margin-right: 0;
        padding-right: 0;
        --el-input-border-radius:4px 0 0 4px;
        box-sizing: border-box;
      }
    }
    .searchButton {
      width: 40px;
      position: relative;
      left: -4px;
      .el-button {
        width: 100%;
        border:1px 1px 1px 0;
        border-radius: 0 4px 4px 0;
        outline: 0!important;
      }
    }
    .addButton {
      width: 74px;
      .el-button {
        width: 100%;
      }
    }

  }
  .attrlist {
    width: 100%;
    height: calc(100% - 173px);;
    overflow: auto;
  }

}
  </style>
