<template>
  <el-tree      
    :props="defaultProps"
    :highlight-current="true"      
    node-key="treeId"
    :data="modelTreeData"
    show-checkbox
    ref="modelTreeRef"
    class="model-tree1"
    :filter-node-method="filterNode"
    :default-expand-all="true"
    @check-change="handleCheckChange"
    :expand-on-click-node="false"
  >
  <!-- :default-checked-keys="checkedSceneKeys" -->
    <template #default="{ node, data }">
      <img v-if="node.data.type === 'treeNode'" src="../../../../../assets/img/rootnode.png" alt="" style="width: 16px; margin-right: 8px">
      <span :title="node.label" style="margin-left: 7px;" class="nodeCtx">{{ node.label }}</span>
      <div class="btnList"  :style="{position: 'absolute', right : type === 'config'?'10px':'25px'}">
        <!-- 眼睛 -->
        <i class="icon iconfont" :class="data.isVisible ? 'icon-yanjing02-mianxing' : 'icon-biyanjing'" @click="eyeFn(node, data)"></i>
        <!-- 删除 -->
        <i class="icon iconfont icon-shanchu1" @click="deleteFn(node,data)" v-if="type === 'config'"></i>
      </div>
    </template>
  </el-tree>
</template>
<script lang="ts">
export default {
  name: 'ModelTree'
}
</script>
<script setup lang="ts">
import { getCurrentInstance, onMounted, PropType, reactive, ref, toRefs, watch } from 'vue';
import { BimModelPageResult, sceneItem } from '@/types';
import { sessionStorage } from '@/utils/storage';
import { handleViewInfo, treeToList } from '@/utils';
import useStore from '@/store';
import { useRoute } from 'vue-router';

const { cesium } = useStore();
const route = useRoute();

const props = defineProps({
  modelTreeData: {
    type: Array as PropType<BimModelPageResult>,
    default: () => []
  },
  sceneList: {
    type: Array as PropType<sceneItem[]>,
    default: () => []
  },
  viewInfo: {
    type: Object,
    default: () => {}
  },
  checkedSceneKeys: {
    type: Array as PropType<number[]>,
    default: () => []
  },
  query: {
    type: String,
    default: ''
  }
})

const emits = defineEmits(['update:viewInfo', 'update:sceneList', 'update:checkedSceneKeys'])

