<template>
  <!-- 用户组织职责弹框 -->
  <el-dialog title="用户组织职责" :modelValue="visible" :close-on-click-modal="false" @update:modelValue="updateShow" draggable class="el-dialog_two">
    <template #header v-if="ico">
      <div class="my-header">
        <i class="icon iconfont" :class="ico"></i>
        <h4>用户组织职责</h4>
      </div>
    </template>
    <!-- 查询 -->
    <!-- <search-bar v-model="queryParams.params" :list="searchConfig" @search="getOrgDutyList" @reset="resetSearch">
      <template #right>
        <div>
          <el-button type="primary" @click="addOrgDuty">
            添加
          </el-button>
        </div>
      </template>
    </search-bar> -->
    <el-button type="primary" @click="addOrgDuty">
      添加
    </el-button>
    <!-- 表格 -->
    <table-list :columns="columns" :data="orgDutyList" class="dataTable" highlight-current-row></table-list>
    <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" @pagination="currentChange"></Pagination>
    <!-- 添加弹框 -->
    <el-dialog :title="dialog.title" v-model="dialog.visible" :close-on-click-modal="false" draggable class="duty-dialog">
      <template #header v-if="dialog.ico !== ''">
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
      />
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialog.visible=false">取 消</el-button>
          <el-button type="primary" :loading="saveLoading" @click="saveOrgDuty">保存</el-button>
        </div>
      </template>
    </el-dialog>
  </el-dialog>
</template>
<script lang="ts">
export default {
  name: 'OrgDuty'
}
</script>
<script setup lang="ts">
import { getNameByCode } from '@/utils';
import { FormConfig, FormRef, MeasurePageResult, Org, OrgDutyQueryParam, paginationObject } from '@/types';
import { reactive, toRefs, getCurrentInstance, onMounted, ref, watch, h, PropType } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import rootNode from '@/assets/img/rootnode.png'
import useStore from '@/store';
import { api } from '@/api/api';
import { TableColumnsCtx } from '@suit/components-front/packages/Table/src/types';

const { proxy }: any = getCurrentInstance();
const { app } = useStore();

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  org: {
    type: Object as PropType<Org>,
    default: () => {}
  },
  ico: {
    type: String,
    default: ''
  }
})
const emit = defineEmits(['update:visible'])

const state = reactive({
  // 查询
  searchConfig: [
    {
      tag: 's-select',
      prop: 'duty',
      placeholder: '请选择职务',
      options: app.dictMap['user_org_duty'].map((i: any) => ({ label: i.name, value: i.code})),
      clearable: true
    },
    {
      tag: 's-select',
      prop: 'sysUserId',
      placeholder: '请选择用户',
      options: [],
      clearable: true
    }
  ] as FormConfig,
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {
      sysUserId: undefined,
      duty: '',
      sysOrgId: undefined
    }
  } as OrgDutyQueryParam,
  columns: [
    {
      prop: 'sysOrgName',
      label: '组织名称',
      render(scope: any) {
        if(scope.row.treeLevel === 1) {
          return h('div', {}, [
          h('img', {
            style:'margin-right: 10px; object-fit: cover; height: 16px;',
            src: rootNode } ),
          h('span', {}, scope.row.sysOrgName)
        ])
        } else {
          return h('div', {}, [
          h('span', {}, scope.row.sysOrgName)
          ])
        }
      }
    },
    {
      prop: 'duty',
      label: '职务',
      filter: getNameByCode,
      filterParams: ['user_org_duty']
    },
    {
      prop: 'sysUserName',
      label: '用户名称'
    },
    {
      isOperate: true,
      label: '操作',
      fixed: 'right',
      width: 150,
      list: [
        {
          class: 'icon-wenbenshuru',
          label: '编辑',
          privilege: 'P_sblx_bjcd',
          click(scope: any) {
            updateOrgDuty(scope)
          }
        },
        {
          class: 'icon-shanchu1',
          label: '删除',
          privilege: 'P_sblx_sccd',
          click(scope: any) {
            deleteOrgDuty(scope)
          }
        }
      ]
    }
  ] as TableColumnsCtx,
  orgDutyList: [] as MeasurePageResult,
  // 添加
  dialog: {
    title: '添加',
    visible: false,
    type: 'create',
    ico: ''
  },
  saveLoading: false,
  form: {
    list: [{
      tag: 'el-input',
      prop: 'name',
      label: '名称',
      span: 24,
      placeholder: '请输入名称',
      maxlength: '255'
    }, {
      label:'组织职责',
      tag: 's-select',
      prop: 'duty',
      placeholder: '请选择组织职责',
      options: app.dictMap['user_org_duty'].map((i: any) => ({ label: i.name, value: i.code})),
      clearable: true,
      span: 24,
      rules: [{ required: true, message: '组织职责不能为空'}]
    },{
      label:'人员',
      tag: 's-select',
      prop: 'sysUserId',
      placeholder: '请选择人员',
      options: [],
      clearable: true,
      span: 24,
      rules: [{ required: true, message: '人员不能为空'}]
    }] as FormConfig,
    data: {} as api.SysOrgDuty,
    isEdit: true
  },
  formRef: {} as FormRef,
})

