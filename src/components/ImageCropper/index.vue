<template>
  <div class="vue-image-crop-upload" v-show="value">
    <div class="vicp-wrap">
      <!-- <div class="vicp-close" @click="off">
        <i class="vicp-icon4"></i>
      </div> -->
      <div class="header">
        <img src="../../assets/img/addUser.png" alt="" style="margin-right:10px;width:16px;">
        <span class="title" style="flex:2">头像上传</span>
        <div class="vicp-close1" @click="off">
          <img src="../../assets/img/close.png" alt="">
        </div>
      </div>
      <div class="vicp-step1" v-show="step === 1">
        <div
          class="vicp-drop-area"
          @dragleave="preventDefault"
          @dragover="preventDefault"
          @dragenter="preventDefault"
          @click="handleClick"
          @drop="handleChange"
        >
          <!-- <i class="vicp-icon1" v-show="loading !== 1">
            <i class="vicp-icon1-arrow"></i>
            <i class="vicp-icon1-body"></i>
            <i class="vicp-icon1-bottom"></i>
          </i> -->
          <img src="../../assets/img/addImage.png" alt="">
          <span class="vicp-hint" v-show="loading !== 1">{{ lang.hint }}</span>
          <span class="vicp-no-supported-hint" v-show="!isSupported">{{ lang.noSupported }}</span>
          <input
            type="file"
            v-show="false"
            v-if="step == 1"
            @change="handleChange"
            ref="fileinput"
          />
        </div>
        <div class="vicp-error" v-show="hasError"> <i class="vicp-icon2"></i> {{ errorMsg }} </div>
        <!-- <div class="vicp-operate">
          <a @click="off" @mousedown="ripple">{{ lang.btn.off }}</a>
        </div> -->
      </div>

      <div class="vicp-step2" v-if="step == 2">
        <div class="vicp-crop">
          <div class="vicp-crop-left" v-show="true">
            <div class="vicp-img-container">
              <img
                :src="sourceImgUrl"
                :style="sourceImgStyle"
                class="vicp-img"
                draggable="false"
                @drag="preventDefault"
                @dragstart="preventDefault"
                @dragend="preventDefault"
                @dragleave="preventDefault"
                @dragover="preventDefault"
                @dragenter="preventDefault"
                @drop="preventDefault"
                @touchstart="imgStartMove"
                @touchmove="imgMove"
                @touchend="createImg"
                @touchcancel="createImg"
                @mousedown="imgStartMove"
                @mousemove="imgMove"
                @mouseup="createImg"
                @mouseout="createImg"
                ref="img"
              />
              <div class="vicp-img-shade vicp-img-shade-1" :style="sourceImgShadeStyle"></div>
              <div class="vicp-img-shade vicp-img-shade-2" :style="sourceImgShadeStyle"></div>
            </div>

            <div class="vicp-range">
              <input
                type="range"
                :value="scale.range"
                step="1"
                min="0"
                max="100"
                @input="zoomChange"
              />
              <i
                @mousedown="startZoomSub"
                @mouseout="endZoomSub"
                @mouseup="endZoomSub"
                class="vicp-icon5"
              ></i>
              <i
                @mousedown="startZoomAdd"
                @mouseout="endZoomAdd"
                @mouseup="endZoomAdd"
                class="vicp-icon6"
              ></i>
            </div>

            <div class="vicp-rotate" v-if="!noRotate">
              <i @mousedown="startRotateLeft" @mouseout="endRotate" @mouseup="endRotate">↺</i>
              <i @mousedown="startRotateRight" @mouseout="endRotate" @mouseup="endRotate">↻</i>
            </div>
          </div>
          <div class="vicp-crop-right" v-show="true">
            <div class="vicp-preview">
              <div class="vicp-preview-item" v-if="!noSquare">
                <img :src="createImgUrl" :style="previewStyle" />
                <span>{{ lang.preview }}</span>
              </div>
              <div class="vicp-preview-item vicp-preview-item-circle" v-if="!noCircle">
                <img :src="createImgUrl" :style="previewStyle" />
                <span>{{ lang.preview }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="vicp-operate">
          <a @click="setStep(1)" @mousedown="ripple">{{ lang.btn.back }}</a>
          <a class="vicp-operate-btn" @click="prepareUpload" @mousedown="ripple">{{
            lang.btn.save
          }}</a>
        </div>
      </div>

      <div class="vicp-step3" v-if="step == 3">
        <div class="vicp-upload">
          <span class="vicp-loading" v-show="loading === 1">{{ lang.loading }}</span>
          <div class="vicp-progress-wrap">
            <span class="vicp-progress" v-show="loading === 1" :style="progressStyle"></span>
          </div>
          <div class="vicp-error" v-show="hasError">
            <i class="vicp-icon2"></i> {{ errorMsg }}
          </div>
          <div class="vicp-success" v-show="loading === 2">
            <i class="vicp-icon3"></i> {{ lang.success }}
          </div>
        </div>
        <div class="vicp-operate">
          <a @click="setStep(2)" @mousedown="ripple">{{ lang.btn.back }}</a>
          <a @click="off" @mousedown="ripple">{{ lang.btn.close }}</a>
        </div>
      </div>
      <canvas v-show="false" :width="width" :height="height" ref="canvas"></canvas>
    </div>
  </div>
</template>
<script lang="ts">
export default {
  name: 'ImageCropper'
}
</script>
<script setup lang="ts">
import language from './utils/language';
import mimes from './utils/mimes';
import data2blob from './utils/data2blob';
import effectRipple from './utils/effectRipple';
import { computed, reactive, ref, toRefs, watch } from 'vue';
import request from '@/utils/request';

const props = defineProps({
  // 域，上传文件name，触发事件会带上（如果一个页面多个图片上传控件，可以做区分
  field: {
    type: String,
    default: 'avatar'
  },
  // 原名key，类似于id，触发事件会带上（如果一个页面多个图片上传控件，可以做区分
  ki: {
    type: Number,
    default: 0
  },
  // 显示该控件与否
  value: {
    type: Boolean,
    default: true
  },
  // 上传地址
  url: {
    type: String,
    default: ''
  },
  // 其它要上传文件附带的数据，对象格式
  params: {
    type: Object,
    default: null
  },
  // Add custom headers
  headers: {
    type: Object,
    default: null
  },
  // 剪裁图片的宽
  width: {
    type: Number,
    default: 200
  },
  // 剪裁图片的高
  height: {
    type: Number,
    default: 200
  },
  // 不显示旋转功能
  noRotate: {
    type: Boolean,
    default: true
  },
  // 不预览圆形图片
  noCircle: {
    type: Boolean,
    default: false
  },
  // 不预览方形图片
  noSquare: {
    type: Boolean,
    default: false
  },
  // 单文件大小限制
  maxSize: {
    type: Number,
    default: 10240
  },
  // 语言类型
  langType: {
    type: String,
    default: 'zh'
  },
  // 语言包
  langExt: {
    type: Object,
    default: null
  },
  // 图片上传格式
  imgFormat: {
    type: String,
    default: 'png'
  },
  // 是否支持跨域
  withCredentials: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue', 'close', 'crop-success', 'crop-upload-success', 'crop-upload-fail'])

const allowImgFormat = ['jpg', 'png']
const tempImgFormat = allowImgFormat.indexOf(props.imgFormat) === -1 ? 'jpg' : props.imgFormat
const mimeses: Record<string, any> = {...mimes};
const languages: Record<string, any> = {...language};
const state = reactive({
  // 图片的mime
  mime: mimeses[tempImgFormat],
  // 语言包
  lang: languages[props.langType] ? languages[props.langType] : languages['en'],
  // 浏览器是否支持该控件
  isSupported: true,
  // 浏览器是否支持触屏事件
  isSupportTouch: Object.prototype.hasOwnProperty.call(document, 'ontouchstart'),
  // 步骤
  step: 1, // 1选择文件 2剪裁 3上传
  // 上传状态及进度
  loading: 0, // 0未开始 1正在 2成功 3错误
  progress: 0,
  // 是否有错误及错误信息
  hasError: false,
  errorMsg: '',
  // 需求图宽高比
  ratio: props.width / props.height,
  // 原图地址、生成图片地址
  sourceImg: {} as any,
  sourceImgUrl: '' as any,
  createImgUrl: '',
  // 原图片拖动事件初始值
  sourceImgMouseDown: {
    on: false,
    mX: 0, // 鼠标按下的坐标
    mY: 0,
    x: 0, // scale原图坐标
    y: 0
  },
  // 生成图片预览的容器大小
  previewContainer: {
    width: 80,
    height: 80
  },
  // 原图容器宽高
  sourceImgContainer: { // sic
    width: 240,
    height: 184 // 如果生成图比例与此一致会出现bug，先改成特殊的格式吧，哈哈哈
  },
  // 原图展示属性
  scale: {
    zoomAddOn: false, // 按钮缩放事件开启
    zoomSubOn: false, // 按钮缩放事件开启
    range: 1, // 最大100
    rotateLeft: false, // 按钮向左旋转事件开启
    rotateRight: false, // 按钮向右旋转事件开启
    degree: 0, // 旋转度数
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    maxWidth: 0,
    maxHeight: 0,
    minWidth: 0, // 最宽
    minHeight: 0,
    naturalWidth: 0, // 原宽
    naturalHeight: 0
  }
})

const {
  mime,
  lang,
  isSupported,
  isSupportTouch,
  step,
  loading,
  progress,
  hasError,
  errorMsg,
  ratio,
  sourceImg,
  sourceImgUrl,
  createImgUrl,
  sourceImgMouseDown,
  previewContainer,
  sourceImgContainer,
  scale
} = toRefs(state)

  // 绑定按键esc隐藏此插件事件
  document.addEventListener('keyup', (e) => {
    if (props.value && (e.key == 'Escape' || e.keyCode == 27)) {
      off()
    }
  })

  watch(
    () => props.value,
    (val) => {
      if (val && state.loading != 1) {
        reset()
      }
    },
    {
      deep: true,
      immediate: true
    }
  )

  // 进度条样式
  const progressStyle = computed(() => {
    return {
      width: state.progress
    }
  })
  // 原图蒙版属性
  const sourceImgMasking = computed(() => {
    const sic = state.sourceImgContainer
    const sicRatio = sic.width / sic.height // 原图容器宽高比
    let x = 0
    let y = 0
    let w = sic.width
    let h = sic.height
    let scale = 1
    if (state.ratio < sicRatio) {
      scale = sic.height / props.height
      w = sic.height * state.ratio
      x = (sic.width - w) / 2
    }
    if (state.ratio > sicRatio) {
      scale = sic.width / props.width
      h = sic.width / state.ratio
      y = (sic.height - h) / 2
    }
    return {
      scale, // 蒙版相对需求宽高的缩放
      x,
      y,
      width: w,
      height: h
    }
  })
  // 原图样式
  const sourceImgStyle = computed(() => {
    const top = state.scale.y + sourceImgMasking.value.y + 'px'
    const left = state.scale.x + sourceImgMasking.value.x + 'px'
    return {
      top,
      left,
      width: state.scale.width + 'px',
      height: state.scale.height + 'px',
      transform: 'rotate(' + state.scale.degree + 'deg)', // 旋转时 左侧原始图旋转样式
      '-ms-transform': 'rotate(' + state.scale.degree + 'deg)', // 兼容IE9
      '-moz-transform': 'rotate(' + state.scale.degree + 'deg)', // 兼容FireFox
      '-webkit-transform': 'rotate(' + state.scale.degree + 'deg)', // 兼容Safari 和 chrome
      '-o-transform': 'rotate(' + state.scale.degree + 'deg)' // 兼容 Opera
    }
  })
  // 原图遮罩样式
  const sourceImgShadeStyle = computed(() => {
    const sic = sourceImgContainer.value
    const sim = sourceImgMasking.value
    const w = sim.width == sic.width ? sim.width : (sic.width - sim.width) / 2
    const h = sim.height == sic.height ? sim.height : (sic.height - sim.height) / 2
    return {
      width: w + 'px',
      height: h + 'px'
    }
  })
  const previewStyle = computed(() => {
    const pc = previewContainer.value
    let w = pc.width
    let h = pc.height
    const pcRatio = w / h
    if (state.ratio < pcRatio) {
      w = pc.height * state.ratio
    }
    if (state.ratio > pcRatio) {
      h = pc.width / state.ratio
    }
    return {
      width: w + 'px',
      height: h + 'px'
    }
  })

  // 点击波纹效果
  function ripple(e: any) {
    effectRipple(e)
  }

  // 关闭控件
  function off() {
    setTimeout(() => {
      emit('update:modelValue',false)
      emit('close')
      // if (state.step == 3 && state.loading == 2) {
        setStep(1)
      // }
    }, 200)
  }

  // 设置步骤
  function setStep(no: number) {
    // 延时是为了显示动画效果呢，哈哈哈
    setTimeout(() => {
      state.step = no
    }, 200)
  }

  /* 图片选择区域函数绑定
     ---------------------------------------------------------------*/
  function preventDefault(e: any) {
    e.preventDefault()
    return false
  }

  const fileinput = ref();
  function handleClick(e: any) {
    if (state.loading !== 1) {
      if (e.target !== fileinput.value) {
        e.preventDefault()
        fileinput.value.click()
        // if (document.activeElement !== this.$refs) {
        //   fileinput.value.click()
        // }
      }
    }
  }

  function handleChange(e: any) {
    e.preventDefault()
    if (state.loading !== 1) {
      const files = e.target.files || e.dataTransfer.files
      reset()
      if (checkFile(files[0])) {
        setSourceImg(files[0])
      }
    }
  }

  /* ---------------------------------------------------------------*/
  // 检测选择的文件是否合适
  function checkFile(file: any) {
    // 仅限图片
    if (file.type.indexOf('image') === -1) {
      state.hasError = true
      state.errorMsg = state.lang.error.onlyImg
      return false
    }
    // 超出大小
    if (file.size / 1024 > props.maxSize) {
      state.hasError = true
      state.errorMsg = state.lang.error.outOfSize + props.maxSize + 'kb'
      return false
    }
    return true
  }

  // 重置控件
  function reset() {
    state.loading = 0
    state.hasError = false
    state.errorMsg = ''
    state.progress = 0
  }

  // 设置图片源
  function setSourceImg(file: any) {
    const fr = new FileReader()
    fr.onload = function (e) {
      state.sourceImgUrl = fr.result;
      startCrop()
    }
    fr.readAsDataURL(file)
  }

  // 剪裁前准备工作
  function startCrop() {
    const sim = sourceImgMasking;
    const img = new Image();
    img.src = state.sourceImgUrl;
    img.onload = function () {
      let nWidth = img.naturalWidth,
        nHeight = img.naturalHeight,
        nRatio = nWidth / nHeight,
        w = sim.value.width,
        h = sim.value.height,
        x = 0,
        y = 0
      // 图片像素不达标
      if (nWidth < props.width || nHeight < props.height) {
        state.hasError = true
        state.errorMsg = state.lang.error.lowestPx + props.width + '*' + props.height
        return false
      }
      if (state.ratio > nRatio) {
        h = w / nRatio
        y = (sim.value.height - h) / 2
      }
      if (state.ratio < nRatio) {
        w = h * nRatio
        x = (sim.value.width - w) / 2
      }
      scale.value.range = 0
      scale.value.x = x
      scale.value.y = y
      scale.value.width = w
      scale.value.height = h
      scale.value.degree = 0
      scale.value.minWidth = w
      scale.value.minHeight = h
      scale.value.maxWidth = nWidth * sim.value.scale
      scale.value.maxHeight = nHeight * sim.value.scale
      scale.value.naturalWidth = nWidth
      scale.value.naturalHeight = nHeight
      state.sourceImg = img
      createImg()
      setStep(2)
    }
  }

  // 鼠标按下图片准备移动
  function imgStartMove(e: any) {
    e.preventDefault()
    // 支持触摸事件，则鼠标事件无效
    if (state.isSupportTouch && !e.targetTouches) {
      return false
    }
    let et = e.targetTouches ? e.targetTouches[0] : e,
    simd = state.sourceImgMouseDown
    simd.mX = et.screenX
    simd.mY = et.screenY
    simd.x = state.scale.x
    simd.y = state.scale.y
    simd.on = true
  }

  // 鼠标按下状态下移动，图片移动
  function imgMove(e: any) {
    e.preventDefault()
    // 支持触摸事件，则鼠标事件无效
    if (state.isSupportTouch && !e.targetTouches) {
      return false
    }
    let et = e.targetTouches ? e.targetTouches[0] : e,
    sim = sourceImgMasking.value,
    nX = et.screenX,
    nY = et.screenY,
    dX = nX - state.sourceImgMouseDown.mX,
    dY = nY - state.sourceImgMouseDown.mY,
    rX = state.sourceImgMouseDown.x + dX,
    rY = state.sourceImgMouseDown.y + dY
    if (!state.sourceImgMouseDown.on) return
    if (rX > 0) {
      rX = 0
    }
    if (rY > 0) {
      rY = 0
    }
    if (rX < sim.width - state.scale.width) {
      rX = sim.width - state.scale.width
    }
    if (rY < sim.height - state.scale.height) {
      rY = sim.height - state.scale.height
    }
    state.scale.x = rX
    state.scale.y = rY
  }

  // 按钮按下开始向右旋转
  function startRotateRight(e: any) {
    state.scale.rotateRight = true
    function rotate() {
      if (state.scale.rotateRight) {
        const degree = ++state.scale.degree
        createImg(degree)
        setTimeout(function () {
          rotate()
        }, 60)
      }
    }
    rotate()
  }

  // 按钮按下开始向右旋转
  function startRotateLeft(e: any) {
    state.scale.rotateLeft = true
    function rotate() {
      if (state.scale.rotateLeft) {
        const degree = --state.scale.degree
        createImg(degree)
        setTimeout(function () {
          rotate()
        }, 60)
      }
    }
    rotate()
  }

  // 停止旋转
  function endRotate() {
    state.scale.rotateLeft = false;
    state.scale.rotateRight = false;
  }

  // 按钮按下开始放大
  function startZoomAdd(e: any) {
    state.scale.zoomAddOn = true
    function zoom() {
      if (state.scale.zoomAddOn) {
        const range = state.scale.range >= 100 ? 100 : ++state.scale.range
        zoomImg(range)
        setTimeout(function () {
          zoom()
        }, 60)
      }
    }
    zoom()
  }

  // 按钮松开或移开取消放大
  function endZoomAdd(e: any) {
    state.scale.zoomAddOn = false;
  }

  // 按钮按下开始缩小
  function startZoomSub(e: any) {
    state.scale.zoomSubOn = true

    function zoom() {
      if (state.scale.zoomSubOn) {
        const range = state.scale.range <= 0 ? 0 : --state.scale.range
        zoomImg(range)
        setTimeout(function () {
          zoom()
        }, 60)
      }
    }
    zoom()
  }

  // 按钮松开或移开取消缩小
  function endZoomSub(e: any) {
    state.scale.zoomSubOn = false
  }

  function zoomChange(e: any) {
    zoomImg(e.target.value)
  }

  // 缩放原图
  function zoomImg(newRange: number) {
    const sim = sourceImgMasking.value
    // 蒙版宽高
    const sWidth = sim.width
    const sHeight = sim.height
    // 新宽高
    const nWidth = state.scale.minWidth + (state.scale.maxWidth - state.scale.minWidth) * newRange / 100
    const nHeight = state.scale.minHeight + (state.scale.maxHeight - state.scale.minHeight) * newRange / 100
    // 新坐标（根据蒙版中心点缩放）
    let nX = sWidth / 2 - (nWidth / state.scale.width) * (sWidth / 2 - state.scale.x)
    let nY = sHeight / 2 - (nHeight / state.scale.height) * (sHeight / 2 - state.scale.y)
    // 判断新坐标是否超过蒙版限制
    if (nX > 0) {
      nX = 0
    }
    if (nY > 0) {
      nY = 0
    }
    if (nX < sWidth - nWidth) {
      nX = sWidth - nWidth
    }
    if (nY < sHeight - nHeight) {
      nY = sHeight - nHeight
    }
    // 赋值处理
    state.scale.x = nX
    state.scale.y = nY
    state.scale.width = nWidth
    state.scale.height = nHeight
    state.scale.range = newRange
    setTimeout(function () {
      if (state.scale.range == newRange) {
        createImg()
      }
    }, 300)
  }

  // 生成需求图片
  const canvas = ref();
  function createImg(e?: any) {
    const ctx = canvas.value.getContext('2d')
    if (e) {
      // 取消鼠标按下移动状态
      state.sourceImgMouseDown.on = false
    }
    canvas.value.width = props.width
    canvas.value.height = props.height
    ctx.clearRect(0, 0, props.width, props.height)
    // 将透明区域设置为白色底边
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, props.width, props.height)
    ctx.translate(props.width * 0.5, props.height * 0.5)
    ctx.rotate(Math.PI * state.scale.degree / 180)
    ctx.translate(-props.width * 0.5, -props.height * 0.5)
    ctx.drawImage(state.sourceImg, state.scale.x / sourceImgMasking.value.scale, state.scale.y / sourceImgMasking.value.scale, state.scale.width / sourceImgMasking.value.scale, state.scale.height / sourceImgMasking.value.scale)
    state.createImgUrl = canvas.value.toDataURL(state.mime)
  }
  function prepareUpload() {
    emit('crop-success', state.createImgUrl, props.field, props.ki)
    if (typeof props.url === 'string' && props.url) {
      upload()
    } else {
      off()
    }
  }

  // 上传图片
  function upload() {
    const fmData = new FormData()
    fmData.append(props.field, data2blob(state.createImgUrl, state.mime), props.field + '.' + props.imgFormat)
    // 添加其它参数
    if (typeof props.params === 'object' && props.params) {
      Object.keys(props.params).forEach((k) => {
        fmData.append(k, props.params[k])
      })
    }
    // 上传文件
    reset()
    state.loading = 1
    setStep(3)
    request({
      url: props.url,
      method: 'post',
      data: fmData,
      onUploadProgress: function (progressEvent: any) {
        if (progressEvent.lengthComputable) {
          state.progress = 100 * Math.round(progressEvent.loaded) / progressEvent.total
        }
      },
    }).then(resData => {
      state.loading = 2
      emit('crop-upload-success', resData)
    }).catch(err => {
      if (props.value) {
        state.loading = 3
        state.hasError = true
        state.errorMsg = state.lang.fail
        emit('crop-upload-fail', err, props.field, props.ki)
      }
    })
  }
</script>
<style lang="scss" scoped>
@charset "UTF-8";
// @use '@/styles/variables.module.scss' as *;
@-webkit-keyframes vicp_progress {
  0% {
    background-position-y: 0;
  }
  100% {
    background-position-y: 40px;
  }
}

@keyframes vicp_progress {
  0% {
    background-position-y: 0;
  }
  100% {
    background-position-y: 40px;
  }
}

@-webkit-keyframes vicp {
  0% {
    opacity: 0;
    -webkit-transform: scale(0) translatey(-60px);
    transform: scale(0) translatey(-60px);
  }
  100% {
    opacity: 1;
    -webkit-transform: scale(1) translatey(0);
    transform: scale(1) translatey(0);
  }
}

@keyframes vicp {
  0% {
    opacity: 0;
    -webkit-transform: scale(0) translatey(-60px);
    transform: scale(0) translatey(-60px);
  }
  100% {
    opacity: 1;
    -webkit-transform: scale(1) translatey(0);
    transform: scale(1) translatey(0);
  }
}

.vue-image-crop-upload {
  position: fixed;
  display: block;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  z-index: 10000;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.65);
  -webkit-tap-highlight-color: transparent;
  -moz-tap-highlight-color: transparent;
}

.vue-image-crop-upload .vicp-wrap {
  -webkit-box-shadow: 0px 3px 6px 1px var(--box-shadow-primary);
  box-shadow: 0px 3px 6px 1px var(--box-shadow-primary);
  position: fixed;
  display: block;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  z-index: 10000;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  margin: auto;
  width: 492px;
  height: 330px;
  // padding: 25px;
  padding: 26px 36px 48px;
  background:linear-gradient(180deg, #D9EEFF 0%, var(--el-bg-color) 20%);
  border-radius: 8px;
  -webkit-animation: vicp 0.12s ease-in;
  animation: vicp 0.12s ease-in;
}

.vue-image-crop-upload .vicp-wrap .vicp-close {
  position: absolute;
  right: -30px;
  top: -30px;
}


.vue-image-crop-upload .vicp-wrap .vicp-close .vicp-icon4 {
  position: relative;
  display: block;
  width: 30px;
  height: 30px;
  cursor: pointer;
  -webkit-transition: -webkit-transform 0.18s;
  transition: -webkit-transform 0.18s;
  transition: transform 0.18s;
  transition: transform 0.18s, -webkit-transform 0.18s;
  -webkit-transform: rotate(0);
  -ms-transform: rotate(0);
  transform: rotate(0);
}

.vue-image-crop-upload .vicp-wrap .vicp-close .vicp-icon4::after,
.vue-image-crop-upload .vicp-wrap .vicp-close .vicp-icon4::before {
  -webkit-box-shadow: 0 1px 3px 0 var(--box-shadow-primary);
  box-shadow: 0 1px 3px 0 var(--box-shadow-primary);
  content: '';
  position: absolute;
  top: 12px;
  left: 4px;
  width: 20px;
  height: 3px;
  -webkit-transform: rotate(45deg);
  -ms-transform: rotate(45deg);
  transform: rotate(45deg);
  background-color: var(--el-bg-color);
}

.vue-image-crop-upload .vicp-wrap .vicp-close .vicp-icon4::after {
  -webkit-transform: rotate(-45deg);
  -ms-transform: rotate(-45deg);
  transform: rotate(-45deg);
}

.vue-image-crop-upload .vicp-wrap .vicp-close .vicp-icon4:hover {
  -webkit-transform: rotate(90deg);
  -ms-transform: rotate(90deg);
  transform: rotate(90deg);
}

.vue-image-crop-upload .vicp-wrap .header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}
.vue-image-crop-upload .vicp-wrap .header .title {
  font-size: 20px;
  color: var(--el-text-color-regular);
}

.vue-image-crop-upload .vicp-wrap .header .vicp-close1 img {
  cursor: pointer;
}

.vue-image-crop-upload .vicp-wrap .vicp-step1 .vicp-drop-area {
  position: relative;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  padding: 54px; // 35
  height: 216px; // 170
  // background-color: rgba(0, 0, 0, 0.03);
  background:url(../../assets/img/imageAddBg.png);
  background-size: 100% 100%;
  text-align: center;
  // border: 1px solid var(--el-border-color);
  // border: 1px dashed rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.vue-image-crop-upload .vicp-wrap .vicp-step1 .vicp-drop-area .vicp-icon1 {
  display: block;
  margin: 0 auto 6px;
  width: 42px;
  height: 42px;
  overflow: hidden;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step1
  .vicp-drop-area
  .vicp-icon1
  .vicp-icon1-arrow {
  display: block;
  margin: 0 auto;
  width: 0;
  height: 0;
  border-bottom: 14.7px solid rgba(0, 0, 0, 0.3);
  border-left: 14.7px solid transparent;
  border-right: 14.7px solid transparent;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step1
  .vicp-drop-area
  .vicp-icon1
  .vicp-icon1-body {
  display: block;
  width: 12.6px;
  height: 14.7px;
  margin: 0 auto;
  background-color: rgba(0, 0, 0, 0.3);
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step1
  .vicp-drop-area
  .vicp-icon1
  .vicp-icon1-bottom {
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  display: block;
  height: 12.6px;
  border: 6px solid rgba(0, 0, 0, 0.3);
  border-top: none;
}

.vue-image-crop-upload .vicp-wrap .vicp-step1 .vicp-drop-area .vicp-hint {
  display: block;
  font-size: 14px;
  font-weight: 400;
  color: rgba(24, 144, 255, 1);
  line-height: 30px;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step1
  .vicp-drop-area
  .vicp-no-supported-hint {
  display: block;
  position: absolute;
  top: 0;
  left: 0;
  padding: 30px;
  width: 100%;
  height: 60px;
  line-height: 30px;
  background-color: var(--el-bg-color-list);
  text-align: center;
  color: var(--el-text-color-secondary);
  font-size: 14px;
}

.vue-image-crop-upload .vicp-wrap .vicp-step1 .vicp-drop-area:hover {
  cursor: pointer;
  background:url(../../assets/img/imageAddBg.png);
  background-size:100% 100%;
  border-color: rgba(0, 0, 0, 0.1);
  background-color: rgba(0, 0, 0, 0.05);
}

.vue-image-crop-upload .vicp-wrap .vicp-step2 .vicp-crop {
  overflow: hidden;
}

.vue-image-crop-upload .vicp-wrap .vicp-step2 .vicp-crop .vicp-crop-left {
  float: left;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-img-container {
  position: relative;
  display: block;
  width: 200px; // 240px
  height: 160px; // 180px
  background-color: var(--el-bg-color-input);
  overflow: hidden;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-img-container
  .vicp-img {
  position: absolute;
  display: block;
  cursor: move;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-img-container
  .vicp-img-shade {
  -webkit-box-shadow: 0 2px 6px 0 var(--box-shadow-primary);
  box-shadow: 0 2px 6px 0 var(--box-shadow-primary);
  position: absolute;
  background-color: rgba(241, 242, 243, 0.8);
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-img-container
  .vicp-img-shade.vicp-img-shade-1 {
  top: 0;
  left: 0;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-img-container
  .vicp-img-shade.vicp-img-shade-2 {
  bottom: 0;
  right: 0;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-rotate {
  position: relative;
  width: 240px;
  height: 18px;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-rotate
  i {
  display: block;
  width: 18px;
  height: 18px;
  border-radius: var(--el-border-radius-circle);
  line-height: 18px;
  text-align: center;
  font-size: 12px;
  font-weight: bold;
  background-color: rgba(0, 0, 0, 0.08);
  color: var(--el-text-color-base);
  overflow: hidden;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-rotate
  i:hover {
  -webkit-box-shadow: 0 1px 3px 0 var(--box-shadow-primary);
  box-shadow: 0 1px 3px 0 var(--box-shadow-primary);
  cursor: pointer;
  background-color: rgba(0, 0, 0, 0.14);
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-rotate
  i:first-child {
  float: left;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-rotate
  i:last-child {
  float: right;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-range {
  position: relative;
  margin: 30px 0 10px 0;
  width: 200px; // 240px
  height: 18px;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-range
  .vicp-icon5,
.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-range
  .vicp-icon6 {
  position: absolute;
  top: 0;
  width: 18px;
  height: 18px;
  border-radius: var(--el-border-radius-circle);
  background-color: rgba(0, 0, 0, 0.08);
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-range
  .vicp-icon5:hover,
.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-range
  .vicp-icon6:hover {
  -webkit-box-shadow: 0 1px 3px 0 var(--box-shadow-primary);
  box-shadow: 0 1px 3px 0 var(--box-shadow-primary);
  cursor: pointer;
  background-color: var(--box-shadow-primary);
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-range
  .vicp-icon5 {
  left: 0;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-range
  .vicp-icon5::before {
  position: absolute;
  content: '';
  display: block;
  left: 3px;
  top: 8px;
  width: 12px;
  height: 2px;
  background-color: var(--el-bg-color);
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-range
  .vicp-icon6 {
  right: 0;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-range
  .vicp-icon6::before {
  position: absolute;
  content: '';
  display: block;
  left: 3px;
  top: 8px;
  width: 12px;
  height: 2px;
  background-color: var(--el-bg-color);
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-range
  .vicp-icon6::after {
  position: absolute;
  content: '';
  display: block;
  top: 3px;
  left: 8px;
  width: 2px;
  height: 12px;
  background-color: var(--el-bg-color);
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-range
  input[type='range'] {
  display: block;
  padding-top: 5px;
  margin: 0 auto;
  width: 165px; // 180px
  height: 13px; // 8px
  vertical-align: bottom; // top
  background: transparent;
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  cursor: pointer;
  /* 滑块
       ---------------------------------------------------------------*/
  /* 轨道
       ---------------------------------------------------------------*/
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-range
  input[type='range']:focus {
  outline: none;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-range
  input[type='range']::-webkit-slider-thumb {
  -webkit-box-shadow: 0 2px 6px 0 var(--box-shadow-primary);
  box-shadow: 0 2px 6px 0 var(--box-shadow-primary);
  -webkit-appearance: none;
  appearance: none;
  margin-top: -3px;
  width: 12px;
  height: 12px;
  background-color: var(--el-color-success);
  border-radius: var(--el-border-radius-circle);
  border: none;
  -webkit-transition: 0.2s;
  transition: 0.2s;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-range
  input[type='range']::-moz-range-thumb {
  box-shadow: 0 2px 6px 0 var(--box-shadow-primary);
  -moz-appearance: none;
  appearance: none;
  width: 12px;
  height: 12px;
  background-color: var(--el-color-success);
  border-radius: var(--el-border-radius-circle);
  border: none;
  -webkit-transition: 0.2s;
  transition: 0.2s;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-range
  input[type='range']::-ms-thumb {
  box-shadow: 0 2px 6px 0 var(--box-shadow-primary);
  appearance: none;
  width: 12px;
  height: 12px;
  background-color: var(--el-color-success);
  border: none;
  border-radius: var(--el-border-radius-circle);
  -webkit-transition: 0.2s;
  transition: 0.2s;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-range
  input[type='range']:active::-moz-range-thumb {
  box-shadow: 0 1px 3px 0 var(--box-shadow-primary);
  width: 14px;
  height: 14px;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-range
  input[type='range']:active::-ms-thumb {
  box-shadow: 0 1px 3px 0 var(--box-shadow-primary);
  width: 14px;
  height: 14px;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-range
  input[type='range']:active::-webkit-slider-thumb {
  -webkit-box-shadow: 0 1px 3px 0 var(--box-shadow-primary);
  box-shadow: 0 1px 3px 0 var(--box-shadow-primary);
  margin-top: -4px;
  width: 14px;
  height: 14px;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-range
  input[type='range']::-webkit-slider-runnable-track {
  -webkit-box-shadow: 0 1px 3px 0 var(--box-shadow-primary);
  box-shadow: 0 1px 3px 0 var(--box-shadow-primary);
  width: 100%;
  height: 6px;
  cursor: pointer;
  border-radius: 2px;
  border: none;
  background-color: rgba(68, 170, 119, 0.3);
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-range
  input[type='range']::-moz-range-track {
  box-shadow: 0 1px 3px 0 var(--box-shadow-primary);
  width: 100%;
  height: 6px;
  cursor: pointer;
  border-radius: 2px;
  border: none;
  background-color: rgba(68, 170, 119, 0.3);
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-range
  input[type='range']::-ms-track {
  box-shadow: 0 1px 3px 0 var(--box-shadow-primary);
  width: 100%;
  cursor: pointer;
  background: transparent;
  border-color: transparent;
  color: transparent;
  height: 6px;
  border-radius: 2px;
  border: none;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-range
  input[type='range']::-ms-fill-lower {
  background-color: rgba(68, 170, 119, 0.3);
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-range
  input[type='range']::-ms-fill-upper {
  background-color: rgba(68, 170, 119, 0.15);
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-range
  input[type='range']:focus::-webkit-slider-runnable-track {
  background-color: rgba(68, 170, 119, 0.5);
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-range
  input[type='range']:focus::-moz-range-track {
  background-color: rgba(68, 170, 119, 0.5);
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-range
  input[type='range']:focus::-ms-fill-lower {
  background-color: rgba(68, 170, 119, 0.45);
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-left
  .vicp-range
  input[type='range']:focus::-ms-fill-upper {
  background-color: rgba(68, 170, 119, 0.25);
}

.vue-image-crop-upload .vicp-wrap .vicp-step2 .vicp-crop .vicp-crop-right {
  float: right;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-right
  .vicp-preview {
  height: 150px;
  overflow: hidden;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-right
  .vicp-preview
  .vicp-preview-item {
  position: relative;
  padding: 5px;
  width: 80px;
  height: 80px;
  float: left;
  margin-right: 16px;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-right
  .vicp-preview
  .vicp-preview-item
  span {
  position: absolute;
  bottom: -30px;
  width: 100%;
  font-size: 14px;
  color: var(--el-text-color-disabled);
  display: block;
  text-align: center;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-right
  .vicp-preview
  .vicp-preview-item
  img {
  position: absolute;
  display: block;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  margin: auto;
  padding: 3px;
  background-color: var(--el-bg-color);
  border: 1px solid rgba(0, 0, 0, 0.15);
  overflow: hidden;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-right
  .vicp-preview
  .vicp-preview-item.vicp-preview-item-circle {
  margin-right: 0;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step2
  .vicp-crop
  .vicp-crop-right
  .vicp-preview
  .vicp-preview-item.vicp-preview-item-circle
  img {
  border-radius: var(--el-border-radius-circle);
}

.vue-image-crop-upload .vicp-wrap .vicp-step3 .vicp-upload {
  position: relative;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  padding: 35px;
  height: 170px;
  background-color: rgba(0, 0, 0, 0.03);
  text-align: center;
  border: 1px dashed #ddd;
}

.vue-image-crop-upload .vicp-wrap .vicp-step3 .vicp-upload .vicp-loading {
  display: block;
  padding: 15px;
  font-size: 16px;
  color: var(--el-text-color-placeholder);
  line-height: 30px;
}

.vue-image-crop-upload .vicp-wrap .vicp-step3 .vicp-upload .vicp-progress-wrap {
  margin-top: 12px;
  background-color: rgba(0, 0, 0, 0.08);
  border-radius: 3px;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step3
  .vicp-upload
  .vicp-progress-wrap
  .vicp-progress {
  position: relative;
  display: block;
  height: 5px;
  border-radius: 3px;
  background-color: var(--el-color-success);
  -webkit-box-shadow: 0 2px 6px 0 var(--el-color-success-light-7);
  box-shadow: 0 2px 6px 0 var(--el-color-success-light-7);
  -webkit-transition: width 0.15s linear;
  transition: width 0.15s linear;
  background-image: -webkit-linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.2) 25%,
    transparent 25%,
    transparent 50%,
    rgba(255, 255, 255, 0.2) 50%,
    rgba(255, 255, 255, 0.2) 75%,
    transparent 75%,
    transparent
  );
  background-image: linear-gradient(
    -45deg,
    rgba(255, 255, 255, 0.2) 25%,
    transparent 25%,
    transparent 50%,
    rgba(255, 255, 255, 0.2) 50%,
    rgba(255, 255, 255, 0.2) 75%,
    transparent 75%,
    transparent
  );
  background-size: 40px 40px;
  -webkit-animation: vicp_progress 0.5s linear infinite;
  animation: vicp_progress 0.5s linear infinite;
}

.vue-image-crop-upload
  .vicp-wrap
  .vicp-step3
  .vicp-upload
  .vicp-progress-wrap
  .vicp-progress::after {
  content: '';
  position: absolute;
  display: block;
  top: -3px;
  right: -3px;
  width: 9px;
  height: 9px;
  border: 1px solid rgba(245, 246, 247, 0.7);
  -webkit-box-shadow: 0 1px 4px 0 var(--el-color-success-light-3);
  box-shadow: 0 1px 4px 0 var(--el-color-success-light-3);
  border-radius: 100%;
  background-color: var(--el-color-success);
}

.vue-image-crop-upload .vicp-wrap .vicp-step3 .vicp-upload .vicp-error,
.vue-image-crop-upload .vicp-wrap .vicp-step3 .vicp-upload .vicp-success {
  height: 100px;
  line-height: 100px;
}

.vue-image-crop-upload .vicp-wrap .vicp-operate {
  position: absolute;
  right: 36px;
  bottom: 20px;
}

.vue-image-crop-upload .vicp-wrap .vicp-operate a {
  position: relative;
  float: left;
  display: block;
  margin-left: 10px;
  width: 80px;
  height: 32px;
  line-height: 32px;
  text-align: center;
  cursor: pointer;
  font-size: 12px;
  font-weight: 400;
  color: var(--el-text-color-regular);
  background: var(--el-bg-color-input);
  border-radius: 4px 4px 4px 4px;
  overflow: hidden;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
}

.vue-image-crop-upload .vicp-wrap .vicp-operate a:hover {
  background: var(--el-color-primary);
  color: var(--el-text-color-base);
}

.vue-image-crop-upload .vicp-wrap .vicp-error,
.vue-image-crop-upload .vicp-wrap .vicp-success {
  display: block;
  font-size: 14px;
  line-height: 24px;
  height: 24px;
  color: var(--el-color-danger);
  text-align: center;
  vertical-align: top;
}

.vue-image-crop-upload .vicp-wrap .vicp-success {
  color: var(--el-color-success);
}

.vue-image-crop-upload .vicp-wrap .vicp-icon3 {
  position: relative;
  display: inline-block;
  width: 20px;
  height: 20px;
  top: 4px;
}

.vue-image-crop-upload .vicp-wrap .vicp-icon3::after {
  position: absolute;
  top: 3px;
  left: 6px;
  width: 6px;
  height: 10px;
  border-width: 0 2px 2px 0;
  border-color: var(--el-color-success);
  border-style: solid;
  -webkit-transform: rotate(45deg);
  -ms-transform: rotate(45deg);
  transform: rotate(45deg);
  content: '';
}

.vue-image-crop-upload .vicp-wrap .vicp-icon2 {
  position: relative;
  display: inline-block;
  width: 20px;
  height: 20px;
  top: 4px;
}

.vue-image-crop-upload .vicp-wrap .vicp-icon2::after,
.vue-image-crop-upload .vicp-wrap .vicp-icon2::before {
  content: '';
  position: absolute;
  top: 9px;
  left: 4px;
  width: 13px;
  height: 2px;
  background-color: var(--el-color-danger);
  -webkit-transform: rotate(45deg);
  -ms-transform: rotate(45deg);
  transform: rotate(45deg);
}

.vue-image-crop-upload .vicp-wrap .vicp-icon2::after {
  -webkit-transform: rotate(-45deg);
  -ms-transform: rotate(-45deg);
  transform: rotate(-45deg);
}

.e-ripple {
  position: absolute;
  border-radius: var(--el-border-radius-circle);
  background-color: rgba(0, 0, 0, 0.15);
  background-clip: padding-box;
  pointer-events: none;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
  -webkit-transform: scale(0);
  -ms-transform: scale(0);
  transform: scale(0);
  opacity: 1;
}

.e-ripple.z-active {
  opacity: 0;
  -webkit-transform: scale(2);
  -ms-transform: scale(2);
  transform: scale(2);
  -webkit-transition: opacity 1.2s ease-out, -webkit-transform 0.6s ease-out;
  transition: opacity 1.2s ease-out, -webkit-transform 0.6s ease-out;
  transition: opacity 1.2s ease-out, transform 0.6s ease-out;
  transition: opacity 1.2s ease-out, transform 0.6s ease-out,
    -webkit-transform 0.6s ease-out;
}
</style>
