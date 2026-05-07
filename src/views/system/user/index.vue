<template>
  <div class="app-container">
    <MyCard title="用户管理">
      <search-bar v-model="queryParams.params" :list="searchConfig" @search="loadData" @reset="resetSearch">
        <template #right>
          <div>
            <el-button type="primary" class="add" @click="addUser">
              添加
            </el-button>
          </div>
        </template>
      </search-bar>
      <table-list  highlight-current-row :data="userList" :columns="columns" :loading="loading" class="userlist" :tooltip-effect="'light'" stripe></table-list>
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
        v-if="dialog.visible"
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
    <!-- 重置密码弹框 -->
    <el-dialog title="密码重置" v-model="passwordResetVisible" :close-on-click-modal="false" draggable>
      <template #header>
        <div class="my-header">
          <i class="icon iconfont icon-mima"></i>
          <h4>密码重置</h4>
        </div>
      </template>
      <s-form 
        :list="passwordResetForm.list"
        v-model="passwordResetForm.data"
        :isEdit="passwordResetForm.isEdit"
        :formRef="formRef"
        label-width="100px"
        label-position="top"
        requireAsteriskPosition="right"
        />
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="passwordResetVisible=false">取 消</el-button>
          <el-button type="primary" :loading="saveLoading" @click="passwordReset">保存</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 配置角色弹框 -->
    <el-dialog title="配置角色" v-model="roleVisible" :close-on-click-modal="false" draggable>
      <template #header>
        <div class="my-header">
          <i class="icon iconfont icon-yonghujiaosepeizhi"></i>
          <h4>配置角色</h4>
        </div>
      </template>
      <s-form
        :list="roleform.list"
        v-model="roleform.data"
        :isEdit="roleform.isEdit"
        :formRef="formRef"
        label-width="100px"
        label-position="top"
        requireAsteriskPosition="right"
      />
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="roleVisible=false">取 消</el-button>
          <el-button type="primary" :loading="saveLoading" @click="saveRole">保存</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 配置权限弹框 -->
    <TreeDialog
      v-model:show="privilegeVisible"
      :list="orgPrivilegeslist"
      :defaultCheckedKeys="privilegesKey"
      :ico="'icon-shouquan'"
      show-checkbox
      @save="savePrivilegeDialog()"
      ref="treeDialogRef"
    />
  </div>
</template>

<!-- setup 无法设置组件名称，组件名称keepAlive必须 -->
<script lang="ts">
export default {
  name: 'user'
};
</script>

<script setup lang="ts">
import userpic from '@/assets/img/userpic.png'
import maleUser from '@/assets/img/maleUser.png'
import femaleUser from '@/assets/img/femaleUser.png'
// Vue依赖
import {
  reactive,
  onMounted,
  getCurrentInstance,
  toRefs,
  resolveComponent,
  h,
  nextTick,
  ref
} from 'vue';

// 导入类型
import {
  FormRef,
  UserItem,
  UserQueryParam,
  paginationObject,
  FormConfig,
  Privilege,
  Org
} from '@/types';
import {TableColumnsCtx} from "@suit/components-front/packages/Table/src/types";
import {parseTime, listToTree} from '@/utils';
import {api} from '@/api/api';
import { ElMessage } from 'element-plus';

import useStore from '@/store';

const { app } = useStore();
const { proxy }: any = getCurrentInstance();

