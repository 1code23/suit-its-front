<template>
  <div class="app-container">
    <MyCard title="视图列表" class="title">
      <el-button type="primary" @click="addView"> 添加 </el-button>
      <table-list
        highlight-current-row
        :columns="columns"
        :data="viewList"
        :loading="loading"
        :tooltip-effect="'light'"
        stripe
        @sort-change="changeTableSort"
      ></table-list>
      <Pagination
        :total="total"
        :limit="queryParams.pageSize"
        :page="queryParams.currPage"
        :pageSizes="pageSizes"
        @pagination="currentChange"
      ></Pagination>
      <!-- 添加视图弹框 -->
      <el-dialog
        :title="dialog.title"
        v-model="dialog.visible"
        :close-on-click-modal="false"
        draggable
      >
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
            <el-button @click="dialog.visible = false">取 消</el-button>
            <el-button type="primary" @click="save">保存</el-button>
          </div>
        </template>
      </el-dialog>
    </MyCard>
    <ShowImg :imgUrl="imgUrl" @close="show = false" v-show="show" />
  </div>
</template>
<script lang="ts">
export default {
  name: 'viewList'
};
</script>
<script setup lang="ts">
import { onMounted, reactive, toRefs, getCurrentInstance, h, watch } from 'vue';
import {
  BimViewFormData,
  BimViewItem,
  BimViewPageResult,
  bimViewQueryParam,
  FormConfig,
  FormRef,
  paginationObject,
Project
} from '@/types';
import { sessionStorage } from '@/utils/storage';
import { ElMessage, ElMessageBox } from 'element-plus';
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
import { getNameByCode, parseTime } from '@/utils';
import { useRoute, useRouter } from 'vue-router';
import useStore from '@/store';
import noPic from '@/assets/img/noPic.png';
import lookMore from '@/assets/img/lookMore.png'
import typeImage from '@/assets/img/typeImage.png'

const { proxy }: any = getCurrentInstance();
const router = useRouter();
const route = useRoute();
const { app, cesium } = useStore();

const state = reactive({
  // 遮罩层
  loading: false,
  // 总条数
  total: 0,
  pageSizes: [10, 15, 50, 100],
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {
      name: null,
      projectId: null
    },
    sortRule: 'createDate:desc'
  } as bimViewQueryParam,
  // 视图数据
  viewList: [] as BimViewPageResult[],
  project: {} as Project,
  columns: [
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index + 1);
      }
    },
    {
      label: '视图名称',
      prop: 'name'
    },
    {
      label: '图片',
      prop: 'pic',
      render(scope: any) {
        return h('div', {
          style: {
              width: '110px',
              height: '70px',
              display:'block'
            },
        }, [
          h('img', {
            style: {
              position:'absolute',
              width: '110px',
              height: '70px',
              borderRadius: '4px'
            },
            src: scope.row.pic?app.fileUrl + 'img/' + scope.row.pic + '?size=180*180' :noPic
          }),
          h('img', {
            style: {
              position:'relative',
              left: '96px',
              top: '56px',
              width: '14px',
              height: '14px',
              display: scope.row.pic ? 'block' : 'none',
              cursor: 'pointer',
            },
            onClick: () => {
              if (scope.row.pic) {
                state.show = true;
                state.imgUrl = app.fileUrl + 'img/' + scope.row.pic;
              }
            },
            src: lookMore
          })
        ]);
      }
      // render(scope: any) {
      //   return h('div', {}, [
      //     h('i', {
      //       class: 'iconfont icon-tupian',
      //       style: {
      //         fontSize: '18px',
      //         color: '#8A969C',
      //         verticalAlign: 'bottom',
      //         marginRight: '5px',
      //         cursor: 'pointer',
      //         display: (scope.row.pic === undefined) ? 'none' : 'inline'
      //       },
      //       onClick: () => {
      //         state.show = true
      //         state.imgUrl = app.fileUrl + 'img/' + scope.row.pic
      //       }
      //     })
      //   ])
      // }
    },
    {
      label: '创建时间',
      prop: 'createDate',
      filter: parseTime,
      sortable: 'createDate',
      render(scope: any) {
        scope.row.createDate = parseTime(scope.row.createDate);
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
        ]);
      }
    },
    {
      label: '描述',
      prop: 'description'
    },
    {
      label: '操作',
      isOperate: true,
      fixed: 'right',
      width: 195,
      list: [
        {
          class: 'icon-yulan1',
          label: '视图预览',
          click(scope: any) {
            preview(scope, 'preview');
          }
        },
        {
          class: 'icon-huodongmulupeizhi',
          label: '视图配置',
          click(scope: any) {
            preview(scope, 'config');
          }
        },
        {
          class: 'icon-wenbenshuru',
          label: '编辑',
          click(scope: any) {
            updateView(scope);
          }
        },
        {
          class: 'icon-shanchu1',
          label: '删除',
          click(scope: any) {
            deleteView(scope);
          }
        }
      ]
    }
  ] as TableColumnCtx,
  form: {
    list: [
      {
        tag: 'el-input',
        prop: 'name',
        label: '视图名称',
        span: 24,
        maxlength: '255',
        rules: [{ required: true, message: '视图名称不能为空' }],
        placeholder: '请输入视图名称'
      },
      // {
      //   tag: 'el-input',
      //   prop: 'camera',
      //   label: '相机位置',
      //   span: 24,
      //   type: 'textarea',
      //   // rules: [{ required: true, message: '相机位置不能为空'}],
      //   placeholder: '请输入相机位置'
      // },
      // {
      //   tag: 'el-input',
      //   prop: 'viewInfo',
      //   label: '视图信息',
      //   span: 24,
      //   type: 'textarea',
      //   // rules: [{ required: true, message: '视图信息不能为空'}],
      //   placeholder: '请输入视图信息'
      // },
      // {
      //   tag: 'el-input',
      //   prop: 'pic',
      //   label: '图片',
      //   span: 24
      // },
      // {
      //   tag: 's-select',
      //   prop: 'type',
      //   label: '视图类型',
      //   span: 24,
      //   placeholder: '请选择视图类型',
      //   rules: [{ required: true, message: '视图类型不能为空' }],
      //   options: app.dictMap['view_type'].map((i: any) => ({
      //     label: i.name,
      //     value: i.code
      //   }))
      // },
      {
        tag: 'el-input',
        prop: 'description',
        label: '描述',
        span: 24,
        type: 'textarea',
        maxlength: '255',
        placeholder: '请输入描述'
      }
    ] as FormConfig,
    data: {} as BimViewFormData,
    isEdit: true
  },
  formRef: {} as FormRef,
  saveLoading: false,
  dialog: {
    title: '新建视图',
    visible: false,
    type: 'create',
    ico: ''
  },
  show: false,
  imgUrl: ''
});

