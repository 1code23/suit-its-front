<template>
  <div class="resourceTreeContainer">
      <div v-if="project">
          <el-select placeholder="请选择资源类型" v-model="queryParams.params.gisType" clearable @change = "change"
          style="width:204px;margin-bottom:10px" >
            <el-option
              v-for="(itm, idx) in gisResourcesType"
              :key="idx"
              :label="itm.label"
              :value="itm.value"
            />
        </el-select>
      </div>
      <el-tree
        :default-expand-all="isExpandAll"
        :props="defaultProps"
        :highlight-current="true"
        node-key="id"
        :data="gisInfoList"
        show-checkbox
        ref="treeRef"
        class="filter-tree"
        :filter-node-method="filterNode"
        :default-checked-keys="checkedResourceKeys"
        @check-change="handleCheckChange"
        :style="setAutoHeight ? 'height:auto;' : 'height:450px;'"
      >
        <template #default="{ node }">
          <span class="model-tree-node">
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
  name: 'Resources'
}
</script>
<script setup lang="ts">
import { GisItem, GisListQueryParam, GisPageResult, Project } from '@/types';
import useStore from '@/store';
import {
  getCurrentInstance,
  onMounted,
  PropType,
  reactive,
  ref,
  toRefs,
  watch
} from 'vue';
import { ElMessage } from 'element-plus';
import { sessionStorage } from '@/utils/storage';

const { proxy }: any = getCurrentInstance();
const { app } = useStore();

const props = defineProps({
  isExpandAll: {
    type: Boolean,
    default: false,
  },
  setAutoHeight: {
    type: Boolean,
    default: false,
  },
  checkedResourceKeys: {
    type: Array as PropType<Array<any>>,
    default: () => []
  },
  selectedResource: {
    type: Array as PropType<Array<GisItem>>,
    default: () => []
  },
  visibleResourceid: {
    type: Object as PropType<any>,
    default: () => {}
  },
});
const emit = defineEmits(['update:checkedResourceKeys', 'update:selectedResource']);

const state = reactive({
  gisResourcesType: app.dictMap['gis_resource_type'].map((i: any) => ({
    label: i.name,
    value: i.code
  })),
  project: {} as Project,
  queryParams: {
    currPage: 1,
    pageSize: 9999,
    params: {
      projectId: undefined
    }
  } as GisListQueryParam,
  gisInfoList: [] as GisItem[],
  defaultProps: {
    label: 'name',
  }
});

const {
  gisResourcesType,
  queryParams,
  gisInfoList,
  defaultProps,
  project,
} = toRefs(state);

const treeRef = ref();

// 初始化
onMounted(async () => {
  state.project = sessionStorage.get('project');
  if (state.project !== null) {
    state.queryParams.params.projectId = state.project.id;
    await getGisInfoList()
    treeRef.value?.setCheckedKeys(props.checkedResourceKeys.map(item => item.id));
  }
});

// 获取资源列表
async function getGisInfoList() {
  if (!state.queryParams.params.gisType) {
    delete state.queryParams.params.gisType
  }
  state.queryParams.params.projectId = state.project.id;
  const api = await proxy.$api();
  const res = await api.api.gisInfoRest.list.request(state.queryParams);
  if (res && res.success) {
    state.gisInfoList = res.result.list;
    for (let v of state.gisInfoList) {
      if (v.id) {
        v.isVisible = !!props.visibleResourceid[v.id]
      } else {
        v.isVisible = false
      }
    }
  } else { 
    ElMessage.error(res.message)
  }
}

function change(v: any) {
  treeRef.value!.filter(state.queryParams.params.gisType);
}

function filterNode(value: any, data: any) {
  if (value === '') return true
  return data.gisType === value
}

watch(
  () => props.checkedResourceKeys,
  val => {
    treeRef.value?.setCheckedKeys(val.map(item => item.id));
  }
);

// 当复选框被点击的时候触发
function handleCheckChange(data: any, checked: boolean) {
  const selectedNodes = treeRef.value.getCheckedNodes(false, true);
  emit('update:selectedResource', [...selectedNodes]);
  const nodes = treeRef.value
    .getCheckedNodes()
    .filter((item: any) => item.id);
  const idList = nodes.map((item: any) => {
    return {
      id: item.id,
      // isVisible: true
    };
  });
  emit('update:checkedResourceKeys', [...idList]);
}
</script>