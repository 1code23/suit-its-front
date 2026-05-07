<template>
  <div class="hover-menu" :class="position">
    <div class="hover-menu-item" v-for="item in dataSource" :key="item.code" :class="{ active: item.active }"
      @click="activeLayerPage(item, position)">
      {{ item.name }}
      <div class="hover-action-wrap" :class="position">
        <div class="hover-action-item" :class="{ disabled: disabledActionMenu }"
          @click.stop="handleLayerPageInteract(item, position === 'left' ? LayerPageInteractEnum.MOVE_RIGHT : LayerPageInteractEnum.MOVE_LEFT)">
          <img v-if="position === 'right'" :src="hoverMenuMoveRight" alt=""
            style="height: fit-content;transform: rotate(180deg);">{{ position === 'left' ? '右移' : '左移' }}<img
            v-if="position === 'left'" :src="hoverMenuMoveRight" alt="" style="height: fit-content;">
        </div>
        <div class="hover-action-item"
          @click.stop="handleLayerPageInteract(item, position === 'left' ? LayerPageInteractEnum.CLOSE_LEFT : LayerPageInteractEnum.CLOSE_RIGHT)">
          <img v-if="position === 'right'" :src="hoverMenuClose" alt="" style="height: fit-content;">关闭<img
            v-if="position === 'left'" :src="hoverMenuClose" alt="" style="height: fit-content;">
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import hoverMenuClose from '@/assets/images/project/visualizedOperationScreen/hoverMenuClose.png';
import hoverMenuMoveRight from '@/assets/images/project/visualizedOperationScreen/hoverMenuMoveRight.png';
import { LayerPage } from "@/types";
import useStore from "@/store";
import { LayerPageInteractEnum } from "@/views/project/visualizedOperationScreen/components/layerEnum";
const { visualScreen } = useStore();
const emit = defineEmits(['layerPageInteract']);
const props = defineProps({
  position: {
    type: String,
    default: 'left',
    required: false
  },
  dataSource: {
    type: Array as PropType<LayerPage[]>,
    default: () => [],
    required: true
  },
  disabledActionMenu: {
    type: Boolean,
    default: false,
    required: false
  },
  // 当前选中的菜单
  currentSelectedId: {
    type: Number,
    default: 0,
    required: false
  }
});
watch(()=>props.dataSource, (newVal) => {
 console.log('dataSource000',newVal)
}, {
  immediate: true,
  deep: true
})

const handleLayerPageInteract = (item: LayerPage, action: string) => {
  console.log('item000000', item)
  let position = ''
  switch (action) {
    case LayerPageInteractEnum.MOVE_LEFT:
      visualScreen.moveLeft(item);
      position = 'right';
      break;
    case LayerPageInteractEnum.MOVE_RIGHT:
      visualScreen.moveRight(item);
      position = 'left';
      break;
    case LayerPageInteractEnum.CLOSE_LEFT:
      visualScreen.removeLayerInteract(item);
      position = 'left';
      break
    case LayerPageInteractEnum.CLOSE_RIGHT:
      visualScreen.removeLayerInteract(item);
      position = 'right';
      break;
  }
  // emitLayerPageInteract(position)
};

const emitLayerPageInteract = (position: string, isCollapsed?: boolean) => {
  if (position === 'right' && visualScreen.rightLayers.length === 0) {
    emit('layerPageInteract', position, true);
  }
}

const activeLayerPage = (item: LayerPage) => {
  visualScreen.activeLayer(item);
};
</script>
<style scoped lang="scss">
.hover-menu {
  position: absolute;
  top: 60px;
  z-index: 3;

  &.left {
    right: -30px;

    .hover-menu-item {
      border-radius: 0px 8px 8px 0px;
    }
  }

  &.right {
    left: -30px;

    .hover-menu-item {
      border-radius: 8px 0px 0px 8px;
    }
  }

  .hover-menu-item {
    position: relative;
    font-size: 12px;
    color: #4f7aff;
    padding-left: 4px;
    padding-right: 8px;
    padding-top: 13px;
    padding-bottom: 13px;
    letter-spacing: 3px;
    margin-bottom: 4px;
    background: #fff;
    cursor: pointer;
    writing-mode: vertical-lr;
    text-orientation: upright;

    // transition: all 0.3s ease;
    &:last-child {
      margin-bottom: 0;
    }

    &:hover {
      background: #4f7aff;
      color: #fff;

      .hover-action-wrap {
        display: block;
      }
    }

    &.active {
      background: #4f7aff;
      color: #fff;
    }

    .hover-action-wrap {
      display: none;
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      writing-mode: horizontal-tb;

      &.left {
        left: auto;
        right: -60px;

        .hover-action-item {
          margin-left: 6px;
        }
      }

      &.right {
        left: -60px;
        right: auto;

        .hover-action-item {
          margin-right: 6px;
        }
      }

      .hover-action-item {
        display: flex;
        justify-content: center;
        align-items: center;
        font-family: Microsoft YaHei, Microsoft YaHei-Regular;
        font-size: 11px;
        color: #262626;
        width: 54px;
        height: 29px;
        line-height: 16px;
        margin-bottom: 6px;
        background: #ffffff;
        border-radius: 7px;
        text-align: center;
        line-height: 29px;
        writing-mode: horizontal-tb;

        &:last-child {
          margin-bottom: 0;
        }

        &:hover {
          background: #4f7aff;
          color: #fff;
        }

        &.disabled {
          background: #f5f5f5;
          color: #999;
          cursor: not-allowed;
        }
      }
    }
  }
}
</style>
