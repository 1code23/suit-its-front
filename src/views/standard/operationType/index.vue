<!--运营资源分类-->
<template>
  <div class="app-container">
    <HeaderCard title="运营资源分类" />

    <Explain v-model:modelVisible="isVisible" :desc="pageDesc" style="margin-top: 20px;" />

    <CardContent :style="{height: `calc(100% - ${isVisible ? '243' : '103'}px)`}" style="margin: 24px 0 29px;">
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
          placeholder="运营资源大类"
          btn-text="新增大类"
          title="运营资源大类"
        />
      </template>
      <template #right>
        <DescContent title="运营资源大类信息" :name="currentCategory.name" :desc="currentCategory?.entity?.description" />

        <div class="search-content">
          <div class="search-input">
            <input v-model="params.searchKey" type="text" placeholder="请输入关键字" />
            <svg @click="searchFun" t="1732514094631" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4257" width="14" height="14"><path d="M757.372928 734.871552l260.227072 218.35776a0.512 0.512 0 0 1 0.063488 0.720896l-38.887424 46.343168a0.512 0.512 0 0 1-0.720896 0.063488L713.900032 778.704896c-75.71456 66.17088-174.798848 106.26048-283.246592 106.26048C192.809984 884.9664 0 692.13184 0 454.259712 0 216.38656 192.809984 23.552 430.65344 23.552s430.65344 192.83456 430.65344 430.706688c0 107.191296-39.15264 205.236224-103.933952 280.612864z m-326.719488 88.56576c203.866112 0 369.13152-165.286912 369.13152-369.178624 0-203.890688-165.265408-369.1776-369.13152-369.1776-203.866112 0-369.13152 165.286912-369.13152 369.1776 0 203.891712 165.265408 369.1776 369.13152 369.1776z" fill="#D9D9D9" p-id="4258"></path></svg>
          </div>

          <div class="btn-group">
            <div @click="addClass" class="btn">新增分类</div>
          </div>
        </div>

<!--        <div ref="tableRef" class="table-content">-->
<!--          <div class="table-header">-->
<!--            <div class="header-item" style="width: 486px;">名称</div>-->
<!--            <div class="header-item" style="width: 205px;">编码</div>-->
<!--            <div class="header-item" style="flex: 1; min-width: 100px;">描述</div>-->
<!--            <div class="header-item" style="width: 205px;">操作</div>-->
<!--          </div>-->

