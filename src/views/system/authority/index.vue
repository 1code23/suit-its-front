<template>
  <div class="app-container">
    <MyCard title="权限">
      <search-bar v-model="params" :list="searchConfig" @search="searchFun" @reset="resetSearch">
        <template #right>
          <div>
            <el-button type="primary" class="add" @click="addAuthFun">
              添加
            </el-button>
          </div>
        </template>
      </search-bar>
      <table-list  highlight-current-row @expand-change="expandChange" :row-class-name="tableRowClass"  :columns="columns" :data="data" :rowKey="'id'" :loading="loading" class="treeTable" :tooltip-effect="'light'"></table-list>
    </MyCard>
    <!-- 表单弹窗 -->
    <el-dialog :title="dialog.title" v-model="dialog.visible" :close-on-click-modal="false" draggable class="el-dialog_two">
      <template #header v-if="dialog.ico">
        <div class="my-header">
          <i class="icon iconfont" :class="dialog.ico"></i>
          <h4>{{ dialog.title }}</h4>
        </div>
      </template>
      <el-form 
        :inline="true"
        ref="dataFormRef"
        :model="form.data"
        :rules="form.rules"
        label-width="100px"
        label-position="top"
        requireAsteriskPosition="right"
      >
        <el-form-item label="权限名称" prop="name">
          <el-input v-model="form.data.name" placeholder="请输入权限名称" maxlength="30"/>
        </el-form-item>
        <el-form-item label="权限编码" prop="code">
          <el-input v-model="form.data.code" placeholder="请输入权限编码" maxlength="30"/>
        </el-form-item>
        <el-form-item label="权限范围" prop="scope">
          <el-select v-model="form.data.scope" class="m-2">
            <el-option
              v-for="item in scopeList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
        </el-select>
        </el-form-item>

        <el-form-item label="权限类型" class="auth_type">
          <el-radio-group
            v-model="form.data.type"
          >
            <el-radio v-for="(type, index) in privilegeTypeList" :key="index" :label="type.value">{{ type.label }}</el-radio>
            <!-- <el-radio label="extlink">外链</el-radio> -->
          </el-radio-group>
        </el-form-item>

        <!-- 路由路径(浏览器地址栏显示) -->
        <el-form-item
          v-if="form.data.type == 'extlink'"
          label="外链地址"
          prop="path"
        >
          <el-input v-model="form.data.url" placeholder="请输入外链完整路径" />
        </el-form-item>

        <el-form-item v-if="form.data.type != 'button' && form.data.type != 'extlink'" label="路由路径" prop="path">
          <el-input
            v-if="form.data.type == 'catalog'"
            v-model="form.data.route"
            placeholder="/system  (注意:目录以/开头)"
            maxlength="70"
          />
          <el-input v-else v-model="form.data.route" placeholder="user" />
        </el-form-item>

        <!-- 组件页面完整路径 -->
        <el-form-item
          v-if="form.data.type == 'menu'"
          label="组件路径"
          prop="url"
        >
          <el-input
            v-model="form.data.url"
            placeholder="system/user/index"
            style="width: 95%"
          >
            <template v-if="form.data.parentId != 0" #prepend
            >src/views/</template
            >
            <template v-if="form.data.parentId != 0" #append>.vue</template>
          </el-input>
        </el-form-item>

        <el-form-item label="图标" prop="icon" v-if="form.data.type != 'button'">
          <el-popover
            ref="popoverRef"
            placement="bottom-start"
            :width="570"
            trigger="click"
            popper-class="authority_popover"
          >
            <template #reference>
              <el-input
                v-model="form.data.icon"
                placeholder="点击选择图标"
                readonly
                @click="iconSelectVisible = true"
              >
                <template #prefix>
                  <svg-icon :icon-class="form.data.icon" style="margin: auto" />
                </template>
              </el-input>
            </template>

            <IconSelect @selected="selected" />
          </el-popover>
        </el-form-item>

        <el-form-item label="重定向路由" v-if="form.data.type == 'catalog' ">
          <el-input
            v-model="form.data.routeParam"
            placeholder="重定向路由"
            maxlength="50"
          />
        </el-form-item>

        <el-form-item label="显示状态" v-if="form.data.type != 'button'">
          <el-radio-group v-model="form.data.display">
            <el-radio :label="true">显示</el-radio>
            <el-radio :label="false">隐藏</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="启用状态">
          <el-radio-group v-model="form.data.status">
            <el-radio :label="true">启用</el-radio>
            <el-radio :label="false">停用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer dialog-footer_center">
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
import {getCurrentInstance, onMounted, reactive, toRefs, ref, h} from "vue";
import {TableColumnsCtx} from "@suit/components-front/packages/Table/src/types";
import {AuthPageResult, FormConfig, SysPrivilege} from "@/types";
import useStore from '@/store';
import {ElMessage, ElMessageBox, FormInstance} from "element-plus/es";
import { setArrangeOrder, transformTozTreeFormat, deepCloneArray, expandChange, tableRowClass } from '@/utils';
import TreeTableSearch from '@/utils/treeTableSearch';
import rootNode from '@/assets/img/rootnode.png'
const { proxy }: any = getCurrentInstance();
const { app } = useStore();
const state = reactive({
  // 遮罩层
  loading: true,
  iconSelectVisible:false,
  scopeList: app.dictMap['privilege_scope'].map((i: any) => ({ label: i.name, value: i.code})),
  privilegeTypeList: app.dictMap['privilege_type'].map((i: any) => ({ label: i.name, value: i.code})),
  columns: [
    {
      prop: 'name',
      label: '名称',
      render(scope: any) {
        if(scope.row.treeLevel === 1) {
          return h('div', {}, [
          h('img', {
            style:'margin-right: 10px; object-fit: cover; height: 16px;',
            src: rootNode } ),
          h('span', {}, scope.row.name)
        ])
        } else {
          return h('div', {}, [
          h('span', {}, scope.row.name)
          ])
        }
      }
    },
    {
      prop: 'code',
      label: '编码',
    },
    {
      prop: 'scope',
      label: '编码',
      filter: (row:string) => {
        if (row === 'system') {
          return '系统权限'
        } else {
          return '项目权限'
        } 
      }
    },
    {
      prop: 'type',
      label: '类型',
      filter: (row:string) => {
        if (row === 'menu') {
          return '菜单'
        } else if (row === 'catalog') {
          return '目录'
        } else if (row === 'extlink') {
          return '外链'
        } else if (row === 'button') {
          return '按钮'
        }
        return row
      }
    },
    {
      isOperate: true,
      label: '操作',
      fixed: 'right',
      width: 290,
      list: [
        {
          class: 'icon-xinzeng-tianjia',
          label: '新增',
          click(scope:any) {
            addChild(scope)
          },
        },
        {
          class: 'icon-wenbenshuru',
          label: '编辑',
          click(scope:any) {
            updateAuth(scope)
          },
        },
        {
          class: 'icon-shanchu1',
          label: '删除',
          filter(scope:any) {
            return scope.row.leaf;
          },
          click(scope:any) {
            delAuth(scope)
          },
        },
        {
          class: 'icon-shangyi',
          label: '上移',
          filter(scope: any) {
            return scope.row.numberChildren !== 1
          },
          click(scope: any) {
            updateToUp(scope)
          }
        },
        {
          class: 'icon-xiayi',
          label: '下移',
          filter(scope: any) {
            return scope.row.numberChildren !== scope.row.totalChildren
          },
          click(scope: any) {
            updateToDown(scope)
          }
        },
        {
          class: 'icon-shengji1',
          label: '升级',
          filter(scope: any) {
            return scope.row.parentId
          },
          click(scope: any) {
            updateToUpLevel(scope)
          }
        },
        {
          class: 'icon-jiangji1',
          label: '降级',
          filter(scope: any) {
            return scope.row.totalChildren > 1 && scope.row.numberChildren > 1
          },
          click(scope: any) {
            updateToDownLevel(scope)
          }
        }
      ]
    },
  ] as TableColumnsCtx,
  data: [] as AuthPageResult,
  orginalData: [] as AuthPageResult,
  // 弹窗
  dialog: {
    title: '',
    visible: false,
    type: 'create',
    ico: ''
  },
  // 表单
  form: {
    rules: {
      name:{ required: true, message: '权限名称不能为空', trigger: 'blur' },
      scope:{ required: true, message: '请选择权限范围'},
      code:{ required: true, message: '权限编码不能为空', trigger: 'blur' },
    },
    data: {
      code: '',
      definition: '',
      description: '',
      display: true,
      icon: '',
      id: undefined,
      name: '',
      pageCache: true,
      parentId: undefined,
      route: '',
      routeParam: '',
      scope: '',
      status: true,
      type: 'menu',
      url: ''
    } as SysPrivilege,
    isEdit: true
  },
  dataFormRef: {
  } as FormInstance,
  params: {
    searchKey: ''
  },
  searchConfig: [
    {
      tag: 'el-input',
      prop: 'searchKey',
      placeholder: '请输入关键字',
      maxlength: '255',
      clearable: true
    }
  ] as FormConfig,
  treeTableSearch: new TreeTableSearch({
    color: 'red',
    filterAttrs: ['name', 'code']
  })
});

