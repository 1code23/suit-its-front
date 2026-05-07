<template>
  <div class="app-container">
    <MyCard title="分类管理">
      <search-bar v-model="params" :list="searchConfig" @search="searchFun" @reset="resetSearch">
        <template #right>
          <div>
            <el-button type="primary" class="add" @click="addClass">
              添加
            </el-button>
          </div>
        </template>
      </search-bar>
      <el-table
        lazy
        border
        highlight-current-row
        :row-class-name="tableRowClass"
        @expand-change="expandChange"
        :rowKey="'id'"
        :data="data"
        ref="treeTable"
        :loading="loading"
        class="treeTable"
        :tooltip-effect="'light'"
        :tree-props="{ children: 'children', hasChildren: 'parent' }"
        :load="treeData"
      >
        <el-table-column prop="name" label="名称">
          <template #default="scope">
            <div>
              <img v-show="scope.row.treeLevel === 1" src="@/assets/img/rootnode.png" alt="" style='margin-right: 10px; object-fit: cover; height: 16px;'>
              <span>{{ scope.row.name }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="code" label="编码"></el-table-column>
        <el-table-column fixed="right" label="操作" width="210" align="center">
          <template #default="scope">
            <div class="cell el-tooltip">
              <el-tooltip
                effect="light"
                :content="item.label"
                placement="top"
                v-for="(item, index) in operateList"
                :key="index"
              >
                <div class="actionIcon">
                  <i v-if="item.filter(scope)" class="iconfont oper-icon" :class="item.class" @click="item.click(scope);"></i>
                </div>
              </el-tooltip>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </MyCard>
    <!-- 表单弹窗 -->
    <el-dialog :title="dialog.title" v-model="dialog.visible" :close-on-click-modal="false" draggable :destroy-on-close="true">
      <template #header v-if="dialog.ico">
        <div class="my-header">
          <i class="icon iconfont" :class="dialog.ico"></i>
          <h4>{{ dialog.title }}</h4>
        </div>
      </template>
      <el-form
        :model="formData"
        label-position="top"
        label-width="100px"
        require-asterisk-position="right"
        :rules="rules"
        ref="formRef"
      >
        <el-form-item label="名称" prop="name">
          <el-input type="text" maxlength="30" v-model="formData.name" placeholder="请输入分类名称"></el-input>
        </el-form-item>
        <el-form-item label="编码" prop="code" class="class_code">
          <div class="parentName" v-show="parentCode">{{ parentCode }}</div>
          <el-input type="text" maxlength="30" v-model="formData.code" placeholder="请输入分类编码" :disabled="codeDisabled"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialog.visible=false">取 消</el-button>
          <el-button type="primary" @click="save">保存</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>
<script lang="ts">
export default {
  name: 'dictionary'
};
</script>
<script setup lang="ts">
// 组件依赖
import {getCurrentInstance, onMounted, reactive, toRefs, ref} from "vue";
import { DictPageResult} from "@/types";
import {ElMessage, ElMessageBox} from "element-plus/es";
import {FormConfig, FormRef} from "@/types";
import {api} from "@/api/api";
import { deepCloneArray, setArrangeOrder, transformTozTreeFormat, expandChange, tableRowClass, TreeHelperConfig, getConfig } from '@/utils';
import TreeTableSearch from '@/utils/treeTableSearch';
import { TreeNode } from 'element-plus/es/components/tree-v2/src/types';
const { proxy }: any = getCurrentInstance();

const state = reactive({
  // 遮罩层
  loading: true,
  data: [] as DictPageResult,
  orginalData: [] as DictPageResult,
  // 弹窗
  dialog: {
    title: '',
    visible: false,
    type: 'create',
    ico: ''
  },
  // 表单
  formData: {} as api.SysCategory,
  rules: {
    name: [{ required: true, message: '分类名称不能为空', trigger: 'blur' }],
    code: [{ required: true, message: '分类编码不能为空', trigger: 'blur' }]
  },
  params: {
    searchKey: ''
  },
  searchConfig: [
    {
      tag: 'el-input',
      prop: 'searchKey',
      placeholder: '请输入关键字',
      maxlength: "30",
      clearable: true
    }
  ] as FormConfig,
  treeTableSearch: new TreeTableSearch({
    color: 'red',
    filterAttrs: ['name', 'code']
  }),
  operateList: [
    {
      class: 'icon-xinzeng-tianjia',
      filter(scope:any) {
        return true;
      },
      label: '新增',
      click(scope:any) {
        addChild(scope)
      },
    },
    {
      class: 'icon-wenbenshuru',
      label: '编辑',
      filter(scope:any) {
        return true;
      },
      click(scope:any) {
        updateClass(scope)
      },
    },
    {
      class: 'icon-shanchu1',
      label: '删除',
      filter(scope:any) {
        return scope.row.leaf;
      },
      click(scope:any) {
        delClass(scope)
      },
    }
  ] as any[]
});

const {
  loading,
  data,
  orginalData,
  dialog,
  params,
  searchConfig,
  treeTableSearch,
  rules,
  formData,
  operateList
} = toRefs(state);

  // 初始化
  onMounted(() => {
    getTreeData('root');
  });

  // 查询所有系统分类类型
  async function getTreeData(type: string, id?: number, parentCode?: string, parentData?: any) {
    let queryForm = {type} as api.TreeCondition;
    id ? queryForm.id = id : 0
    const api = await proxy.$api();
    const res = await api.api.sysCategoryRest.treeData.request(queryForm);
    if(res && res.success) {
      let list = [] as any[];
      let data = [...state.data]
      res.result.forEach((item: any) => {
        const {parent, type} = item;
        const obj = {...item.entity, parent, type, parentCode, parentData}
        list.push(obj)
        const index = data.findIndex((row: any) => row.id === obj.id);
        index !== -1 ? data[index] = item : data.push(obj)
      })
      if(!id) state.data = list
      state.orginalData = [...data]
      state.loading = false;
      return list
    } else {
      state.loading = false;
      return []
    }
  }

  // 查询分类子树
  async function treeData(row: any, treeNode: any, resolve: any) {
    const parentCode = row.treeLevel >= 2 ? row.code : '';
    let list = [] as any[];
    list = await getTreeData("sys_category", row.id, parentCode, row);
    resolve(list)
  }

  // 更新表格的数据
  function updateTable(type?: string) {
    /**
     * （1）添加第一个子节点时，更新当前节点的父节点；添加根节点时, 更新整棵树; 添加其余的子节点时，更新当前节点
     * （2）删除最后一个子节点时，更新当前节点的父节点的父节点; 删除根节点时, 更新整棵树; 删除其余节点时，更新当前节点的父节点
     * （3）编辑时, 节点为根节点时, 更新整棵树; 其余点节点更新当前节点的父节点
     */
    // 判断当前节点是否为根节点
    if(currentRow.value === null || (currentRow.value.treeLevel === 1 && (state.dialog.type === 'edit' || type === 'delete'))) {
      // 更新整棵树
      updateTreeNode(currentRow.value, true)
    } else {
      // 编辑
      if(state.dialog.type === 'edit') {
        updateTreeNode(currentRow.value.parentData)
        return
      }
      // 删除
      if(type === 'delete') {
        // 判断是否是最后一个节点
        if(proxy.$refs.treeTable.store.states.lazyTreeNodeMap.value[currentRow.value.parentId].length === 1) {
          // 更新当前节点的父节点的父节点
          if(currentRow.value.parentData.parentData) {
            proxy.$refs.treeTable.store.states.lazyTreeNodeMap.value[currentRow.value.parentData?.id] = []
            updateTreeNode(currentRow.value.parentData.parentData)
          } else {
            // 更新整棵树
            updateTreeNode(currentRow.value, true)
          }
        } else {
          // 更新当前节点的父节点
          updateTreeNode(currentRow.value.parentData)
        }
        return
      }
      // 添加
      if(state.dialog.type === 'create' && !type) {
        // 判断是否是第一个节点
        if(currentRow.value.leaf) {
          if(currentRow.value.parentId) {
            // 更新当前节点的父节点
            updateTreeNode(currentRow.value.parentData)
          } else {
            // 更新整棵树
            updateTreeNode(currentRow.value, true)
          }
        } else {
          // 更新当前节点
          updateTreeNode(currentRow.value)
        }
        return
      }
    }
  }

  // 更新树节点
  function updateTreeNode(data: any, isRoot?: boolean) {
    if(isRoot) {
      // 更新整棵树
      proxy.$refs.treeTable.store.states.lazyTreeNodeMap.value = {}
      state.data = []
      getTreeData('root');
    } else {
      proxy.$refs.treeTable.store.states.treeData.value[data.id].loaded = false;
      proxy.$refs.treeTable.store.loadOrToggle(data);
    }
  }

  // 保存
  function save(){
    state.formData.name = state.formData.name?.replace(/\s+/g, '') // 去掉名称中的空格
    state.formData.code = state.formData.code?.replace(/\s+/g, '') // 去掉编码中的空格
    proxy.$refs.formRef.validate(async (valid:any) => {
      if (valid) {
        const api = await proxy.$api();
        const res = await api.api.sysCategoryRest.save.request({
          ...state.formData,
          code: parentCode.value + state.formData.code
        })
        if (res && res.success) {
          ElMessage.success(res.message);
          state.dialog.visible = false;
          updateTable();
        }
      }
    })
  }
  // 添加子集
  let parentCode = ref<string>('')
  let currentRow = ref<any>(null)
  let codeDisabled = ref<boolean>(false) // 编码 控制是否可编辑
  function addChild(val:any) {
    parentCode.value = '';
    currentRow.value = val.row;
    state.formData = {
      parentId: val.row.id
    }
    if(val.row.treeLevel > 1) parentCode.value = val.row.code + '_';
    codeDisabled.value = false;
    state.dialog = {
      title: '添加分类',
      visible: true,
      type: 'create',
      ico: 'icon-xinzeng-tianjia'
    }
  }
  // 更新分类
  const treeTable = ref<any>({})
  function updateClass(val: any){
    parentCode.value = '';
    currentRow.value = val.row;
    codeDisabled.value = !val.row.leaf;
    state.dialog = {
      title: '修改分类',
      visible: true,
      type: 'edit',
      ico: 'icon-wenbenshuru'
    };
    state.formData = {...val.row};
    if(val.row.parentCode) {
      parentCode.value = val.row.parentCode + '_';
      state.formData.code = state.formData.code?.replace(parentCode.value, '')
    }
  }
  // 删除分类
  function delClass(val:any){
    currentRow.value = val.row
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async () => {
        const api = await proxy.$api();
        const res = await api.api.sysCategoryRest.remove.request({id: val.row.id});
        if(res && res.success) {
          ElMessage.success(res.message);
          updateTable('delete');
        } else {
          ElMessage.error(res.message);
        }
      })
      .catch(() => ElMessage.info('已取消删除'));
  }
  // 添加分类
  function addClass() {
    state.formData = {}
    parentCode.value = '';
    currentRow.value = null;
    state.dialog = {
      title: '添加分类',
      visible: true,
      type: 'create',
      ico: 'icon-tianjia1'
    }
  }

  // 重置
  function resetSearch() {
    state.params.searchKey = '';
    searchFun();
  }

  /** 列表关键字搜索
   * @function searchFun
   */
  function searchFun() {
    let filterNodes = state.treeTableSearch.filter(state.orginalData, state.params.searchKey)
    // 向上找父节点
    const parentNodes = state.treeTableSearch.findParentNodes(state.orginalData, filterNodes)
    // 向下找孩子节点
    const childrenNodes = state.treeTableSearch.findChildrenNodes(state.orginalData, filterNodes)
    // 合并节点 并去重
    const data = parentNodes
      .concat(filterNodes)
      .concat(childrenNodes)
    const ids = Array.from(new Set(data.map((item: any) => item.id)))
    let searchData = [] as Array<any>
    ids.forEach((id) => {
      const find = data.find((item: any) => item.id === id)
      searchData.push(find)
    })
    state.data = transformTozTreeFormat(searchData)
  }
</script>

<style scoped rel="stylesheet/scss" lang="scss">
.el-form-item--default:first-child {
  margin-top: 0;
}

.class_code {
  flex-wrap: nowrap;

  :deep(.el-form-item__content) {
    flex-wrap: nowrap;
  }

  .parentName {
    margin-right: 20px;
  }
}

.actionIcon{
  margin-right: 16px;
  cursor: pointer;
}
</style>
