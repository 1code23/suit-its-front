<template>
  <div class="projectOrgUserListDiv">
    <div class="peopleOrg">
      <span>人员组织</span>
      <el-button class="addButton" @click="addUser"> 
        <i class="iconfont icon-24gl-arrowRight"></i>
        立即添加
      </el-button> 
    </div>  
    <table-list  highlight-current-row :columns="columns" :data="data" class="proOrgList" :tooltip-effect="'light'" stripe></table-list>
    <!-- 添加人员弹框 --> 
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
          <el-button type="primary" @click="save">保存</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 配置权限弹框 -->
    <TreeDialog
      v-model:show="privilegeVisible"
      :list="privilegesList"
      :defaultCheckedKeys="privilegesKey"
      show-checkbox
      :ico="'icon-shouquan'"
      @save="savePrivilegeDialog()"
      ref="treeDialogRef"
    />
  </div>
</template>
<script lang="ts">
export default {
  name: 'ProjectOrgUser'
}
</script>
<script setup lang="ts">
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
import { reactive, getCurrentInstance, toRefs, onMounted, watch, ref, h, PropType } from 'vue'
import { api } from '@/api/api';
import { FormConfig, FormRef, Privilege, ProjectUserFormData, ProjectUserFormDatas } from '@/types';
import useStore from '@/store';
import { ElMessage, ElMessageBox } from 'element-plus';
import { getNameByCode } from '@/utils';
// import { listToTree, treeListUtil } from '@/utils';

const { proxy }:any = getCurrentInstance();
const { app } = useStore();

const props = defineProps({
  projectId: {
    type: Number,
    default: null
  },
  userList: {
    type: Array as PropType<Array<api.ProjectUserRolesDto>>,
    default: () => []
  },
  projectOrgId: {
    type: [Number, String],
    required: true
  }
})

const state = reactive({
  columns: [
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    }, 
    {
      label: '姓名',
      prop: 'name'
    },
    {
      label: '项目职责',
      prop: 'duty',
      filter: getNameByCode,
      filterParams: ['project_duty']
    },
    {
      label: '角色',
      prop: 'org',
      render(scope: any) {
        if(scope.row.roleNames) {
          return h('div', {}, scope.row.roleNames.join(','))
        }
      }
    },
    {
      label: '项目岗位',
      prop: 'remark'
    },
    {
      isOperate: true,
      label: '操作',
      fixed: 'right',
      width: 162,
      list: [
        {
          class: 'icon-wenbenshuru',
          label: '编辑',
          click(scope: any) {
            updateUser(scope)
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
            deleteUser(scope)
          }
        }
      ]
    }
  ] as TableColumnCtx,
  data: [] as Array<api.ProjectUserRolesDto>,
  dialog: {
    title: '添加',
    visible: false,
    type: 'create',
    ico: ''
  },
  form: {
    list: [{
      tag: 'el-tree-select',
      prop: 'userIds',
      label: '人员',
      span: 24,
      placeholder: '请选择人员',
      data: [],
      multiple: true,
      rules: [{ required: true, message: '人员不能为空'}],
      showCheckbox: true,
      renderAfterExpand: false
      // InputEvent: getValue
    },{
      tag: 's-select',
      prop: 'duty',
      label: '项目职责',
      span: 24,
      placeholder: '请选择项目职责',
      options: app.dictMap['project_duty'].map((i: any) => ({ label: i.name, value: i.code})),
      rules: [{ required: true, message: '项目职责不能为空'}]
    },{
      tag: 's-select',
      prop: 'roleIds',
      label: '角色',
      span: 24,
      multiple: true,
      placeholder: '请选择角色',
      options: [],
      rules: [{ required: true, message: '角色不能为空'}]
    },{
      tag: 'el-input',
      prop: 'remark',
      label: '项目岗位',
      span: 24,
      maxlength: '255',
      placeholder: '请输入项目岗位'
    }] as FormConfig,
    data: {} as ProjectUserFormData,
    isEdit: true
  },
  formRef: {} as FormRef,
  formDatas: [] as Array<ProjectUserFormDatas>,
  userList: [] as Array<any>,
  // 权限
  privilegeVisible: false,
  privilegesList: [] as Array<Privilege>,
  privilegesKey: [] as Array<number>,
  savePrivilegesForm: {} as api.ProjectUserPrivilegeSaveDto
})

