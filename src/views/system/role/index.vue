<template>
  <div class="app-container">
    <MyCard title="角色">
      <search-bar v-model="queryParams.params" :list="searchConfig" @search="getRoleList" @reset="resetSearch">
        <template #right>
          <div>
            <el-button type="primary" class="add" @click="addRole">
              添加
            </el-button>
          </div>
        </template>
      </search-bar>
      <table-list  highlight-current-row :data="roleList" :columns="columns" :loading="loading" :tooltip-effect="'light'" stripe></table-list>
      <!-- 分页 -->
      <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="pageSizes" @pagination="currentChange"></Pagination>
    </MyCard>
    <!-- 添加弹框 -->
    <el-dialog :title="dialog.title" v-model="dialog.visible" :close-on-click-modal="false" draggable>
      <template #header v-if="dialog.ico">
        <div class="my-header">
          <i class="icon iconfont" :class="dialog.ico"></i>
          <h4>{{ dialog.title }}</h4>
        </div>
      </template>
      <s-form 
        :list="form.list"
        v-model="form.data"
        :isEdit="form.isEdit"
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
  </div>
</template>
<script lang="ts">
export default {
  name: 'role'
}
</script>
<script setup lang="ts">
import {TableColumnsCtx} from '@suit/components-front/packages/Table/src/types'
import { paginationObject, FormConfig, FormRef, Privilege, RolePageResult, RoleQueryParam, Org} from '@/types'
import {api} from '@/api/api'
import {getNameByCode, listToTree} from '@/utils';
import { ElMessage, ElMessageBox } from 'element-plus'
import { getCurrentInstance, onMounted, reactive, ref, toRefs, h } from 'vue'
import useStore from '@/store'

const { proxy }: any = getCurrentInstance();
const { app } = useStore();

