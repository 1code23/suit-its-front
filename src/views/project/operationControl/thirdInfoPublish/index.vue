<template>
  <div class="app-container">
    <MyCard title="第三方信息发布">
      <search-bar v-model="queryParams.params" :list="searchConfig" @search="search" @reset="reset"
        class="search-style">
        <template #right>
          <el-button @click="addSend" type="primary">创建信息</el-button>
        </template></search-bar>
      <table-list highlight-current-row :data="dataList" :columns="columns" :tooltip-effect="'light'"
        stripe></table-list>
      <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage"
        :pageSizes="[10, 15, 50, 100]" @pagination="currentChange"></Pagination>
    </MyCard>
  </div>
  <publishDialog ref="controlPlanDialogRef" @updateTableList="getTableList" />
</template>
<script setup lang="ts">
import { ref, h, getCurrentInstance, onMounted } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { paginationObject, RuleChain } from "@/types";
import { getNameByCode } from '@/utils';
import useStore from "@/store";
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
import publishDialog from "./components/publishDialog.vue"
import { endianness } from 'os';
import moment from 'moment';
const queryParams = ref<any>({
  currPage: 1,
  pageSize: 10,
  params: {
    nameOrCode: '',
    projectId: app.projectId,
    publishType: ''
  }
});
const dataList = ref<Array<any>>([]);
const controlPlanDialogRef = ref<any>(null)
const total = ref<number>(0);
const searchConfig = [
  {
    tag: 's-select',
    prop: 'publishType',
    placeholder: '选择推送平台',
    width: '200px',
    maxlength: '255',
    clearable: true,
    // options: [
    //   { label: '华为V2X', value: '1' },
    //   { label: '百度地图', value: '2' },
    //   { label: '高德地图', value: '3' },
    //   // { label: '腾讯地图', value: '腾讯地图' },
    // ]
    options: app.dictMap['publish_type'].map((i: any) => ({ label: i.name, value: i.code })),
  },
  {
    tag: 'el-input',
    prop: 'nameOrCode',
    placeholder: '请输入推送名称/编号',
    maxlength: '255',
    clearable: true
  }
];
const columns = [
  {
    label: '序号',
    width: 120,
    render(scope: any) {
      return h('span', {}, scope.$index + 1);
    }
  },
  {
    prop: 'code',
    label: '推送编号'
  },
  {
    prop: 'name',
    label: '推送名称'
  },
  {
    prop: 'publishType',
    label: '推送平台',
    render(scope) {
      return getNameByCode(scope.row.publishType, 'publish_type')
    }
  },
  {
    prop: 'eventType',
    label: '关联事件',
    render(scope) {
      return scope.row.introduction
      // return scope.row.publishType+'-'+ moment(scope.row.publishDate).format('YYYY-MM-DD HH:mm:ss')
      // return scope.row.eventType.map(item => `${item.label}-${item.value}`).join(',');
    }
  },
  {
    prop: 'publishDate',
    label: '推送时间',
    render(scope) {
      return moment(scope.row.publishDate).format('YYYY-MM-DD HH:mm:ss');
    }
  },
  {
    label: '操作',
    render(scope) {
      const operations = [
        h(
          'span',
          {
            onClick: () => update(scope.row, 'view'),
            style: 'color: #4F7AFF;cursor: pointer;'
          },
          '查看详情'
        )
      ];
      return h('div', {}, operations);
    }
  }
];
onMounted(() => {
  // console.log(app.dictMap['publish_type'],111,app.dictMap);
  search();
});
const update = async (row, type) => {
  if (!type) return
  const api = await proxy.$api()
  const res = await api.api.opEventPublishRest.listDetail.request({ id: row.id })
  if (res && res.success) {
    const { result } = res
    if (controlPlanDialogRef.value) {
      controlPlanDialogRef.value.open(type, result, row)
    }
  } else { if (res) ElMessage.error(res.message); }
}
//请求数据
const getTableList = async () => {
  const api = await proxy.$api()
  const { currPage, pageSize, params: { nameOrCode, publishType } } = queryParams.value
  const res = await api.api.opEventPublishRest.list.request({
    currPage,
    pageSize,
    params: {
      nameOrCode: nameOrCode || undefined,
      publishType: publishType || undefined,
      projectId: app.projectId,
    }
  })
  if (res && res.success) {
    total.value = res.result.total;
    dataList.value = res.result.list;
  } else { if (res) ElMessage.error(res.message); }
};
const search = () => {
  queryParams.value.currPage = 1;
  total.value = 0;
  getTableList();
};
const reset = () => {
  // queryParams.value={
  //   currPage: 1,
  //   pageSize: 10,
  //   params: {
  //     nameOrCode: '',
  //     projectId: app.projectId,
  //     publishType: ''
  //   }
  // };
  // getTableList();
};
//创建信息推送
const addSend = () => {
  controlPlanDialogRef.value.open('add', null, null)
};
// 分页
function currentChange(val: paginationObject) {
  queryParams.value.currPage = val.page;
  queryParams.value.pageSize = val.limit;
  getTableList();
}
</script>
<style scoped lang="scss">
.search-style {
  display: flex;
  flex-wrap: wrap;
}
</style>
