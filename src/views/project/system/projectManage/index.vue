<template>
  <div class="app-container">
    <MyCard title="项目管理" class="proMyCard">
      <table-list  highlight-current-row @expand-change="expandChange" :row-class-name="tableRowClass"  :columns="columns" :data="data" :rowKey="'id'" :loading="loading" class="treeTable" :tooltip-effect="'light'"></table-list>
      <!-- <tree-table :columns="columns" :data="data" :loading="loading"></tree-table> -->
    </MyCard>
    <!-- 添加弹框 -->
    <el-dialog :title="dialog.title" v-model="dialog.visible" :close-on-click-modal="false" draggable>
      <template #header v-if="dialog.ico">
        <div class="my-header">
          <i class="icon iconfont" :class="dialog.ico"></i>
          <h4>{{ dialog.title }}</h4>
          <ExtendInfoBtn v-if="dialog.type !== 'create'" :definition="app.definition" :currExampleObject="currExampleObject"/>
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
  </div>
</template>
<script lang="ts">
export default {
  name: 'ProjectManage'
}
</script>
<script setup lang="ts">
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
import { onMounted, reactive, toRefs, getCurrentInstance, h, ref } from 'vue'
import { sessionStorage } from '@/utils/storage'
import { api } from '@/api/api';
import { ElMessage, ElMessageBox } from 'element-plus';
import { parseTime, deepCloneArray, transformTozTreeFormat, expandChange, tableRowClass } from '@/utils';
import { FormConfig, FormRef, Project, ProjectPageResult } from '@/types';
import TreeTableSearch from '@/utils/treeTableSearch';
import rootNode from '@/assets/img/rootnode.png'
import useStore from '@/store';

const {proxy}: any = getCurrentInstance();
const { app } = useStore();

const state = reactive({
  loading: false,
  params: {} as api.ProjectIdDto,
  columns: [
    {
      label: '项目名称',
      prop: 'name',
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
      label: '项目编码',
      prop: 'code'
    },
    {
      label: '备注',
      prop: 'remark'
    },
    {
      label: '创建时间',
      prop: 'createDate',
      filter: parseTime,
      render(scope: any) {
        scope.row.createDate = parseTime(scope.row.createDate)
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
          h('span', {}, scope.row.createDate)
        ])
      }
    },
    {
      isOperate: true,
      label: '操作',
      type: 'iconButton',
      fixed: 'right',
      width: 165,
      list: [
        {
          class: 'icon-xinzeng-tianjia',
          label: '添加',
          click(scope: any) {
            add(scope)
          }
        },
        {
          class: 'icon-wenbenshuru',
          label: '编辑',
          click(scope: any) {
            update(scope)
          }
        },
        {
          class: 'icon-shanchu1',
          label: '删除',
          filter(scope: any) {
            return scope.row.leaf;
          },
          click(scope: any) {
            deleteProject(scope)
          }
        }
      ]
    }
  ] as TableColumnCtx,
  data: [] as ProjectPageResult,
  orginalData: [] as ProjectPageResult,
  form: {
    list: [{
      tag: 'el-input',
      prop: 'name',
      label: '项目名称',
      span: 24,
      placeholder: '请输入项目名称',
      maxlength: '255',
      rules: [{ required: true, message: '项目名称不能为空'}]
    },{
      tag: 'el-input',
      prop: 'remark',
      label: '备注',
      span: 24,
      placeholder: '请输入项目备注',
      maxlength: '255',
      type: 'textarea'
    }] as FormConfig,
    data: {} as Project,
    isEdit: true
  },
  formRef: {} as FormRef,
  dialog: {
    title: '添加',
    visible: false,
    type: 'create',
    ico: ''
  },
  saveLoading: false,
  treeTableSearch: new TreeTableSearch({
    color: 'red',
    filterAttrs: ['name', 'code']
  })
})

const {
  loading,
  params,
  columns,
  data,
  orginalData,
  form,
  formRef,
  dialog,
  saveLoading,
  treeTableSearch
} = toRefs(state)

  // 初始化
  onMounted(() => {
    const project = sessionStorage.get('project');
    state.params.projectId = project.id;    
    getProjectList();
  })
  // 查询
  async function getProjectList() {
    state.data = [];
    state.loading = true;
    const api = await proxy.$api();
    const res = await api.api.projectRest.singleTreeData.request(state.params);
    if(res && res.success) {
      resetExpendStatus(res.result);
      state.data = transformTozTreeFormat(state.data);
      // state.data = res.result;
      state.loading = false;
    } else {
      state.loading = false;
      if(res) ElMessage.error(res.message);
    }
  }

  function resetExpendStatus(result: ProjectPageResult) {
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

  // 添加
  function add(val: any) {
    state.form.data = {};
    state.form.data.parentId = val.row.id;
    state.form.data.orgId = val.row.orgId;
    state.dialog = {
      title: '添加',
      visible: true,
      type: 'create',
      ico: 'icon-xinzeng-tianjia'
    }
  }

  // 保存
  function save() {
    state.formRef.validate!(async (valid: any) => {
      if(valid) {
        const api = await proxy.$api();
        const res = await api.api.projectRest.save.request(state.form.data);
        if(res && res.success) {
          ElMessage.success(res.message);
          state.saveLoading = false;
          state.dialog.visible = false;
          getProjectList();
        } else {
          // state.dialog.visible = false;
          state.saveLoading = false;
          if(res) ElMessage.error(res.message);
        }
      }
    })
  }

  // 编辑
  let currExampleObject = ref<any>({})
  function update(val: any) {
    state.form.data = currExampleObject.value = {...val.row};
    state.dialog = {
      title: '编辑',
      visible: true,
      type: 'update',
      ico: 'icon-wenbenshuru'
    }
  }

  // 删除
  async function deleteProject(val: any) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async () => {
        const api = await proxy.$api();
        const res = await api.api.projectRest.remove.request({id: val.row.id});
        if(res && res.success) {
          ElMessage.success(res.message);
          getProjectList();
        } else {
          ElMessage.error(res.message);
        }
     })
  }
</script>
<style lang="scss" scoped>
.proMyCard {
  :deep(.el-card__body) {
    .table {
    // display: none;
      padding-bottom: 0;
      display: block;
    }
  }
  
}
</style>