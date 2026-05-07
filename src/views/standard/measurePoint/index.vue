<template>
  <!-- 测点配置 -->
  <div class="app-container">
    <MyCard title="设备监测参数" class="title-container"></MyCard>
    <!-- 页面功能说明 -->
    <PageFuncDes :pageKey="'defectStandard'" v-model:isVisible="isVisible" :content="pageDesc"></PageFuncDes>
    <!-- 页面内容 -->
    <Layout class="content-container" :isShowExpand="true" :asidePadding="'10px'" :style="layoutStyle" :mainTitle="'监测参数列表'">
      <template v-slot:aside >
        <!-- 资产分类树 -->
        <div class="top">
          <div>设备分类:</div>
          <el-select v-model="currCategory" placeholder="请选择" @change="changeHandle" :value-key="'id'">
            <el-option
              v-for="item in typeOptions"
              :key="item.id"
              :label="item.name"
              :value="item"
            ></el-option>
          </el-select>
        </div>
        <el-divider border-style="double" />
        <Select @onQuery="onQueryChanged" class="select" :isShowDivider="false">
          <template v-slot:content>
            <Tree class="tree" :query="query" :data="treeData" @nodeClick="nodeClickHandle" ref="typeTree"></Tree>
          </template>
        </Select>
      </template>
      <template v-slot:titleBtn>
      </template>
      <template v-slot:main>
        <!-- 测点详情弹框 -->
        <MeasureList class="measure-list" v-model:visible="measureVisible" :currCategory="currCategory" :deviceTypeId="deviceCategoryId" :ico="'icon-details_fill'" v-if="measureVisible"/>
      </template>
    </Layout>
  </div>
</template>
<script lang="ts">
export default {
  name: 'DefectStandard'
}
</script>
<script setup lang="ts">
import { api } from "@/api/api";
import { Dialog, DiseaseTypeQueryParam, OpDiseaseType, paginationObject } from "@/types";
import {TableColumnsCtx} from "@suit/components-front/packages/Table/src/types";
import { ElMessage, ElMessageBox } from "element-plus";
import { computed, getCurrentInstance, h, onMounted, ref } from 'vue';
import { listToTree } from "@/utils";
import MeasureList from "@/views/standard/measurePoint/measureList.vue";
const { proxy }: any = getCurrentInstance()
let pageDesc = ref<string>('这是测点配置页面')
let isVisible = ref<boolean>(true)
let measureVisible = ref<boolean>(true)

onMounted(() => {
  getTypeList();
})


// 查询 - tree
let query = ref<string>('');
function onQueryChanged(val: string) {
  query.value = val;
}


// 获取资产树列表
async function getCategoryTreeData() {
  const api = await proxy.$api();
  const res = await api.api.sysCategoryRest.list.request({
    currPage: 1,
    pageSize: 1,
    params: {
      code: 'E'
    }
  });
  if(res && res.success && res.result && res.result.list.length) {
    return await getTreeData({id: res.result.list[0].id, type: res.result.list[0].code});
  } else {
    ElMessage.error(res.message);
    return []
  }
}


let currCategory = ref<any>(null);
async function getTreeData(queryParams: api.TreeCondition) {
  const api = await proxy.$api();
  const res = await api.api.sysCategoryRest.treeData.request(queryParams);
  if(res && res.success) {
    return res.result
  } else {
    ElMessage.error(res.message);
    return []
  }
}

async function getSubTreeData(queryParams: api.TreeCondition) {
  const api = await proxy.$api();
  const res = await api.api.sysCategoryRest.subTree.request(queryParams);
  if(res && res.success && res.result) {
    return listToTree(res.result, {
      id: 'id',
      children: 'children',
      pid: 'parentId'})
  } else {
    ElMessage.error(res.message);
    return []
  }
}

let typeOptions = ref<any[]>([]);
async function getTypeList() {
  typeOptions.value = await getCategoryTreeData();

}

async function changeHandle(val: any) {
  const {type, id, name} = val
  currCategory.value = val
  treeData.value = await getSubTreeData({ id });
}

// 获取大类下面所有子类的数据
let treeData = ref<any[]>([])
let deviceCategoryId = ref<number | undefined>(undefined);
let categoryList = ref<string[]>([]);
let subCategoryList = ref<string[]>([]);
function nodeClickHandle(data: any, isTreeClick?: boolean, node?: any) {
  // 只有叶子节点才能添加缺陷类型
  if(data.leaf) {
    queryParams.value.params.deviceCategoryId = deviceCategoryId.value = data.id;
    getTypeDataList();
    subCategoryList.value = [];
    getTreePath(node)
    categoryList.value = [currCategory.value.name, ...subCategoryList.value.reverse()];
  } else {
    queryParams.value.params.deviceCategoryId = deviceCategoryId.value = undefined;
    tableData.value = [];
    total.value = 0;
  }
  measureVisible.value = true
}


function getTreePath(node: any) {
  if(node.data.name) subCategoryList.value.push(node.data.name)
  if(node.parent) {
    getTreePath(node.parent);
  } else {
    return
  }
}