const state = reactive({
  // 遮罩层
  loading: true,
  // 总条数
  total: 0,
  pageSizes: [10, 15, 50, 100],
  // 用户分页数据
  userList: [] as UserItem[],
  currentUser: {} as UserItem,
  // 查询参数
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {
      name: '',
      mobile: ''
    }    
  } as UserQueryParam,
  // 弹框
  dialog: {
    title: '',
    visible: false,
    type: 'create',
    ico: ''
  },
  // 表单
  form: {
    list: [{
      tag: 'el-input',
      prop: 'username',
      label: '用户名',
      span: 24,
      placeholder: '请输入用户名',
      maxlength: '255',
      rules: [{ required: true, message: '请填写用户名'}]
    },{
      type: 'password',
      tag: 'el-input',
      prop: 'password',
      label: '密码',
      span: 24,
      placeholder: '请输入密码',
      maxlength: '30',
      rules: [{ required: true, message: '请填写密码' }],
      showPassword: true,
      // autocomplete: "off"
    },{
      tag: 'el-input',
      prop: 'name',
      label: '姓名',
      span: 24,
      placeholder: '请输入姓名',
      maxlength: '255',
      rules: [{ required: true, message: '请填写姓名' }]
    },{
      label:'性别',
      tag: 's-select',
      prop: 'sex',
      placeholder: '请选择性别',
      options: [{label:'男',value:'male'},{label:'女',value:'female'}],
      clearable: true
    },{
      tag: 'el-input',
      prop: 'mobile',
      label: '手机号',
      span: 24,
      placeholder: '请输入手机号',
      rules: [{ required: true, message: '请填写手机号' }],
      maxlength: '11',
      oninput: inputHandler
    },{
      tag: 'el-tree-select',
      prop: 'orgId',
      label: '组织',
      span: 24,
      placeholder: '请选择组织',
      rules: [{ required: true, message: '请选择组织' }],
      data: [],
      checkStrictly: true,
      renderAfterExpand: false
    }] as FormConfig,
    data: {} as api.SysUser,
    isEdit: true
  },
  formRef: {} as FormRef,
  // 密码重置表单
  passwordResetVisible: false,
  passwordResetForm: {
    list: [{
      type: 'password',
      tag: 'el-input',
      prop: 'password',
      label: '重置密码',
      span: 24,
      placeholder: '请输入重置密码',
      maxlength: '30',
      rules: [
        { required: true, message: '请填写重置密码', trigger: 'blur'},
        { min: 6, max: 30, message: '重置密码应6-30位', trigger: 'blur'}
      ],
      showPassword: true
    }] as FormConfig,
    data: {} as api.UserPasswordResetDto,
    isEdit: true
  },
  columns: [
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
    {
      prop: 'name',
      label: '姓名',
      render(scope: any) {
        return h('div', {}, [
          h('img', {
            style:'margin-right: 10px; object-fit: cover; height: 32px; border-radius: 15px',
            src: scope.row.photo?app.fileUrl + 'img/' + scope.row.photo:scope.row.sex?scope.row.sex === 'male'?maleUser:femaleUser:maleUser } ),
          h('span', {}, scope.row.name)
        ])
      }
    },
    {
      label: '手机号',
      prop: 'mobile'
    },
    {
      label: '组织',
      prop: 'orgName'
    },
    {
      label: '账号',
      prop: 'username'
    },
    {
      label: '创建时间',
      prop: 'recordCreateDate',
      filter: parseTime,
      sortable: true,
      render(scope: any) {
        scope.row.recordCreateDate = parseTime(scope.row.recordCreateDate)
        return h('div', {}, [
          h('i', {
            class: 'iconfont icon-shijian',
              style: {
              fontSize: '14px',
              color: '#8A969C',
              verticalAlign: 'bottom',
              marginRight: '5px'
            }
          }),
          h('span', {}, scope.row.recordCreateDate)
        ])
      }
    },
    {
      label: '状态',    
      render(scope: any) {
        const elSwitch = resolveComponent('el-switch');
        return h(elSwitch, {
          modelValue: scope.row.enabled,
          size: 'small',
          'onUpdate:modelValue'(e: any) {
            scope.row.enabled = e;
            changeStatus(scope);
          },
          'active-text': '启用',
          'inactive-text': '禁用',
          'inline-prompt': 'false'
        });
      },
    },
    {
      isOperate: true,
      label: '操作',
      type: 'iconButton',
      fixed: 'right',
      width: 195,
      list: [
        {
          class: 'icon-wenbenshuru',
          label: '编辑',
          click(scope: any) {
            edit(scope);
          }
        },
        {
          class: 'icon-shouquan',
          label: '配置权限',
          click(scope: any) {
            privilege(scope);
          }
        },
        {
          class: 'icon-yonghujiaosepeizhi',
          label: '配置角色',
          click(scope: any) {
            getrolelist(scope);
          }
        },
        {
          class: 'icon-mima',
          label: '密码重置',
          click(scope: any) {
            reset(scope);
          }
        }
      ]
    }
  ] as TableColumnsCtx,
  searchConfig: [
    {
      tag: 'el-input',
      prop: 'name',
      placeholder: '姓名',
      maxlength: '255',
      clearable: true
    },
    {
      tag: 'el-input',
      prop: 'mobile',
      placeholder: '手机号',
      maxlength: '30',
      clearable: true
    },
    {
      tag: 'el-tree-select',
      prop: 'orgId',
      placeholder: '组织',
      data: [],
      checkStrictly: true
    }
  ] as FormConfig,
  // 角色
  roleVisible: false,
  saveLoading: false,
  orgrolelist: [],
  orgList: [] as Org[],
  roleform: {
    list: [{
      tag: 's-select',
      multiple: true,
      prop: 'roleIds',
      label: '选择角色',
      span: 24,
      placeholder: '请选择角色',
      options: []
    }] as FormConfig,
    data: {} as api.UserRoleConfigDto,
    isEdit: true
  },
  // 权限
  privilegeVisible: false,
  orgPrivilegeslist: [] as Array<Privilege>,
  privilegesKey: [] as Array<number>,
  savePrivilegesForm: {} as api.UserPrivilegeConfigDto,
});

