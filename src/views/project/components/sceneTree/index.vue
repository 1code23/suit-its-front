<template>
  <div class="sceneTreeContainer">
    <el-tree-v2
      ref="treeRef"
      node-key="id"
      class="sceneTreeDIV"
      :data="data"
      :props="treeProps"
      show-checkbox
      :height="670"
      :filter-method="filterMethod"
      :default-checked-keys="checkedSceneKeys"
      :expand-on-click-node="false"
      @check-change="handleCheckChange"
      :item-size="43"
    >
      <template #default="{ node, data }">
        <img v-if="node.data.type === 'scene'" src="../../../../assets/img/rootnode.png" alt="" style="width: 16px; margin-right: 8px">
        <img v-if="node.data.type === 'family' || node.data.type === 'familyType'" src="../../../../assets/img/node1.png" alt="" style="width: 14px; margin-right: 8px">
        <img v-if="node.data.type === 'model'" src="../../../../assets/img/node.png" alt="" style="width: 17px; margin-right: 8px">
        <span :title="node.label" class="content" @click="handleNodeClick(data)">{{ node.label }}</span>
        <span :title="node.data.state.num" v-if="!node.isLeaf" class="leaf">({{ node.data.state.num ? node.data.state.num : 0 }})</span>
        <div style="position: absolute;right: 14px;">
          <!-- <span v-if="!node.isLeaf">({{ node.data.state.num ? node.data.state.num : 0 }})</span> -->
          <i class="icon iconfont icon-yanjing02-mianxing" v-if="node.data.state.isVisible" @click="yanjingHandler(node)"></i>
          <i class="icon iconfont icon-biyanjing" v-if="!node.data.state.isVisible" @click="yanjingHandler(node)"></i>
        </div>
      </template>
    </el-tree-v2>
  </div>
</template>
<script lang="ts">
export default {
  name: 'SceneTree'
}
</script>
<script setup lang="ts">
import { getCurrentInstance, nextTick, onMounted, PropType, reactive, ref, toRaw, toRefs, watch } from 'vue'
import { getCIMInfos, getModelInfo } from '@/api/system/bimFolder'
import useStore from '@/store'
import { dataURLtoBlob, handleViewInfo, treeToList } from '@/utils'
import { BimViewFormData, BimViewItem, Item, Project, sceneItem, sceneTreeNode } from '@/types'
import { sessionStorage } from '@/utils/storage';
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'

const { bim, cesium } = useStore();
const { proxy }:any = getCurrentInstance();
const router = useRouter();

const props = defineProps({
  sceneList: {
    type: Array as PropType<sceneItem[]>,
    default: () => []
  },
  type: {
    type: String,
    default: 'config'
  },
  viewInfo: {
    type: Object,
    default: () => {}
  },
  checkedSceneKeys: {
    type: Array as PropType<number[]>,
    default: () => []
  },
  modelQuery: {
    type: String,
    default: ""
  },
  isShowAllModel: {
    type: Boolean,
    default: false
  },
  isUpdateViewInfo: {
    type: Boolean,
    default: false
  }
})

const emits = defineEmits(['update:viewInfo', 'update:checkedSceneKeys', 'update:sceneList', 'update:isShowAllModel', 'update:isUpdateViewInfo'])

const state = reactive({
  data: [] as any,
  treeProps: {
    value: 'id',
    label: 'label',
    children: 'children',
    type: 'type'
  },
  project: {} as Project,
  bimView: {} as BimViewItem,
  modelIds: {} as any,
  bimProjectId: 0 as number
})

