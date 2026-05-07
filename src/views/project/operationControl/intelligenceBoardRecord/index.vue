<template>
  <div class="app-container">
    <MyCard title="情报发布记录" isAddBackIcon>
      <search-bar v-model="queryParams.params" :list="searchConfig" @search="search" @reset="reset" />
      <!-- highlight-current-row  -->
      <table-list :data="dataList" :columns="columns" :tooltip-effect="'light'" stripe></table-list>
      <!-- 分页 -->
      <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage"
        :pageSizes="[10, 15, 50, 100]" @pagination="currentChange"></Pagination>
    </MyCard>
  </div>
</template>

<script setup lang="ts">
import { ref, h, getCurrentInstance, onMounted } from 'vue';
import useStore from "@/store";
import { paginationObject, RuleChain } from "@/types";
import { useRouter } from "vue-router";
import { ElMessage } from "element-plus";
import { handleFormatDate } from '@/utils/date'
import { getNameByCode } from '@/utils'
const { proxy }: any = getCurrentInstance();
const { app } = useStore();
const router = useRouter();
const dataList = ref<Array<any>>([]);
const typeCode = { 'op_emergency': '事件', 'op_disease_order': '作业单', 'op_emergency_order': '作业单' }
const strategySceneList = ref<Array<any>>(app.dictMap['strategy_scene'])
const columns = [
  {
    label: '序号',
    render(scope: any) {
      return h('span', {}, scope.$index + 1)
    }
  },
  {
    prop: 'code',
    label: '流水号'
  },
  {
    prop: 'name',
    label: '发布任务名称'
  },
  {
    prop: 'sceneStr',
    label: '管控策略场景'
  },
  {
    prop: 'businessTypeStr',
    label: '关联对象类型'
  },
  {
    prop: 'businessName',
    label: '关联对象详情'
  },
  {
    prop: 'endTime',
    label: '管控结束时间'
  },
  {
    prop: 'createUserName',
    label: '发布人'
  },
  {
    prop: 'recordCreateDate',
    label: '发布时间'
  },
  {
    prop: 'progress',
    label: '发布进度'
  },
  {
    label: '操作',
    render(scope) {
      const operations = [
        h('span', {
          onClick: () => checkDetails(scope.row), style: 'color: #4F7AFF;cursor: pointer;'
        }, '查看详情')
      ];
      return h('div', {}, operations);
    }
  }
]
const queryParams = ref<any>({
  currPage: 1,
  pageSize: 10,
  params: {
    keyword: '',
    scene: '',
    date: ''
  }
})
const total = ref<number>(0);
const searchConfig = [
  {
    tag: 'el-input',
    prop: 'name',
    placeholder: '任务名称/流水号/发布人',
    maxlength: "30",
    clearable: true
  },
  {
    tag: 's-select',
    prop: 'scene',
    placeholder: '场景',
    options: app.dictMap['strategy_scene'].map((i: any) => ({ label: i.name, value: i.code })),
  },
  {
    width: '300',
    label: '',
    tag: 'el-date-picker',
    prop: 'date',
    placeholder: '请选择时间范围',
    type: 'datetimerange',
    rangeSeparator: '至',
    startPlaceholder: '开始时间',
    endPlaceholder: '结束时间',
    size: '3em',
  }
]

onMounted(() => {
  search()
})

const search = () => {
  queryParams.value.currPage = 1
  total.value = 0
  getTableList()
}

const reset = () => {
  queryParams.value.params = {
    keyword: '',
    scene: '',
    date: ''
  }
  search()
}

const getTableList = async () => {
  dataList.value = []
  const api = await proxy.$api()
  const { currPage, pageSize, params: { name, scene, date } } = queryParams.value
  const res = await api.api.opControlTaskRest.list.request({
    currPage,
    pageSize,
    params: {
      name: name || undefined,
      scene: scene || undefined,
      startTime: date && date.length ? date[0] : undefined,
      endTime: date && date.length ? date[1] : undefined
    },
    sortRule: 'recordCreateDate:desc'
  })
  if (res && res.success) {
    dataList.value = res.result.list.map(item => {
      const scene = strategySceneList.value.find(item1 => item1.code === item.scene)
      return {
        ...item,
        // sceneStr: scene ? scene.name : '',
        sceneStr: getNameByCode(item.scene, 'strategy_scene'),
        businessTypeStr: typeCode[item.businessType] || '',
        recordCreateDate: item.recordCreateDate ? handleFormatDate(item.recordCreateDate, 3) : '',
        endTime: item.restateTime ? handleFormatDate(new Date(item.recordCreateDate).getTime() + Number(item.restateTime.substring(0, item.restateTime.length - 1)) * 1000 * 60 * 60, 3) : ''
      }
    })
    total.value = res.result.total;
  } else {
    if (res) ElMessage.error(res.message);
  }
}

// 分页
function currentChange(val: paginationObject) {
  queryParams.value.currPage = val.page;
  queryParams.value.pageSize = val.limit;
  getTableList();
}

const checkDetails = (row: any) => {
  localStorage.setItem("_temp_row_data", JSON.stringify(row))
  router.push(`/operationControl/intelligenceBoardRecordDetail?id=${row.id}`)
}
</script>

<style scoped lang="scss"></style>
