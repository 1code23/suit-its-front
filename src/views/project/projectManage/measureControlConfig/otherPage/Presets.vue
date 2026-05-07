<!--分类管理-->
<template>
  <div class="app-container1">
    <!-- <HeaderCard title="其它分类管理" /> -->
    <!-- <Explain v-model:modelVisible="isVisible" :desc="pageDesc" style="margin-top: 20px;" /> -->
    <CardContent :style="{height: `calc(100% - ${isVisible ? '0' : '103'}px)`}" style="margin: 0px 0 0px -20px;">
      <template #left>
        <LeftSearchList
          ref="leftSearchListRef"
          @search="queryTreeByName"
          @clickBtn="add"
          @clickDataItem="getChildCategoryData"
          @clickMenu="getMenuList"
          v-model="searchValue"
          :data-list="categoryData"
          :menu-list="menuList"
          placeholder="栏目分类"
          btn-text="新增分类"
          title="栏目分类"
        />
      </template>
      <template #right>
        <!-- <DescContent title="大类信息" :name="currentCategory.name" :desc="currentCategory?.entity?.description" /> -->
        <div class="search-content">{{currentCategory.name}}</div> <!-- 页面菜单 -->
        <div class="search-content">
          <div class="search-input">
            <input v-model="params.searchKey" type="text" placeholder="请输入关键字" />
            <svg @click="searchFun" t="1732514094631" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4257" width="14" height="14"><path d="M757.372928 734.871552l260.227072 218.35776a0.512 0.512 0 0 1 0.063488 0.720896l-38.887424 46.343168a0.512 0.512 0 0 1-0.720896 0.063488L713.900032 778.704896c-75.71456 66.17088-174.798848 106.26048-283.246592 106.26048C192.809984 884.9664 0 692.13184 0 454.259712 0 216.38656 192.809984 23.552 430.65344 23.552s430.65344 192.83456 430.65344 430.706688c0 107.191296-39.15264 205.236224-103.933952 280.612864z m-326.719488 88.56576c203.866112 0 369.13152-165.286912 369.13152-369.178624 0-203.890688-165.265408-369.1776-369.13152-369.1776-203.866112 0-369.13152 165.286912-369.13152 369.1776 0 203.891712 165.265408 369.1776 369.13152 369.1776z" fill="#D9D9D9" p-id="4258"></path></svg>
          </div>

          <div class="btn-group">
            <div @click="addClass" class="btn">新增栏目</div>
          </div>
        </div>
        <div :style="{height: `calc(100% - ${isVisible ? '100' : '103'}px)`,overflow: 'auto'}">
        <el-table
          v-if="isShowTable"
          :data="elTableData"
          row-key="id"
          border
          stripe
          lazy
          size="mini"
          ref="treeTable"
          :tree-props="{ children: 'children', hasChildren: 'parent' }"
          :load="treeData"
          @expand-change="expandChange"
        >
          <el-table-column prop="name" label="名称" min-width="100px">
            <template #default="scope">
            <div :class="[scope.row.treeLevel ==1&&scope.row.isAccordion ? 'is-parent-line' : '']"></div>
            <!-- <div :class="[scope.row.treeLevel ==1&&scope.row.isAccordion ? 'is-child-line' : '']"></div> -->
              <!-- <div v-for="(item, index) in scope.row.peerClass || []" :key="index" :class="[item]"></div> -->
              <span :class="[scope.row.tempData ? 'tempDataClass' : '']">{{ scope.row.name }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="code" label="编码"></el-table-column>
          <el-table-column prop="description" label="专题描述"></el-table-column>
          <!-- <el-table-column prop="code" label="关联预设结构图">
             <template #default="scope">
              <div v-if="scope.row.treeLevel != 1">
                <el-icon v-if="scope.row.leaf" @click="cancelAssociationBtn(scope)"><Connection /></el-icon>
                <el-icon v-if="!scope.row.leaf" @click="associationBtn(scope)"><Link /></el-icon>
              </div>
            </template>
          </el-table-column> -->
          <el-table-column label="操作" width="206px">
            <template #default="scope">
              <div class="btn-content" style="width: 206px;">
                <div v-if="scope.row.treeLevel === 3" @click="addChild1(scope)" class="btn primary">添加</div>
                <div v-if="scope.row.treeLevel === 3" @click="updateClass(scope)" class="btn primary">编辑</div>
                <div v-if="scope.row.isAccordion" @click="updateClass1(scope)" class="btn primary">编辑</div><!-- 编辑预设结构图 -->
                <div v-if="scope.row.isAccordion" @click="designBtn(scope)" class="btn primary">设计</div>
                <div v-if="scope.row.isAccordion" @click="delClass1(scope, true)" class="btn danger">删除</div><!-- 删除预设结构图 -->
                <div v-if="scope.row.treeLevel === 3&&scope.row.leaf" @click="delClass(scope, true)" class="btn danger">删除</div><!-- 删除栏目 -->
              </div>
            </template>
          </el-table-column>
        </el-table>
        </div>
      </template>
    </CardContent>

    <!-- 添加类别弹框 -->
    <el-dialog v-model="dialog.visible" :close-on-click-modal="false" draggable>
      <template #header v-if="dialog.ico">
        <div class="my-header">
          <i class="icon iconfont" :class="dialog.ico"></i>
          <h4>{{ dialog.title }}</h4>
        </div>
      </template>
      <s-form
        v-if="dialog.type != 'association'"
        :list="isChildEdit ? childFormList : formList "
        v-model="formData"
        :formRef="formRef"
        label-width="100px"
        label-position="top"
        requireAsteriskPosition="right"
      />
      <div v-if="dialog.type === 'association'">
<s-form
        :list="isChildEdit ? childAssociationFormList : formList "
        v-model="formData"
        :formRef="formRef"
        label-width="100px"
        label-position="top"
        requireAsteriskPosition="right"
      />
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialog.visible=false">取 消</el-button>
          <el-button type="primary" :loading="saveLoading" @click="save">保存</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
// import语句
import {computed, getCurrentInstance, onMounted, ref} from "vue";
import {ElMessage, ElMessageBox} from "element-plus";
import {api} from "@/api/api";
import {Dialog, DictPageResult, FormConfig, FormRef} from "@/types";
import useStore from "@/store";
const { app } = useStore();
import {expandChange, tableRowClass, transformTozTreeFormat} from "@/utils";
import MyContextMenu from "@/views/project/bim/model/components/myContextMenu.vue";
import TreeTableSearch from "@/utils/treeTableSearch";
import HeaderCard from './components/HeaderCard.vue'
import Explain from './components/Explain.vue'
import CardContent from './components/CardContent.vue'
import LeftSearchList from './components/LeftSearchList.vue'
import DescContent from './components/DescContent.vue'
import { get } from "http";

const {proxy}: any = getCurrentInstance()

// Props

// Emits

// 响应式变量定义
let recordCategoryData = [] as Array<any>
const tableRef = ref<any>(null);
let isLoading = false
let isShowTable = ref<boolean>(true)
const clickIds = ref<Set<any>>(new Set())
const searchValue = ref<string>('');
// const rootCategoryCode = 'root'
// const rootCategoryId = undefined
const rootCategoryCode = 'preset_category'
const rootCategoryId = 429
let isVisible = ref<boolean>(true)
let pageDesc = ref<string>('这是其它分类管理页面')
let queryTree = ref<string>('');
let categoryData = ref<any[]>([]);
let treeParams = ref<api.TreeCondition>({
  id: app.rootSysCategoryMap.get('preset_category')?.id,
  type: 'preset_category'
});
let params = ref<any>({
  searchKey: ''
});
let formList = ref<FormConfig>([
  {
    tag: 'el-input',
    prop: 'name',
    label: '分类名称',
    span: 11.5,
    placeholder: '请输入分类名称',
    maxlength: '255',
    rules: [{required: true, message: '分类名称不能为空'}]
  }, {
    tag: 'el-input',
    prop: 'code',
    label: '分类编码',
    span: 11.5,
    placeholder: '请输入分类编码',
    maxlength: '255',
    rules: [{required: true, message: '分类编码不能为空'}]
  },
  // {
  //   tag: 'el-input',
  //   prop: 'description',
  //   label: '大类描述',
  //   span: 24,
  //   type:'textarea',
  //   placeholder: '请输入大类描述',
  //   maxlength: '255',
  //   rules: [{required: false, message: '大类描述不能为空'}]
  // }
] as FormConfig)
// 右侧添加一级菜单
let childFormList = ref<FormConfig>([
  // {
  //   tag: 'el-input',
  //   prop: 'categoryName',
  //   label: '大类',
  //   span: 11.5,
  //   placeholder: '请输入大类',
  //   maxlength: '255',
  //   disabled: true,
  //   rules: [{required: true, message: '大类不能为空'}]
  // },
  // {
  //   tag: 'el-input',
  //   prop: 'parentName',
  //   label: '父分类',
  //   span: 11.5,
  //   placeholder: '请输入父分类名称',
  //   maxlength: '255',
  //   disabled: true,
  //   rules: [{required: true, message: '父分类名称不能为空'}]
  // },
  {
    tag: 'el-input',
    prop: 'name',
    label: '栏目名称',
    span: 11.5,
    placeholder: '请输入栏目名称',
    maxlength: '255',
    rules: [{required: true, message: '栏目名称不能为空'}]
  },
  {
    tag: 'el-input',
    prop: 'code',
    label: '栏目编码',
    span: 11.5,
    placeholder: '请输入栏目编码',
    maxlength: '255',
    rules: [{required: true, message: '栏目编码不能为空'}]
  },
  // {
  //   tag: 'el-input',
  //   prop: 'description',
  //   label: '描述',
  //   span: 24,
  //   type: 'textarea',
  //   placeholder: '请输入描述',
  //   maxlength: '255',
  //   rules: [{required: false, message: '描述不能为空'}]
  // }
] as FormConfig)
let childAssociationFormList = ref<FormConfig>([
   {
    tag: 'el-input',
    prop: 'name',
    label: '专题名称',
    span: 11.5,
    placeholder: '请输入专题名称',
    maxlength: '255',
    rules: [{required: true, message: '专题名称不能为空'}]
  },
  {
    tag: 'el-input',
    prop: 'code',
    label: '专题编码',
    span: 11.5,
    placeholder: '请输入专题编码',
    maxlength: '255',
    rules: [{required: true, message: '专题编码不能为空'}]
  },
  {
    tag: 'el-input',
    prop: 'description',
    label: '专题描述',
    span: 24,
    type: 'textarea',
    placeholder: '请输入专题描述',
    maxlength: '255',
    rules: [{required: false, message: '专题描述不能为空'}]
  }
] as FormConfig)
let searchConfig = ref<FormConfig>([
  {
    tag: 'el-input',
    prop: 'searchKey',
    placeholder: '请输入关键字',
    maxlength: "30",
    clearable: true
  }
] as FormConfig)
let treeTableSearch = ref<any>(new TreeTableSearch({
  color: 'red',
  filterAttrs: ['name', 'code']
}))
let formData = ref<api.SysCategoryExt>({})
let formRef = ref<FormRef>({})
let dialog = ref<Dialog>({
  title: '添加',
  visible: false,
  ico: 'icon-tianjia1',
  type: 'create'
})
let saveLoading = ref<boolean>(false);
let currentCategory = ref<any>({});
let elTableData = ref<DictPageResult>([]);
let orginalData = ref<DictPageResult>([]);
let operateList = ref<any[]>([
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
]);
let parentCode = ref<string>('')
let currentRow = ref<any>(null)
let codeDisabled = ref<boolean>(false) // 编码 控制是否可编辑
let showRightMenu = ref<boolean>(false)
let leftSearchListRef = ref<any>(null)
let menuData = null as any
let menuList = ref<any[]>([]);
const treeTable = ref<any>({})
let isChildEdit = ref<boolean>(false);
let isAddAccordion = ref<boolean>(false);//是否添加结构图
let categoryNodeData = ref<any>({})

// Computed
const layoutStyle = computed(() => {
  return {
    height: isVisible.value ? 'calc(100vh - 270px)' : 'calc(100vh - 185px)',
    marginTop: isVisible.value ? 0 : '15px'
  }
})
// Watchers

// 函数
// 增
function add() {
  isChildEdit.value = false;
  formData.value = {}
  dialog.value = {
    title: '添加',
    visible: true,
    ico: 'icon-tianjia1',
    type: 'create'
  }
}
// 添加预设结构图保存
async function addAssociation(params) {
  // params.presetCategoryId=currentCategory.value.id
  params.presetCategoryId=isAddAccordion.value?params.parentId:params.presetCategoryId
  params.projectId=app.projectId
  // console.log(params,formData.value);
  const api = await proxy.$api();
  const res = await api.api.presetStructureRest.save.request(params);
  if (res && res.success) {
    ElMessage.success(res.message);
    dialog.value.visible = false;
    saveLoading.value = false;
    // isChildEdit.value? updateTable() :getCategoryData();
    isChildEdit.value? updateTable() : getpresetStructureList("sys_category", params.id, params.parentId, params);
  } else {
    saveLoading.value = false;
    ElMessage.error(res.message);
  }
}
function save(){
  formData.value.name = formData.value.name?.replace(/\s+/g, '') // 去掉名称中的空格
  formData.value.code = formData.value.code?.replace(/\s+/g, '') // 去掉编码中的空格
  formRef.value.validate?.(async (valid:any) => {
    if (valid) {
      saveLoading.value = true;
      const api = await proxy.$api();
      const params = {parentId: currentCategory.value.id || rootCategoryId, ...formData.value}
      if (!isChildEdit.value) {
        params.parentId = rootCategoryId
      }
      if (dialog.value.type === 'association') { //添加预设结构图 编辑预设结构图
        addAssociation(params)
        return
      }
      params.leaf=true
      const res = await await api.api.sysCategoryRest.save.request(params)
      saveLoading.value = false;
      if (res && res.success) {
        ElMessage.success(res.message);
        dialog.value.visible = false;
        isChildEdit.value? updateTable() :getCategoryData();
      }else {
        ElMessage.error(res.message);
      }
    }
  })
}
// 改
function editCategory(data: api.SysCategory) {
  isChildEdit.value = false;
  categoryNodeData.value = data
  formData.value = categoryNodeData.value.entity
  dialog.value = {
    title: '编辑',
    visible: true,
    ico: 'icon-wenbenshuru',
    type: 'update'
  }
}
// 删
function deleteCategory(data: api.SysCategory){
  ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    customClass: 'warning',
  })
    .then(async () => {
      const api = await proxy.$api();
      const res = await api.api.sysCategoryRest.remove.request({id: data.id});
      if(res && res.success) {
        ElMessage.success(res.message);
        getCategoryData();
      } else {
        ElMessage.error(res.message);
      }
    })
    .catch(() => ElMessage.info('已取消删除'));
}
// 查
function queryTreeByName(val: string) {
  categoryData.value = recordCategoryData.filter(item => item?.name?.indexOf(val || '') !== -1) || []
}

