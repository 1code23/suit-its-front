<template>
  <div class="app-container">
    <MyCard title="第三方信息发布">
      <search-bar
        v-model="queryParams.params"
        :list="searchConfig"
        @search="search"
        @reset="reset"
        class="search-style"
      >
        <template #right>
            <el-button  @click="addSend" type="primary">创建信息</el-button>
        </template></search-bar
      >
      <table-list
        highlight-current-row
        :data="dataList"
        :columns="columns"
        :tooltip-effect="'light'"
        stripe
      ></table-list
    ></MyCard>
  </div>
  <publishDialog ref="controlPlanDialogRef" @updateTableList="getTableList" />
</template>
<script setup lang="ts">
import { ref, h, getCurrentInstance, onMounted } from 'vue';
import publishDialog from "./components/publishDialog.vue"
import { endianness } from 'os';
const queryParams = ref<any>({
  currPage: 1,
  pageSize: 10,
  params: {
    keyword: '',
    scene: '',
    date: ''
  }
});
const dataList = ref<Array<any>>([]);
const controlPlanDialogRef = ref<any>(null)
const total = ref<number>(0);
const searchConfig = [
  {
    tag: 'el-input',
    prop: 'name',
    placeholder: '选择推送平台',
    maxlength: '20',
    clearable: true
  },
  {
    tag: 'el-input',
    prop: 'nameArea',
    placeholder: '选择发布通道',
    maxlength: '20',
    clearable: true
  },
  {
    tag: 'el-input',
    prop: 'nameSt',
    placeholder: '选择发布状态',
    maxlength: '20',
    clearable: true
  },
  {
    tag: 'el-input',
    prop: 'sendCode',
    placeholder: '选择发布编码',
    maxlength: '20',
    clearable: true
  },
  {
    tag: 'el-input',
    prop: 'sendName',
    placeholder: '选择发布名称',
    maxlength: '30',
    clearable: true
  }
];
const columns = [
  {
    label: '序号',
    render(scope: any) {
      return h('span', {}, scope.$index + 1);
    }
  },
  {
    prop: 'sendCode',
    label: '推送编号'
  },
  {
    prop: 'sendName',
    label: '推送名称'
  },
  {
    prop: 'sendPlatform',
    label: '推送平台'
  },
  {
    prop: 'eventType',
    label: '事件类型'
  },
  {
    prop: 'info',
    label: '关联信息'
  },
  {
    prop: 'sendDate',
    label: '推送时间'
  },
  {
    prop: 'sendStash',
    label: '推送状态'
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
  search();
});
const update = (row, type) => {
  if(!type) return
  if (controlPlanDialogRef.value) {
    controlPlanDialogRef.value.open(type, type,row)
  }
}
//请求数据
const getTableList = async () => {
  dataList.value = [
    {
      sendCode: '202403283644',
      sendName: '上行路段交通事故',
      sendPlatform: '华为V2X',
      eventClassification:'路网事件',
      eventType: '交通事故',
      info: '2023-07-12 23:10:54-事故灾难-事故灾难车辆故障-车辆抛锚',
      sendDate: '2024-07-12 23:12:12',
      sendStash: '已推送',
      areaCode:'12412',
      loacion:'K102+236',
      startlat:'128.1234,34.23',
      endlat:'128.1234,34.23',
      beginTime:'2025-01-03 19:19:19',
      endTime:'2025-01-03 20:00:19',
      description:'事件描述事件描述事件描述事件描述事件描述事件描述'
    },
    {
      sendCode: '202403283645',
      sendName: '上行路段交通事故',
      sendPlatform: '百度地图',
      eventClassification:'路网事件',
      eventType: '交通事故',
      info: '2023-07-12 23:10:54-事故灾难-事故灾难车辆故障-车辆抛锚',
      sendDate: '2024-07-12 23:12:12',
      sendStash: '已推送',
      areaCode:'12412',
      loacion:'K102+236',
      startlat:'128.1234,34.23',
      endlat:'128.1234,34.23',
      beginTime:'2025-01-03 19:19:19',
      endTime:'2025-01-03 20:00:19',
      description:'事件描述事件描述事件描述事件描述事件描述事件描述'
    },
    {
      sendCode: '202403283646',
      sendName: '上行路段交通事故',
      sendPlatform: '华为V2X',
      eventClassification:'路网事件',
      eventType: '交通事故',
      info: '2023-07-12 23:10:54-事故灾难-事故灾难车辆故障-车辆抛锚',
      sendDate: '2024-07-12 23:12:12',
      sendStash: '已推送',
      areaCode:'12412',
      loacion:'K102+236',
      startlat:'128.1234,34.23',
      endlat:'128.1234,34.23',
      beginTime:'2025-01-03 19:19:19',
      endTime:'2025-01-03 20:00:19',
      description:'事件描述事件描述事件描述事件描述事件描述事件描述'
    }
  ];
};
const search = () => {
  queryParams.value.currPage = 1;
  total.value = 0;
  getTableList();
};
const reset = () => {
  queryParams.value.params = {
    keyword: '',
    scene: '',
    date: ''
  };
  search();
};
//创建信息推送
const addSend = () => {
  controlPlanDialogRef.value.open('add', null,null)};
</script>
<style scoped lang="scss">
.search-style{
    display: flex;
    flex-wrap: wrap;
}
</style>