const {
  loading,
  total,
  pageSizes,
  queryParams,
  viewList,
  project,
  columns,
  form,
  formRef,
  saveLoading,
  dialog,
  show,
  imgUrl
} = toRefs(state);

watch(
  () => route,
  (val) => {
    if(route.path === "/projectView/View") getViewData();
  },
  {
    deep: true,
    immediate: true
  }
)

// 初始化
onMounted(async () => {
  state.project = sessionStorage.get('project');
  state.queryParams.params.projectId = state.project.id;
  getViewData();
});

  // 排序
  function changeTableSort(column: any) {
    const sort = column.order === 'ascending' ? 'asc' : 'desc';
    state.queryParams.sortRule = column.prop + ':' + sort;
    getViewData();
  }


// 查询
async function getViewData() {
  state.loading = true;
  const api = await proxy.$api();
  const res = await api.api.bimViewRest.list.request(state.queryParams);
  if (res && res.success) {
    state.viewList = res.result.list;
    state.total = res.result.total;
    state.loading = false;
  } else {
    state.loading = false;
    if(res) ElMessage.error(res.message);
  }
}

// 查询所有的视图列表
async function getAllViewData() {
  const api = await proxy.$api();
  const res = await api.api.bimViewRest.list.request({
    currPage: 1,
    pageSize: 100000,
    params: {
      projectId: state.project.id
    }});
  if(res && res.success) {
    const viewObj = {} as any;
    res.result.list.forEach((item: BimViewItem) => {
      viewObj[item.id] = item.name;
    })
    sessionStorage.set('bimViewObj', { ...viewObj });
  }
}

// 分页方法
function currentChange(val: paginationObject) {
  state.queryParams.currPage = val.page;
  state.queryParams.pageSize = val.limit;
  getViewData();
}

// 添加
function addView() {
  state.form.data = {
    viewInfo: JSON.stringify({})
  };
  state.dialog = {
    title: '新建视图',
    visible: true,
    type: 'create',
    ico: 'icon-tianjia1'
  };
}

// 保存
function save() {
  state.formRef.validate!(async (validate: any) => {
    if (validate) {
      state.saveLoading = true;
      state.form.data.projectId = state.project.id;
      const api = await proxy.$api();
      const res = await api.api.bimViewRest.save.request(state.form.data);
      if (res && res.success) {
        ElMessage.success(res.message);
        state.saveLoading = false;
        state.dialog.visible = false;
        getViewData();
      } else {
        state.saveLoading = false;
        if(res) ElMessage.error(res.message);
        // state.dialog.visible = false;
      }
    }
  });
}

// 编辑
function updateView(val: any) {
  state.form.data = { ...val.row };
  state.dialog = {
    title: '编辑视图',
    visible: true,
    type: 'update',
    ico: 'icon-wenbenshuru'
  };
}

// 删除
function deleteView(val: any) {
  ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    customClass: 'warning'
  }).then(async () => {
    const api = await proxy.$api();
    const res = await api.api.bimViewRest.remove.request({ id: val.row.id });
    if (res && res.success) {
      ElMessage.success(res.message);
      getViewData();
    } else {
      ElMessage.error(res.message);
    }
  });
}

// 视图预览
function preview(val: any, type: string) {
  cesium.setIsLoading(true);
  getAllViewData();
  sessionStorage.set('bimView', { ...val.row });
  router.push({ path: '/projectView/ViewConfig', query: { type: type } });
  // 收起左侧菜单栏
  app.toggleSidebar(false);
}
</script>

<style  rel="stylesheet/scss" lang="scss" scoped>
:deep(.el-table__row) {
  height: 100px !important;
}
.MyCard {
  .el-card__body {
    & > div:nth-child(3) {
      height: calc(100% - 140px) !important;
      .el-table {
        height: 100%;
      }
      .treeTable {
        height: calc(100% + 60px);
      }
    }
  }
}
</style>