const {
  columns,
  data,
  dialog,
  form,
  formRef,
  formDatas,
  userList,
  privilegeVisible,
  privilegesList,
  privilegesKey,
  savePrivilegesForm
} = toRefs(state)

  watch(
    () => props.projectId,
    (newVal) => {
      state.data = [];
      if(newVal) {
        getRoleList();
      }
    },
    {
      deep: true,
      immediate: true
    }
  )

  watch(
    () => props.userList,
    (newVal) => {
      if(newVal) {
        state.data = [...newVal]
      }
    },
    {
      deep: true,
      immediate: true
    }
  )

  watch(
    () => props.projectOrgId,
    (newVal) => {
      getUser();
    },
    {
      deep: true,
      immediate: true
    }
  )

  const emit = defineEmits(['update:userList']);

  // 初始化
  onMounted(() => {
    
  })

  function getValue() {

  }

  // 添加
  function addUser() {
    state.form.data = {
      userIds: [],
      duty: '',
      roleIds: [],
      remark: '',
      names: [],
      roleNames: [],
      signature: ''
    };
    if(!props.projectId) {
      ElMessage.error('请先在左侧树中点击新增按钮')
    } else {
      if(props.projectOrgId) {
        getUser();
        getRoleList();
        state.dialog = {
          title: '添加',
          visible: true,
          type: 'create',
          ico: 'icon-tianjia1'
        }
      }
    }
    
  }

  // 保存
  function save() {
    state.formRef.validate!((valid: any) => {
      if(valid) {
        // 获取角色名称
        state.form.data.roleNames = []
        if(state.form.data.roleIds && state.form.data.roleIds.length > 0) {
          state.form.data.roleIds.forEach((item: any) => {
            if(state.form.list[2].options) {
              const role = state.form.list[2].options.find((itm: any) => itm.id === item);
              if(role) {
                state.form.data.roleNames.push(role.name);
              }
            }
          })
        }
        // 将form.data 转换为formDatas  主要是将人员分开成单条
        if(state.form.data.userIds && state.form.data.userIds.length > 0) {
          state.form.data.userIds.map((id: number) => {
            let name = ref('');
            const find = state.userList.find((inner: any) => {
              return inner.id === 'user' + id
            })
            if (find) name.value = find.name;
            state.formDatas.push({
              userId: id,
              name: name.value,
              duty: state.form.data.duty,
              roleIds: state.form.data.roleIds,
              roleNames: state.form.data.roleNames,
              remark: state.form.data.remark
            })
          })
        }
        saveUserInCreate();
        saveUserInUpdate();
        emit('update:userList', state.data)
        state.dialog.visible = false;
        resetForm();
      }
    })
  }

  // 新建时判断
  function saveUserInCreate() {
    if(state.dialog.type !== 'create') return
    // 只有新建时才判断人员是否重复
    if(state.data.length > 0) {
      let flag = ref(false);
      state.data.forEach((item: any) => {
        if(state.form.data.userIds.indexOf(item.userId) > -1) {
          flag.value = true;
        }
      })
      if(flag.value) {
        ElMessage.error('存在添加重复的人员');
      } else {
        state.data = state.data.concat(state.formDatas);
      }
    } else {
      state.data = state.data.concat(state.formDatas);
    }
  }

  // 编辑时判断
  function saveUserInUpdate() {
    if(state.dialog.type !== 'update') return
    state.data = state.data.map((item: any) => {
      if(item.userId && item.userId === state.form.data.userId) {
        item = { ...item, ...state.form.data }
      }
      return item
    })
  }

  // 重置表单
  function resetForm() {
    state.formDatas = []
  }

  // 获取人员列表
  async function getUser() {
    const api = await proxy.$api();
    const res = await api.api.userRest.userTreeData.request({ orgId: props.projectOrgId});
    if(res && res.success) {
      // 过滤根组织
      if(res.result && res.result.length > 1) {
        res.result.forEach((item: any) => {
          item.pid = item.parentId
          item.value = item.id
          item.label = item.name
          if (item.parentId) {
            if (!res.result.find((itm: any) => itm.id === item.parentId && itm.type === "org")) {
              delete item['parentId']
            }
          }
        })
      }
      state.userList = res.result;
      // 组装参数
      state.form.list[0].data = treeListUtil(res.result);
      // const temp = []
      // if (state.form.data.userIds) {
      //   state.form.data.userIds.forEach(function(item) {
      //     temp.push('user' + item)
      //   })
      // }
      // this.userId = temp[0]
    }
  }

  function treeListUtil(data: any, parentId?: number) {
    const itemArr = [] as any[]
    for (let i = 0; i < data.length; i++) {
      const node = data[i] as any
      if (node.parentId === parentId) {
        if (node.type === 'user') {
          if ((node.id.toString()).indexOf('user') === -1) {
            node.id = node.type + node.id
          }
        } else {
          if (treeListUtil(data, node.id).length > 0) {
            node.children = treeListUtil(data, node.id)
          } else {
            node.disabled = true
            // node.isDisabled = true
          }
        }
        itemArr.push(node)
      }
    }
    return itemArr
  }

  // 获取角色列表
  async function getRoleList() {
    const queryParam = {
      currPage: 1,
      pageSize: 999,
      params: {
        projectId: props.projectId
      }
    }
    const api = await proxy.$api();
    const res = await api.api.projectPrivilegeRest.projectRoleList.request(queryParam);
    if(res && res.success) {
      res.result.list.forEach((item: any) => {
        item.label = item.name;
        item.value = item.id;
      })
      state.form.list[2].options = res.result.list;
    }
  }

  // 编辑
  function updateUser(val: any) {
    getUser();
    state.form.data = { ...val.row, userIds: [val.row.userId] }
    state.dialog = {
      title: '编辑',
      visible: true,
      type: 'update',
      ico: 'icon-wenbenshuru'
    }
  }

  // 删除
  function deleteUser(val: any) {
    ElMessageBox.confirm('是否确定删除该记录?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(() => {
        state.data.splice(val.$index, 1)
        emit('update:userList', state.data)
      })
  }

  // 获取权限
  async function privilege(val: any) {
    state.savePrivilegesForm.projectUserId = val.row.id;
    const api = await proxy.$api();
    // 获取权限列表
    const res1 = await api.api.projectPrivilegeRest.projectPrivileges.request({ projectId: props.projectId});
    if(res1 && res1.success) {
      state.privilegesList = res1.result;
      state.privilegesKey = [];
      state.privilegeVisible = true;
    } else {
      if(res1) ElMessage.error(res1.message);
    }
    // 获取人员权限
    const res2 = await api.api.projectAuthRest.projectUserPrivileges.request({ projectId: props.projectId, projectUserId: val.row.id });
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
    const res = await api.api.projectAuthRest.configProjectUserPrivileges.request(state.savePrivilegesForm);
    if(res && res.success) {
      ElMessage.success(res.message);
      state.privilegeVisible = false;
    } else {
      // state.privilegeVisible = false;
      if(res) ElMessage.error(res.message);
    }
  }
</script>
<style lang="scss" scoped>
// @use '@/styles/variables.module.scss' as *;
.projectOrgUserListDiv {
  width: 100%;
  height: calc(100% - 109px);
  .peopleOrg {
    width: 100%;
    height: 110.5px;
    background: no-repeat url(../../../../assets/img/peopleOrg.png);
    background-size: 100% 100%;
    span {
      font-size: 20px;
      font-weight: bold;
      color: var(--el-text-color-base);
      letter-spacing: 5px;
      padding: 36px 36px 47px 70px;
      display: inline-block;
    }
    .addButton {
      float: right;
      width: 138px;
      height: 42px;
      margin: 34px 38px 35px 36px;
      background-color: rgba(255, 255, 255, 1);
      box-shadow: 0 3px 6px 1px var(--box-shadow-button);
      font-size: 16px;
      font-weight: bold;
      color: var(--el-color-primary);
    }
  }
  
  .proOrgList {
    height: calc(100% - 132.5px);
    :deep(.el-table) {
      height: calc(100% - 60px);
      :deep(.el-scrollbar__view) {
        height: 100%;
      }
    }
  }
}
</style>