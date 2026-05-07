<template>
  <div class="app-container">
    <MyCard title="组织">
      <search-bar v-model="params" :list="searchConfig" @search="searchFun" @reset="resetSearch">
        <template #right>
          <div>
            <el-button type="primary" class="add" @click="addOrg">
              添加
            </el-button>
          </div>
        </template>
      </search-bar>
      <table-list highlight-current-row @expand-change="expandChange" :row-class-name="tableRowClass" :rowKey="'id'" :columns="columns" :data="data" :loading="loading" class="treeTable" :tooltip-effect="'light'"></table-list>
      <!-- <tree-table :treeTableRef="treeTableRef" :columns="columns" :data="data" :loading="loading"></tree-table> -->
    </MyCard>
    <!-- 添加弹框 -->
    <el-dialog :title="dialog.title" v-model="dialog.visible" :close-on-click-modal="false" draggable>
      <template #header v-if="dialog.ico !== ''">
        <div class="my-header">
          <i class="icon iconfont" :class="dialog.ico"></i>
          <h4>{{ dialog.title }}</h4>
        </div>
      </template>
      <!-- <s-form
        :list="form.list"
        v-model="form.data"
        :isEdit="form.isEdit"
        :formRef="formRef"
        label-width="100px"
        label-position="top"
      /> -->
      <el-form :model="form.data" label-position="top" label-width="100px" requireAsteriskPosition="right" :rules="form.rules" ref="formRef">
        <el-row>
          <el-col :span="24">
            <el-form-item label="组织名称" prop="name">
              <el-input type="text" v-model="form.data.name" placeholder="请输入权限名称" maxlength="30"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="组织编码" prop="code">
              <el-input type="text" v-model="form.data.code" placeholder="请输入权限编码" maxlength="30"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="组织类型" prop="type">
              <el-select v-model="form.data.type" placeholder="请输入组织类型">
                <el-option
                  v-for="item in orgList"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
    </el-form>
    <p style="margin-bottom:12px;margin-top:30px;color:#555555;">位置</p>
            <PositionSelect :title="dialog.title" :location="form.data.location" :isChoose="isChoose" @getLocation="getLocation" v-if="dialog.visible"/>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialog.visible=false">取 消</el-button>
          <el-button type="primary" :loading="saveLoading" @click="save">保存</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 配置权限弹框 -->
    <TreeDialog
      v-model:show="privilegeVisible"
      :list="privilegesList"
      :defaultCheckedKeys="privilegesKey"
      :ico="'icon-shouquan'"
      show-checkbox
      @save="savePrivilegeDialog()"
      ref="treeDialogRef"
    />
    <!-- 用户组织职责弹框 -->
    <OrgDuty v-model:visible="orgDutyDialogVisible" :org="currentOrg"/>
  </div>
</template>
<script lang="ts">
export default {
  name: 'org'
}
</script>
<script setup lang="ts">
import {TableColumnsCtx} from '@suit/components-front/packages/Table/src/types'
import {OrgPageResult, FormRef, Privilege, Org, FormConfig} from '@/types'
import {api} from '@/api/api'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getCurrentInstance, onMounted, reactive, ref, toRefs, h } from 'vue'
import useStore from '@/store'
import { deepCloneArray, getNameByCode, setArrangeOrder, transformTozTreeFormat, expandChange, tableRowClass } from '@/utils';
import type {Dialog, TreeTableRef} from '@/types';
import TreeTableSearch from '@/utils/treeTableSearch';
import OrgDuty from './orgDuty.vue';
import { sessionStorage } from '@/utils/storage';
import rootNode from '@/assets/img/rootnode.png'
const { proxy }: any = getCurrentInstance();
const { app } = useStore();