const {
  loading,
  iconSelectVisible,
  columns,
  data,
  form,
  dialog,
  dataFormRef,
  scopeList,
  privilegeTypeList,
  params,
  searchConfig,
  treeTableSearch
} = toRefs(state);

// 初始化
onMounted(() => {
  init()
});
function init() {
  getAuthList()
}
async function getAuthList() {
  state.data = [];
  state.orginalData = [];
  const api = await proxy.$api();
  const res = await api.api.privilegeRest.list.request({})
  if (res && res.success) {
    resetExpendStatus(setArrangeOrder(res.result));
    state.data = transformTozTreeFormat(state.data)
    // state.data = transformTozTreeFormat(res.result)
    state.dialog.visible = false
    state.loading = false
  }
}
function resetExpendStatus(result: AuthPageResult) {
  const oldData = state.data.slice()
  if (oldData.length === 0) {
    state.data = result
    state.orginalData = deepCloneArray(state.data)
    return
  }
  state.data = result.map((item: any, index) => {
    const find = oldData.find((innerItem: any) => innerItem.id === item.id)
    if (find) {
      return { ...find, ...item }
    } else {
      return item
    }
  })
  state.orginalData = state.data.slice(0)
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
  const treeTableSearchObj = state.treeTableSearch.search(
    state.orginalData,
    state.params.searchKey
  )
  state.data = treeTableSearchObj.searchData
  state.data = transformTozTreeFormat(state.data)
}
/**
 * 选择图标后事件
 */
