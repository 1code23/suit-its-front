<template>
  <div class="modelTreeContainer">
    <div v-if="state.project">
      <el-select placeholder="请选择专业类型" v-model="queryObj.majorType" style="width:204px;margin-bottom:10px" clearable>
        <el-option
          v-for="(itm, idx) in majorTypeList"
          :key="idx"
          :label="itm.label"
          :value="itm.value"
        />
      </el-select>
      <el-select placeholder="请选择阶段类型" v-model="queryObj.phaseType" style="width:204px;margin-bottom:10px;margin-left: 12px;" clearable>
        <el-option
          v-for="(item, index) in phaseTypeList"
          :key="index"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
      <el-input v-model="queryObj.filterText" placeholder="请输入名称" style="width:204px;" clearable/>
      <div style="float:right;">
        <el-button  type="primary" @click="search">确定</el-button>
        <el-button @click="reset">重置</el-button>
      </div>
    </div>
    <el-tree
      :default-expand-all="isExpandAll"
      :props="defaultProps"
      :highlight-current="true"
      node-key="treeId"
      :data="treeData"
      show-checkbox
      ref="treeRef"
      class="filter-tree"
      :filter-node-method="filterNode"
      :default-checked-keys="checkedKeys"
      @node-contextmenu="hh"
      @check-change="handleCheckChange"
      :style="setAutoHeight?'height:auto;':'height:450px;'"
    >
      <template #default="{ node }">
        <span class="model-tree-node">
          <!--删除文件夹-->
          <!-- <i
            :class="
              node.data.type
                ? 'iconfont icon-wenjianjia1'
                : 'iconfont icon-wj-wj-1'
            "
          ></i> -->
          <span :title="node.label" style="margin-left: 7px">{{
            node.label
          }}</span>
        </span>
      </template>
    </el-tree>
  </div>
</template>
<script lang="ts">
export default {
  name: 'ModelTreeSelect'
};
</script>
<script setup lang="ts">
import {
  getCurrentInstance,
  onMounted,
  PropType,
  reactive,
  ref,
  toRefs,
  watch
} from 'vue';
import {
  bimCategoryPageResult,
  BimInfoPageResult,
  BimModelPageResult,
  bimProjectQueryParam,
  Project,
  sceneItem
} from '@/types';
import { ElMessage } from 'element-plus';
import { sessionStorage } from '@/utils/storage';
import useStore from '@/store';

const { proxy }: any = getCurrentInstance();
const { bim, app } = useStore();

interface Tree {
  treeId: number;
  name: string;
  children?: Tree[];
}

const props = defineProps({
  isExpandAll: {
    type: Boolean,
    default: false,
  },
  setAutoHeight: {
    type: Boolean,
    default: false,
  },
  checkedKeys: {
    type: Array as PropType<Array<any>>,
    // type: Array as PropType<Array<sceneItem>>,
    default: () => []
  },
  modelData: {
    type: Array as PropType<BimModelPageResult>,
    default: () => []
  },
  modelTreeData : {
    type: Array as PropType<BimModelPageResult>,
    default: () => []
  },
});
const emit = defineEmits(['update:checkedKeys', 'update:modelData']);

const state = reactive({
  loading: false,
  defaultProps: {
    id: 'treeId',
    label: 'name',
    isLeaf: 'leaf'
  },
  filterText: '',
  majorTypeList: app.dictMap['major_type'].map((i: any) => ({
    label: i.name,
    value: i.code
  })),
  phaseTypeList: app.dictMap['phase_type'].map((i: any) => ({
    label: i.name,
    value: i.code
  })),
  queryObj: {
    filterText: '',
    majorType: '', // 专业类型
    phaseType: '' // 阶段类型
  },
  treeData: [] as BimModelPageResult,
  queryParams: {
    currPage: 1,
    pageSize: 9999,
    params: {
      projectId: null
    }
  } as bimProjectQueryParam,
  project: {} as Project,
  categoryList: [] as bimCategoryPageResult,
  infoList: [] as BimInfoPageResult
});

const {
  loading,
  defaultProps,
  filterText,
  majorTypeList,
  phaseTypeList,
  queryObj,
  treeData,
  queryParams,
  project,
  categoryList,
  infoList
} = toRefs(state);


