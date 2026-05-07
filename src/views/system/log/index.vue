<template>
  <div class="app-container">
    <MyCard title="日志">
      <search-bar v-model="queryParams.params" :list="searchConfig" @search="search" @reset="resetSearch">
      </search-bar>
      <table-list  highlight-current-row :columns="columns" :data="logList" :loading="loading" :tooltip-effect="'light'" stripe></table-list>
      <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="pageSizes" @pagination="currentChange"></Pagination>
      <!-- 查看 -->
      <el-dialog :title="dialog.title" v-model="dialog.visible" :close-on-click-modal="false" draggable class="dialog_look dialog_see">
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
        </div>
      </template>
      </el-dialog>
    </MyCard>
  </div>
</template>
<script lang="ts">
export default {
  name: 'log'
}
</script>
<script setup lang="ts">
import { TableColumnsCtx } from '@suit/components-front/packages/Table/src/types'
import { getCurrentInstance, onMounted, reactive, toRefs, h } from 'vue'
import { FormConfig, LogPageResult, LogQueryParam, paginationObject, FormRef } from '@/types'
import { ElMessage } from 'element-plus'
import { api } from '@/api/api'
import { parseTime } from '@/utils'

const { proxy }:any = getCurrentInstance();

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
      name: '',
      startTime: '',
      endTime: ''
    }
  } as LogQueryParam,
  columns: [
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
    {
      label: '用户',
      prop: 'name',
    },
    {
      label: 'IP',
      prop: 'ip',
    },
    {
      label: '访问路径',
      prop: 'path',
    },
    {
      label: '描述',
      prop: 'remark',
    },
    {
      label: '时间',
      prop: 'logDate',
      filter: parseTime,
      render(scope: any) {
        scope.row.logDate = parseTime(scope.row.logDate)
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
          h('span', {}, scope.row.logDate)
        ])
      }
    },
    {
      label: '状态',
      prop: 'success',
      width: 108,
      render(scope: any) {
        if(scope.row.success === undefined) {
          return
        }
        let text = ""
        let divStyle = {
          width: '68px',
          'line-height': '26px',
          background: '#dff2e1',
          color: '#61BD68',
          display: 'block',
          'border-radius': '20px',
          'text-align': 'center'
        }
        let iconStyle = {
          fontSize: '15px',
          color: '#61BD68 !important',
          'margin-right': '4px'
        }
        if(scope.row.success){
          text = "成功"
          return h('div', {
            style: divStyle
          }, [
            h('i', {
              class: 'icon iconfont icon-chenggong',
              style: iconStyle
            }),
            text
          ])
        } else {
          text = "失败"
          divStyle.background = '#FFDDDD'
          divStyle.color = iconStyle.color = '#FF5858'
          return h('div', {
            style: divStyle
          }, [
            h('i', {
              class: 'icon iconfont icon-shibai1',
              style: iconStyle
            }),
            text
          ])
        }
      }
    },
    {
      label: '操作',
      isOperate: true,
      fixed: 'right',
      width: 98,
      list: [
        {
          class: 'icon-details_fill',
          label: '查看',
          click(scope: any) {
            state.dialog.visible = true
            state.dialog.ico = 'icon-details_fill'
            state.form.data = {...scope.row}
          }
        }
      ],
    },
  ] as TableColumnsCtx,
  logList: [] as LogPageResult[],
  searchConfig: [
    {
      tag: 'el-input',
      prop: 'name',
      placeholder: '用户',
      maxlength: '255',
      clearable: true
    },
    {
      tag: 'el-date-picker',
      prop: 'startEndDate',
      type: 'datetimerange',
      startPlaceholder: '开始日期',
      endPlaceholder: '结束日期'
    }
  ] as FormConfig,
  // 查看弹框
  dialog: {
    title: '查看',
    visible: false,
    ico: ''
  },
  form: {
    list: [{
      prop: 'name',
      label: '用户'
    }, {
      prop: 'code',
      label: '用户名'
    }, {
      prop: 'logDate',
      label: '时间',
      viewFilter: 'time|YYYY-MM-DD HH:MM:ss'
    }, {
      prop: 'ip',
      label: 'IP地址'
    }, {
      prop: 'path',
      label: '访问路径',
      span: 24
    }, {
      prop: 'param',
      label: '参数',
      span: 24
    }, {
      prop: 'remark',
      label: '描述',
      span: 24
    }] as FormConfig,
    data: {} as api.AuditLog,
    isEdit: false
  },
  formRef: {} as FormRef
})

const {
  loading,
  total,
  pageSizes,
  queryParams,
  columns,
  logList,
  searchConfig,
  dialog,
  form,
  formRef
} = toRefs(state)

  // 初始化
  onMounted(() => {
    getLogList();
  })

  // 查询接口
  async function getLogList() {
    state.loading = true;
    const api = await proxy.$api();
    const res = await api.api.logRest.list.request(state.queryParams);
    if(res && res.success) {
      state.logList= res.result.list;
      state.total = res.result.total;
      state.loading = false;
    } else {
      state.loading = false;
      if(res) ElMessage.error(res.message);
    }
  }

  // 分页方法
  function currentChange(val: paginationObject) {
    state.queryParams.currPage = val.page;
    state.queryParams.pageSize = val.limit;
    getLogList();
  }

  // 重置
  function resetSearch() {
    state.queryParams = {
      currPage: 1,
      pageSize: 10,
      params: {
        name: '',
        startTime: '',
        endTime: ''
      }
    }
    getLogList();
  }

  // 查询
  function search() {
    const startEndDate = state.queryParams.params.startEndDate;
    if (startEndDate) {
      state.queryParams.params.startTime = startEndDate[0];
      state.queryParams.params.endTime = startEndDate[1];
    } else {
      state.queryParams.params.startTime = '';
      state.queryParams.params.endTime = '';
    }
    getLogList();
  } 
</script>
<style lang="scss" scoped>
// 查询按钮图标错乱修正
:deep(.searchBarWrapper > .flex:last-child > div) {
  .el-button:first-child {
    span:before {
      content: '';
      display: block;
      width: 15px;
      height: 15px;
      background: url('@/assets/img/searchBar/search.png');
      background-size: cover;
      margin-right: 6px;
    }
  }
}
</style>