async function getCategoryData() {
  recordCategoryData = await getRootTreeData(rootCategoryCode, rootCategoryId)
  queryTreeByName('')
}

async function getChildCategoryData(data: any) {
  isShowTable.value = false
  currentCategory.value = data
  const {type, id, entity} = data
  const code  = entity.code
  await getTreeData(type, id, code, entity)
  isShowTable.value = true
}

async function getRootTreeData(type?: string, id?: number) {
  treeParams.value = {type, id}
  const api = await proxy.$api();
  const res = await api.api.sysCategoryRest.treeData.request(treeParams.value);
  if (res && res.success) {
    // return res.result.filter(item => item.entity && !["device_category", "resource_category", "dic_category"].includes(item.entity.code))
    return res.result.filter(item => item.entity && !["preset_category", "resource_category", "dic_category"].includes(item.entity.code))
  } else {
    ElMessage.error(res.message);
    return []
  }
}

// 查询分类子树
async function treeData(row: any, treeNode: any, resolve: any) {
  const parentCode = row.treeLevel >= 2 ? row.code : '';
  let list = [] as any[];
  // list = await getTreeData("sys_category", row.id, parentCode, row);
  list = await getpresetStructureList("sys_category", row.id, parentCode, row);
  resolve(list)
}
// 查询所预设结构图列表
async function getpresetStructureList(type: string, id?: number, partialParentCode?: string, parentData?: any) {
  if(parentData.parentId === rootCategoryId) {
    clearAddDom()
    elTableData.value = []
  }
  let queryForm = {type} as api.TreeCondition;
  id ? queryForm.id = id : 0
  queryForm.pageSize = 10000;
  queryForm.currPage = 1;
  const api = await proxy.$api();
  const res = await api.api.presetStructureRest.list.request(queryForm);
  saveLoading.value = false;
  if(res && res.success) {
    let list = [] as any[];
    let data = [...elTableData.value]
    res.result.list.forEach((item: any) => {
      if (item.presetCategoryId === parentData.id) {
      // if (item.parentId === parentData.id) {
        const {parent, type} = item;
        let peerClass = [] as Array<any>
        if (parentData.peerClass) {
          peerClass = peerClass.concat(parentData.peerClass)
        }
        if (res.result.list.length > 1 && parentData.treeLevel - 1) {
          peerClass.push(`is-peer-line-${parentData.treeLevel - 1}`)
        }
        // const obj = {...item.entity, peerClass, parent, type, parentCode:partialParentCode, parentData}
        const obj = {...item, peerClass, parent, type, parentCode:partialParentCode, parentData,isAccordion:true}
        list.push(obj)
        const index = data.findIndex((row: any) => row.id === obj.id);
        index !== -1 ? data[index] = item : data.push(obj)
      }
    })
    if(parentData.parentId === rootCategoryId) {
      elTableData.value = list
      if (!elTableData.value.length && !menuList.value.find(item => item.name === '删除')) {
        menuList.value.push({ name: '删除', color: '#ff0000', click: row => deleteCategory(row), code: 'dbs_category_delete', param: data })
        if (leftSearchListRef.value && menuData) {
          leftSearchListRef.value.changeMenuState(menuData.event, menuData.data, menuData.isShow, menuList.value)
        }
      }
    }
    if(list.length === 0){
      list.push({treeLevel:1,tempData:true, name: '暂无数据', id: 0, leaf: true, parent: false, parentCode: '', parentData: {id: 0, name: ''}, type: 'preset_category', peerClass: ['is-peer-line-1']})
    }
    return list
  } else {
    return []
  }
}
// 查询所有系统分类类型
async function getTreeData(type: string, id?: number, partialParentCode?: string, parentData?: any) {
  if(parentData.parentId === rootCategoryId) {
    clearAddDom()
    elTableData.value = []
  }
  let queryForm = {type} as api.TreeCondition;
  id ? queryForm.id = id : 0
  const api = await proxy.$api();
  const res = await api.api.sysCategoryRest.treeData.request(queryForm);
  saveLoading.value = false;
  if(res && res.success) {
    let list = [] as any[];
    let data = [...elTableData.value]
    res.result.forEach((item: any) => {
      const {parent, type} = item;
      let peerClass = [] as Array<any>
      if (parentData.peerClass) {
        peerClass = peerClass.concat(parentData.peerClass)
      }
      if (res.result.length > 1 && parentData.treeLevel - 1) {
        peerClass.push(`is-peer-line-${parentData.treeLevel - 1}`)
      }
      const obj = {...item.entity, peerClass, parent, type, parentCode:partialParentCode, parentData}
      list.push(obj)
      const index = data.findIndex((row: any) => row.id === obj.id);
      index !== -1 ? data[index] = item : data.push(obj)
    })
    if(parentData.parentId === rootCategoryId) {
      elTableData.value = list
      if (!elTableData.value.length && !menuList.value.find(item => item.name === '删除')) {
        menuList.value.push({ name: '删除', color: '#ff0000', click: row => deleteCategory(row), code: 'dbs_category_delete', param: data })
        if (leftSearchListRef.value && menuData) {
          leftSearchListRef.value.changeMenuState(menuData.event, menuData.data, menuData.isShow, menuList.value)
        }
      }
    }
    orginalData.value = [...data]
    list.forEach(item => {
      item.parent=true;
      item.peerClass =  ['is-peer-line-1'];
    });
    return list
  } else {
    return []
  }
}

