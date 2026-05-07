<template>
  <div class="cim_container">
    <div class="title" v-if="title !== ''">
      {{ title }}
    </div>  
    <search-bar v-model="queryParams.params" :list="searchConfig" @search="getGisInfoList" @reset="resetSearch">
    </search-bar>

    <!-- todo:列表 -->
    <el-tree
      :props="defaultProps"
      :highlight-current="true"
      node-key="id"
      :data="showGisInfoList"
      ref="treeRef"
      class="trans-tree cim-tree"
    >
      <template #default="{ node }">
        <span class="model-tree-node">
          <span :title="node.label">{{
            node.label
          }}</span>
        </span>
        <div class="node-icon">
          <i class="icon iconfont icon-yanjing02-mianxing" v-if="node.data.isVisible"  @click="clickHandle(node)"></i>
          <i class="icon iconfont icon-biyanjing" v-if="!node.data.isVisible" @click="clickHandle(node)"></i>
        </div>
      </template>
    </el-tree>
  </div>
</template>
<script lang="ts">
export default {
  name: 'Cim'
}
</script>
<script setup lang="ts">
import { FormConfig, GisItem, GisListQueryParam } from '@/types'
import { getCurrentInstance, onMounted, onUnmounted, reactive, ref, toRefs, watch, computed } from 'vue'
import useStore from '@/store';
import { api } from '@/api/api';
import { ElMessage } from 'element-plus';
import { sessionStorage } from '@/utils/storage'
const { app } = useStore();
const { proxy }:any = getCurrentInstance();

const props = defineProps({
  title: {
    type: String,
    default: ''
  }
})
const emits = defineEmits(['yanjingHandler'])

  const state = reactive({
    // 查询参数
    queryParams: {
      currPage: 1,
      pageSize: 100000,
      params: {
        name: '',
        gisType: '',
      },
      sortRule: "recordUpdateDate:desc"
    } as GisListQueryParam,
    searchConfig: [
      {
        tag: 'el-input',
        prop: 'name',
        placeholder: '名称',
        maxlength: "30",
        clearable: true,
      },
      {
        tag: 's-select',
        prop: 'gisType',
        placeholder: '请选择数据类型',
        options: app.dictMap['gis_resource_type'].map((i: any) => ({ label: i.name, value: i.code })),
        clearable: true,
        // onChange: getGisInfoList
      }
    ] as FormConfig,
  })
  const {
    queryParams,
    searchConfig
  } = toRefs(state);

  let  defaultProps = { label: 'name'};
  onMounted(() => {
    state.queryParams.params.projectId = app.projectId;
    getGisInfoList();
  })

  watch(
    () => state.queryParams.params.gisType,
    (newVal) => {
      getGisInfoList();
    },
    {
      deep: true,
      immediate: false
    }
  )

  /**
   * 重置
   */
   function resetSearch() {
    state.queryParams.params = {
      name: '',
      gisType: '',
      projectId: app.projectId
    }
    getGisInfoList();
  }

  // 根据名称模糊查询
  const showGisInfoList = computed(() => {
    if(state.queryParams.params.name) {
      return gisInfoList.value.filter((item) => item.name && state.queryParams.params.name && item.name.indexOf(state.queryParams.params.name) !== -1)
    } else {
      return gisInfoList.value
    }
  })

  // cim资源list
  let gisInfoList = ref<GisItem[]>([]);
  let gisInfoVisibleMap = ref<Record<number,boolean>>({});
  async function getGisInfoList() {
    if (!state.queryParams.params.gisType) { 
      delete state.queryParams.params.gisType
    }
    const queryParams = JSON.parse(JSON.stringify(state.queryParams));
    delete queryParams.params.name;
    const api = await proxy.$api();
    const res = await api.api.gisInfoRest.list.request(queryParams);
    if (res && res.success) {
      res.result.list.forEach((item: any) => {
        item.isVisible = gisInfoVisibleMap.value[item.id];
      })
      gisInfoList.value = res.result.list;
    } else {
      if (res) ElMessage.error(res.message);
    }
  }

  function clickHandle(node: any) {
    const terrainList = gisInfoList.value.filter((item: any) => (item.gisType === 'arcgis_terrain' || item.gisType === 'dem_terrain') && item.isVisible);
    if(terrainList.length <= 1) {
      if(!node.data.isVisible) {
        gisInfoVisibleMap.value[node.data.id] = true;
     } else {
        delete gisInfoVisibleMap.value[node.data.id]
      }
      emits('yanjingHandler', node);
    } else {
      ElMessage.warning('DEM资源与ArcGis地形数据至多选择一种地形数据！')
    }
  }

  onUnmounted(() => {
    gisInfoVisibleMap.value = [];
  })
</script>
<style lang="scss" scoped>
// @use 'sass:map';
// @use '@/styles/elementVar.scss' as *;

.cim_container {
  padding: 20px;
  height: 100%;

  .title {
    font-size: 16px;
    font-family: var(--el-font-family-bold);
    color: var(--el-text-color-regular);
    letter-spacing: 0.8px;
    margin-bottom: 23px;
  }

  :deep(.searchBarWrapper) {
    .flex {
      flex-wrap: wrap;

      .searchBarItem {
        width: 50%;
        border: none;
        margin-bottom: 12px;
        border-radius: 0;

        &:first-child .el-input__wrapper {
          border-right: 1px solid var(--el-border-color);
        }
      }

      &>div:last-child {
        display: flex;
        width: 100%;
        .el-button {
          width: 50% !important;
          border: none !important;

          &:first-child  {
            border-bottom-left-radius: 4px;
            border-top-left-radius: 4px;

            & > span:before {
              background: none;
            }
          }
          &:last-child {
            background: var(--el-bg-color-input);
          }
        }
      }
    }
  }

  :deep(.cim-tree) {
    max-height: calc(100% - 150px) !important;
    overflow-y: auto;
    margin-top: 31px;
    .el-tree-node__content {
      .el-icon {
        display: none;
      }
      .model-tree-node {
        max-width: 70%;
        overflow-x: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;

        &>span {
          margin-left: 20px;
        }
      }
      .node-icon {
        position: absolute;
        right: 14px;

        & > i {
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