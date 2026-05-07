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
      label: '结构整体健康度评分',
      prop: 'param1'
    },
    {
      label: '结构整体评定等级',
      prop: 'param2',
    },
    {
      label: '结构整体推荐养护方式',
      prop: 'param3'
    },
    {
      label: '结构构件名称',
      prop: 'param4'
    },
    {
      label: '结构构件健康度评分',
      prop: 'param5',
    },
    {
      label: '结构构件评定等级',
      prop: 'param6',
    },
    {
      label: '结构健康监测指标名称',
      prop: 'param7',
    },
    {
      label: '结构健康监测指标评分',
      prop: 'param8',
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
    "评价内容": "2024年7月 月报",
    "评价结果": '91',
    "评价结论": "一级预警",
    "结构整体建康度评分": '90',
    "结构整体评定等级": "I类 基本完好",
    "结构整体推荐养护方式": "持续观测",
    "结构构件": [
      {
        "名称": "衬硕01",
        "健康度评分": '90',
        "评定等级": "一级预警",
        "结构健康监测指标": [
          { "名称": "不均匀沉降", "评分": '91' },
          { "名称": "断面收敛", "评分": '89' },
          { "名称": "结构变形", "评分": '90' }
        ]
      },
      {
        "名称": "衬硕02",
        "健康度评分": 92,
        "评定等级": "一级预警",
        "结构健康监测指标": [
          { "名称": "不均匀沉降", "评分": '92' },
          { "名称": "断面收敛", "评分": '94' },
          { "名称": "结构变形", "评分": '90' }
        ]
      },
      {
        "名称": "衬硕03",
        "健康度评分": '90',
        "评定等级": "一级预警",
        "结构健康监测指标": [
          { "名称": "不均匀沉降", "评分": '94' },
          { "名称": "断面收敛", "评分": '90' },
          { "名称": "结构变形", "评分": '86' }
        ]
      }
    ]
  }
];

const testData = [];

hotData.forEach(entry => {
  const param1 = entry["结构整体建康度评分"];
  const param2 = entry["结构整体评定等级"];
  const param3 = entry["结构整体推荐养护方式"];
  
  entry["结构构件"].forEach(component => {
    const param4 = component["名称"];
    const param5 = component["健康度评分"];
    const param6 = component["评定等级"];
    
    component["结构健康监测指标"].forEach(indicator => {
      const param7 = indicator["名称"];
      const param8 = indicator["评分"];

      testData.push({ param1, param2, param3, param4, param5, param6, param7, param8 });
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
      return [9, 1]
    } else if (columnIndex === 0 && rowIndex !== 0) {
      return [0, 0]
    }

  if (columnIndex === 1 && rowIndex === 0) {
    return [9, 1]
  } else if (columnIndex === 1 && rowIndex !== 0) {
    return [0, 0]
  }

  if (columnIndex === 2 && rowIndex === 0) {
    return [9, 1]
  } else if (columnIndex === 2 && rowIndex !== 0) {
    return [0, 0]
  }


  if ((columnIndex === 3 || columnIndex === 4 || columnIndex === 5) && rowIndex === 0) {
    return [3, 1]
  } else if ((columnIndex === 3 || columnIndex === 4 || columnIndex === 5) && (rowIndex === 0 || rowIndex === 1 || rowIndex === 2)) {
    return [0, 0]
  }

  if ((columnIndex === 3 || columnIndex === 4 || columnIndex === 5) && rowIndex === 3) {
    return [3, 1]
  } else if ((columnIndex === 3 || columnIndex === 4 || columnIndex === 5) && (rowIndex === 3 || rowIndex === 4 || rowIndex === 5)) {
    return [0, 0]
  }

  if ((columnIndex === 3 || columnIndex === 4 || columnIndex === 5) && rowIndex === 6) {
    return [3, 1]
  } else if ((columnIndex === 3 || columnIndex === 4 || columnIndex === 5) && (rowIndex === 6 || rowIndex === 7 || rowIndex === 8)) {
    return [0, 0]
  }
}

function goBack(){
  router.push('/structureSafety/indexEvaluation')
}

</script>

<template>
  <div class="app-container">
    <MyCard title="量化指标评价详情" isAddBackIcon>
<!--      <div class="detail-header">-->
<!--        <i class="icon iconfont icon-zuo"></i>-->
<!--        <span class="titleSpan" @click="goBack">量化指标评价详情</span>-->
<!--      </div>-->
      <div style="font-size: 12px; margin-top:20px;">
        <div style="display: flex;justify-content: space-around;text-align: left;color:#8C8C8C">
          <div style="flex:1">评价内容</div>
          <div style="flex:1">评价结果</div>
          <div style="flex:1">评价结论</div>
        </div>
        <div style="display: flex;justify-content: space-around;text-align: left;color:#262626">
          <div style="flex:1">2024年7月月报</div>
          <div style="flex:1">91</div>
          <div style="flex:1">一级预警</div>
        </div>
      </div>

      <el-table
        :data="testData"
        :span-method="spanMethod"
        border class="table-container">
        <el-table-column align="center" prop="param1" label="结构整体健康度评分" />
        <el-table-column align="center" prop="param2" label="结构整体评定等级" />
        <el-table-column align="center" prop="param3" label="结构整体推荐养护方式" />
        <el-table-column align="center" prop="param4" label="结构构件名称" />
        <el-table-column align="center" prop="param5" label="结构构件健康度评分" />
        <el-table-column align="center" prop="param6" label="结构构件评定等级" />
        <el-table-column align="center" prop="param7" label="结构健康监测指标名称" />
        <el-table-column align="center" prop="param8" label="结构健康监测指标评分" />
      </el-table>




<!--      <table-list class="table-container"  highlight-current-row :columns="columns" @span-method="spanMethod" :data="testData" :loading="loading" @sort-change="changeTableSort" :tooltip-effect="'light'" stripe/>-->
    </MyCard>
  </div>
</template>

<style scoped lang="scss">
.app-container{
  :deep(.detail-header){
      cursor: pointer;
      i{
        font-size: 14px;
        font-weight: 100;
        color:#8c8c8c;
      }
  }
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