<!--          <div class="table-body">-->
<!--            <div v-for="(item, index) in elTableData" :key="index" class="body-row" :data="index">-->
<!--              <div class="row-content level-1">-->
<!--                <div class="row-content-item" style="width: 486px;">-->
<!--                  <div class="svg-icon">-->
<!--                    <svg @click.stop="!clickIds.has(String(index)) && changeUnfoldState($event, item, true)" :class="[item.leaf ? 'hidden' : '']" :id="`${index}-svg1`" t="1732598816938" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4268" width="22" height="22"><path d="M828.02 196.518C743.477 112.384 631.108 66.05 511.546 66.05c-119.558 0-231.954 46.333-316.5 130.467-84.578 84.162-131.17 196.112-131.17 315.195 0 119.112 46.592 231.028 131.135 315.189 84.548 84.133 196.946 130.467 316.507 130.467 119.56 0 231.96-46.334 316.474-130.467 84.611-84.19 131.198-196.14 131.169-315.222 0.03-119.086-46.529-231-131.141-315.162z m-92.63 347.167H543.525v191.863c0 17.683-14.326 31.975-31.98 31.975-17.646 0-31.973-14.292-31.973-31.975V543.685H287.711c-17.648 0-31.972-14.324-31.972-31.972 0-17.653 14.324-31.98 31.972-31.98h191.863v-191.86c0-17.649 14.326-31.975 31.973-31.975 17.654 0 31.98 14.326 31.98 31.974v191.861h191.862c17.682 0 31.973 14.327 31.973 31.98 0 17.648-14.291 31.972-31.973 31.972z m0 0" fill="#7f7f7f" p-id="4269"></path></svg>-->
<!--                    <svg :id="`${index}-svg2`" class="hidden" t="1732598843035" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5392" width="22" height="22"><path d="M511.3 63.9c-247.2 0-447.6 200.4-447.6 447.6s200.4 447.6 447.6 447.6 447.6-200.4 447.6-447.6S758.5 63.9 511.3 63.9z m244.2 488.3H267.2c-22.5 0-40.7-18.2-40.7-40.7s18.2-40.7 40.7-40.7h488.3c22.5 0 40.7 18.2 40.7 40.7s-18.2 40.7-40.7 40.7z" fill="#7f7f7f" p-id="5393"></path></svg>-->
<!--                  </div>-->
<!--                  <div>{{ item.name }}</div>-->
<!--                </div>-->
<!--                <div class="row-content-item" style="width: 205px;">{{ item.code }}</div>-->
<!--                <div class="row-content-item" style="flex: 1; min-width: 100px;">{{ item.description }}</div>-->
<!--                <div class="row-content-item" style="width: 205px;">-->
<!--                  <div @click="addChild({ row: item })" class="btn primary">新增</div>-->
<!--                  <div @click="updateClass({ row: item })" class="btn primary">编辑</div>-->
<!--                  <div v-if="item.leaf" @click="delClass({ row: item })" class="btn danger">删除</div>-->
<!--                </div>-->
<!--              </div>-->
<!--            </div>-->
<!--          </div>-->
<!--        </div>-->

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
                <div :class="[scope.row.treeLevel > 3 ? 'is-parent-line' : '']"></div>
                <div :class="[!scope.row.leaf ? 'is-child-line' : '']"></div>
                <div v-for="(item, index) in scope.row.peerClass || []" :key="index" :class="[item]"></div>
                <span>{{ scope.row.name }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="code" label="编码"/>
            <el-table-column prop="description" label="描述"/>
            <el-table-column label="操作" width="206px">
              <template #default="scope">
                <div class="btn-content" style="width: 206px;">
                  <div @click="addChild(scope)" class="btn primary">添加</div>
                  <div @click="updateClass(scope)" class="btn primary">编辑</div>
                  <div v-if="scope.row.leaf" @click="delClass(scope, true)" class="btn danger">删除</div>
                </div>
              </template>
            </el-table-column>
          </el-table>
      </template>
    </CardContent>

<!--    &lt;!&ndash;  标题  &ndash;&gt;-->
<!--    <MyCard title="运营资源分类" class="title-container"></MyCard>-->
<!--    &lt;!&ndash; 页面功能说明 &ndash;&gt;-->
<!--    <PageFuncDes :pageKey="'assetType'" v-model:isVisible="isVisible" :content="pageDesc"></PageFuncDes>-->
<!--    &lt;!&ndash;  分类树及分类信息  &ndash;&gt;-->
<!--    <Layout class="content-container" :isShowExpand="true" :asidePadding="'10px'" :style="layoutStyle"-->
<!--            :mainTitle="'资产资源大类信息'">-->
<!--      <template v-slot:aside>-->
<!--        &lt;!&ndash; 资产资源大类树 &ndash;&gt;-->

<!--        <Select @onQuery="queryTreeByName" class="select" :isShowDivider="false">-->
<!--          <template v-slot:content>-->
<!--            <el-button class="add" @click="add">添加</el-button>-->
<!--            <Tree class="tree" :data="categoryData" @nodeClick="getChildCategoryData" ref="typeTree">-->
<!--              <template v-slot:detail="slotProps">-->
<!--                <div class="nodeMenu"  @click="foldMenu($event, slotProps.data)"><el-icon><MoreFilled/></el-icon></div>-->
<!--              </template>-->
<!--            </Tree>-->
<!--          </template>-->
<!--        </Select>-->
<!--      </template>-->
<!--      <template v-slot:main>-->
<!--        &lt;!&ndash; 运营资源大类信息及其子类 &ndash;&gt;-->
<!--        <div class="category-info">-->
<!--          <div class="property-info">-->
<!--            <div>大类名称：</div>-->
<!--            <div>{{currentCategory.name}}</div>-->
<!--          </div>-->
<!--          <div class="property-info">-->
<!--            <div>大类描述：</div>-->
<!--            <div>{{ currentCategory?.entity?.description || '' }}</div>-->
<!--          </div>-->
<!--        </div>-->
<!--        <search-bar v-model="params" :list="searchConfig" @search="searchFun" @reset="resetSearch">-->
<!--          <template #right>-->
<!--            <div>-->
<!--              <el-button type="primary" class="add" @click="addClass">-->
<!--                添加-->
<!--              </el-button>-->
<!--            </div>-->
<!--          </template>-->
<!--        </search-bar>-->
<!--        <el-table-->
<!--          lazy-->
<!--          border-->
<!--          highlight-current-row-->
<!--          :row-class-name="tableRowClass"-->
<!--          @expand-change="expandChange"-->
<!--          :rowKey="'id'"-->
<!--          :data="elTableData"-->
<!--          ref="treeTable"-->
<!--          :loading="saveLoading"-->
<!--          class="treeTable"-->
<!--          :tooltip-effect="'light'"-->
<!--          :tree-props="{ children: 'children', hasChildren: 'parent' }"-->
<!--          :load="treeData"-->
<!--        >-->
<!--          <el-table-column prop="name" label="名称">-->
<!--            <template #default="scope">-->
<!--              <div>-->
<!--                <img v-show="scope.row.treeLevel === 1" src="@/assets/img/rootnode.png" alt="" style='margin-right: 10px; object-fit: cover; height: 16px;'>-->
<!--                <span>{{ scope.row.name }}</span>-->
<!--              </div>-->
<!--            </template>-->
<!--          </el-table-column>-->
<!--          <el-table-column prop="code" label="编码"></el-table-column>-->
<!--          <el-table-column prop="description" label="描述"></el-table-column>-->
<!--          <el-table-column fixed="right" label="操作" width="210" align="center">-->
<!--            <template #default="scope">-->
<!--              <div class="cell el-tooltip">-->
<!--                <el-tooltip-->
<!--                  effect="light"-->
<!--                  :content="item.label"-->
<!--                  placement="top"-->
<!--                  v-for="(item, index) in operateList"-->
<!--                  :key="index"-->
<!--                >-->
<!--                  <div class="actionIcon">-->
<!--                    <i v-if="item.filter(scope)" class="iconfont oper-icon" :class="item.class" @click="item.click(scope);"></i>-->
<!--                  </div>-->
<!--                </el-tooltip>-->
<!--              </div>-->
<!--            </template>-->
<!--          </el-table-column>-->
<!--        </el-table>-->
<!--      </template>-->
<!--    </Layout>-->

    <!-- 右键菜单 -->
<!--    <MyContextMenu ref="myContextMenu" v-model:show="showRightMenu" :menuList="menuList"></MyContextMenu>-->

    <!-- 添加类别弹框 -->
    <el-dialog v-model="dialog.visible" :close-on-click-modal="false" draggable>
      <template #header v-if="dialog.ico">
        <div class="my-header">
          <i class="icon iconfont" :class="dialog.ico"></i>
          <h4>{{ dialog.title }}</h4>
        </div>
      </template>
      <s-form
        :list="isChildEdit ? childFormList : formList "
        v-model="formData"
        :formRef="formRef"
        label-width="100px"
        label-position="top"
        requireAsteriskPosition="right"
      />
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
import HeaderCard from '../../system/components/HeaderCard.vue'
import Explain from '../../system/components/Explain.vue'
import CardContent from '../../system/components/CardContent.vue'
import LeftSearchList from '../../system/components/LeftSearchList.vue'
import DescContent from '../../system/components/DescContent.vue'

const {proxy}: any = getCurrentInstance()

// Props

// Emits

// 响应式变量定义
let recordCategoryData = [] as Array<any>
const tableRef = ref<any>(null);
let isLoading = false
const clickIds = ref<Set<any>>(new Set())
const searchValue = ref<string>('');
const rootCategoryCode = 'resource_category'
const rootCategoryId = app.rootSysCategoryMap.get('resource_category')?.id
let isVisible = ref<boolean>(true)
let pageDesc = ref<string>('这是运营资源分类页面')
let queryTree = ref<string>('');
let categoryData = ref<any[]>([]);
let treeParams = ref<api.TreeCondition>({
  id: app.rootSysCategoryMap.get('device_category')?.id,
  type: 'device_category'
});
let params = ref<any>({
  searchKey: ''
});
let formList = ref<FormConfig>([
  {
    tag: 'el-input',
    prop: 'name',
    label: '大类名称',
    span: 11.5,
    placeholder: '请输入大类名称',
    maxlength: '255',
    rules: [{required: true, message: '大类名称不能为空'}]
  }, {
    tag: 'el-input',
    prop: 'code',
    label: '大类编码',
    span: 11.5,
    placeholder: '请输入大类编码',
    maxlength: '255',
    rules: [{required: true, message: '大类编码不能为空'}]
  },
  {
    tag: 'el-input',
    prop: 'description',
    label: '大类描述',
    span: 24,
    type:'textarea',
    placeholder: '请输入大类描述',
    maxlength: '255',
    rules: [{required: false, message: '大类描述不能为空'}]
  }
] as FormConfig)
let childFormList = ref<FormConfig>([
  {
    tag: 'el-input',
    prop: 'categoryName',
    label: '资产资源大类',
    span: 11.5,
    placeholder: '请输入资产资源大类',
    maxlength: '255',
    disabled: true,
    rules: [{required: true, message: '资产资源大类不能为空'}]
  },
  {
    tag: 'el-input',
    prop: 'parentName',
    label: '父分类',
    span: 11.5,
    placeholder: '请输入父分类名称',
    maxlength: '255',
    disabled: true,
    rules: [{required: true, message: '父分类名称不能为空'}]
  },
  {
    tag: 'el-input',
    prop: 'name',
    label: '分类名称',
    span: 11.5,
    placeholder: '请输入分类名称',
    maxlength: '255',
    rules: [{required: true, message: '分类名称不能为空'}]
  },
  {
    tag: 'el-input',
    prop: 'code',
    label: '编码',
    span: 11.5,
    placeholder: '请输入编码',
    maxlength: '255',
    rules: [{required: true, message: '编码不能为空'}]
  },
  {
    tag: 'el-input',
    prop: 'description',
    label: '描述',
    span: 24,
    type: 'textarea',
    placeholder: '请输入描述',
    maxlength: '255',
    rules: [{required: false, message: '描述不能为空'}]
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
let isShowTable = ref<boolean>(true)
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
function save(){
  formData.value.name = formData.value.name?.replace(/\s+/g, '') // 去掉名称中的空格
  formData.value.code = formData.value.code?.replace(/\s+/g, '') // 去掉编码中的空格
  formRef.value.validate?.(async (valid:any) => {
    if (valid) {
      saveLoading.value = true;
      const api = await proxy.$api();
      // const params = isChildEdit.value ? formData.value : {...formData.value, parentId: rootCategoryId}
      const params = {parentId: currentCategory.value.id || rootCategoryId, ...formData.value}
      if (!isChildEdit.value) {
        params.parentId = rootCategoryId
      }
      const res = await api.api.sysCategoryRest.save.request(params)
      saveLoading.value = false;
      if (res && res.success) {
        ElMessage.success(res.message);
        dialog.value.visible = false;
        // isChildEdit.value? updateTable() :getCategoryData();
        isChildEdit.value? getChildCategoryData(currentCategory.value) :getCategoryData();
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
  console.log(data)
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
  clearAddDom()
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

async function getRootTreeData(type: string, id: number) {
  treeParams.value = {type, id}
  const api = await proxy.$api();
  const res = await api.api.sysCategoryRest.treeData.request(treeParams.value);
  if (res && res.success) {
    return res.result
  } else {
    ElMessage.error(res.message);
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
        peerClass.push(`is-peer-line-${parentData.treeLevel - 2}`)
      }
      const obj = {...item.entity, parent, type, parentCode:partialParentCode, parentData}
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
  if(val.row.treeLevel > 1) parentCode.value = val.row.code + '_';
  codeDisabled.value = false;
  dialog.value = {
    title: '添加分类',
    visible: true,
    type: 'create',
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
      title: '添加分类',
      visible: true,
      type: 'create',
      ico: 'icon-tianjia1'
    }
  } else {
    // ElMessage.warning('请先选择资产资源大类！')
    ElMessage.warning('请先选择运营资源大类！')
  }

}

function updateClass(val: any){
  isChildEdit.value = true;
  parentCode.value = '';
  currentRow.value = val.row;
  codeDisabled.value = !val.row.leaf;
  dialog.value = {
    title: '修改分类',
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
    if(dialog.value.type === 'edit') {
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
    proxy.$refs.treeTable.store.states.treeData.value[data.id].loaded = false;
    proxy.$refs.treeTable.store.loadOrToggle(data);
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
</style>