function selected(name: string) {
  state.form.data.icon = name;
  state.iconSelectVisible = false;
}
// 保存
 function save(){
  dataFormRef.value.validate!(async(valid:any) => {
    if (valid) {
      const api = await proxy.$api();
      const res = await api.api.privilegeRest.save.request(state.form.data)
      if (res && res.success) {
        ElMessage.success(res.message)
        init()
        state.dialog.visible=false
      }
    }
  })
}
// 添加子集
function addChild(val:any) {
  state.form.data = {
      code: '',
      definition: '',
      description: '',
      display: true,
      icon: '',
      id: undefined,
      name: '',
      pageCache: true,
      parentId: val.row.id,
      route: '',
      routeParam: '',
      scope: '',
      status: true,
      type: 'menu',
      url: ''
  }
  state.dialog = {
    title: '添加权限',
    visible: true,
    type: 'create',
    ico: 'icon-xinzeng-tianjia'
  }
}
// 更新权限
function updateAuth(val: any){
  state.form.data = {...val.row}
  state.dialog = {
    title: '修改权限',
    visible: true,
    type: 'edit',
    ico: 'icon-wenbenshuru'
  };
  state.form.data = {...val.row}
}
// 删除权限
function delAuth(val:any){
  ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    customClass: 'warning',
  })
    .then(async() => {
      const api = await proxy.$api();
      const res = await api.api.privilegeRest.remove.request({id:val.row.id})
      if (res && res.success) {
          ElMessage.success(res.message)
          init()
      }
    })
    .catch(() => ElMessage.info('已取消删除'));
}
// 添加权限
function addAuthFun() {
  state.form.data = {
      code: '',
      definition: '',
      description: '',
      display: true,
      icon: '',
      id: undefined,
      name: '',
      pageCache: true,
      parentId: undefined,
      route: '',
      routeParam: '',
      scope: '',
      status: true,
      type: 'menu',
      url: ''
  }
  state.dialog = {
    title: '添加权限',
    visible: true,
    type: 'create',
    ico: 'icon-tianjia1'
  }
}

// 上移
async function updateToUp(val: any) {
  const api = await proxy.$api();
  const res = await api.api.privilegeRest.updateToUp.request({id: val.row.id});
  if(res && res.success) {
    ElMessage.success(res.message);
    getAuthList();
  } else {
    ElMessage.error(res.message);
  }
}

// 下移
async function updateToDown(val: any) {
  const api = await proxy.$api();
  const res = await api.api.privilegeRest.updateToDown.request({id: val.row.id});
  if(res && res.success) {
    ElMessage.success(res.message);
    getAuthList();
  } else {
    ElMessage.error(res.message);
  }
}

// 升级
async function updateToUpLevel(val: any) {
  const api = await proxy.$api();
  const res = await api.api.privilegeRest.updateToUpLevel.request({id: val.row.id});
  if(res && res.success) {
    ElMessage.success(res.message);
    getAuthList();
  } else {
    ElMessage.error(res.message);
  }
}

// 降级
async function updateToDownLevel(val: any) {
  const api = await proxy.$api();
  const res = await api.api.privilegeRest.updateToDownLevel.request({id: val.row.id});
  if(res && res.success) {
    ElMessage.success(res.message);
    getAuthList();
  } else {
    ElMessage.error(res.message);
  }
}
</script>

<style  rel="stylesheet/scss" lang="scss">
.auth-container {
  .table {
    float: left;
  }
  // .btnDiv {
  //   display: flex;
  //   justify-content: right;
  //   width: 100%;
  //   margin: 5px 0px;
  // }
  .el-form-item__content {
    div {
      width: 100%;
    }
  }
}
</style>