const state = reactive({
  defaultProps: {
    id: 'treeId',
    label: 'name',
    isLeaf: 'leaf'
  },
  sceneIds: {} as any,
  nodes: [] as any[],
  sceneIdList: [] as number[],
  type: 'config'
})
const {
  defaultProps,
  sceneIds,
  nodes,
  sceneIdList,
  type
} = toRefs(state)

  const modelTreeRef = ref();

  watch(
    () => props.checkedSceneKeys,
    (val) => {
      modelTreeRef.value?.setCheckedKeys(val);
    },
    {
      deep: true,
      immediate: true
    }
  )

  watch(
    () => props.query,
    (val) => {
      setTimeout(() => {
        modelTreeRef.value!.filter(val);
      })
    },
    {
      deep: true,
      immediate: true
    }
  )

  onMounted(() => {
    state.type = String(route.query.type);
  })

  function filterNode(value: string, data: any) {
    if (!value) return true
    return data.name.includes(value)
  }

  // 点击选中的方法
  let colorModels: Record<number, boolean> = {}
  function handleCheckChange(data: any, checked: any) {
    const nodes = modelTreeRef.value.getCheckedNodes(false, true);
    const sceneList = nodes.filter((item: any) => item.sceneId);
    const sceneIds = sceneList.map((item: any) => item.sceneId);
    if(sceneList.length > 0) {
      sceneList.forEach((node: any) => {
        colorModels[node.sceneId] = checked;
      })
    } else {
      for(let key in colorModels) {
        colorModels[key] = false;
      }
    }
    // 着色
    cesium.suitCim.modelsChange('color', colorModels, "sceneId");
    emits('update:checkedSceneKeys', sceneIds)
  }

  // 获取所有节点
  function getNodes(data: any) {
    // 所有节点
    let nodes = [] as any[];
    if(data.type && data.type === "treeNode") {
      nodes = data.children ? treeToList(data.children) : [];
    } else {
      nodes.push(data);
    }
    return nodes
  }

  // 点击删除执行的方法
  function deleteFn(node: any, data: any) {
    const viewInfo = JSON.parse(JSON.stringify(props.viewInfo));
    const sceneList = JSON.parse(JSON.stringify(props.sceneList));
    // 所有节点
    let nodes = getNodes(data);
    nodes.forEach((item: any) => {
      if(item.sceneId) {
        const sceneId = item.sceneId;
        // 删除结构树中的场景
        const index = sceneList.findIndex((scene: any) => scene.sceneId === sceneId);
        sceneList.splice(index, 1);
        // 删除viewInfo中的场景
        if(viewInfo[sceneId]) delete viewInfo[sceneId];
      }
    })
    modelTreeRef.value!.remove(node, data);
    // 更新sceneList
    emits('update:sceneList', sceneList);
    // 更新viewInfo
    emits('update:viewInfo', viewInfo);
    const bimView = sessionStorage.get('bimView');
    if (bimView) {
      const views = handleViewInfo(bimView.viewInfo)
      const viewInfo = views['bim'];
      bimView.viewInfo = JSON.stringify(viewInfo);
    }
    const viewInfoOld = bimView.viewInfo;
    if(viewInfoOld && viewInfoOld !== '{}') {
      cesium.suitCim.updateBimView(viewInfo, {forceUpdate: true}); 
    }
  }

  // 点击眼睛执行的方法
  function eyeFn(node: any, data: sceneItem) {
    const visible = node.data.isVisible = !data.isVisible;
    const viewInfo = JSON.parse(JSON.stringify(props.viewInfo));
    const sceneList = JSON.parse(JSON.stringify(props.sceneList));
    state.nodes = [];
    if(node.childNodes.length > 0) {
      getAllChild(data);
    } else if(node.data.sceneId){
      state.nodes.push({sceneId: node.data.sceneId, isVisible: node.data.isVisible});
    }
    const sceneObj = {} as any;
    state.nodes.forEach(item => {
      setSceneIds(item.sceneId, item.isVisible)
      viewInfo[item.sceneId].show = item.isVisible;
      sceneObj[item.sceneId] = item.isVisible
    })
    // cesium.suitCim.modelsChange('show', state.sceneIds, 'sceneId');
    if(node.data.type === "treeNode") {
      // 隐藏展示模型
      sceneList.forEach((item: any) => {
        if(sceneObj[item.sceneId] !== undefined) item.isVisible = visible;
      })
    } else {
      // 隐藏展示模型
      sceneList.forEach((item: any) => {
        if(item.sceneId === data.sceneId) item.isVisible = visible;
      })
    }
    // 更新sceneList
    emits('update:sceneList', JSON.parse(JSON.stringify(sceneList)));
    // 更新viewInfo
    emits('update:viewInfo', viewInfo);
  }

  function getAllChild (obj: any) {
    if (Object.prototype.hasOwnProperty.call(obj, 'children')) {
      for (const item of obj.children) {
        if (Object.prototype.hasOwnProperty.call(item, 'children')) {
          if(item.sceneId) {
            state.nodes.push({sceneId: item.sceneId, isVisible: !item.isVisible});
          }
          getAllChild(item)
        } else {
          if(item.sceneId) {
            state.nodes.push({sceneId: item.sceneId, isVisible: !item.isVisible});
          }
        }
      }
      getAllChild(obj.children)
    } else {
      return null
    }
  }

  function setSceneIds(sceneId: number, isVisible: boolean) {
    state.sceneIds = {}
    state.sceneIds[sceneId] = isVisible
  }
</script>
<style rel="stylesheet/scss" lang="scss" scoped>
.model-tree1 {
  height: 670px !important;

  .nodeCtx{
    max-width: 145px;
    text-overflow: ellipsis;
    overflow: hidden;
  }
  :deep(.el-tree-node__content) {
    &> label.el-checkbox {
      display: none;
      position: absolute;
      right: 37px;
      padding: 10px;
    }
    &:hover {
      .btnList, &> label.el-checkbox {
        display: block;
      }
    }
  }
  .btnList {
    display: none;
    line-height: 43px;
    padding-top: 2px;
    i {
      font-size: 15px;
    }
    i:first-child {
      margin-right: 7px;
    }
  }
}

</style>