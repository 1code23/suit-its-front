<template>
    <div class="associated-container">
        <div class="associated-header">
            <el-row>
                <el-col :span="8">
                    <span>班组名称：</span>
                    <span>{{ group.name }}</span>
                </el-col>
                <el-col :span="8">
                    <span>归属组织：</span>
                    <span>{{ group.orgName }}</span>
                </el-col>
            </el-row>
        </div>
        <div>
            <el-button type="primary" @click="addUsers">关联用户</el-button>
            <!-- <el-button type="primary" @click="moveMulti">批量移除</el-button> -->
        </div>
        <table-list  highlight-current-row :data="groupUsersList" :columns="columns" :loading="loading" class="groupUsersList" :tooltip-effect="'light'" stripe></table-list>
<!--        <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="pageSizes" @pagination="currentChange"></Pagination>-->

      <!-- 关联用户弹框 -->
      <el-dialog title="关联用户" v-model="userVisible" class="el-dialog_fourH associated-dialog" draggable>
        <template #header>
        </template>
        <users ref="userRef" :groupId="groupId" :bindList="bindList" :selectIds="groupUsersList.map(item => item.userId) || []" v-if="userVisible"></users>
        <template #footer>
            <div class="dialog-footer">
            <el-button @click="userVisible=false">取 消</el-button>
            <el-button type="primary" :loading="saveLoading" @click="confirm">确定</el-button>
            </div>
      </template>
      </el-dialog>
    </div>
  </template>

  <!-- setup 无法设置组件名称，组件名称keepAlive必须 -->
  <script lang="ts">
  export default {
    name: 'user'
  };
  </script>

  <script setup lang="ts">
  // Vue依赖
  import {
    reactive,
    onMounted,
    getCurrentInstance,
    toRefs,
    resolveComponent,
    h,
    nextTick,
    ref,
PropType,
watch
  } from 'vue';

  // 导入类型
  import {
    paginationObject,
    FormConfig,
    Org
  } from '@/types';
  import {TableColumnsCtx} from "@suit/components-front/packages/Table/src/types";
  import {parseTime, listToTree} from '@/utils';
  import {api} from '@/api/api';
  import { ElMessage, ElMessageBox } from 'element-plus';
  import users from './users.vue'

  import useStore from '@/store';
import { emitKeypressEvents } from 'readline';

  const { app } = useStore();
  const { proxy }: any = getCurrentInstance();
  const emits = defineEmits([ 'updateList'])
  const state = reactive({
    // 遮罩层
    loading: true,
    // 总条数
    total: 0,
    pageSizes: [10, 15, 50, 100],
    // 用户分页数据
    groupUsersList: [] as any,
    bindList: [] as any,
    // 查询参数
    queryParams: {
      currPage: 1,
      pageSize: 10,
      params: {
        id: '',
      }
    } as any,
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
        prop: 'name',
        label: '班组名称',
        span: 24,
        placeholder: '请输入班组名称',
        maxlength: '255',
        rules: [{ required: true, message: '请填写班组名称'}]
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
      },{
        type: 'textarea',
        tag: 'el-input',
        prop: 'detail',
        label: '班组描述',
        span: 24,
        placeholder: '请输入班组描述',
        maxlength: '300',
      }] as FormConfig,
      data: {} as api.OpWorkingTeam,
      isEdit: true
    },
    columns: [
    // {
    //     type: 'selection',
    //     seletable: 'selectable',
    //     width: 80
    // },
      {
        label: '序号',
        render(scope: any) {
          return h('span', {}, scope.$index+1)
        }
      },
      {
        prop: 'name',
        label: '姓名',
      },
      {
        label: '电话',
        prop: 'mobile'
      },
      {
        label: '归属组织',
        prop: 'orgName'
      },
      {
        label: '是否班组负责人',
        prop: 'isGroupLeader',
        render(scope: any) {
          return scope.row.isGroupLeader ? '是' : '否'
        }
      },
      {
        isOperate: true,
        label: '操作',
        type: 'iconButton',
        fixed: 'right',
        width: 195,
        list: [
        {
            class: 'icon-shanchu1',
            label: '删除',
            click(scope: any) {
              del(scope);
            }
          }

        ]
      }
    ] as TableColumnsCtx,
    userVisible: false,
    saveLoading: false,
  });

  const {
    loading,
    queryParams,
    dialog,
    form,
    groupUsersList,
    bindList,
    total,
    pageSizes,
    columns,
    userVisible,
    saveLoading,
  } = toRefs(state);
  let userRef = ref()

  const props = defineProps({
    group: {
        // type: api.OpWorkingTeam,
        type: Object as PropType<any>,
        defalut: () => {}
    },
    groupId: {
        type: Number as PropType<any>,
        default: 0
    }
  })


