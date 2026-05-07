<template>
  <!-- 缺陷标准 -->
  <div class="app-container">
    <HeaderCard title="缺陷标准" />

    <Explain v-model:modelVisible="isVisible" :desc="pageDesc" style="margin-top: 20px;" />

    <CardContent :style="{height: `calc(100% - ${isVisible ? '243' : '103'}px)`}" style="margin: 24px 0 29px;">
      <template #left>
        <TreeSearch
          v-model:model-value="query"
          @changeSelect="changeHandle"
          @search="onQueryChanged"
          @nodeClick="nodeClickHandle"
          :data-list="treeData"
          title="资产大类"
          placeholder="资产分类名称"
          :select-list="typeOptions"
          :props-config="{selectLabel: 'name', selectValue: 'id', label: 'name', styleGroup: 1}"
        />
      </template>
      <template #right>
        <div class="search-content">
          <div class="title">缺陷类型列表</div>

          <div class="btn-group">
            <div @click="addOpDiseaseType" class="btn">新增缺陷</div>
          </div>
        </div>

<!--        <div class="table-content">-->
<!--          <div class="header-content">-->
<!--            <div style="width: 188px;">序号</div>-->
<!--            <div style="width: 193px;">缺陷类型</div>-->
<!--            <div style="flex: 1; min-width: 100px;">缺陷定义</div>-->
<!--            <div style="width: 205px;">操作</div>-->
<!--          </div>-->

<!--          <div class="body-content">-->
<!--            <div v-for="(item, index) in tableData" :key="index" class="body-row">-->
<!--              <div style="width: 188px;" class="row-item">{{ index + 1 }}</div>-->
<!--              <div style="width: 193px;" class="row-item">{{ item.name }}</div>-->
<!--              <div style="flex: 1; min-width: 100px;" class="row-item">{{ item.detail }}</div>-->
<!--              <div style="width: 205px;" class="row-item">-->
<!--                <div @click="updateOpDiseaseType(item, 'check')" class="btn primary">查看</div>-->
<!--                <div @click="updateOpDiseaseType(item, 'edit')" class="btn primary">编辑</div>-->
<!--                <div @click="deleteOpDiseaseType({ row: item })" class="btn danger">删除</div>-->
<!--              </div>-->
<!--            </div>-->
<!--          </div>-->
<!--        </div>-->

        <el-table
          :data="tableData"
          border
          stripe
          size="mini"
          ref="treeTable"
        >
          <el-table-column label="序号">
            <template #default="scope">
              <span :class="[scope.row.treeLevel > 2 ? 'line' : '']">{{ scope.$index + 1 }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="name" label="缺陷类型"/>
          <el-table-column prop="detail" label="缺陷定义"/>
          <el-table-column label="操作" width="206px">
            <template #default="scope">
              <div class="btn-content" style="width: 206px;">
                <div @click="updateOpDiseaseType(scope.row, 'check')" class="btn primary">查看</div>
                <div @click="updateOpDiseaseType(scope.row, 'check')" class="btn primary">编辑</div>
                <div @click="deleteOpDiseaseType(scope, true)" class="btn danger">删除</div>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </CardContent>

    <!-- 添加、编辑、查看弹框 -->
    <defectDialog
      v-model:visible="defectDidVisible"
      :dialogInfo="dialog"
      :formData="currOpDiseaseType"
      :deviceCategoryId="deviceCategoryId"
      :categoryList="categoryList"
      @getTypeData="getTypeDataList"
    ></defectDialog>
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
import defectDialog from "./defectDialog.vue";
import { listToTree } from "@/utils";
import HeaderCard from '../../system/components/HeaderCard.vue'
import Explain from '../../system/components/Explain.vue'
import CardContent from '../../system/components/CardContent.vue'
import TreeSearch from '../../system/components/TreeSearch.vue'
const { proxy }: any = getCurrentInstance()
let pageDesc = ref<string>('这是缺陷标准页面')
  let isVisible = ref<boolean>(true)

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
        code: 'device_category'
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
    const data = typeOptions.value.find(item => item.id === val)
    treeData.value = []
    if (data) {
      currCategory.value = data
      treeData.value = await getSubTreeData({ id: val });
    }
    // const {type, id, name} = val
    // currCategory.value = val
    // treeData.value = await getSubTreeData({ id });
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
      // getTreePath(node)
      getTreePath({ data })
      categoryList.value = [currCategory.value.name, ...subCategoryList.value.reverse()];
    } else {
      queryParams.value.params.deviceCategoryId = deviceCategoryId.value = undefined;
      tableData.value = [];
      total.value = 0;
    }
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

.search-content {
  margin: 18px 24px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  .title {
    font-size: 14px;
    font-weight: bold;
    color: #262626;
    line-height: 30px;
  }
  .btn-group {
    display: flex;
    align-items: center;
    height: 100%;
    line-height: 30px;
    .btn {
      background: #4f7aff;
      padding: 0 13px;
      border-radius: 2px;
      font-size: 12px;
      font-weight: 350;
      color: #FFFFFF;
      margin-left: 20px;
      cursor: pointer;
    }
  }
}

