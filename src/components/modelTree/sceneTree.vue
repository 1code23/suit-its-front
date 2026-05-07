<template>
  <div class="SceneTree">
    <h4 class="title">模型树</h4>
    <div class="input">
      <el-input
        v-model="query"
        placeholder="请选择场景"
      >
       <template #prefix>
          <img src="../../assets/img/search.png" alt="" style="width: 14px; height: 14px; margin-right: 9px;">
        </template>
      </el-input>
      <el-button class="bnt" @click="onQueryChanged(query)">确定</el-button>
  </div>
  <el-divider class="divider"/>
    <el-tree-v2 
      ref="treeRef"
      node-key="id"
      class="sceneTreeDIV"
      :data="data"
      :props="treeProps"
      show-checkbox
      :height="height"
      v-loading="loadinging"
      :filter-method="filterMethod"
      :expand-on-click-node="false"
      :default-expanded-keys="defaultExpandedKeys"
      @check-change="handleCheckChange"
      @node-click="onClickModel"
      :item-size="43"
    >
      <template #default="{ node }">
        <img v-if="node.data.type === 'scene'" src="../../assets/img/rootnode.png" alt="" style="width: 16px; margin-right: 8px">
        <img v-if="node.data.type === 'family' || node.data.type === 'familyType'" src="../../assets/img/node1.png" alt="" style="width: 14px; margin-right: 8px">
        <img v-if="node.data.type === 'model'" src="../../assets/img/node.png" alt="" style="width: 17px; margin-right: 8px">
        <span :title="node.label" class="content">{{ node.label }}</span>
        <span :title="node.data.state.num" v-if="!node.isLeaf" class="leaf">({{ node.data.state.num ? node.data.state.num : 0 }})</span>
        <div class="node-icon">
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
import { computed, onMounted, reactive, ref, toRefs, watch } from 'vue'
import { ElTreeV2 } from 'element-plus'
// import type { TreeNode, TreeNodeData } from 'element-plus/es/components/tree-v2/src/types'
import { getModelInfo } from '@/api/system/bimFolder';
import useStore from '@/store'
import { sessionStorage } from '@/utils/storage';

const { bim } = useStore();

const props = defineProps({
  height: {
    type: Number,
    default: 480
  },
  sceneList: {
    type: Array,
    default: () => []
  },
  isLoad: {
    type: Boolean,
    default: true
  },
  loading: {
    type: Boolean,
    default: false
  },
  rightcurrentType: {
    type: String,
    default: ''
  },
  viewPointVisible: {
    type: Boolean,
    default: false
  }
})
const emit = defineEmits(['update:loading'])

const state = reactive({
  data: [] as Array<any>,
  treeProps: {
    value: 'id',
    label: 'label',
    children: 'children',
    type: 'type',
    disabled:'disabled'
  },
  currentSceneList: [] as Array<any>,
  query: '',
  loadinging: props.loading,
  defaultExpandedKeys: [] as any
})