/**
 * 分页方法
 */
function currentChange(val: paginationObject) {
  queryParams.value.currPage = val.page;
  queryParams.value.pageSize = val.limit;
  getTypeDataList();
}


// 缺陷类型
const columns = [
  {
    label: '序号',
    width:120,
    render(scope: any) {
      return h('span', {}, scope.$index+1)
    }
  },
  {
    label: '缺陷类型',
    prop: 'name'
  },
  {
    label: '缺陷定义',
    prop: 'detail',
  },
  {
    isOperate: true,
    label: '操作',
    type: 'iconButton',
    fixed: 'right',
    width: 258,
    list: [
      {
        class: 'icon-yulan1',
        label: '查看',
        click(scope: any) {
          updateOpDiseaseType(scope.row, 'check')
        }
      },
      {
        class: 'icon-wenbenshuru',
        label: '编辑',
        click(scope: any) {
          updateOpDiseaseType(scope.row, 'edit')
        }
      },
      {
        class: 'icon-shanchu1',
        label: '删除',
        click(scope: any) {
          deleteOpDiseaseType(scope)
        }
      }
    ]
  }
] as TableColumnsCtx
let tableData = ref<any[]>([]);
let loading = ref<boolean>(false);
let total = ref<number>(0);
let queryParams = ref<DiseaseTypeQueryParam>({
  currPage: 1,
  pageSize: 10,
  params: {
    deviceCategoryId: 0
  }
});

// 查询缺陷类型列表
async function getTypeDataList() {
  loading.value = true;
  const api = await proxy.$api();
  const res = await api.api.opDiseaseTypeRest.list.request(queryParams.value);
  if(res && res.success) {
    tableData.value = res.result.list;
    total.value = res.result.total;
    loading.value = false;
  } else {
    loading.value = false;
    ElMessage.error(res.message);
  }
}

// 缺陷类型编辑、查看
let currOpDiseaseType = ref<OpDiseaseType>({
  detail: '',
  diseaseParamList: [],
  diseaseTypeLevelList: [],
  name: '',
  currLevel: undefined
});
function updateOpDiseaseType(val: any, type: string) {
  dialog.value = {
    title: type === 'edit' ? '编辑缺陷类型' : '查看缺陷类型',
    visible: true,
    ico: type === 'edit' ? 'icon-wenbenshuru' : 'icon-jinru',
    type: type
  }
  currOpDiseaseType.value = {...val}
  defectDidVisible.value = true
}

// 缺陷类型删除
function deleteOpDiseaseType(val: any) {
  ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
    customClass: 'warning',
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(async () => {
      const api = await proxy.$api();
      const res= await api.api.opDiseaseTypeRest.remove.request({ id: val.row.id});
      if(res && res.success) {
        ElMessage.success(res.message);
        getTypeDataList();
      } else {
        ElMessage.error(res.message);
      }
    })
}

let defectDidVisible = ref<boolean>(false);
let dialog = ref<Dialog>({
  title: '新增缺陷类型',
  visible: false,
  ico: '',
  type: 'create'
});
// 添加缺陷类型
function addOpDiseaseType() {
  if(deviceCategoryId.value) {
    currOpDiseaseType.value = {
      detail: '',
      diseaseParamList: [],
      diseaseTypeLevelList: [],
      name: '',
      currLevel: undefined
    }
    dialog.value = {
      title: '新增缺陷类型',
      visible: true,
      ico: 'icon-tianjia1',
      type: 'create'
    }
    defectDidVisible.value = true
  } else {
    ElMessage.warning('请选择正确的空间节点！！')
  }

}

const layoutStyle = computed(() => {
  return {
    height: isVisible.value ? 'calc(100vh - 270px)' : 'calc(100vh - 185px)',
    marginTop: isVisible.value ? 0 : '15px'
  }
})


</script>
<style scoped lang="scss">
.app-container {
  :deep(.mxCard) {
    height: 100% !important;
  }

  .title-container {
    height: 50px;
    :deep(.el-card__body) {
      display: flex;
      justify-content: space-between;
      // align-items: center;
      padding: 8px 30px 0px 30px !important;
      height: 100%;
    }

    :deep(.table){
      margin-top: 8px;
    }
  }

  :deep(.el-container) {
    // height: calc(100vh - 150px);
    // margin-top: 20px;
    // height: calc(100vh - 270px);

    .el-aside {
      .top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 14px;

        .el-select {
          width: 75%;
        }
      }

      .el-divider {
        margin: 12px 0;
      }

      .select {
        height: calc(100% - 50px);
      }
    }
  }

  :deep(.mainTitle){
    margin-bottom: 12px;
  }
}
:deep(.el-tree) {
  position: relative;
  height: calc(100% - 89px);
  overflow-y: auto;
  &::-webkit-scrollbar {
    display: none;
  }
}
:deep(.el-aside) {
  overflow: initial !important;
}
</style>
