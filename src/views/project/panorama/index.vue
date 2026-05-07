<template>
  <div class="app-container panorama-container">
    <MyCard title="全景球管理">
      <search-bar v-model="queryParams.params" :list="searchConfig" @search="getPanoramaList" @reset="resetSearch">
        <template #right>
          <div>
            <el-button type="primary" class="add" @click="addPanorama">
              添加
            </el-button>
          </div>
        </template>
      </search-bar>
      <table-list  highlight-current-row :data="panoramaList" :columns="columns" :loading="loading" class="userlist" :tooltip-effect="'light'" stripe></table-list>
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
  </div>
</template>
<script lang="ts">
export default {
  name: 'Panorama'
}
</script>
<script setup lang="ts">
import { getCurrentInstance, h, onMounted, reactive, ref, toRefs } from 'vue';
import { FormConfig, FormRef, MonitorTreeQuery, paginationObject, PanoramaQueryParam, Project } from '@/types';
import { TableColumnsCtx } from '@suit/components-front/packages/Table/src/types';
import { listToTree, parseTime } from '@/utils';
import { useRouter } from 'vue-router';
import { ElMessage, ElMessageBox } from 'element-plus'
import { sessionStorage } from '@/utils/storage';
import moment from 'moment';
const router = useRouter();
const { proxy }: any = getCurrentInstance();

const state = reactive({
  loading: false,
  // 总条数
  total: 0,
  project: {} as Project,
  pageSizes: [10, 15, 50, 100],
  panoramaList: [
    {
      name: '测试',
      recordCreateDate: 1686042403555,
      recordUpdateDate: 1686042403555,
    }
  ] as any,
  // 查询参数
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {
      projectId: undefined
    },
    sortRule : 'recordCreateDate:desc'    
  } as PanoramaQueryParam,
  // 弹框
  dialog: {
    title: '',
    visible: false,
    type: 'create',
    ico: ''
  },
  searchConfig: [
    {
      tag: 'el-input',
      prop: 'name',
      placeholder: '名称',
      maxlength: "30",
      clearable: true,
    }
  ],
  columns: [
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
    {
      prop: 'name',
      label: '名称'
    },
    {
      label: '拍摄时间',
      prop: 'recordCreateDate',
      sortable: true,
      render(scope: any) {
        if(scope.row.photoDate) {
          scope.row.photoDate = moment(scope.row.photoDate).format('YYYY-MM-DD')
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
            h('span', {}, scope.row.photoDate)
          ])
        }
      }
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
      label: '更新时间',
      prop: 'recordUpdateDate',
      filter: parseTime,
      sortable: true,
      render(scope: any) {
        scope.row.recordUpdateDate = parseTime(scope.row.recordUpdateDate)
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
          h('span', {}, scope.row.recordUpdateDate)
        ])
      }
    },
    {
      isOperate: true,
      label: '操作',
      type: 'iconButton',
      fixed: 'right',
      width: 172,
      list: [
        {
          class: 'icon-a-lianhe129',
          label: '全景图设置',
          click(scope: any) {
            // 跳转至全景图设置页面
            goPanoConfig(scope)
          }
        },
        {
          class: 'icon-wenbenshuru',
          label: '编辑',
          click(scope: any) {
            updatePanorama(scope)
          }
        },
        {
          class: 'icon-shanchu1',
          label: '删除',
          click(scope: any) {
            deletePanorama(scope)
          }
        }
      ]
    }
  ] as TableColumnsCtx,
  saveLoading: false,
  // 添加表单
  form: {
    list: [{
      tag: 'el-input',
      prop: 'name',
      label: '名称',
      placeholder: '请输入名称',
      maxlength: "30",
      span: 24,
      rules: [{ required: true, message: '请填写名称' }]
    },{
      tag: 'el-date-picker',
      prop: 'photoDate',
      label: '拍摄时间',
      span: 24,
      placeholder: '请选择拍摄时间',
      rules: [{ required: true, message: '请选择拍摄时间' }]
    },{
      tag: 'el-tree-select',
      prop: 'structureId',
      label: '分解结构',
      span: 24,
      placeholder: '请选择分解结构',
      data: [],
      popperClass: 'FJ_structure',
      renderAfterExpand: false,
      clearable: true
    }] as FormConfig,
    data: {} as any,
    isEdit: true
  },
  formRef: {} as FormRef,
})