watch(() => props.group, (newV) => {

  }, {immediate: true})

watch(() => props.groupId, (newV) => {
    loadData()
  }, {immediate: true})
  function addUsers() {
    userVisible.value = true
  }
  function moveMulti() {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async () => {
        const api = await proxy.$api();
        // const res = await api.api.opWorkingTeamRest.remove.request({id: val.row.id});
        // if(res && res.success) {
        //   ElMessage.success(res.message);
        //   loadData();
        // } else {
        //   ElMessage.error(res.message);
        // }
      })
  }
    /**
     * 列表查询
     **/
    async function handleQuery() {
      state.loading = true;
      if(props.groupId) {
        state.queryParams.params.id = props.groupId
      } else {
        state.loading = false;
        return
      }
      const api = await proxy.$api();
      const res = await api.api.opWorkingTeamRest.listBindUsers.request(state.queryParams);
      if(res && res.success) {
        const resultList = res.result?res.result.list: []
        state.groupUsersList = resultList;
        state.bindList = resultList.filter(item => item.isGroupLeader).map(item => item.userId)
        state.total = res.result? res.result.total : 0;
        state.loading = false;
      } else {
        state.groupUsersList = []
        state.bindList = []
        state.loading = false;
        if(res) ElMessage.error(res.message);
      }
    }
    /**
     * 分页方法
     */
    function currentChange(val: paginationObject) {
      state.queryParams.currPage = val.page;
      state.queryParams.pageSize = val.limit;
      handleQuery();
    }

    onMounted(() => {
      loadData();
    })
    /**
     * 初始化数据
     */
     function loadData() {
      // 初始化用户列表数据
      handleQuery();
    }
  function del(val: any) {
    // 删除
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async () => {
        const api = await proxy.$api();
        const res = await api.api.opUserWorkingTeamRest.remove.request({id: val.row.id});
        if(res && res.success) {
          ElMessage.success(res.message);
          loadData();
        } else {
          ElMessage.error(res.message);
        }
      })
  }
  async function confirm() {
    console.log('selectedUsers:', userRef.value.selectedUsers)
    const selectUsers = userRef.value.selectedUsers
    if(selectUsers.length) {
        const userList: any = []
        selectUsers.forEach((it: any) => {
            userList.push({ sysUserId: it.id, isGroupLeader: !!it.isGroupLeader })
        })

        state.saveLoading = true;
        const bindUsers = {
            id: props.groupId, //班组id
            userList: userList
        }
        const api = await proxy.$api();
        const res = await api.api.opWorkingTeamRest.bind.request(bindUsers);
        if(res && res.success) {
            state.saveLoading = false;
            userVisible.value = false
            ElMessage.success(res.message);
            loadData();
            emits('updateList')
        } else {
            state.saveLoading = false;
            if(res) ElMessage.error(res.message);
            // state.dialog.visible = false;
        }
    } else {
        userVisible.value = false
        return
    }

  }
  </script>
  <style lang="scss">

  .associated-dialog {
    .el-dialog__body {
        overflow: hidden;
    }
  }
</style>
  <style scoped rel="stylesheet/scss" lang="scss" >
  .associated-container {
    .associated-header {
        height: 32px;
    }
    .add {
      width: 100px;
    }
  }
  .groupUsersList {
    :deep(.cell) {
      div {
        display: flex;
      }
    }
  }
  </style>