// 初始化
onMounted(async () => {
  state.project = sessionStorage.get('project');
  if(state.project !== null) {
    state.queryParams.params.projectId = state.project.id;
    await getModelTree();
    await getScene();
    await listToTreeHandler();
    treeRef.value?.setCheckedKeys(props.checkedKeys.map(item => item.sceneId));
  } else {
    state.treeData = props.modelTreeData
  } 
});

const treeRef = ref();

watch(
  () => props.checkedKeys,
  val => {
    // if(val.length === 0) {
    treeRef.value?.setCheckedKeys(val.map(item => item.sceneId));
    // }
  }
);

function search() {
  treeRef.value!.filter(state.queryObj);
}

function reset() {
  state.queryObj = {
    filterText: '',
    majorType: '', // 专业类型
    phaseType: '' // 阶段类型
  }
  treeRef.value!.filter(state.queryObj);
}

function hh(event: any, data: any, node: any) {
  console.log('event: ', event);
  console.log('data: ', data);
  console.log('node: ', node);
}

// 获取模型树
async function getModelTree() {
  const api = await proxy.$api();
  const res = await api.api.bimCategoryRest.list.request(state.queryParams);
  if (res && res.success) {
    state.categoryList = res.result.list;
  } else {
    ElMessage.error(res.success);
  }
}

// 获取节点下的场景
async function getScene() {
  const api = await proxy.$api();
  const res = await api.api.bimInfoRest.list.request(state.queryParams);
  if (res && res.success) {
    res.result.list.forEach((item: any) => {
      if (item.sceneId) {
        item.treeId = item.sceneId;
        if(item.sceneVersion !== undefined) state.infoList.push(item);
      }
    });
  } else {
    ElMessage.error(res.message);
  }
}

// 生成树
function listToTreeHandler() {
  // 将场景文件放进模型目录结构中
  state.categoryList.forEach((item: any) => {
    item.majorType = '';
    item.phaseType = '';
    item.type = 'treeNode';
    item.treeId = item.id;
    if (state.infoList.length > 0) {
      const list = state.infoList.filter(
        (itm: any) => itm.bimCategoryId === item.id
      );
      if (list.length > 0) {
        item.children = [...list];
      }
    }
  });
  // 将list数据转换成tree数据
  const treeData = treeListUtil(state.categoryList);
  state.treeData = treeData.filter((item: any) => item.children.length > 0)
}

// 将list数据转换成tree数据
function treeListUtil(data: any, parentId?: number) {
  let object = {} as any;
  data.forEach((item: any) => {
    if (!item.children) item.children = [];
    object[item.id] = item;
  });
  return data.filter((item: any) => {
    if (item.parentId !== parentId) {
      const isChildren = item.leaf ? item.children.length > 0 : true;
      if (object[item.parentId] && isChildren) object[item.parentId].children.push(item);
      return false;
    }
    return true;
  });
}

function filterNode(value: any, data: any) {
  if (value.filterText === '' && value.majorType===''&& value.phaseType ==='') return true
  return data.name.includes(value.filterText)&&data.majorType.includes(value.majorType)&&data.phaseType.includes(value.phaseType)
}

// 当复选框被点击的时候触发
function handleCheckChange(data: any, checked: boolean) {
  const modelTreeD = treeRef.value.getCheckedNodes(false, true);
  emit('update:modelData', [...modelTreeD]);
  const nodes = treeRef.value
    .getCheckedNodes()
    .filter((item: any) => item.sceneId);
  // 将新加的场景添加进去,不改变原有场景的isVisible
  let sceneIdList = [] as any[];
  nodes.forEach((node: any) => {
    if(props.checkedKeys.length === 0) {
      sceneIdList.push({
        sceneId: node.sceneId,
        isVisible: true
      })
    } else {
      const index = props.checkedKeys.findIndex(item => item.sceneId === node.sceneId);
      if(index === -1) {
        sceneIdList.push({
          sceneId: node.sceneId,
          isVisible: true
        })
      } else {
        sceneIdList.push({
          sceneId: props.checkedKeys[index].sceneId,
          isVisible: props.checkedKeys[index].isVisible
        })
      }
    }
  })
  emit('update:checkedKeys', [...sceneIdList]);
}

function getCheckedNodes() {
  return proxy.$refs.treeRef.getCheckedNodes()
}

defineExpose({
  getCheckedNodes
})
</script>
<style rel="stylesheet/scss" lang="scss" scoped>
.modelTreeContainer {
  .el-tree {
    height: 450px;
    overflow: auto;
  }
}
</style>