const {
  loading,
  total,
  pageSizes,
  panoramaList,
  queryParams,
  dialog,
  searchConfig,
  columns,
  saveLoading,
  form,
  formRef
} = toRefs(state)

  onMounted(() => {    
    state.project = sessionStorage.get('project');
    getPanoramaList();
    getStructureList();
  })

  // 分页
  function currentChange(val: paginationObject) {
    state.queryParams.currPage = val.page;
    state.queryParams.pageSize = val.limit;
    getPanoramaList();
  }

  // 重置
  function resetSearch() {
    state.queryParams = {
      currPage: 1,
      pageSize: 10,
      params: {
      }
    }
    getPanoramaList();
  }

  // table - 分页查询
  async function getPanoramaList() {
    state.loading = true;
    const api = await proxy.$api();
    if(state.queryParams.params.name === ''){
      state.queryParams.params = {}
    }
    state.queryParams.params.projectId = state.project.id;
    const res = await api.api.panoramaRest.list.request(state.queryParams);
    if(res && res.success) {
      state.panoramaList = res.result.list;
      state.total = res.result.total;
      state.loading = false;
    } else {
      state.loading = false;
      if(res) ElMessage.error(res.message);
    }
  }

  // 添加
  function addPanorama() {
    state.form.data = {
      name: ''
    }
    state.dialog = {
      title: '添加',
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
        state.form.data.photoDate = new Date(state.form.data.photoDate).getTime()
        const api = await proxy.$api();
        const res = await  api.api.panoramaRest.save.request(state.form.data);
        if(res && res.success) {   
          getPanoramaList();
          state.saveLoading = false;
          ElMessage.success(res.message);
          state.dialog.visible = false;
        } else {
          state.saveLoading = false;
          if(res) ElMessage.error(res.message);
        }
      }
    })
  }

  // 编辑
  function updatePanorama(val: any) {
    state.dialog = {
      title: '编辑全景球',
      visible: true,
      type: 'create',
      ico: 'icon-wenbenshuru'
    }
    state.form.data = {...val.row}
  }

  // 删除
  function deletePanorama(val: any) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async() => {
        const api = await proxy.$api();
        const res = await api.api.panoramaRest.remove.request({id: val.row.id});
        if(res && res.success) {
          ElMessage.success(res.message);
          getPanoramaList();
        } else {
          ElMessage.error(res.message);
        }
      })
  }

  // 跳转到全景图配置
  function goPanoConfig(val: any) {
    sessionStorage.set('panoramaImgMsg',val.row)
    router.push({ path: '/panorama/panoConfig'});
  }

  // 查询异步树
  let data = ref<any[]>([]);
  let monitorTreeParam = ref<MonitorTreeQuery>({});
  async function treeData(node: any, resolve: any) {
    const api = await proxy.$api();
    if(node.level === 0) data.value = [{ id: state.project.id, name: state.project.name, type: 'project', leaf: false, children: [] }]
    monitorTreeParam.value = {
      id: node.level !== 0 ? node.data.id : state.project.id ? state.project.id : undefined,
      type: node.level === 0 ? 'project' : node.data.type
    }
    const res = await api.api.monitorRest.treeData.request(monitorTreeParam.value);
    if(res && res.success) {
      if(node.level === 0) {
        if(res.result.length > 0) {
          data.value[0].children = res.result.filter((item: any) => item.type !== 'device');
        } else {
          data.value[0].leaf = true;
        }
        return resolve(data.value)
      } else {
        return resolve(res.result)
      }
    } 
  }

  // 获取结构列表
  async function getStructureList() {
    const api = await proxy.$api();
    const res = await api.api.projectRest.structureList.request({projectId: state.project.id});
    if(res && res.success) {
      res.result.forEach((item: any) => {
        item.pid = item.parentId,
        item.value = item.id,
        item.label = item.name
      });
      state.form.list[2].data = listToTree(res.result as any);
    } else {
      ElMessage.error(res.message);
    }
  }
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
// 弹窗出现滚动条
:deep .el-dialog .el-dialog__body{
  overflow: visible;
}
</style>