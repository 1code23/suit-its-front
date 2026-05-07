<script setup lang="ts">
import {getCurrentInstance, h, reactive, ref, toRefs} from "vue";
import {TableColumnCtx} from "@suit/components-front/packages/Table/src/types";
import {ElMessage, ElMessageBox} from "element-plus";
import router from "@/router";

const { proxy }:any = getCurrentInstance();

const state = reactive({
  loading: false,
  columns: [
    {
      label: '运营服务总评分/FWCI',
      prop: 'FWCI',
    },
    {
      label: '评定等级',
      prop: 'rating',
    },
    {
      label: '运营服务指标',
      prop: 'metric'
    },
    {
      label: '分指数评分/FWCIi',
      prop: 'FWCIi'
    },
    {
      label: '评定等级',
      prop: 'rank',
    },
    {
      label: '子指标',
      prop: 'sonMetric',
    },
    {
      label: '子指标评分',
      prop: 'score',
    },
    {
      label: '评价子指标下探',
      prop: 'downward',
    }
  ] as TableColumnCtx,
  saveLoading: false,
  aceConfig: {
    lang: 'json', //解析json
    theme: 'chrome', //主题
    readOnly: false, //是否只读
    options: {
      enableBasicAutocompletion: true,
      enableSnippets: true,
      enableLiveAutocompletion: true,
      tabSize: 2,
      showPrintMargin: false,
      fontSize: 13
    }
  }
})

const {loading, columns} = toRefs(state)

const hotData = [
  {
    "运营服务总评分/FWCI": "90",
    "评价等级": "1类",
    "运营服务指标": [
      {
        "名称": "交通服务指数",
        "分指数评分/FWCIi": '90',
        "评定等级": "2类",
        "子指标": [
          { "名称": "高峰期饱和度", "评分": '88' },
          { "名称": "交通服务量", "评分": '92' },
          { "名称": "高峰期平均行驶速度", "评分": '91' },
          { "名称": "通行影响率", "评分": '89' }
        ]
      },
      {
        "名称": "安全服务指数",
        "分指数评分/FWCIi": 94,
        "评定等级": "2类",
        "子指标": [
          { "名称": "交通事故率", "评分": '93' },
          { "名称": "安全生产事故", "评分": '90' },
          { "名称": "高峰期烟雾浓度", "评分": '87' }
        ]
      },
      {
        "名称": "运营服务指数",
        "分指数评分/FWCIi": '90',
        "评定等级": "2类",
        "子指标": [
          { "名称": "养护响应及时率", "评分": '92' },
          { "名称": "有责投诉数", "评分": '92' },
          { "名称": "牵引排堵及时率", "评分": '88' },
          { "名称": "应急响应及时率", "评分": '88' }
        ]
      }
    ]
  }
];

const testData = [];

hotData.forEach(mainEntry => {
  const FWCI = mainEntry["运营服务总评分/FWCI"];
  const rating = mainEntry["评价等级"].replace('类', '类'); // 转换等级
  mainEntry["运营服务指标"].forEach(indexEntry => {
    const metric = indexEntry["名称"];
    const FWCIi = indexEntry["分指数评分/FWCIi"];
    const rank = indexEntry["评定等级"].replace('类', '类'); // 转换等级
    indexEntry["子指标"].forEach(subEntry => {
      const sonMetric = subEntry["名称"];
      const score = subEntry["评分"];
      const downward = '查看';

      testData.push({ FWCI,rating , metric, FWCIi, rank, sonMetric, score, downward });
    });
  });
});
// 删除
function deleteTask(val:any) {
  ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    customClass: 'warning',
  })
    .then(async () => {

    })
}

const navigateToDetailPage = () => {
  router.push('/maintenanceDecision/roadEvaluationDetail');
};

function getEvaluationList(){}
function resetSearch(){}
function changeTableSort(){}
function currentChange(){}

interface SpanMethodProps {
  row: any
  column: TableColumnCtx
  rowIndex: number
  columnIndex: number
}

const spanMethod = ({
                      row,
                      column,
                      rowIndex,
                      columnIndex,
                    }: SpanMethodProps) => {
  if (columnIndex === 0 && rowIndex === 0) {
    return [11, 1]
  } else if (columnIndex === 0 && rowIndex !== 0) {
    return [0, 0]
  }

  if (columnIndex === 1 && rowIndex === 0) {
    return [11, 1]
  } else if (columnIndex === 1 && rowIndex !== 0) {
    return [0, 0]
  }

  if ((columnIndex === 2 || columnIndex === 3 || columnIndex === 4) && rowIndex === 0) {
    return [4, 1]
  } else if ((columnIndex === 2 || columnIndex === 3 || columnIndex === 4) && (rowIndex === 0 || rowIndex === 1 || rowIndex === 2 || rowIndex === 3)) {
    return [0, 0]
  }

  if ((columnIndex === 2 || columnIndex === 3 || columnIndex === 4) && rowIndex === 4) {
    return [3, 1]
  } else if ((columnIndex === 2 || columnIndex === 3 || columnIndex === 4) && (rowIndex === 4 || rowIndex === 5 || rowIndex === 6)) {
    return [0, 0]
  }

  if ((columnIndex === 2 || columnIndex === 3 || columnIndex === 4) && rowIndex === 7) {
    return [4, 1]
  } else if ((columnIndex === 2 || columnIndex === 3 || columnIndex === 4) && (rowIndex === 7 || rowIndex === 8 || rowIndex === 9 || rowIndex === 10)) {
    return [0, 0]
  }





}

</script>

<template>
  <div class="app-container">
    <MyCard title="运行服务综合评价报告详情" isAddBackIcon>

      <el-table
        :data="testData"
        :span-method="spanMethod"
        border class="table-container">
        <el-table-column align="center" prop="FWCI" label="运营服务总评分/FWCI" />
        <el-table-column align="center" prop="rating" label="评定等级" />
        <el-table-column align="center" prop="metric" label="运营服务指标" />
        <el-table-column align="center" prop="FWCIi" label="分指数评分/FWCIi" />
        <el-table-column align="center" prop="rank" label="评定等级" />
        <el-table-column align="center" prop="sonMetric" label="子指标" />
        <el-table-column align="center" prop="score" label="子指标评分" />
        <el-table-column align="center" prop="downward" label="评价子指标下探" />
      </el-table>




      <!--      <table-list class="table-container"  highlight-current-row :columns="columns" @span-method="spanMethod" :data="testData" :loading="loading" @sort-change="changeTableSort" :tooltip-effect="'light'" stripe/>-->
    </MyCard>
  </div>
</template>

<style scoped lang="scss">
.app-container{
  :deep(.table-container) {
    font-size: 12px!important;
    text-align: center!important;
    thead .cell{
      color:#8C8C8C!important;
    }
    thead tr:first-child th:first-child .cell{
      padding: 0 12px 0 12px !important;
    }
    .el-table__body-wrapper tr td:first-child .cell{
      padding: 0 12px 0 12px !important;
      display: block!important;
    }
    tbody tr:first-child td:first-child{
      border-left: var(--el-table-border)!important;
    }
    tbody tr td:last-child{
      color: #4F7AFF;
      cursor: pointer;
    }
    tbody .el-table__cell{
      border-right: var(--el-table-border)!important;
    }
    .el-table__cell.is-center{
      text-align: center!important;
    }
  }

  #blue-btn {
    background-color: #4f7aff!important;
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
  }

  label {
    align-items: center!important;
  }
}

</style>