const state = reactive({
  // 遮罩层
  loading: true,
  columns: [
    {
      prop: 'name',
      label: '组织名称',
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
      // isTree: true
    },
    {
      prop: 'code',
      label: '组织编码'
    },
    {
      prop: 'type',
      label: '类型',
      filter: getNameByCode,
      filterParams: ['org_type']
    },
    {
      isOperate: true,
      label: '操作',
      fixed: 'right',
      width: 340,
      list: [
        {
          class: 'icon-xinzeng-tianjia',
          label: '新增',
          click(scope: any) {
            addOrg(scope)
          }
        },
        {
          class: 'icon-wenbenshuru',
          label: '编辑',
          click(scope: any) {
            updateOrg(scope)
          }
        },
        {
          class: 'icon-shouquan',
          label: '配置权限',
          filter(scope: any) {
            return !scope.row.parentId
          },
          click(scope: any) {
            privilege(scope)
          }
        },
        {
          class: 'icon-zhiwu',
          label: '用户组织职责',
          click(scope: any) {
            addOrgDuty(scope.row)
          }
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
        },
        {
          class: 'icon-shanchu1',
          label: '删除',
          filter(scope: any) {
            return !scope.row.children;
          },
          click(scope: any) {
            deleteOrg(scope)
          }
        }
      ]
    }
  ] as TableColumnsCtx,
  data: [] as OrgPageResult,
  orginalData: [] as OrgPageResult,
  // 弹框
  dialog: {
    title: '添加',
    visible: false,
    type: 'create',
    ico: ''
  },
  // 添加form表单
  form: {
    list: [{
      tag: 'el-input',
      prop: 'name',
      label: '组织名称',
      placeholder: '请输入组织名称',
      span: 24,
      maxlength: '255',
      rules: [{ required: true, message: '组织名称不能为空'}]
    },{
      tag: 'el-input',
      prop: 'code',
      label: '组织编码',
      placeholder: '请输入组织编码',
      span: 24,
      maxlength: '255',
      rules: [{ required: true, message: '组织编码不能为空'}]
    },{
      tag: 's-select',
      prop: 'type',
      label: '组织类型',
      span: 24,
      placeholder: '请选择组织类型',
      rules: [{ required: true, message: '组织类型不能为空'}],
      options: app.dictMap['org_type'].map((i: any) => ({ label: i.name, value: i.code }))
    }] as FormConfig,
    rules: {
      name:{ required: true, message: '组织名称不能为空', trigger: 'blur' },
      code:{ required: true, message: '组织编码不能为空', trigger: 'blur'},
      type:{ required: true, message: '组织类型不能为空'}
    },
    data: {} as api.SysOrg,
    isEdit: true
  },
  orgList: app.dictMap['org_type'].map((i: any) => ({ label: i.name, value: i.code })),
  // formRef: {} as FormRef,
  saveLoading: false,
  // 权限
  privilegeVisible: false,
  privilegesList: [] as Array<Privilege>,
  privilegesKey: [] as Array<number>,
  savePrivilegesForm: {} as api.OrgPrivilegeConfigDto,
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
  }),
  isChoose: false
})