.table-content {
  border: 1px solid #D9D9D9;
  width: calc(100% - 48px);
  margin: auto;
  height: calc(100% - 66px);
  overflow-y: auto;
  &::-webkit-scrollbar {
    display: none;
  }
  .header-content {
    background: #e9e9e9;
    height: 44px;
    line-height: 44px;
    font-size: 12px;
    font-weight: bold;
    color: #8C8C8C;
    display: flex;
    text-align: center;
    > div {
      border-left: 1px solid #D9D9D9;
      border-bottom: 1px solid #D9D9D9;
      flex-shrink: 0;
    }
  }
  .body-content {
    .primary {
      color: #4F7AFF;
    }
    .danger {
      color: #FF0000;
    }
    .body-row {
      min-height: 48px;
      line-height: 12px;
      font-size: 12px;
      font-weight: 350;
      color: #262626;
      display: flex;
      &:nth-child(odd) {
        background: #ffffff;
      }
      &:nth-child(even) {
        background: #fafafa;
      }
      .row-item {
        border-left: 1px solid #D9D9D9;
        border-bottom: 1px solid #D9D9D9;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        .btn {
          cursor: pointer;
          margin-left: 22px;
          &:nth-of-type(1) {
            margin-left: 0;
          }
        }
      }
    }
  }
}

:deep(.el-table) {
  width: calc(100% - 24px);
  margin: auto;
  // 背景样式
  .el-table__header-wrapper .el-table__cell {
    background-color: #e1e1e1 !important;
  }
  .el-table__row:hover .el-table__cell {
    background-color: #eaeaea !important;
  }
  .el-table__cell {
    background-color: #fff !important;
  }
  .el-table__row--level-0 .el-table__cell {
    background-color: #fafafa !important;
  }
  // 线条样式
  @for $i from 0 through 50 {
    .el-table__row--level-#{$i} {
      .is-parent-line {
        position: absolute;
        width: 1px;
        height: 50%;
        border: 1px dashed #7f7f7f;
        top: 0;
        left: #{77 + 15.8 * ($i - 1)}px;
        &::after {
          content: "";
          position: absolute;
          width: 16px;
          height: 1px;
          border: 1px dashed #7f7f7f;
          bottom: 0;
          transform: translateY(3px);
        }
      }
      .is-child-line {
        position: absolute;
        width: 1px;
        height: 50%;
        border: 1px dashed #7f7f7f;
        top: 50%;
        left: #{77 + 15.8 * $i}px;
      }
    }
    .is-peer-line-#{$i} {
      position: absolute;
      width: 1px;
      height: 50%;
      border: 1px dashed #7f7f7f;
      top: 0;
      left: #{77 + 15.8 * ($i - 1)}px;
    }
    @for $j from 0 to $i {
      .el-table__row--level-#{$i}:has(+ .el-table__row--level-#{$j}) {
        > td:nth-of-type(1) .cell > div[class^="is-peer-line-"] {
          height: 100%;
        }
        .is-peer-line-#{$i} {
          height: 50% !important;
        }
      }
    }
    .el-table__row--level-#{$i}:has(+ .el-table__row--level-#{$i}), .el-table__row--level-#{$i}:has(+ .el-table__row--level-#{$i + 1}) {
      > td:nth-of-type(1) .cell > div[class^="is-peer-line-"] {
        height: 100%;
      }
    }
  }
  .cell:has(.el-table__expand-icon) {
    .is-child-line {
      display: none;
    }
  }
  .cell:has(.el-table__expand-icon--expanded) {
    .is-child-line {
      display: block;
    }
  }
  .el-table__row {
    td:has(.cell > .el-table__expand-icon) {
      padding-top: 0;
      padding-bottom: 0;
    }
    .el-table__expand-icon {
      width: 20px !important;
      height: 50px !important;
      display: flex !important;
      transform: rotate(0) !important;
      .el-icon {
        content: url('@/assets/icons/add.svg');
        width: 20px !important;
        height: 20px !important;
        display: inline-block;
        align-self: center;
        position: absolute;
      }
    }
  }
}
:deep(.el-table__expand-icon--expanded) {
  .el-icon {
    content: url('@/assets/icons/minus.svg') !important;
    width: 20px !important;
    height: 20px !important;
    transform: rotate(0) !important;
    display: inline-block;
  }
}
:deep(.is-link) {
  border: initial !important;
}
:deep(.el-button:not(.el-button-text):hover) {
  color: var(--el-button-hover-link-text-color) !important;
}
.btn-content {
  display: flex !important;
  text-align: center;
  align-items: center;
  border-left: 1px solid #D9D9D9;
  &:nth-of-type(1) {
    border-left: none;
  }
  svg {
    cursor: pointer;
  }
  .btn {
    margin-left: 12px;
    cursor: pointer;
    &:nth-of-type(1) {
      margin-left: 0;
    }
  }
  .primary {
    color: #4F7AFF;
  }
  .danger {
    color: #FF0000;
  }
}
</style>
