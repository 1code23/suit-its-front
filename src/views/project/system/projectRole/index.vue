<template>
  <div class="app-container">
    <MyCard title="角色管理">
      <search-bar v-model="queryParams.params" :list="searchConfig" @search="getRoleList" @reset="resetSearch">
        <template #right>
          <div>
            <el-button type="primary" class="add" @click="addRole">              
              添加
            </el-button>
          </div>
        </template>
      </search-bar>
      <table-list  highlight-current-row :columns="columns" :data="roleList" :loading="loading" :tooltip-effect="'light'" stripe></table-list>
      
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
        label-width="300px"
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
  name: 'ProjectRole'
}
</script>
<script setup lang="ts">
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types'
import { onMounted, reactive, toRefs, getCurrentInstance, ref, h } from 'vue'
import { FormConfig, FormRef, paginationObject, Privilege, Project, ProjectRolePageResult, ProjectRoleQueryParam } from '@/types'
import { api } from '@/api/api'
import { sessionStorage } from '@/utils/storage'
import { ElMessage, ElMessageBox } from 'element-plus'

const { proxy }:any = getCurrentInstance();

const state = reactive({
  loading: false,
  total: 0,
  pageSizes: [10, 15, 50, 100],
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params:{
      projectId: undefined,
      name: '',
      code: ''
    }
  } as ProjectRoleQueryParam,
  roleList: [] as ProjectRolePageResult[],
  project: {} as Project,
  columns: [
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    }, {
      label: '角色名称',
      prop: 'name'
    }, {
      label: '角色编码',
      prop: 'code'
    }, {
      label: '描述',
      prop: 'description'
    }, {
      isOperate: true,
      label: '操作',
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
  ] as TableColumnCtx,
  searchConfig: [
    {
      tag: 'el-input',
      prop: 'name',
      placeholder: '角色名称',
      maxlength: '255',
      clearable: true
    },
    {
      tag: 'el-input',
      prop: 'code',
      placeholder: '角色编码',
      maxlength: '255',
      clearable: true
    }
  ] as FormConfig,
  dialog: {
    title: '添加角色',
    visible: false,
    type: 'create',
    ico: ''
  },
  saveLoading: false,
  form: {
    list: [{
      tag: 'el-input',
      prop: 'name',
      label: '角色名称',
      span: 24,
      maxlength: '255',
      placeholder: '请输入角色名称',
      rules: [{ required: true, message: '请填写角色名称' }]
    },{
      tag: 'el-input',
      prop: 'code',
      label: '角色编码',
      span: 24,
      maxlength: '255',
      placeholder: '请输入角色编码',
      rules: [{ required: true, message: '请填写角色编码' }]
    },{
      tag: 'el-input',
      prop: 'description',
      label: '角色描述',
      span: 24,
      maxlength: '255',
      type: 'textarea',
      placeholder: '请输入角色描述'
    }] as FormConfig,
    data: {} as api.ProjectRole,
    isEdit: true
  },
  formRef: {} as FormRef,
  // 权限
  privilegeVisible: false,
  privilegesList: [] as Array<Privilege>,
  privilegesKey: [] as Array<number>,
  savePrivilegesForm: {} as api.ProjectRolePrivilegeConfigDto
})

const {
  loading,
  total,
  pageSizes,
  queryParams,
  roleList,
  project,
  columns,
  searchConfig,
  dialog,
  saveLoading,
  form,
  formRef,
  privilegeVisible,
  privilegesList,
  privilegesKey
} = toRefs(state)

  // 初始化
  onMounted(() => {
    state.project = sessionStorage.get('project');
    getRoleList();
  })

  // 分页
  function currentChange(val: paginationObject) {
    state.queryParams.currPage = val.page;
    state.queryParams.pageSize = val.limit;
    getRoleList();
  }

  // 重置
  function resetSearch() {
    state.queryParams = {
      currPage: 1,
      pageSize: 10,
      params: {
        projectId: undefined,
        name: '',
        code: ''
      }
    }
    getRoleList();
  }

  // 查询
  async function getRoleList() {
    state.loading = true;
    state.queryParams.params.projectId = state.project.id;
    const api = await proxy.$api();
    const res = await api.api.projectPrivilegeRest.projectRoleList.request(state.queryParams);
    if(res && res.success) {
      state.roleList = res.result.list;
      state.total = res.result.total;
      state.loading = false;
    } else {
      state.loading = false;
      if(res) ElMessage.error(res.message);
    }
  }

  // 添加
  function addRole() {
    state.form.data = {},
    state.dialog = {
      title: '添加角色',
      visible: true,
      type: 'create',
      ico: 'icon-tianjia1'
    }
  }

  // 保存
  function save() {
    state.formRef.validate!(async (valid: any) => {
      if(valid) {
        state.saveLoading = true;
        state.form.data.projectId = state.project.id;
        const api = await proxy.$api();
        const res = await api.api.projectPrivilegeRest.saveProjectRole.request(state.form.data);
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
    state.form.data = {...val.row},
    state.dialog = {
      title: '编辑',
      visible: true,
      type: 'update',
      ico: 'icon-wenbenshuru'
    }
  }

  // 删除
  async function deleteRole(val: any) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async () => {
        const api = await proxy.$api();
        const res = await api.api.projectPrivilegeRest.deleteProjectRole.request({roleId: val.row.id});
        if(res && res.success) {
          ElMessage.success(res.message);
          getRoleList();
        } else {
          ElMessage.error(res.message);
        }
      })
  }

  // 权限
  async function privilege(val: any) {
    state.savePrivilegesForm.roleId = val.row.id;
    const api = await proxy.$api();
    // 获取项目权限
    const ProjectPrivileges = await api.api.projectPrivilegeRest.projectPrivileges.request({projectId: state.project.id});
    if(ProjectPrivileges.success) {
      state.privilegesList = ProjectPrivileges.result;
      state.privilegesKey = [];
      state.privilegeVisible = true;
    } else {
      if(ProjectPrivileges) ElMessage.error(ProjectPrivileges.message);
    }
    // 获取角色权限
    const RolePrivileges = await api.api.projectPrivilegeRest.rolePrivileges.request({roleId: val.row.id});
    if(RolePrivileges.success) {
      state.privilegesKey = [];
      RolePrivileges.result.forEach(function fn(item: any) {
        // 回显时将父节点筛选掉，只保留子节点
        if (item.leaf) {
          state.privilegesKey.push(item.id);
        }
      })
    } else {
      if(RolePrivileges) ElMessage.error(RolePrivileges.message);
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
    const res = await api.api.projectPrivilegeRest.configProjectRole.request(state.savePrivilegesForm);
    if(res && res.success) {
      ElMessage.success(res.message);
      state.privilegeVisible = false;
    } else {
      ElMessage.error(res.message);
      // state.privilegeVisible = false;
    }
  }

</script>