const {
  loading,
  columns,
  data,
  orginalData,
  dialog,
  form,
  orgList,
  // formRef,
  saveLoading,
  privilegeVisible,
  privilegesList,
  privilegesKey,
  savePrivilegesForm,
  params,
  searchConfig,
  treeTableSearch,
  isChoose
} = toRefs(state);

  // 初始化
  onMounted(() => {
    getOrgList();
    // document.getElementsByClassName('ff')[0].innerHTML = '555'
  })
  // 地址
  function getLocation(val: any) {
    state.form.data.location = val;
    state.form.data.streetId = val.streetId;
    state.form.data.longitude = val.longitude;
    state.form.data.latitude = val.latitude;
    state.form.data.cityId = val.cityId;
    state.form.data.countyId = val.countyId;
    state.form.data.provinceId = val.provinceId;
    state.form.data.detailAddress = val.detailAddress;
  }

  // table - 查询
  async function getOrgList() {
    state.data = [];
    state.orginalData = [];
    const api = await proxy.$api();
    const res = await api.api.orgRest.list.request({});
    if(res && res.success) {
      resetExpendStatus(setArrangeOrder(res.result));
      state.data = transformTozTreeFormat(state.data);
      // state.data = setArrangeOrder(res.result);
      state.loading = false;
    } else {
      state.loading = false;
      if(res) ElMessage.error(res.message);
    }
  }

  function resetExpendStatus(result: OrgPageResult) {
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
  // const treeTableRef = ref<TreeTableRef>({
  //   search: () => {},
  // });
  function searchFun() {
    // (treeTableRef.value as TreeTableRef).search(state.params.searchKey);
    const treeTableSearchObj = state.treeTableSearch.search(
      state.orginalData,
      state.params.searchKey
    )
    state.data = treeTableSearchObj.searchData
    state.data = transformTozTreeFormat(state.data)
  }

  // 添加
  function addOrg(val?: any) {
    state.form.data = {};
    state.isChoose = false;
    state.dialog = {
      title: '添加',
      visible: true,
      type: 'create',
      ico: 'icon-tianjia1'
    }
    if(val.row) {
      state.form.data.parentId = val.row.id;
      state.dialog.ico = 'icon-xinzeng-tianjia'
    }
  }
  const formRef = ref();
  // 保存
  function save() {   
    formRef.value.validate!(async (valid:any) => {
      if(valid) {
        state.saveLoading = true
        const api = await proxy.$api();
        const res = await  api.api.orgRest.save.request(state.form.data);
        if(res && res.success) {
          state.saveLoading = false;
          ElMessage.success(res.message);
          state.dialog.visible = false;
          getOrgList();
        } else {
          state.saveLoading = false;
          if(res) ElMessage.error(res.message);
          // state.dialog.visible = false;
        }
      }
    })
  }

  // 删除
  function deleteOrg(val: any) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async () => {
        const api = await proxy.$api();
        const res = await api.api.orgRest.remove.request({id: val.row.id});
        if(res && res.success) {
          ElMessage.success(res.message);
          getOrgList();
        } else {
          ElMessage.error(res.message);
        }
      })
  }

  // 编辑
  function updateOrg(val: any) {
    if (val.row.location && JSON.stringify(val.row.location) !== '{}') {
      state.isChoose = true;
    } else {
      state.isChoose = false;
    }
    state.dialog = {
      title: '编辑',
      visible: true,
      type: 'update',
      ico: 'icon-wenbenshuru'
    }
    state.form.data = {...val.row}
    sessionStorage.set('location', JSON.stringify(val.row.location));
  }

  // 获取权限
  async function privilege(val: any) {
    state.savePrivilegesForm.orgId = val.row.id;
    const api = await proxy.$api();
    // 获取权限列表
    const res1 = await api.api.privilegeRest.list.request({scope: "system"});
    if(res1 && res1.success) {
      state.privilegesList = res1.result;
      state.privilegesKey = [];
      state.privilegeVisible = true;
    } else {
      if(res1) ElMessage.error(res1.message);
    }
    // 获取对应组织权限
    const res2 = await api.api.orgRest.privileges.request({id: val.row.id});
    if(res2 && res2.success) {
      state.privilegesKey = [];
      res2.result.forEach(function fn(item: any) {
        // 回显时将父节点筛选掉，只保留子节点
        if (item.leaf) {
          state.privilegesKey.push(item.id);
        }
      })
    } else {
      if(res2) ElMessage.error(res2.message);
    }
  }

  // 保存权限
  const treeDialogRef = ref();
  async function savePrivilegeDialog() {
    const treeRef = treeDialogRef.value.getTreeRef();
    const keys = treeRef.getCheckedKeys();
    const halfkeys = treeRef.getHalfCheckedKeys();
    state.savePrivilegesForm.privilegeIds = keys.concat(halfkeys);
    const api = await proxy.$api();
    const res = await api.api.orgRest.configPrivileges.request(state.savePrivilegesForm);
    if(res && res.success) {
      ElMessage.success(res.message);
      state.privilegeVisible = false;
    } else {
      state.privilegeVisible = false;
      if(res) ElMessage.error(res.message);
    }
  }

  // 获取组织职责
  let orgDutyDialogVisible = ref<boolean>(false);
  let currentOrg = ref<Org>();
  function addOrgDuty(org: Org) {
    currentOrg.value = org
    orgDutyDialogVisible.value = true
  }

  // 上移
  async function updateToUp(val: any) {
    const api = await proxy.$api();
    const res = await api.api.orgRest.updateToUp.request({id: val.row.id});
    if(res && res.success) {
      ElMessage.success(res.message);
      getOrgList();
    } else {
      ElMessage.error(res.message);
    }
  }

  // 下移
  async function updateToDown(val: any) {
    const api = await proxy.$api();
    const res = await api.api.orgRest.updateToDown.request({id: val.row.id});
    if(res && res.success) {
      ElMessage.success(res.message);
      getOrgList();
    } else {
      ElMessage.error(res.message);
    }
  }

  // 升级
  async function updateToUpLevel(val: any) {
    const api = await proxy.$api();
    const res = await api.api.orgRest.updateToUpLevel.request({id: val.row.id});
    if(res && res.success) {
      ElMessage.success(res.message);
      getOrgList();
    } else {
      ElMessage.error(res.message);
    }
  }

  // 降级
  async function updateToDownLevel(val: any) {
    const api = await proxy.$api();
    const res = await api.api.orgRest.updateToDownLevel.request({id: val.row.id});
    if(res && res.success) {
      ElMessage.success(res.message);
      getOrgList();
    } else {
      ElMessage.error(res.message);
    }
  }
</script>
<style rel="stylesheet/scss" lang="scss" >
.app-container {
  .searchBarWrapper.flex.justify-between {
    :deep(.flex:first-child) {
      :deep(.el-button) {
      // :deep(div:last-child) {
        display: none !important;
      }
    }
  }
}




// .treeTable {
//   max-height: calc(100vh - 264px);
//   overflow: auto;
//   .el-table__body-wrapper {
//     max-height: calc(100vh - 304px);
//     overflow: auto;
//   }
// }
// .el-table--fit.el-table--border {
//   // height: calc(100vh * 700 / 1080)
// }
.avatar-uploader {
  .avatar {
  width: 178px;
  height: 178px;
  display: block;
  }
}

</style>