const {
  data,
  treeProps,
  currentSceneList,
  query,
  loadinging,
  defaultExpandedKeys
} = toRefs(state)

  // 初始化
  onMounted(() => {
    state.defaultExpandedKeys = [8591595, "85915958574802"]
    setTimeout(() => {
      regPickingEvent();
    }, 1000)
  })

  const treeRef = ref()
  const viewer = computed(() => {
    return bim.viewer
  })

  // 显示和隐藏
  function yanjingHandler(node: any) {
    // console.log("弄得：", node)
    node.data.state.isVisible = !node.data.state.isVisible
    const viewer = bim.viewer;
    if (viewer !== null) {
      let models: any[] = [];
    // 显示、隐藏模型
    if(node.level === 1 && node.data.type === 'scene') {
      if(props.isLoad) {
        viewer.showScene(node.data.sceneId, node.data.state.isVisible, sessionStorage.get('currAttach').sceneVersion)
      } else {
        state.data.forEach(async (item: any, index: number) => {
          if(item.id === node.data.id) {
            node.data.disabled = false;
            const currNode: any = await getModelInfos({sceneId: node.data.sceneId, version: node.data.sceneVersion})
            state.data[index] = {...currNode}
            state.data[index].name = currNode.label;
            state.data[index].disabled = false;
            state.data[index].isVisible = node.data.state.isVisible 
            state.data[index].state.isVisible = node.data.state.isVisible 
            viewer.showScene(node.data.sceneId, node.data.state.isVisible, node.data.sceneVersion)
            treeRef.value.setData(state.data)
            node = state.data[index]

            if(node.children) {
              node.children.forEach((item: any) => {
                item.state.isVisible = node.state.isVisible
                if(item.children) {
                  item.children.forEach((itm: any) => {
                    itm.state.isVisible = node.state.isVisible
                    if(itm.children) {
                      itm.children.forEach((leafNode: any) => {
                        leafNode.state.isVisible = node.state.isVisible
                      })
                    }
                  })
                }
              })
            } else {
              if(node.parent.children.every((item: any) => item.data.state.isVisible === true)) {
                node.parent.data.state.isVisible = true
              } else {
                node.parent.data.state.isVisible = false
              }
            }
          }
        })
      }
    } else {
      if(node.data.type === 'model') {
        models.push(viewer.getModelById(node.data.bizId))
      } else {
        if(node.data.children) {
          node.data.children.forEach((item: any) => {
            if(item.type === 'model') {
              models.push(viewer.getModelById(item.bizId))
            } else if(item.children && item.type === 'familyType') {
              item.children.forEach((itm: any) => {
                models.push(viewer.getModelById(itm.bizId))
              })
            }
          })
        }
      }
      if(node.data.state.isVisible) {
        viewer.showModels(models)
      } else {
        viewer.hideModels(models)
      }
    }
    }
    
    
    // 眼睛的显示、隐藏
    if(props.isLoad) {
      if(node.children) {
        node.children.forEach((item: any) => {
          item.data.state.isVisible = node.data.state.isVisible
          if(item.children) {
            item.children.forEach((itm: any) => {
              itm.data.state.isVisible = node.data.state.isVisible
              if(itm.children) {
                itm.children.forEach((leafNode: any) => {
                  leafNode.data.state.isVisible = node.data.state.isVisible
                })
              }
            })
          }
        })
      } else {
        if(node.parent.children.every((item: any) => item.data.state.isVisible === true)) {
          node.parent.data.state.isVisible = true
        } else {
          node.parent.data.state.isVisible = false
        }
      }
    }
  }

  // 节点选中状态发生变化时的回调  选中 | 取消选中
  function handleCheckChange(data: any, checked: boolean) {
    const viewer = bim.viewer;
    if (viewer !== null) {
      let models: any[] = []
    if(data.type === 'scene') {
      models = viewer.getModelsBySceneId(data.sceneId)
    } else {
      if(checked) {
        const nodes = treeRef.value!.getCheckedNodes()
        nodes.forEach((item: any) => {
          if(item.type === 'model') {
            // 根据modelId获取model
            models.push(viewer.getModelById(item.bizId))
          }
        })
      } else {
        if(data.type === 'model') {
          models.push(viewer.getModelById(data.bizId))
        } else {
          if(data.children) {
            data.children.forEach((item: any) => {
              if(item.type === 'model') {
                models.push(viewer.getModelById(item.bizId))
              } else if(item.children && item.type === 'familyType') {
                item.children.forEach((itm: any) => {
                  models.push(viewer.getModelById(itm.bizId))
                })
              }
            })
          }
        }
      }
    }
    if(checked) {
      viewer.addSelection(models)
      bim.setCurrentSelectModelId({
        id: models[models.length - 1].modelId
      })
    } else {
      viewer.unSelect(models)
      if(props.rightcurrentType === 'sx' && props.viewPointVisible === true) {
        let modelIds: any[] = []
        const nodes1 = treeRef.value!.getCheckedNodes()
        nodes1.forEach((item: any) => {
          if(item.type === 'model') {
            // 根据modelId获取model
            modelIds.push(Number(item.bizId))
          }
        })
        bim.setCurrentSelectModelId({
          id: modelIds[modelIds.length - 1]
        })
      } 
    }
    }
    
  }

  // 监听picking事件，让界面点选和树的check状态同步
  const BIMRUN = (window as any).BIMRUN;
  function regPickingEvent() {
    const viewer = bim.viewer;
    if (viewer !== null) {
      bim.viewer.clearSelection()
    viewer.listen(BIMRUN.Events.SelectionChanged , (data: any) => {
      // 显示
      if(data.newSelection && data.newSelection.length > 0) {
        const sceneId = String(data.newSelection[0].sceneId)
        const key = sceneId + data.newSelection[0].modelId
        const familyTypeKey = sceneId + data.newSelection[0].familyTypeId
        const familyKey = sceneId + data.newSelection[0].familyId
        // console.log("key: ", [key, familyTypeKey, familyKey, data.newSelection[0].sceneId])
        treeRef.value!.setChecked(key, true)
        // console.log("treeRef: ", treeRef)
        // treeRef.value!.setExpandedKeys([data.newSelection[0].sceneId, familyKey, familyTypeKey])
      }
      // 隐藏
      if(data.oldSelection && data.oldSelection.length > 0) {
        const key = String(data.oldSelection[0].sceneId) + data.oldSelection[0].modelId
        treeRef.value!.setChecked(key, false)
      }
    })
    }
  }

  // 点击模型
  function onClickModel(data: any, node: any, e: any) {
    if(data.type !== 'model' || e.target.innerHTML !== data.label) {
      return
    }
    const model = viewer.value.getModelById(data.bizId);
    viewer.value.flyToModel(model);  // 该函数有第二个参数时间，单位毫秒，可选
  }

  watch(
    () => props.sceneList,
    async (val) => {
      if (val && val.length > 0) {
        val.forEach((item) => {
          state.currentSceneList.push(item)
        })
        const temp = [] as any[]
        if(props.isLoad) {
          let num = 0
          for (const i of val) {
            temp.push(await getModelInfos(val[num]))
            num++
          }
          state.defaultExpandedKeys = temp.map((item: any) => item.id)
          state.data = temp
          // console.log("temp: ", temp)
        } else {
          val.forEach((item: any) => {
            item.label = item.name
            item.isLeaf = true
            item.level = 1
            if(!item.state) {
              item.state = {
                isVisible: false
              }
              item.disabled = true
            }
            item.type = 'scene'
            // item.isVisible = false
          })
          state.data = val
        }
        const hasModelOpendList:any = []
        state.data.forEach(node => {
          if(node.state.isVisible) {
            if(node.children && node.children.length) {
              hasModelOpendList.push(node)
            }
          }
        })
        hasModelOpendList.length && bim.setEyeOpenedSceneList(hasModelOpendList)
      }
      state.loadinging = false
    },
    {
      deep: true,
      immediate: true
    }
  )

  function getModelInfos(val: any) {
    return new Promise((resolve, reject) => {
      getModelInfo(val.sceneId, val.version).then((res: any) => {
        if (res.models) {
          const temp: Record<string, any> = {}
          res.models.forEach((item: any) => {
            for (const i in item) {
              if (!temp[item[i][1]]) {
                temp[item[i][1]] = {}
              }
              if (!temp[item[i][1]][item[i][2]]) {
                temp[item[i][1]][item[i][2]] = []
              }
              // 判断是否视图反选，隐藏则改变状态
              let isVisible = props.isLoad
              if (bim.viewPointList[val.sceneId]) {
                const temp = bim.viewPointList[val.sceneId].modelList.find(
                  (mo: any) => mo.id === i
                )
                if (temp) {
                  isVisible = !temp.isVisable
                }
              }
              temp[item[i][1]][item[i][2]].push({
                label: i,
                id: val.sceneId + i,
                state: { isVisible: isVisible, isLeaf: true },
                type: 'model',
                sceneId: val.sceneId,
                bizId: i,
                isVisible: isVisible
              })
            }
          })
          let isVisible = props.isLoad
          if (bim.viewPointList[val.sceneId]) {
            isVisible = !bim.viewPointList[val.sceneId].sceneVisable
          }
          const modelList = [
            {
              id: val.sceneId,
              label: res.properties.scene[val.sceneId],
              children: [] as Array<any>,
              type: 'scene',
              sceneId: val.sceneId,
              bizId: val.sceneId,
              state: { isVisible: isVisible, num: res.models.length },
              isVisible: isVisible
            }
          ]
          let familyList = [] as any[]
          let tempTotal = 0
          let allTotal = 0
          for (const i in temp) {
            familyList = []
            tempTotal = 0
            for (const type in temp[i]) {
              let isVisible = props.isLoad
              if (bim.viewPointList[val.sceneId]) {
                const temp = bim.viewPointList[
                  val.sceneId
                ].familyTypeList.find((mo: any) => mo.id === type)
                if (temp) {
                  isVisible = !temp.isVisable
                }
              }
              familyList.push({
                label: res.properties.familyType[type],
                id: val.sceneId + type,
                type: 'familyType',
                sceneId: val.sceneId,
                children: temp[i][type],
                bizId: type,
                state: { isVisible: isVisible, num: temp[i][type].length },
                isVisible: isVisible
              })
              tempTotal += temp[i][type].length
            }
            let isVisible = props.isLoad
            if (bim.viewPointList[val.sceneId]) {
              const temp = bim.viewPointList[val.sceneId].familyList.find(
                (mo: any) => mo.id === i
              )
              if (temp) {
                isVisible = !temp.isVisable
              }
            }
            modelList[0].children.push({
              label: res.properties.family[i],
              id: val.sceneId + i,
              type: 'family',
              sceneId: val.sceneId,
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

  function onQueryChanged(query: string) {
    treeRef.value!.filter(query)
  }

  function filterMethod(query: string, node: any) {
    return node.label!.includes(query)
  }
</script>
<style lang="scss" scoped>
// @use 'sass:map';
// @use '@/styles/elementVar.scss' as *;

.SceneTree {
  height: 100%;
  padding: 20px;
  .title {
    font-size: 16px;
    font-weight: bold;
    letter-spacing: 1px;
    color: var(--el-text-color-primary);
    margin: 0 0 20px 0;
  }
  .input {
    display: flex;
    input {
      height: 32px;
    }
    .bnt {
      position: relative;
      left: -4px;
      width: 60px;
      height: 32px;
      font-size: 12px;
      font-weight: 400;
      color: var(--el-text-color-base);
      background: var(--el-color-primary);
      border-radius: 4px 4px 4px 4px;
    }
  }
  .divider {
    height: 1px;
    background: var(--el-bg-color-base);
    margin: 15px 0;
  }
  .icon-yanjing_xianshi_o:before {
    color: var(--el-color-primary);
  }
  :deep(.sceneTreeDIV) {
    height: calc(100% - 105px);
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
      .node-icon {
        position: absolute;
        right: 14px;

        &>i {
          font-size: 16px;
          margin-top: 5px; 
          // color: map.get($icon-color, '');
          color:var(--icon-color-default)
        }
      }
    }
  }
}

</style>