function addChild(val:any) {
  isChildEdit.value = true;
  parentCode.value = '';
  currentRow.value = val.row;
  formData.value = {
    parentId: val.row.id,
    parentName: val.row.name,
    categoryName: currentCategory.value.name,
  }
  if(val.row.treeLevel > 2) parentCode.value = val.row.code + '_';
  codeDisabled.value = false;
  dialog.value = {
    title: '机电管控屏专题',
    visible: true,
    type: 'create',
    ico: 'icon-xinzeng-tianjia'
  }
}
// 添加预设结构图
function addChild1(val:any) {
  isChildEdit.value = true;
  isAddAccordion.value = true;
  parentCode.value = '';
  currentRow.value = '';
  formData.value = {
    parentId: val.row.id,
    parentName: val.row.name,
    categoryName: currentCategory.value.name,
  }
  if(val.row.treeLevel > 2) parentCode.value = val.row.code + '_';
  codeDisabled.value = false;
  dialog.value = {
    title: '机电管控屏专题',
    visible: true,
    type: 'association',
    ico: 'icon-xinzeng-tianjia'
  }
}

// 添加分类
function addClass() {
  if(currentCategory.value.name) {
    isChildEdit.value = true;
    formData.value = {
      parentName: currentCategory.value.name,
      categoryName: currentCategory.value.name,
    }
    parentCode.value = currentCategory.value.code;
    dialog.value = {
      title: '新增栏目',
      visible: true,
      type: 'create',
      ico: 'icon-tianjia1'
    }
  } else {
    ElMessage.warning('请先选择栏目！')
  }

}