const state = reactive({
  // 遮罩层
  loading: true,
  // 总条数
  total: 0,
  pageSizes: [10, 15, 50, 100],
  // 查询参数
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {
      name: '',
      code: '',
      roleType: ''
    }    
  } as RoleQueryParam,
  searchConfig: [
    {
      tag: 'el-input',
      prop: 'name',
      placeholder: '角色名称',
      maxlength: "30",
      clearable: true,
    },
    {
      tag: 'el-input',
      prop: 'code',
      placeholder: '角色编码',
      maxlength: "30",
      clearable: true
    }
    // {
    //   tag: 's-select',
    //   prop: 'roleType',
    //   placeholder: '角色类型',
    //   options: app.dictMap['role_type'].map((i: any) => ({ label: i.name, value: i.code })),
    //   clearable: true
    // }
  ] as FormConfig,
  // 角色分页数据
  roleList: [] as RolePageResult[],
  columns: [
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
    {
      prop: 'name',
      label: '角色名称'
    },
    {
      prop: 'code',
      label: '角色编码'
    },
    {
      prop: 'orgName',
      label: '组织'
    },
    // {
    //   prop: 'roleType',
    //   label: '角色类型',
    //   filter: getNameByCode,
    //   filterParams: ['role_type']
    // },
    {
      prop: 'description',
      label: '描述'
    },
    {
      isOperate: true,
      label: '操作',
      type: 'iconButton',
      fixed: 'right',
      width: 162,
      list: [
        {
          class: 'icon-wenbenshuru',
          label: '编辑',
          click(scope: any) {
            updateRole(scope)
          }
        },
        {
          class: 'icon-shouquan',
          label: '配置权限',
          click(scope: any) {
            privilege(scope)
          }
        },
        {
          class: 'icon-shanchu1',
          label: '删除',
          click(scope: any) {
            deleteRole(scope)
          }
        }
      ]
    }
  ] as TableColumnsCtx,
  // 弹框
  dialog: {
    title: '',
    visible: false,
    type: 'create',
    ico: ''
  },
  saveLoading: false,
  // 添加表单
  form: {
    list: [{
      tag: 'el-input',
      prop: 'name',
      label: '角色名称',
      placeholder: '请输入角色名称',
      maxlength: "30",
      span: 24,
      rules: [{ required: true, message: '请填写角色名称' }]
    },{
      tag: 'el-input',
      prop: 'code',
      label: '角色编码',
      placeholder: '请输入角色编码',
      maxlength: "30",
      span: 24,
      rules: [{ required: true, message: '请填写角色编码' }]
    },{
      tag: 'el-tree-select',
      prop: 'orgId',
      label: '组织',
      placeholder: '请选择组织',
      span: 24,
      rules: [{ required: true, message: '请选择组织' }],
      data: [],
      checkStrictly: true,
      renderAfterExpand: false
    },
    // {
    //   tag: 's-select',
    //   prop: 'roleType',
    //   label: '角色类型',
    //   placeholder: '请选择角色类型',
    //   span: 24,
    //   rules: [{ required: true, message: '角色类型不能为空'}],
    //   options: app.dictMap['role_type'].map((i: any) => ({ label: i.name, value: i.code }))
    // },
    {
      tag: 'el-input',
      prop: 'description',
      label: '描述',
      maxlength: "255",
      span: 24,
      type: 'textarea',
      placeholder: '请输入描述'
    }] as FormConfig,
    data: {} as api.SysRole,
    isEdit: true
  },
  formRef: {} as FormRef,
  // 权限
  privilegeVisible: false,
  privilegesList: [] as Array<Privilege>,
  privilegesKey: [] as Array<number>,
  savePrivilegesForm: {} as api.RolePrivilegeConfigDto
})
const {
  loading,
  total,
  pageSizes,
  queryParams,
  searchConfig,
  roleList,
  columns,
  dialog,
  saveLoading,
  form,
  formRef,
  privilegeVisible,
  privilegesList,
  privilegesKey,
  savePrivilegesForm
} = toRefs(state)

  // 初始化
  onMounted(() => {
    getRoleList();
    getOrgList();
  })

  // 分页
  function currentChange(val: paginationObject) {
    state.queryParams.currPage = val.page;
    state.queryParams.pageSize = val.limit;
    getRoleList();
  }

  // table - 分页查询
  async function getRoleList() {
    const api = await proxy.$api();
    const res = await api.api.roleRest.list.request(state.queryParams);
    if(state.queryParams.params.roleType) {
      state.roleList = res.result.list.filter((item :any) => { return item.roleType === state.queryParams.params.roleType});
    } else {
      state.roleList = res.result.list;
    }
    state.total = res.result.total;
    state.loading = false;
  }

  // 重置
  function resetSearch() {
    state.queryParams = {
      currPage: 1,
      pageSize: 10,
      params: {
        name: '',
        code: '',
        roleType: ''
      }
    }
    getRoleList();
  }

  // 获取组织列表
  async function getOrgList() {
    const api = await proxy.$api();
    const res = await api.api.orgRest.list.request({})
    if(res && res.success) {
      // 只取根节点
      const orgList = res.result.filter((org: Org) => !org.parentId);
      orgList.forEach((item: any) => {
        item.pid = item.parentId,
        item.value = item.id,
        item.label = item.name
      });
      state.form.list[2].data = listToTree(orgList as any);
    }
  }

  // 添加
  function addRole() {
    state.form.data = {};
    state.dialog = {
      title: '添加角色',
      visible: true,
      type: 'create',
      ico: 'icon-tianjia1'
    }
  }

  // 保存
  function save() {
    state.formRef.validate!(async (valid:any) => {
      if(valid) {
        state.saveLoading = true;
        const api = await proxy.$api();
        const res = await api.api.roleRest.save.request(state.form.data);
        if(res && res.success) {
          state.saveLoading = false;
          ElMessage.success(res.message);
          state.dialog.visible = false;
          getRoleList();
        } else {
          state.saveLoading = false;
          if(res) ElMessage.error(res.message);
          // state.dialog.visible = false;
        }
      }
    })
  }

  // 编辑
  function updateRole(val: any) {
    state.dialog = {
      title: '编辑角色',
      visible: true,
      type: 'update',
      ico: 'icon-wenbenshuru'
    }
    state.form.data = {...val.row}
  }

  // 删除
  function deleteRole(val: any) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async () => {
        const api = await proxy.$api();
        const res = await api.api.roleRest.remove.request({id: val.row.id});
        if(res && res.success) {
          ElMessage.success(res.message);
          getRoleList();
        } else {
          ElMessage.error(res.message);
        }
      })
  }

  // 获取权限
  async function privilege(val: any) {
    state.savePrivilegesForm.roleId = val.row.id;
    const api = await proxy.$api();
    // 获取组织权限
    const res1 = await api.api.orgRest.privileges.request({id: val.row.orgId});
    if(res1 && res1.success) {
      state.privilegesList = res1.result;
      state.privilegesKey = [];
      state.privilegeVisible = true;
    } else {
      if(res1) ElMessage.error(res1.message);
    }
    // 获取角色权限
    const res2 = await api.api.roleRest.privileges.request({roleId: val.row.id});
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
    const res = await api.api.roleRest.config.request(state.savePrivilegesForm);
    if(res && res.success) {
      ElMessage.success(res.message);
      state.privilegeVisible = false;
    } else {
      if(res) ElMessage.error(res.message);
      // state.privilegeVisible = false;
    }
  }

</script>
<style rel="stylesheet/scss" lang="scss" scoped>

</style>