const {
  searchConfig,
  queryParams,
  columns,
  orgDutyList,
  dialog,
  saveLoading,
  form,
  formRef
} = toRefs(state)

  function updateShow(val: boolean) {
    emit('update:visible', val)
  }

  onMounted(() => {

  })

  watch(
    () => props.visible,
    (newVal) => {
      if(newVal) {
        queryParams.value.params.sysOrgId = props.org.id;
        getOrgDutyList();
        getUserListByOrgId(props.org.id);
      }
    },
    {
      deep: true,
      immediate: true
    }
  )

  /**
   * 分页方法
   */
  function currentChange(val: paginationObject) {
    state.queryParams.currPage = val.page;
    state.queryParams.pageSize = val.limit;
    getOrgDutyList();
  }

  // 查询
  let total = ref<number>(0);
  async function getOrgDutyList() {
    const api = await proxy.$api();
    const res = await api.api.orgRest.orgDutyList.request(state.queryParams);
    if(res && res.success) {
      state.orgDutyList = res.result.list;
      total.value = res.result.total;
    } else {
      ElMessage.error(res.message)
    }
  }

  // 重置
  function resetSearch() {
    state.queryParams = {
      currPage: 1,
      pageSize: 10,
      params: {
        sysUserId: undefined,
        duty: '',
        sysOrgId: props.org.id
      }
    }
    getOrgDutyList();
  }

  // 添加
  function addOrgDuty(val: any) {
    state.form.data = {
      sysOrgId: props.org.id,
      sysOrgName: props.org.name
    };
    state.dialog = {
      title: '添加',
      visible: true,
      type: 'create',
      ico: 'icon-tianjia1'
    }
  }

  // 编辑
  async function updateOrgDuty(val: any) {
    state.form.data = {...val.row}
    state.dialog = {
      title: '编辑',
      visible: true,
      type: 'update',
      ico: 'icon-wenbenshuru'
    }
  }

  // 保存用户组织职责
  function saveOrgDuty() {
    formRef.value.validate!(async (valid:any) => {
      if(valid) {
        state.saveLoading = true
        const api = await proxy.$api();
        const res = await api.api.orgRest.saveOrgDuty.request(state.form.data);
        if(res && res.success) {
          state.saveLoading = false;
          ElMessage.success(res.message);
          state.dialog.visible = false;
          getOrgDutyList();
        } else {
          state.saveLoading = false;
          if(res) ElMessage.error(res.message);
          // state.dialog.visible = false;
        }
      }
    })
  }

  // 获取当前组织下的人员列表
  async function getUserListByOrgId(orgId?: number) {
    const api = await proxy.$api();
    const res = await api.api.userRest.orgSelfUsers.request({orgId});
    if(res && res.success) {
      searchConfig.value[1].options = form.value.list[2].options = res.result.map((item) => {
        return {
          label: item.name, 
          value: item.id
        }
      });
    } else {
      searchConfig.value[1].options = form.value.list[2].options = [];
    }
  }


  // 删除
  function deleteOrgDuty(val: any) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async () => {
        const api = await proxy.$api();
        const res = await api.api.orgRest.delOrgDuty.request({id: val.row.id});
        if(res && res.success) {
          ElMessage.success(res.message);
          getOrgDutyList();
        } else {
          ElMessage.error(res.message);
        }
      })
  }
</script>
<style lang="scss">
.duty-dialog {
  .el-form {
    .el-row:first-child .el-col:nth-child(2) .el-form-item--default {
      margin-top: 30px !important;
    }
  }
}

</style>
  