function updateClass(val: any){
  isChildEdit.value = true;
  parentCode.value = '';
  currentRow.value = val.row;
  codeDisabled.value = !val.row.leaf;
  dialog.value = {
    title: '编辑',// 编辑栏目
    visible: true,
    type: 'edit',
    ico: 'icon-wenbenshuru'
  };

  formData.value = {...val.row,  parentName: val.row.parentData.name, categoryName: currentCategory.value.name,};
  if(val.row.parentCode) {
    parentCode.value = val.row.parentCode + '_';
    formData.value.code = formData.value.code?.replace(parentCode.value, '')
  }
}
// 编辑预设结构tu
function updateClass1(val: any){
  isChildEdit.value = true;
  isAddAccordion.value = false;
  parentCode.value = '';
  currentRow.value = val.row;
  codeDisabled.value = !val.row.leaf;

  dialog.value = {
    title: '编辑',// 编辑预设结构图
    visible: true,
    type: 'association',
    ico: 'icon-wenbenshuru'
  };

  formData.value = {...val.row,  parentName: val.row.parentData.name, categoryName: currentCategory.value.name,};
  if(val.row.parentCode) {
    parentCode.value = val.row.parentCode + '_';
    formData.value.code = formData.value.code?.replace(parentCode.value, '')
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
// 删除分类
function delClass1(val:any){
  currentRow.value = val.row
  ElMessageBox.confirm('确认删除已选中的预设结构图吗?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    customClass: 'warning',
  })
    .then(async () => {
      const api = await proxy.$api();
      const res = await api.api.presetStructureRest.remove.request({id: val.row.id});
      if(res && res.success) {
        ElMessage.success(res.message);
        updateTable('delete');
      } else {
        ElMessage.error(res.message);
      }
    })
    .catch(() => ElMessage.info('已取消删除'));
}
// 设计
function designBtn(val:any){
  let url = import.meta.env.VITE_APP_NGINX + '/suitV-view/#/chart/home/'+val.row.id;
  window.open(url, '_blank');
}
// 更新表格的数据
function updateTable(type?: string) {
  /**
   * （1）添加第一个子节点时，更新当前节点的父节点；添加根节点时, 更新整棵树; 添加其余的子节点时，更新当前节点
   * （2）删除最后一个子节点时，更新当前节点的父节点的父节点; 删除根节点时, 更新整棵树; 删除其余节点时，更新当前节点的父节点
   * （3）编辑时, 节点为根节点时, 更新整棵树; 其余点节点更新当前节点的父节点
   */
  // 判断当前节点是否为根节点
  if(currentRow.value === null || (currentRow.value.treeLevel === 1 && (dialog.value.type === 'edit' || type === 'delete'))) {
    // 更新整棵树
    updateTreeNode(currentRow.value, true)
  } else {
    // 删除
    if(type === 'delete') {
      // 判断是否是顶层节点
      if (currentCategory.value.id === currentRow.value.parentId) {
        // 更新整棵树
        updateTreeNode(currentRow.value, true)
      } else {
        // 如果是最后一条数据
        if (proxy.$refs.treeTable.store.states.treeData.value[currentRow.value.parentId].children.length <= 1) {
          // 更新当前节点的父节点的父节点
          if (currentRow.value.parentData.parentData && currentRow.value.parentData.parentId !== currentCategory.value.id) {
            proxy.$refs.treeTable.store.states.lazyTreeNodeMap.value[currentRow.value.parentData?.id] = []
            updateTreeNode(currentRow.value.parentData.parentData)
          } else {
            updateTreeNode(null, true)
          }
        } else {
          // 更新当前节点的父节点
          updateTreeNode(currentRow.value.parentData, false)
        }
      }
      return;
    }
    // 编辑
    if(dialog.value.type === 'edit'|| dialog.value.type === 'association') {
      updateTreeNode(currentRow.value.parentData)
      return
    }
    // 添加
    if(dialog.value.type === 'create' && !type) {
      // 判断是否是顶层节点
      if (!currentRow.value) {
        // 更新整棵树
        updateTreeNode(null, true)
      } else {
        // 如果是最后一条数据
        if (!proxy.$refs.treeTable.store.states.treeData.value[currentRow.value.id]) {
          updateTreeNode(currentRow.value.parentData, currentRow.value.parentData.id === currentCategory.value.id)
        }
        // 不是否是最后一个
        else if (!currentRow.value.leaf) {
          // 更新当前节点
          updateTreeNode(currentRow.value, false)
        }
        else {
          // 更新当前节点的父节点
          updateTreeNode(currentRow.value.parentData, false)
        }
      }
    }
  }
}

// 更新树节点
function updateTreeNode(data: any, isRoot?: boolean) {
  if(isRoot) {
    // 更新整棵树
    proxy.$refs.treeTable.store.states.lazyTreeNodeMap.value = {}
    elTableData.value = []
    const {type, id, entity} = currentCategory.value
    getTreeData(type, id, entity.code, entity)
  } else {
    // proxy.$refs.treeTable.store.states.treeData.value[data.id].loaded = false;
    // proxy.$refs.treeTable.store.loadOrToggle(data);
     proxy.$refs.treeTable.store.states.lazyTreeNodeMap.value = {}
    elTableData.value = []
    const {type, id, entity} = currentCategory.value
    getTreeData(type, id, entity.code, entity)
  }
}

function foldMenu(event: any, data: any){
  console.log('data', data)
  categoryNodeData.value = data
  // nodeContextmenu(event, data, node);
  showRightMenu.value = !showRightMenu.value;
  // let clientY = null as any;
  // let doc = {} as any;
  // doc = document;
  // if (doc.getElementById('app').clientHeight - event.clientY < 400) {
  //   clientY = event.clientY - 400;
  // } else {
  //   clientY = event.clientY;
  // }
  // doc.getElementsByClassName('myContextMenu')[0].style.top = clientY + 'px';
  // doc.getElementsByClassName('myContextMenu')[0].style.left = event.clientX +15+ 'px';
  const clientHeight = document.body.clientHeight || 0
  let { clientX, clientY } = event
  if (clientY + 96 >= clientHeight) {
    clientY = clientY - 96
  }
  const dom = document.getElementsByClassName('myContextMenu')[0] as any
  dom.style.top = clientY + 'px';
  dom.style.left = clientX + 'px';
}

/** 列表关键字搜索
 * @function searchFun
 */
function searchFun() {
  let filterNodes = treeTableSearch.value.filter(orginalData.value, params.value.searchKey?params.value.searchKey:'')
  // 向上找父节点
  const parentNodes = treeTableSearch.value.findParentNodes(orginalData.value, filterNodes)
  // 向下找孩子节点
  const childrenNodes = treeTableSearch.value.findChildrenNodes(orginalData.value, filterNodes)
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
  elTableData.value = transformTozTreeFormat(searchData)
}

// 重置
function resetSearch() {
  params.value.searchKey = '';
  searchFun();
}


//生命周期
onMounted(() => {
  getCategoryData()
})
// Expose(defineExpose)

const getTableChildren = async (data: any) => {
  const parentCode = data.treeLevel >= 2 ? data.code : '';
  const tempArray = await getTreeData("sys_category", data.id, parentCode, data)
  data.children = tempArray
}

const clearAddDom = () => {
  if (tableRef.value) {
    clickIds.value.clear()
    const domList = tableRef.value.querySelectorAll('.children-content')
    for (const item of domList) {
      item.remove()
    }
  }
}

const changeUnfoldState = async (event: any, data: any, isUnfold: boolean) => {
  if (isLoading) {
    return
  }
  isLoading = true
  const parentDom = event.target.closest('.body-row')
  const indexStr = parentDom.getAttribute('data')
  // 显示....
  if (isUnfold) {
    const length = indexStr.split('-').length
    if (length === 1) {
      clickIds.value.add(indexStr)
    }
    await getTableChildren(data)
    if (parentDom && indexStr && data.children?.length) {
      // 改变当前元素
      document.getElementById(`${indexStr}-svg1`)?.setAttribute('class', 'hidden')
      document.getElementById(`${indexStr}-svg2`)?.setAttribute('class', '')
      if (document.getElementById(`${indexStr}-svg1`)) {
        (document.getElementById(`${indexStr}-svg1`) as any).onclick = null
      }
      if (document.getElementById(`${indexStr}-svg2`)) {
        (document.getElementById(`${indexStr}-svg2`) as any).onclick = event1 => changeUnfoldState(event1, data, false)
      }
      // 添加元素...
      const dom = document.createElement('div')
      dom.className = 'children-content'
      parentDom.append(dom)
      for (const index in data.children) {
        const item = data.children[index]
        const iconDomStr = !item.leaf ? `
          <svg id="${indexStr}-${index}-svg1" t="1732598816938" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4268" width="22" height="22"><path d="M828.02 196.518C743.477 112.384 631.108 66.05 511.546 66.05c-119.558 0-231.954 46.333-316.5 130.467-84.578 84.162-131.17 196.112-131.17 315.195 0 119.112 46.592 231.028 131.135 315.189 84.548 84.133 196.946 130.467 316.507 130.467 119.56 0 231.96-46.334 316.474-130.467 84.611-84.19 131.198-196.14 131.169-315.222 0.03-119.086-46.529-231-131.141-315.162z m-92.63 347.167H543.525v191.863c0 17.683-14.326 31.975-31.98 31.975-17.646 0-31.973-14.292-31.973-31.975V543.685H287.711c-17.648 0-31.972-14.324-31.972-31.972 0-17.653 14.324-31.98 31.972-31.98h191.863v-191.86c0-17.649 14.326-31.975 31.973-31.975 17.654 0 31.98 14.326 31.98 31.974v191.861h191.862c17.682 0 31.973 14.327 31.973 31.98 0 17.648-14.291 31.972-31.973 31.972z m0 0" fill="#7f7f7f" p-id="4269"></path></svg>
          <svg id="${indexStr}-${index}-svg2" class="hidden" t="1732598843035" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5392" width="22" height="22"><path d="M511.3 63.9c-247.2 0-447.6 200.4-447.6 447.6s200.4 447.6 447.6 447.6 447.6-200.4 447.6-447.6S758.5 63.9 511.3 63.9z m244.2 488.3H267.2c-22.5 0-40.7-18.2-40.7-40.7s18.2-40.7 40.7-40.7h488.3c22.5 0 40.7 18.2 40.7 40.7s-18.2 40.7-40.7 40.7z" fill="#7f7f7f" p-id="5393"></path></svg>
        ` : ''
        const deleteBtnDom = item.leaf ? `
          <div id="${indexStr}-${index}-delete" class="btn danger">删除</div>
        ` : ''
        const tempDom = document.createElement('div')
        tempDom.className = 'body-row'
        tempDom.setAttribute('data', `${indexStr}-${index}`)
        tempDom.innerHTML = `
           <div class="row-content">
              <div class="row-content-item" style="width: 486px; padding-left: ${(length + 1) * 18}px;">
                <div class="svg-icon">${iconDomStr}</div>
                <div>${item.name || ''}</div>
              </div>
              <div class="row-content-item" style="width: 205px;">${item.code || ''}</div>
              <div class="row-content-item" style="flex: 1; min-width: 100px;">${item.description || ''}</div>
              <div class="row-content-item" style="width: 205px;">
                <div id="${indexStr}-${index}-add" class="btn primary">新增</div>
                <div id="${indexStr}-${index}-update" class="btn primary">编辑</div>
                ${deleteBtnDom}
              </div>
           </div>
        `
        dom.append(tempDom)
        // 不是最后一级
        if (iconDomStr && document.getElementById(`${indexStr}-${index}-svg1`)) {
          (document.getElementById(`${indexStr}-${index}-svg1`) as any).onclick = event1 => changeUnfoldState(event1, item, true)
        }
        // 绑定按钮事件
        if (document.getElementById(`${indexStr}-${index}-add`)) {
          (document.getElementById(`${indexStr}-${index}-add`) as any).onclick = () => addChild({ row: item })
        }
        if (document.getElementById(`${indexStr}-${index}-update`)) {
          (document.getElementById(`${indexStr}-${index}-update`) as any).onclick = () => updateClass({ row: item })
        }
        if (item.leaf && document.getElementById(`${indexStr}-${index}-delete`)) {
          (document.getElementById(`${indexStr}-${index}-delete`) as any).onclick = () => delClass({ row: item })
        }
      }
      parentDom.append(dom)
    }
  }
  // 收起
  else {
    if (parentDom) {
      // 改变当前元素
      document.getElementById(`${indexStr}-svg1`)?.setAttribute('class', '')
      document.getElementById(`${indexStr}-svg2`)?.setAttribute('class', 'hidden')
      if (document.getElementById(`${indexStr}-svg1`)) {
        (document.getElementById(`${indexStr}-svg1`) as any).onclick = event1 => changeUnfoldState(event1, data, true)
      }
      if (document.getElementById(`${indexStr}-svg2`)) {
        (document.getElementById(`${indexStr}-svg2`) as any).onclick = null
      }
      // 删除子级dom
      parentDom.querySelector('.children-content')?.remove()
    }
  }
  isLoading = false
}

const getMenuList = (event: any, data: any, isShow: boolean) => {
  if (!isShow) {
    return
  }
  menuList.value = [
    { name: '修改', click: editCategory, code: 'dbs_category_update', param: data }
  ]
  menuData = { event, data, isShow }
}
</script>

<style scoped lang="scss">
.app-container1 {
  margin-left: 20px;
  height: 100% !important;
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

    :deep(.table) {
      margin-top: 8px;
    }
  }

  .content-container{
    :deep(.input) {
      margin-bottom: 12px;
    }
    // 添加
    .add {
      width: 99%;
      height: 32px;
      background: var(--el-color-primary);
      margin: 0 0 20px 0;
      color: var(--el-text-color-base);
    }

    .tree {
      border-radius: 0px 0px 0px 0px;

      :deep(.el-tree-node__content) {
        &:hover {
          .nodeMenu {
            display: inline-block;
          }
        }
      }
    }

    .nodeMenu{
      display: none;
      position: absolute;
      right: 14px;
      transform : rotate(0.25turn);
      opacity: 0.5;
    }

    .category-info{
      font-size: 14px;
      background-color: var(--el-bg-color-list);
      margin-top: 10px;
      padding:15px 20px 20px 15px;
      border-radius: 4px;
      .property-info{
        height: 35px;
        display: flex;
        justify-content: start;
      }
    }
    :deep(.searchBarWrapper) {
      margin-top: 20px;
      >div:last-child button{
        margin: 0;
      }
    }
  }

}
:deep(.el-tree) {
  position: relative;
  height: calc(100% - 84px);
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
  .search-input {
    padding: 0 12px 0 16px;
    border: 1px solid #D9D9D9;
    border-radius: 2px;
    width: 200px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    height: 100%;
    input {
      background: none;
      outline: none;
      border: none;
      width: calc(100% - 14px);
      &::placeholder {
        font-size: 12px;
      }
    }
    svg {
      flex-shrink: 0;
      cursor: pointer;
    }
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
:deep(.table-content) {
  border: 1px solid #D9D9D9;
  width: calc(100% - 48px);
  height: calc(100% - 173px);
  margin: auto;
  overflow: auto;
  &::-webkit-scrollbar {
    display: none;
  }
  .table-header {
    line-height: 44px;
    font-size: 12px;
    font-weight: bold;
    color: #8C8C8C;
    display: flex;
    text-align: center;
    .header-item {
      background: #e9e9e9;
      border-right: 1px solid #D9D9D9;
      border-bottom: 1px solid #D9D9D9;
      flex-shrink: 0;
    }
  }
  .hidden {
    display: none;
  }
  .primary {
    color: #4F7AFF;
  }
  .danger {
    color: #FF0000;
  }
  .level-1 .row-content-item {
    background: #fafafa;
  }
  .table-body {
    .body-row {
      .row-content {
        display: flex;
        .row-content-item {
          display: flex;
          justify-content: center;
          align-items: center;
          border-right: 1px solid #D9D9D9;
          border-bottom: 1px solid #D9D9D9;
          min-height: 47px;
          font-size: 12px;
          font-weight: 350;
          line-height: 12px;
          color: #262626;
          flex-shrink: 0;
          &:nth-of-type(1) {
            padding-left: 18px;
            justify-content: flex-start;
          }
          .svg-icon {
            display: flex;
            align-items: center;
            width: 20px;
            & + div {
              margin-left: 20px;
            }
          }
          svg {
            cursor: pointer;
          }
          .btn {
            margin-left: 22px;
            cursor: pointer;
            &:nth-of-type(1) {
              margin-left: 0;
            }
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
.tempDataClass{
  color: #FF0000;
  font-size: 16px;
}
</style>