const {
  loading,
  queryParams,
  dialog,
  form,
  userList,
  total,
  pageSizes,
  columns,
  searchConfig,
  formRef,
  passwordResetVisible,
  passwordResetForm,
  currentUser,
  roleVisible,
  saveLoading,
  orgrolelist,
  roleform,
  privilegeVisible,
  orgPrivilegeslist,
  privilegesKey,
  savePrivilegesForm
} = toRefs(state);

  /**
   * 用户查询
   **/
  async function handleQuery() {
    state.loading = true;
    const api = await proxy.$api();
    const res = await api.api.userRest.list.request(state.queryParams);
    if(res && res.success) {
      res.result.list.forEach((item: UserItem) => {
        if(!item.recordCreateDate) {
          item.recordCreateDate = item.createDate;
        }
      })
      state.userList = res.result.list;
      state.total = res.result.total;
      state.loading = false;
    } else {
      state.loading = false;
      if(res) ElMessage.error(res.message);
    }
  }
  /**
   * 重置
   */
  function resetSearch() {
    state.queryParams = {
      currPage: 1,
      pageSize: 10,
      params: {
        name: '',
        mobile: ''
      }
    }
    handleQuery();
  }
  /**
   * 分页方法
   */
  function currentChange(val: paginationObject) {
    state.queryParams.currPage = val.page;
    state.queryParams.pageSize = val.limit;
    handleQuery();
  }

  /**
   * 初始化数据
   */
  function loadData() {
    // 初始化用户列表数据
    handleQuery();
  }

  onMounted(() => {
    loadData();
    getOrgList();
  })


  function inputHandler(value: string) {
    if(state.form.data.mobile) state.form.data.mobile = (state.form.data.mobile).replace(/^\.+|[^\d.]/g,'')
  }

  // 修改状态
  async function changeStatus(val: any) {
    const api = await proxy.$api();
    const res = await api.api.userRest.enabled.request({userId: val.row.id, enabled: val.row.enabled})
    if(res && res.success) {
      handleQuery();
      ElMessage.success(res.message);
    } else {
      ElMessage.error(res.message);
    }
  }
  // 保存
  function save() {
    state.formRef.validate!(async (valid:any) => {
      if(valid) {
        state.saveLoading = true;
        const org = state.orgList.find(item => item.id === state.form.data.orgId);
        if(org) state.form.data.orgName = org.name;
        const api = await proxy.$api();
        const res = await api.api.userRest.save.request(state.form.data);
        if(res && res.success) {
          state.saveLoading = false;
          ElMessage.success(res.message);
          state.dialog.visible = false;
          loadData();
        } else {
          state.saveLoading = false;
          if(res) ElMessage.error(res.message);
          // state.dialog.visible = false;
        }
      }
    })
  }
  // 添加
  async function addUser() {
    state.form.data = {
      username: '',
      password: '',
      enabled: true
    }
    state.dialog = {
      title: '添加用户',
      visible: true,
      type: 'create',
      ico: 'icon-tianjia1'
    }
  }
  // 获取组织列表
  async function getOrgList() {
    const api = await proxy.$api();
    const res = await api.api.orgRest.list.request({})
    if(res && res.success) {
      state.orgList = [...res.result];
      res.result.forEach((item: any) => {
        item.pid = item.parentId,
        item.value = item.id,
        item.label = item.name
      });
      state.form.list[5].data = listToTree(res.result as any);
      state.searchConfig[2].data = state.form.list[5].data;
    }
  }
  // 重置密码按钮
  function reset(val: any) {
    state.passwordResetVisible = true;
    state.currentUser = val.row
  }

  // 密码重置
  function passwordReset() {
    state.saveLoading = true;
    state.passwordResetForm.data.userId = state.currentUser.id;
    state.formRef.validate!(async (valid:any) => {
      if(valid) {
        const api = await proxy.$api();
        const res = await api.api.userRest.resetPassword.request(state.passwordResetForm.data)
        if(res && res.success) {
          state.saveLoading = false;
          state.passwordResetVisible = false;
          ElMessage.success(res.message);
          handleQuery();
        } else {
          state.saveLoading = false;
          if(res) ElMessage.error(res.message);
        }
      }
    })
  }
  /**
   * 获取角色列表
   */
  async function getrolelist(val: any) {
    state.currentUser = val.row;
    const api = await proxy.$api();
    const res1 = await api.api.orgRest.roles.request({id: val.row.orgId});
    const res2 = await api.api.userRest.roles.request({userId: val.row.id});
    state.roleform.list[0].options = res1.result.map((item: any) => ({
      label: item.name,
      value: item.id
    }));
    if(res2.result && res2.result.length > 0) {
      state.roleform.data.roleIds = res2.result.map((item: any) => item.id);
    } else {
      state.roleform.data.roleIds = [];
    }
    state.roleVisible = true;
  }
  /**
   * 配置角色
   */
  async function saveRole() {
    state.formRef.validate!(async (valid:any) => {
      if(valid) {
        state.saveLoading = true;
        state.roleform.data.userId = state.currentUser.id;
        const api = await proxy.$api();
        const res = await api.api.userRest.configRoles.request(state.roleform.data);
        if(res && res.success) {
          state.saveLoading = false;
          ElMessage.success(res.message);
          state.roleVisible = false;
        } else {
          state.saveLoading = false;
          if(res) ElMessage.error(res.message);
          // state.roleVisible = false;
        }
      }
    })
  }
  // 编辑
  function edit(val: any) {
    state.form.data = {...val.row}
    delete state.form.data.password
    state.dialog = {
      title: '编辑',
      visible: true,
      type: 'update',
      ico: 'icon-wenbenshuru'
    }
    nextTick(() => {
      state.formRef.noShow && state.formRef.noShow('password');
    })
  }
  // 权限
  async function privilege(val: any) {
    state.savePrivilegesForm.userId = val.row.id
    const api = await proxy.$api();
    // 获取用户所属组织权限
    const res1 = await api.api.orgRest.privileges.request({id: val.row.orgId});
    if(res1 && res1.success) {
      state.orgPrivilegeslist = res1.result;
      state.privilegesKey = [];
      state.privilegeVisible = true;
    } else {
      if(res1) ElMessage.error(res1.message);
    }
    // 获取用户权限
    const res2 = await api.api.userRest.privileges.request({userId: val.row.id})
    if(res2 && res2.success) {
      state.privilegesKey = [];
      res2.result.forEach(function fn(item: any) {
        if (item.leaf) {
          state.privilegesKey.push(item.id);
        }
      });
    }
  }
  // 保存角色权限
  const treeDialogRef = ref();
  async function savePrivilegeDialog() {
    state.saveLoading = true;
    const treeRef = treeDialogRef.value.getTreeRef();
    const keys = treeRef.getCheckedKeys();
    const halfkeys = treeRef.getHalfCheckedKeys();
    state.savePrivilegesForm.privilegeIds = keys.concat(halfkeys);
    const api = await proxy.$api();
    const res = await api.api.userRest.configPrivileges.request(state.savePrivilegesForm);
    if(res && res.success) {
      state.saveLoading = false;
      ElMessage.success(res.message);
      state.privilegeVisible = false;
    } else {
      state.saveLoading = false;
      if(res) ElMessage.error(res.message);
      // state.privilegeVisible = false;
    }
  }
</script>

<style scoped rel="stylesheet/scss" lang="scss" >
.userlist {
  :deep(.cell) {
    div {
      display: flex;
    }
  }
}
</style>
