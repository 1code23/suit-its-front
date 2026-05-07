<template>
    <div class="app-container">
      <MyCard title="决策优化详情" isAddBackIcon>
        <search-bar v-model="queryParams.params" :list="searchConfig" @search="search" @reset="resetSearch">
        </search-bar>
        <el-table :data="tabledata" border>
      <!-- 第一列显示线路 -->
          <el-table-column prop="line" label="" width="90">
            <template v-slot="scope">
                {{ scope.row.line }}
            </template>
          </el-table-column>
      <!-- 其它列显示月份，使用slot-scope来动态显示 -->
            <el-table-column v-for="month in months" :key="month" :label="month" width="108">
                <template v-slot="scope">
                    <!-- <el-tag :type="getTagType(scope.row[month])">
                        {{ scope.row[month] }}
                    </el-tag> -->
                    <div :style="getStyle(scope.row[month])">
                      {{ scope.row[month] }}
                    </div>
                </template>
            </el-table-column>
        </el-table>
        <el-row>
          <el-col :span="10"></el-col>
          <el-col :span="2"><el-progress :percentage="100" :stroke-width="12" :color="'#ffd999'">
            <span style="font-size: 12px;line-height: 20px">路面小修</span>
          </el-progress></el-col>
          <el-col :span="2"><el-progress :percentage="100" :stroke-width="12" :color="'#ffadaf'">
            <span style="font-size: 12px;line-height: 20px;">路面大修</span>
          </el-progress></el-col>
          <el-col :span="10"></el-col>
        </el-row>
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
  import { ElMessage ,ElMessageBox } from 'element-plus'

  const { proxy }:any = getCurrentInstance();
  const months =[
        '2024年1月', '2024年2月', '2024年3月', '2024年4月', '2024年5月',
        '2024年6月', '2024年7月', '2024年8月', '2024年9月', '2024年10月',
        '2024年11月', '2024年12月'
      ];
  const tabledata= [
        {
          line: 'K0+000',
          '2024年1月': '',
          '2024年2月': '1',
          '2024年3月': '1',
          '2024年4月': '',
          '2024年5月': '',
          '2024年6月': '',
          '2024年7月': '1',
          '2024年8月': '',
          '2024年9月': '',
          '2024年10月': '',
          '2024年11月': '1',
          '2024年12月': ''
        },
        {
          line: 'K1+000',
          '2024年1月': '',
          '2024年2月': '',
          '2024年3月': '',
          '2024年4月': '',
          '2024年5月': '',
          '2024年6月': '',
          '2024年7月': '',
          '2024年8月': '',
          '2024年9月': '',
          '2024年10月': '',
          '2024年11月': '',
          '2024年12月': ''
        },
        {
          line: 'K2+000',
          '2024年1月': '',
          '2024年2月': '',
          '2024年3月': '',
          '2024年4月': '1',
          '2024年5月': '',
          '2024年6月': '',
          '2024年7月': '',
          '2024年8月': '',
          '2024年9月': '',
          '2024年10月': '',
          '2024年11月': '',
          '2024年12月': ''
        },
        {
          line: 'K3+000',
          '2024年1月': '',
          '2024年2月': '',
          '2024年3月': '',
          '2024年4月': '',
          '2024年5月': '',
          '2024年6月': '',
          '2024年7月': '',
          '2024年8月': '',
          '2024年9月': '',
          '2024年10月': '',
          '2024年11月': '',
          '2024年12月': ''
        },
        {
          line: 'K4+000',
          '2024年1月': '',
          '2024年2月': '',
          '2024年3月': '',
          '2024年4月': '',
          '2024年5月': '',
          '2024年6月': '1',
          '2024年7月': '',
          '2024年8月': '',
          '2024年9月': '',
          '2024年10月': '',
          '2024年11月': '',
          '2024年12月': ''
        },
        {
          line: 'K4+000',
          '2024年1月': '',
          '2024年2月': '',
          '2024年3月': '',
          '2024年4月': '',
          '2024年5月': '',
          '2024年6月': '',
          '2024年7月': '',
          '2024年8月': '',
          '2024年9月': '',
          '2024年10月': '',
          '2024年11月': '',
          '2024年12月': ''
        },
        {
          line: 'K5+000',
          '2024年1月': '',
          '2024年2月': '',
          '2024年3月': '',
          '2024年4月': '',
          '2024年5月': '',
          '2024年6月': '',
          '2024年7月': '',
          '2024年8月': '',
          '2024年9月': '',
          '2024年10月': '',
          '2024年11月': '',
          '2024年12月': ''
        },
        {
          line: 'K6+000',
          '2024年1月': '',
          '2024年2月': '',
          '2024年3月': '',
          '2024年4月': '',
          '2024年5月': '1',
          '2024年6月': '',
          '2024年7月': '',
          '2024年8月': '',
          '2024年9月': '',
          '2024年10月': '',
          '2024年11月': '',
          '2024年12月': ''
        },
        {
          line: 'K7+000',
          '2024年1月': '',
          '2024年2月': '',
          '2024年3月': '',
          '2024年4月': '',
          '2024年5月': '',
          '2024年6月': '',
          '2024年7月': '',
          '2024年8月': '',
          '2024年9月': '',
          '2024年10月': '1',
          '2024年11月': '',
          '2024年12月': ''
        },
        {
          line: 'K8+000',
          '2024年1月': '',
          '2024年2月': '',
          '2024年3月': '',
          '2024年4月': '',
          '2024年5月': '',
          '2024年6月': '',
          '2024年7月': '',
          '2024年8月': '',
          '2024年9月': '1',
          '2024年10月': '',
          '2024年11月': '',
          '2024年12月': ''
        },
        {
          line: 'K9+000',
          '2024年1月': '',
          '2024年2月': '',
          '2024年3月': '',
          '2024年4月': '',
          '2024年5月': '',
          '2024年6月': '',
          '2024年7月': '',
          '2024年8月': '',
          '2024年9月': '',
          '2024年10月': '',
          '2024年11月': '',
          '2024年12月': ''
        },
        {
          line: 'K10+000',
          '2024年1月': '',
          '2024年2月': '',
          '2024年3月': '',
          '2024年4月': '',
          '2024年5月': '',
          '2024年6月': '',
          '2024年7月': '',
          '2024年8月': '',
          '2024年9月': '',
          '2024年10月': '',
          '2024年11月': '',
          '2024年12月': '1'
        },
        {
          line: 'K11+000',
          '2024年1月': '',
          '2024年2月': '',
          '2024年3月': '',
          '2024年4月': '',
          '2024年5月': '',
          '2024年6月': '',
          '2024年7月': '',
          '2024年8月': '2',
          '2024年9月': '',
          '2024年10月': '',
          '2024年11月': '',
          '2024年12月': ''
        },
        {
          line: 'K12+000',
          '2024年1月': '',
          '2024年2月': '',
          '2024年3月': '',
          '2024年4月': '',
          '2024年5月': '',
          '2024年6月': '',
          '2024年7月': '',
          '2024年8月': '',
          '2024年9月': '',
          '2024年10月': '',
          '2024年11月': '',
          '2024年12月': ''
        },
        {
          line: 'K13+000',
          '2024年1月': '',
          '2024年2月': '',
          '2024年3月': '',
          '2024年4月': '',
          '2024年5月': '',
          '2024年6月': '',
          '2024年7月': '',
          '2024年8月': '',
          '2024年9月': '',
          '2024年10月': '',
          '2024年11月': '',
          '2024年12月': ''
        },
        // 更多线路数据
      ];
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
        label: '评价单元',
        prop: 'evaluationUnit',
      },
      {
        label: '道路宽度/m',
        prop: 'roadWidth',
      },
      {
        label: '技术等级',
        prop: 'skillLevel',
      },
      {
        label: 'PQI',
        prop: 'PQI',
      },
      {
        label: 'RQI',
        prop: 'RQI',
      },
      {
        label: 'RDI',
        prop: 'RDI',
      },
      {
        label: 'PCI',
        prop: 'PCI',
      },
      {
        label: 'PWI',
        prop: 'PWI',
      },
      {
        label: 'SRI',
        prop: 'SRI',
      },
      {
        label: 'PSSI',
        prop: 'PSSI',
      },
      {
        label: 'PSSI',
        prop: 'PSSI1',
      },
    ] as TableColumnsCtx,
    logList: [] as LogPageResult[],
    searchConfig: [
      {
        label: '路段范围',
        labelWidth: 65,
        tag: 's-select',
        prop: 'road',
        placeholder: '选择路段',
        width:'200px',
        maxlength: '255',
        clearable: true,
        options: [
          { label: '上行', value: '上行' },
          { label: '下行', value: '下行' },
        ]
      },
      {
        tag: 'el-date-picker',
        prop: 'startEndDate',
        type: 'monthrange',
        rangeSeparator: '至',
        startPlaceholder: '开始时间',
        endPlaceholder: '结束时间'
      }
    ] as FormConfig,
  })

  const {
    queryParams,
    searchConfig,
  } = toRefs(state)

    // 初始化
    onMounted(() => {
    })

    // 查询接口
    // async function getLogList() {
    //   state.loading = true;
    //   const api = await proxy.$api();
    //   const res = await api.api.logRest.list.request(state.queryParams);
    //   if(res && res.success) {
    //     state.logList= res.result.list;
    //     state.total = res.result.total;
    //     state.loading = false;
    //   } else {
    //     state.loading = false;
    //     if(res) ElMessage.error(res.message);
    //   }
    // }
    function getStyle(value) {
      if (value === '1') {
        return 'width: 100%!important;height: 100%!important;background: #ffd999!important;display: inline-block!important;text-indent: -999px!important;';
      } else if (value === '2') {
        return 'width: 100%!important;height: 100%!important;background: #ffadaf!important;display: inline-block!important;text-indent: -999px!important;';
      } else {
        return '';
      }
    }
    // 分页方法
    function currentChange(val: paginationObject) {
      state.queryParams.currPage = val.page;
      state.queryParams.pageSize = val.limit;
      // getLogList();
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
      // getLogList();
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
      // getLogList();
    }
    // 删除
    function deleteDetail(val:any) {
      ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        customClass: 'warning',
      })
        // .then(async () => {
        //   const api = await proxy.$api();
        //   const res = await api.api.sysTaskRest.remove.request({ id: val.row.id });
        //   if(res && res.success) {
        //     ElMessage.success(res.message);
        //     getEvaluationList();
        //   } else {
        //     ElMessage.error(res.message);
        //   }
        // })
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
  :deep(.el-table__header){
      tr:first-child>th:first-child>div.cell{
        padding: 1px!important;
        text-align: center;
      }
    }
    :deep(.el-table__body){
      tr>td:first-child>div.cell{
        display: block;
        padding: 1px!important;
        text-align: center;
      }
      tr>td {
        border-right: 1px solid #d9d9d9!important;
        padding: 0;
      }
      tr>td>div.cell{
        padding: 0;
        height: 50px;
      }
      tr>td:first-child>div.cell{
        line-height: 3;
      }
  }
 .el-progress--line {
    margin-top: 15px;
    max-width: 90px;
}
  .app-container {
    :deep(.justify-between) {
      .searchBarItem {
        display: flex;
        align-items: center;
      }
      .searchBarItem label {
        font-weight: 400;
        font-size: 14px;
        line-height: 17px;
        font-family: Microsoft YaHei, Microsoft YaHei-Regular;
      }
    }
  }
  </style>
  <style lang="scss">
  .evaluationDetailDrawer {
    .el-drawer__header {
      margin-bottom: 0px!important;
      padding: 15px;
      background-color: #fafafa;
    }
  }
  </style>
