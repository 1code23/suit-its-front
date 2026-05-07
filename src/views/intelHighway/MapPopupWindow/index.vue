<!-- v-drag="{ draggableClass }" -->
<template>
  <div :id="id" class="map-popup-window" :class="{ 'pointer-events-none': !clickable }" :style="style">
    <component :is="showComponent" :data="data" :id="id"></component>
  </div>
</template>

<script lang="ts" setup>
  const modules = Object.assign({}, import.meta.glob('./Components/**/*.vue', { eager: true }))
  import { onUnmounted, shallowRef } from 'vue'
  import { provide ,onMounted} from 'vue'

  import { removeDialogById } from '@/views/intelHighway/MapPopupWindow/index'

  const props = defineProps({
    componentName: {
      type: String,
      default: ''
    },
    left: {
      type: [String],
      default: null
    },
    top: {
      type: [String],
      default: null
    },
    right: {
      type: [String],
      default: null
    },
    bottom: {
      type: [String],
      default: null
    },
    id: {
      type: String,
      default: 'mappopwindow_' + Math.ceil(Math.random() * 1000000)
    },
    data: {
      type: Object,
      default: () => {}
    },
    closeFunc: {
      type: Function,
      default: null
    },
    tag: {
      type: String,
      default: ''
    },
    zIndex: {
      type: Number,
      default: 10
    },
    clickable: {
      type: Boolean,
      default: true
    },
    position: {
      type: String,
      default: 'absolute'
    },
    draggableClass: {
      type: String,
      default: 'popup-title'
    },
    style:{
      type:Object,
      default: () => {}
    }
  })
  const showComponent = shallowRef('')

if (props.componentName) {
  const componentPath = `./${props.tag == 'mapPoint' ? 'MapComponents' : props.tag == 'informationBoardPoint' ? 'InformationBoard' : 'Components'}/${
    props.componentName
  }${props.componentName.endsWith('.vue') ? '' : '/index.vue'}`
  const module = modules[componentPath]
  if (module) {
    showComponent.value = module.default
  } else {
    console.error(componentPath + '组件路径错误')
  }
}

const handleClose = () => {
  if (props.closeFunc) {
    props.closeFunc()
  }
  removeDialogById(props.id)
}
provide('handleClose', handleClose)

defineExpose({
  left: props.left,
  right: props.right
})
</script>

<style lang="scss" scoped>
.map-popup-window{
  position: v-bind(position);
  left: v-bind(left);
  top: v-bind(top);
  right: v-bind(right);
  bottom: v-bind(bottom);
  z-index: v-bind(zIndex);
  overflow: visible;
}
</style>