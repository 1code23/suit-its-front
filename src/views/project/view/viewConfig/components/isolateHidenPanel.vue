
<template>
  <el-cascader-panel
    v-model="panelValue"
    :options="options"
    :show-all-levels="false"
    popper-class="isolateHiden"
    cascaderPanelRef="casPanelRef"
    @change="changeHandle"
  />
</template>
<script lang="ts">
export default {
  name: 'IsolateHidenPanel'
}
</script>
<script setup lang="ts">
import { computed, getCurrentInstance, onMounted, PropType, reactive, ref, watch } from 'vue';
import useStore from '@/store';
import { getCIMInfos } from '@/api/system/bimFolder';
import { sessionStorage } from '@/utils/storage';
import { sceneItem } from '@/types';
const { proxy }: any = getCurrentInstance();
const { cesium } = useStore();

const props = defineProps({
  sceneList: {
    type: Array as PropType<sceneItem[]>,
    default: () => []
  },
  panelVisible: {
    type: Boolean,
    default: false
  },
  resetPanel: {
    type: Boolean,
    default: false
  }
})
const emits = defineEmits(['update:sceneList', 'familyTypeHandle', 'update:panelVisible', 'modelChange', 'showAllModel', 'otherModelHandle', 'cancelModelColor', 'panelUpdateViewInfo', 'update:resetPanel'])

  let bimProjectId:number;
  onMounted(() => {
    bimProjectId = sessionStorage.get('bimProjectId');
  })

  // 如果没有选中的构件，面板只有 显示全部构件
  const options = computed(() => {
    const panelList1 = [
      {
        value: 'familyType', label: '同类构件',
        children: [
          { value: 'familyTypeSelect', label: '选中' },
          { value: 'familyTypeHidden', label: '隐藏' },
          {
            value: '',
            label: '隔离',
            children: [
              { value: 'familyTypeOtherHidden', label: '其它构件隐藏' },
              { value: 'familyTypeOtherTrans', label: '其它构件半透明' }
            ]
          }
        ]
      },
      { value: 'HiddenSelectModel', label: '隐藏选中构件' },
      {
        value: 'isolate', label: '隔离选中构件',
        children: [
          { value: 'otherHidden', label: '其它构件隐藏' },
          { value: 'otherTrans', label: '其它构件半透明' }
        ]
      },
      { value: 'focusSelectModel', label: '聚焦选中构件' }
    ]
    const panelList2 = [
      {value: 'showAllModel',  label: '显示全部构件'}
    ]
    const isSelectModel = JSON.stringify(cesium.currentSelectModelMap.model) !== '{}'
    const isSelectFamilyType = JSON.stringify(cesium.currentSelectModelMap.familyType) !== '{}'
    return isSelectModel || isSelectFamilyType ? panelList1.concat(panelList2) : panelList2
  })

  let panelValue = ref<string>('')
  function changeHandle(val: any) {
    cesium.setIsOther(false);
    cesium.setIsFamilyType(false);
    cesium.setIsModelTrans(false);
    // 还需要区分当前是视图还是场景
    const type = panelValue.value = val[val.length - 1];
    // 聚焦选中构件
    if(type === 'focusSelectModel') {
      if(Object.keys(cesium.currentSelectModelMap.model).length > 0) {
        const keys = Object.keys(cesium.currentSelectModelMap.model);
        const model = keys[keys.length - 1];
        model && flyToModel(model.toString());
      }
      panelValue.value = '';
      return
    }
    // 隐藏选中构件
    if(type === 'HiddenSelectModel') {
      // emits('cancelModelColor', 'modelId');
      hiddenSelectModel();
      emits('panelUpdateViewInfo', 'model');
      cesium.setIsUpdateTreeCheckedKeys(true);
      cesium.setCurrentSelectModelMap({model: {}, familyType: {}});
      panelValue.value = '';
      return
    }
    // 显示全部构件
    if(type === 'showAllModel') {
      emits('showAllModel');
      panelValue.value = '';
      return
    }
    if(type.indexOf('familyType') !== -1) {
      cesium.setIsFamilyType(true);
      // 基于同类构件
      emits('familyTypeHandle', type);
      panelValue.value = '';
    } else {
      // 基于选中构件
      emits('otherModelHandle', type);
      panelValue.value = '';
    }
    emits('update:panelVisible', false)
  }

  // 相机飞到当前构件
  function flyToModel(modelId: string) {
    getCIMInfos(bimProjectId, modelId).then((response: any) => {
      const position = response[modelId];
      cesium.suitCim.flyTo({
        destination: position,
      });
    })
    emits('update:panelVisible', false)
  }

  // 隐藏选中构件
  function hiddenSelectModel() {
    const currentHiddenModelMap = cesium.currentHiddenModelMap;
    currentHiddenModelMap.model = cesium.currentSelectModelMap.model;
    cesium.setCurrentHiddenModelMap(currentHiddenModelMap);
    const modelIds = Object.keys(cesium.currentSelectModelMap.model);
    emits('modelChange', 'show', modelIds, 'modelId', false);
    emits('update:panelVisible', false);
  }

  watch(
    () => props.resetPanel,
    (newVal) => {
      if(newVal) resetPanel();
      emits('update:resetPanel', false);
    },
    {
      deep: true,
      immediate: true
    }
  )

  // 重置面板
  function resetPanel() {
    const _cascader = proxy.$refs.casPanelRef;
    if (_cascader) {
      _cascader.$refs.panel.checkedValue = [];//清除上次选中的
      _cascader.$refs.panel.activePath = [];//清除高亮
      _cascader.$refs.panel.syncActivePath()
    }
  }
</script>
<style lang="scss" scoped>
:deep(.el-cascader-menu__wrap.el-scrollbar__wrap) {
  height: 100%;
}
</style>