const {
  data,
  treeProps,
  project,
  bimView,
  modelIds,
  bimProjectId
} = toRefs(state)

  const treeRef = ref()

  watch(
    () => props.sceneList,
    async(val: sceneItem[], oldVal?: sceneItem[]) => {
      if(!oldVal && val.length === 0) {
        state.data = [];
      } else {
        if(oldVal && val.length !== oldVal.length) {
          // 有新增或删除场景
          let temp = [...state.data]
          const sceneL = val.length > oldVal.length ? val : oldVal;
          if(val.length > oldVal.length) {
            // 新增
            for (const item of sceneL) {
              const index = oldVal.findIndex(scene => scene.sceneId === item.sceneId);
              if(index === -1) temp.push(await getModelInfos(item.sceneId, item.isVisible))
            }
          } else {
            if(val.length === 0) {
              temp = [];
            } else {
              // 删除
              temp.forEach((item: any, idx: number) => {
                const index = val.findIndex(scene => scene.sceneId === item.sceneId);
                if(index === -1) temp.splice(idx, 1);
              })
            }
          }
          state.data = temp;
        } else {
          // 场景数量没变，只改变了眼睛的显示
          let dataList = [] as any[]
          val.forEach(item => {
            if(oldVal && item.isVisible !== oldVal.find((scene: sceneItem) => scene.sceneId === item.sceneId)?.isVisible) {
              const data = state.data.find((dataItem: any) => dataItem.id === item.sceneId);
              data.isVisible = data.state.isVisible = item.isVisible;
              dataList.push(data);
            }
          })
          sceneShowChange(dataList);
        }
      }
    },
    {
      deep: true,
      immediate: true
    }
  )

  watch(
    () => props.checkedSceneKeys,
    (val) => {
      treeRef.value?.setCheckedKeys(val);
    },
    {
      deep: true,
      immediate: true
    }
  )

  watch(
    () => props.modelQuery,
    (val) => {
      setTimeout(() => {
        treeRef.value!.filter(val);
      })
    },
    {
      deep: true,
      immediate: true
    }
  )

  // 初始化
  onMounted(() => {
    state.bimView = sessionStorage.get('bimView');
    if (state.bimView) {
      const views = handleViewInfo(state.bimView.viewInfo)
      const viewInfo = views['bim'];
      state.bimView.viewInfo = JSON.stringify(viewInfo);
    }
    state.bimProjectId = sessionStorage.get('bimProjectId');
  })

  // 场景眼睛改变
  function sceneShowChange(dataList: any[]) {
    dataList.forEach((data, index) => {
      const node = treeRef.value!.getNode(data);
      setModelIds(node.data.bizId, data.isVisible);
      updateNodeVisible(node, data.isVisible, data.sceneId);
      setTimeout(() => {
        updateViewInfo(node);
      })
    })
  }

  function updateIsOther() {
    cesium.setIsOther(false);
  }

  // 显示和隐藏
  function yanjingHandler(node: any, show?: boolean) {
    node.data.state.isVisible = node.data.isVisible = show !== undefined ? show : !node.data.state.isVisible;
    const isVisible = node.data.state.isVisible;
    setModelIds(node.data.bizId, isVisible);
    // 眼睛的显示、隐藏
    if(node.data.type === 'scene') {
      const sceneList = JSON.parse(JSON.stringify(props.sceneList));
      sceneList.forEach((item: any) => {
        if(item.sceneId === node.data.bizId) item.isVisible = isVisible;
      })
      emits('update:sceneList', sceneList);
    } else {
      updateNodeVisible(node, isVisible, node.data.sceneId);
    }
    // 更新viewInfo的数据
    setTimeout(() => {
      updateViewInfo(node);
    })
  }

  // 更新当前节点下子节点的眼睛
  function updateNodeVisible(node: any, isVisible: boolean, sceneId: number) {
    if(node.children) {
      node.children.forEach((item: any) => {
        const type = item.data.type + 'List';
        let viewInfo = props.viewInfo;
        const list = state.bimView.viewInfo !== "{}" ? viewInfo[sceneId][type] : [];
        item.data.isVisible = item.data.state.isVisible = isVisible;
        if(state.bimView.viewInfo !== "{}") {
          if(list.length > 0) {
            const index = list.findIndex((itm: any) => itm.id === Number(item.data.bizId));
            if(index !== -1) viewInfo[sceneId][type].splice(index, 1)
          }
        }
        updateNodeVisible(item, isVisible, sceneId);
      })
    }
  }

  // 更新viewInfo的数据
  function updateViewInfo(node: any) {
    const viewInfo = JSON.parse(JSON.stringify(props.viewInfo));
    const id = Number(node.data.bizId);
    const sceneId = node.data.sceneId;
    const isVisible = node.data.isVisible;
    let dataInfo = viewInfo[sceneId];
    if(node.data.type === 'scene') {
      dataInfo.show = isVisible;
    } else {
      const key = node.data.type + 'List';
      if(dataInfo[key]) {
        const list = dataInfo[key].filter((itm: Item) => itm.id === id);
        if(list.length > 0) {
          list[0].show = isVisible;
        } else {
          dataInfo[key].push({
            id: id,
            show: isVisible
          })
        }
      }
    }
    viewInfo[sceneId] = dataInfo;
    emits('update:viewInfo', viewInfo)
    // 显示、隐藏模型
    if(state.bimView.viewInfo === "{}") {
      cesium.suitCim.modelsChange('show', state.modelIds, node.data.type + 'Id');
    } else {
      const viewInfoRest = JSON.parse(JSON.stringify(viewInfo));
      const viewPoint = cesium.suitCim.saveViewPoint();
      // 组织漫游数据
      const camera = {
        destination: viewPoint.destination,
        orientation: viewPoint.orientation,
      }
      if(node.data.type === 'scene') {
        viewInfoRest[node.data.sceneId].modelList = viewInfoRest[node.data.sceneId].familyList = viewInfoRest[node.data.sceneId].familyTypeList = []
      }
      emits('update:viewInfo', viewInfoRest)
      cesium.suitCim.updateBimView(viewInfoRest, {forceUpdate: true}, camera);
    }
  }

  function setModelIds(modelId: number, isVisible: boolean) {
    state.modelIds = {}
    state.modelIds[modelId] = isVisible
  }

  // 节点选中状态发生变化时的回调  选中 | 取消选中
  function handleCheckChange(data: any, checked: boolean) {
    let modelIds: any[] = []
    let colorModels: Record<number, boolean> = {}
    const nodes = treeRef.value!.getCheckedNodes()
    nodes.forEach((item: any) => {
      if(item.type === 'model') {
        // 根据modelId获取model
        modelIds.push(Number(item.bizId))
      }
    })
    colorModels[Number(data.bizId)] = checked;
    bim.setCurrentSelectModelId({
      id: modelIds[modelIds.length - 1]
    })
    let sceneKeys = [...props.checkedSceneKeys] as number[];
    if(data.type === 'scene') {
      if(checked) {
        sceneKeys.push(Number(data.bizId));
      } else {
        sceneKeys = sceneKeys.filter(item => item !== Number(data.bizId));
      }
      emits('update:checkedSceneKeys', [...sceneKeys]);
    }
    // 更新currentSelectModelMap
    const currentSelectModelMap = cesium.currentSelectModelMap
    const node = treeRef.value?.getNode(data.id)
    if(data.type === 'model') {
      if(checked) {
        currentSelectModelMap.model[Number(data.bizId)] = {
          sceneId: data.sceneId,
          familyId: Number(node.parent.parent.data.bizId),
          familyTypeId: Number(node.parent.data.bizId),
          show: true,
          key: data.id
        };
      } else {
        delete currentSelectModelMap.model[Number(data.bizId)]
      }
    } else {
      if(data.type === 'familyType') {
        if(checked) {
          currentSelectModelMap.familyType[Number(data.bizId)] = {
            sceneId: data.sceneId,
            familyId: Number(node.parent.data.bizId),
            familyTypeId: Number(data.bizId),
            show: true,
            key: data.id
          };
        } else {
          delete currentSelectModelMap.familyType[Number(data.bizId)];
        }
        return
      }
      if(data.type === 'family') {
        node.children.forEach((item: any) => {
          if(checked) {
            currentSelectModelMap.familyType[Number(item.data.bizId)] = {
              sceneId: data.sceneId,
              familyId: Number(data.bizId),
              familyTypeId: Number(item.data.bizId),
              show: true,
              key: item.data.id
            };
          } else {
            delete currentSelectModelMap.familyType[Number(item.data.bizId)]
          }

        })
        return
      }
      if(data.type === 'scene') {
        node.children.forEach((family: any) => {
          if(family.children.length > 0) {
            family.children.forEach((familyType: any) => {
              if(checked) {
                currentSelectModelMap.familyType[Number(familyType.data.bizId)] = {
                  sceneId: data.sceneId,
                  familyId: Number(family.data.bizId),
                  familyTypeId: Number(familyType.data.bizId),
                  show: true,
                  key: familyType.data.id
                };
              } else {
                delete currentSelectModelMap.familyType[Number(familyType.data.bizId)]
              }
            })
          }
        })
      }
    }
    cesium.setCurrentSelectModelMap(currentSelectModelMap);
    // 着色
    cesium.suitCim.modelsChange('color', colorModels, data.type + 'Id')
  }

  let key = ''
  watch(
    () => bim.currentSelectModelId,
    (newVal, oldVal) => {
      if(key && newVal.sceneId) {
        treeRef.value?.setChecked(key, false);
      }
      if(newVal.id && newVal.sceneId) {
        key = String(newVal.sceneId) + newVal.id
        treeRef.value?.setChecked(key, true);
        const expandsKeys = [newVal.sceneId, String(newVal.sceneId) + newVal.familyId, String(newVal.sceneId) + newVal.familyTypeId]
        treeRef.value?.setExpandedKeys(expandsKeys);
      }
      if(newVal.id === '') {
        treeRef.value?.setChecked(key, false);
      }
    },
    {
      immediate: true,
      deep: true
    }
  )

  watch(
    () => cesium.currentSelectModelMap,
    (newVal) => {
      // 更新树的checkkey
      if(cesium.isUpdateTreeCheckedKeys) {
        treeRef.value?.setCheckedKeys([]);
        let idList = [] as string[];
        let checkedKeysList = [] as string[];
        for(let modelId in newVal.model) {
          idList.push(newVal.model[modelId].sceneId + '' + modelId)
        }
        for(let familyTypeId in newVal.familyType) {
          idList.push(newVal.familyType[familyTypeId].sceneId + '' + familyTypeId)
        }
        // if(checkedKeys !== undefined && checkedKeys.length > 0) {
        //   checkedKeysList = Array.from(new Set(checkedKeys.concat(idList)));
        // } else {
        //   checkedKeysList = idList;
        // }
        nextTick(() => {
          treeRef.value?.setCheckedKeys(idList);
        })
        // treeRef.value?.setCheckedKeys(checkedKeysList);
        cesium.setIsUpdateTreeCheckedKeys(false);
      }

    },
    {
      immediate: true,
      deep: true
    }
  )

  watch(
    () => cesium.currentHiddenModelMap,
    (newVal) => {
      // 更新树的眼睛
      let isShow = false;
      if(cesium.isOther) {
        // 其它构件隐藏  思路：先隐藏所有构件，然后显示currentHiddenModelMap中存储的构件
        showOrHiddenAllModel(false);
        isShow = true;
      }
      // 隐藏当前构件
      if(cesium.isFamilyType) {
        for(let id in newVal.familyType) {
          const {sceneId, familyId, familyTypeId, show} = newVal.familyType[id];
          const node = treeRef.value?.getNode(sceneId + '' + familyTypeId);
          yanjingHandler(node, isShow);
          // emits('update:isUpdateViewInfo', true)
        }
        // if(JSON.stringify(newVal.familyType) !== '{}'){
        //   setTimeout(() => {
        //     cancelModelColor('familyTypeId');
        //   }, 1000)
        // }
      }

      for(let id in newVal.model) {
        const {sceneId, familyId, familyTypeId, show, key} = newVal.model[id];
        const node = treeRef.value?.getNode(sceneId + '' + id);
        yanjingHandler(node, isShow);
      }
      // if(JSON.stringify(newVal.model) !== '{}') {
      //   setTimeout(() => {
      //     cancelModelColor('modelId');
      //   })
      // }

      // cesium.setCurrentSelectModelMap({model: {}, familyType: {}})
      // cesium.setCurrentHiddenModelMap({model: {}, familyType: {}})
    },
    {
      immediate: true,
      deep: true
    }
  )

  // 构件恢复原来的颜色
  function cancelModelColor(type: string) {
    const modelObject = type === 'familyTypeId' ? cesium.currentSelectModelMap.familyType : cesium.currentSelectModelMap.model;
    const allModels = Object.keys(modelObject);
    const models = {} as any;
    allModels.forEach((id: string) => {
      models[id] = false
    })
    cesium.suitCim.modelsChange('color', models, type);
  }

  watch(
    () => props.isUpdateViewInfo,
    (newVal) => {
      if(newVal) getHiddenFamilyIds();
      emits('update:isUpdateViewInfo', false)
    },
    {
      immediate: true,
      deep: true
    }
  )

  function getHiddenFamilyIds() {
    const viewInfo = JSON.parse(JSON.stringify(props.viewInfo));
    state.data.forEach((data: any) => {
      if(data.children.length > 0) {
        data.children.forEach((item: any) => {
          const list = viewInfo[item.sceneId].familyList;
          const index = list.findIndex((family: any) => Number(family.id) === Number(item.bizId));
          if(index !== -1) {
            viewInfo[item.sceneId].familyList[index].show = false;
          } else {
            viewInfo[item.sceneId].familyList.push({id: Number(item.bizId), show: false});
          }
        })

      }
    })
    emits('update:viewInfo', viewInfo)
  }

  watch(
    () => props.isShowAllModel,
    (newVal) => {
      if(newVal) showOrHiddenAllModel(true);
      emits('update:isShowAllModel', false)
    },
    {
      immediate: true,
      deep: true
    }
  )

  // 显示、隐藏全部构件
  function showOrHiddenAllModel(show: boolean) {
    state.data.forEach((data: any) => {
      data.isVisible = data.state.isVisible = show;
    })
    sceneShowChange(state.data);
  }

  // 点击节点触发 - 相机飞到当前构建
  function handleNodeClick(data: any) {
    if(data.type === 'model') {
      getCIMInfos(state.bimProjectId, data.label).then((response: any) => {
        const position = response[data.label];
        cesium.suitCim.flyTo({
          destination: position,
        });
      })
    }
  }

  /**
   * 获取眼睛的显示
   * @param type string 取值：'model'、'familyType'、'family'、'scene'
   * @param isSceneShow boolean 场景眼睛
   * @param idList number[] [sceneId, familyId, familyTypeId, modelId]
   */
  function getVisible(type: string, isSceneShow: boolean, idList: number[]) {
    if(JSON.stringify(props.viewInfo) === '{}') {
      return isSceneShow
    } else {
      if(type === 'scene') {
        return isSceneShow
      }
      const familyShow = queryVisible('familyList', isSceneShow, idList[1], idList[0]);
      if(type === 'family') return familyShow
      const familyTypeShow = queryVisible('familyTypeList', familyShow, idList[2], idList[0]);
      if(type === 'familyType') return familyTypeShow
      const modelShow = queryVisible('modelList', familyTypeShow, idList[3], idList[0]);
      if(type === 'model') return modelShow
    }
  }

  // 类型
  function queryVisible(type: string, show: boolean, id: number, sceneId: number) {
    let visible
    const list = props.viewInfo[sceneId][type];
    if(list.length > 0) {
      const index = list.findIndex((item: any) => item.id === Number(id));
      if(index === -1) {
        visible = show
      } else {
        visible = list[index].show
      }
    } else {
      visible = show
    }
    return visible
  }

  function getModelInfos(sceneId: number, isSceneShow: boolean) {
    return new Promise((resolve, reject) => {
      getModelInfo(sceneId).then((res: any) => {
        if (res.models) {
          const temp: Record<string, any> = {}
          // 组织树结构
          res.models.forEach((item: any) => {
            for (const i in item) {
              if (!temp[item[i][1]]) {
                temp[item[i][1]] = {}
              }
              if (!temp[item[i][1]][item[i][2]]) {
                temp[item[i][1]][item[i][2]] = []
              }
              const idList = [...item[i], i];
              const isVisible = getVisible('model', isSceneShow, idList);
              temp[item[i][1]][item[i][2]].push({
                label: i,
                id: sceneId + i,
                state: { isVisible: isVisible, isLeaf: true },
                type: 'model',
                sceneId: sceneId,
                bizId: i,
                isVisible: isVisible
              })
            }
          })
          const modelList = [
            {
              id: sceneId,
              label: res.properties.scene[sceneId],
              children: [] as Array<any>,
              type: 'scene',
              sceneId: sceneId,
              bizId: sceneId,
              state: { isVisible: isSceneShow, num: res.models.length },
              isVisible: isSceneShow
            }
          ]
          let familyList = [] as any[]
          let tempTotal = 0
          let allTotal = 0
          // family
          for (const i in temp) {
            familyList = []
            tempTotal = 0
            // familyType
            for (const type in temp[i]) {
              const idList = [sceneId, Number(i), Number(type)];
              const isVisible = getVisible('familyType', isSceneShow, idList);
              familyList.push({
                label: res.properties.familyType[type],
                id: sceneId + type,
                type: 'familyType',
                sceneId: sceneId,
                children: temp[i][type],
                bizId: type,
                state: { isVisible: isVisible, num: temp[i][type].length },
                isVisible: isVisible
              })
              tempTotal += temp[i][type].length
            }
            const idList = [sceneId, Number(i)];
            const isVisible = getVisible('family', isSceneShow, idList);
            modelList[0].children.push({
              label: res.properties.family[i],
              id: sceneId + i,
              type: 'family',
              sceneId: sceneId,
              children: familyList,
              bizId: i,
              state: { isVisible: isVisible, num: tempTotal },
              isVisible: isVisible
            })
            allTotal += tempTotal
          }
          modelList[0].state.num = allTotal
          resolve(modelList[0])
        }
      })
    })
  }

  function filterMethod(query: string, node: any) {
    return node.label!.includes(query)
  }

  defineExpose({
    showOrHiddenAllModel,
    getHiddenFamilyIds
  })
</script>
<style rel="stylesheet/scss" lang="scss" scoped>
// @use 'sass:map';
// @use '@/styles/elementVar.scss' as *;
.sceneTreeContainer {
  :deep(.sceneTreeDIV) {
    .el-tree-node__content {
      .content {
        width: 40%;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      .leaf {
        width: 16%;
        font-size: 12px;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      &>label.el-checkbox {
        position: absolute;
        right: 40px;
        margin-right: 0;
      }

      .iconfont {
        font-size: 16px;
        margin-top: 5px;
        // color: map.get($icon-color, '');
        color: var(--icon-color-default);
      }
    }
  }
}
</style>
