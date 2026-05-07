<template>
  <div class="device-log" :class="{'device-log-1': isSecondWay}">
    <div class="search-input-wrapper">
      <!-- <el-select
        v-model="queryParams.diseaseTypeId"
        placeholder="故障类型"
        style="width: 120px"
        clearable
        @change="handleSearch"
      >
        <el-option
          v-for="item in typeOptions"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
      <el-select
        v-model="queryParams.sourceType"
        placeholder="故障来源"
        style="width: 120px;margin:0 10px"
        clearable
        @change="handleSearch"
      >
        <el-option
          v-for="item in sourceTypeOptions"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
      <el-date-picker
        v-model="queryParams.date"
        type="datetimerange"
        start-placeholder="上报开始时间"
        end-placeholder="上报结束时间"
        format="YYYY-MM-DD HH:mm:ss"
        date-format="YYYY-MM-DD"
        time-format="HH:mm:ss"
        @change="handleSearch"
      /> -->
      <div class="search-box">
        <span>上报时间：</span>
        <el-date-picker
          v-model="queryParams.date"
          type="datetimerange"
          start-placeholder="上报开始时间"
          end-placeholder="上报结束时间"
          format="YYYY-MM-DD HH:mm:ss"
          date-format="YYYY-MM-DD"
          time-format="HH:mm:ss"
          @change="handleSearch"
        />
        <el-button type="primary" :icon="Search" size="small" class="btn-search" @click="handleSearch"
          >查询</el-button
        >
      </div>
    </div>
    <!-- <div class="search-box">
      <el-date-picker
        v-model="dataRangeValue"
        value-format="YYYY-MM-DD HH:mm:ss"
        type="datetimerange"
        range-separator="至"
        start-placeholder="开始时间"
        end-placeholder="结束时间"
        class="el-date-picker-box"
      />
      <el-button type="primary" :icon="Search" size="small" class="btn-search" @click="handleSearch"
        >查询</el-button
      >
    </div> -->
    <div class="table-box">
      <el-table
        :data="tableData"
        border
        style="width: 100%"
        height="510"
        class="table-box-1"
      >
        <el-table-column label="序号" width="50" align="center">
          <template #default="scope">
            {{ currPage * pageSize - pageSize + scope.$index + 1 }}
          </template>
        </el-table-column>
        <el-table-column prop="name" label="故障单名称" width="84"/>
         <el-table-column
            prop="opDiseaseTypeName"
            label="故障类型"
          />
          <el-table-column
            prop="recordCreateDate"
            label="上报时间"
          >
          <template #default="scope">{{ parseTime(scope.row.recordCreateDate) }}</template>
          </el-table-column>
          <el-table-column
            prop="diseaseRepairEndTime"
            label="修复时间"
          >
          <template #default="scope">{{ parseTime(scope.row.diseaseRepairEndTime) }}</template>
          </el-table-column>
          <el-table-column prop="sourceType" label="故障来源">
            <template #default="scope">{{
            getNameByType(scope.row.sourceType,'order_source_type')
            }}</template>
            </el-table-column>
          <el-table-column fixed="right" label="操作" width="50">
            <template #default="scope">
              <span @click="handleWorkOrderDetail(scope.row)" style="color:#4f7aff;cursor: pointer;">查看</span>
              <!-- <el-button
                @click="handleWorkOrderDetail(scope.row)"
                icon="View"
              /> -->
            </template>
          </el-table-column>
        <!-- <el-table-column
          prop="recordCreateDate"
          label="操作时间"
          width="100"
          show-overflow-tooltip
        />
        <el-table-column prop="createUserName" label="操作人" show-overflow-tooltip >
          <template #default="scope">
            <span>{{ scope.row.opUser || '--' }}</span>
          </template>
        </el-table-column>
        <el-table-column
          prop="commandName"
          label="操作内容"
          show-overflow-tooltip
        >
          <template #default="scope">
            <span>{{ scope.row.description || '--' }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="deployStatus" label="操作结果">
          <template #default="scope">
            <el-tag v-if="scope.row.opStatus === 'success'" type="success" class="el-tag-custom"><el-icon><SuccessFilled disabled="disabled" /></el-icon>{{opStatusDict?.find(it => it.code === scope.row.opStatus).name}}</el-tag>
            <el-tag v-else-if="scope.row.opStatus === 'failure'" type="danger" class="el-tag-custom"> <el-icon><Close disabled="disabled" /></el-icon>{{opStatusDict?.find(it => it.code === scope.row.opStatus).name}}</el-tag>
            <el-tag v-else type="warning">{{opStatusDict?.find(it => it.code === scope.row.opStatus).name}}</el-tag>
          </template>
        </el-table-column>
        <el-table-column
          prop="failureReason"
          label="反馈信息"
          show-overflow-tooltip
        >
          <template #default="scope">
            <span>{{ scope.row.failureReason || '--' }}</span>
          </template>
        </el-table-column> -->
      </el-table>
      <div class="pagination-box">
        <el-pagination
          size="small"
          background
          layout="prev, pager, next"
          :total="pageTotal"
          @current-change="handleCurrentChange"
          @size-change="handleSizeChange"
          :current-page="currPage"
          :page-size="pageSize"
        />
      </div>
    </div>
  </div>
  <!-- <el-dialog  v-model="diseaseDetailDialogVisible" title="详情" :before-close="handleClose">
  
  </el-dialog> -->
</template>
<script setup lang="ts">
import { Search } from '@element-plus/icons-vue';
import { ref } from 'vue';
import useStore from "@/store";
import moment from 'moment';
import {parseTime } from '@/utils'
import { ElMessage } from 'element-plus';
// import WorkOrderDiseaseDetail from '@/views/project/visualizedOperationScreen/businessModules/operationOrder/diseaseDetail.vue';

const { app } = useStore();
// import { SearchCom } from '@/views/project/visualizedOperationScreen/businessModules/monitorCamera/components/searchCom';
const props = defineProps({
  isSecondWay: {
    type: Boolean,
    required: false,
    default: false
  },
  deviceDetail: {
    type: Object,
    required: false,
    default: () => {}
  }
})
const { proxy } = getCurrentInstance();
const opStatusDict = reactive(app.dictMap['op_status'])
const tableData = ref([]);
//故障故障弹框数据
const diseaseDetailWorkOrder = ref();
const diseaseDetailDialogVisible = ref(false);
// 时间范围
const dataRangeValue = ref([]);
// 当前页
const currPage = ref(1);
// 每页条数
const pageSize = ref(10);
// 总条数
const pageTotal = ref(0);
// 获取日志列表
async function getPageList() {
  console.log('props.deviceDetail',props.deviceDetail,queryParams.value);
  const api = await proxy.$api();
  const res = await api.api.opDiseaseOrderRelateRest.getListByDevice.request({
    currPage: currPage.value,
    pageSize: pageSize.value,
    params:{
      // startTime: dataRangeValue.value?.[0] || undefined,
      // endTime: dataRangeValue.value?.[1] || undefined,
      projectId: app.projectId,
      startTime: queryParams.value.date&&queryParams.value.date.length>0?moment(queryParams.value[0]).format('YYYY-MM-DD HH:mm:ss') : undefined,
      endTime: queryParams.value.date&&queryParams.value.date.length>0?moment(queryParams.value[1]).format('YYYY-MM-DD HH:mm:ss') : undefined,
      deviceId: props.deviceDetail.model1.id
    },
    sortRule: "recordCreateDate:desc"
  });
   if (res && res.success) {
      tableData.value = res.result.list;
      pageTotal.value = res.result.total;
      currPage.value = res.result.currPage;
   }else{
    // ElMessage.error(res.message);
  }
}
// 分页
const handleCurrentChange = (val) => {
  currPage.value = val;
  getPageList();
}
// 每页条数
const handleSizeChange = (val) => {
  pageSize.value = val;
  getPageList();
}
// 查询
const handleSearch = () => {
  currPage.value = 1;
  pageSize.value = 10;
  pageTotal.value = 0;
  getPageList();
}
// 初始化
onMounted(() => {
  // getOpDiseaseTypeconst()
  handleSearch();
})
// 故障类型
const typeOptions = ref([]);
// 故障来源类型
const sourceTypeOptions = ref(app.dictMap['order_source_type'].map(i => ({ label: i.name, value: i.code })));
const queryParams=ref({
  diseaseTypeId:null,
  sourceType:null,
  startTime:null,
  endTime:null,
  date:[],
})
const getOpDiseaseTypeconst = async (page = 1) => {
  let obj = {
    params: {
      deviceCategoryId:props.deviceDetail.model1.deviceCategoryId
    }
  };
  const api = await proxy.$api();
  const res = await api.api.opDiseaseTypeRest.list.request(obj);
  if (res && res.success) {
    typeOptions.value = res.result.list.map(it=>{
      return{label:it.name,value:it.id}
    });
  } else {
    ElMessage.error(res.message);
  }
};
const getNameByType=(type,dict)=>{
  if(!type) return
  return app.dictMap[dict].find(item => item.code == type)?.name||''
}
const emits = defineEmits(['recordBtnMaintenance']);
//故障弹窗打开
const handleWorkOrderDetail = (item: any, type?: string) => {
  // diseaseDetailDialogVisible.value = true;
  // diseaseDetailWorkOrder.value = item;
  emits('recordBtnMaintenance', item);
};
//关闭故障弹窗
const handleClose = () => {
  diseaseDetailDialogVisible.value = false;
};
</script>
<style lang="scss">
/* 使用更具体的选择器并添加 !important 来覆盖原有样式 */
// .device-log {
//   /* 设置表格整体字体大小 */
//   .el-table {
//     font-size: 12px;
//     margin-top: 15px;
//   }

//   /* 设置表头背景颜色、去除圆角 */
//   .el-table thead tr th {
//     background-color: #e9e9e9 !important;
//     border-radius: 0 !important;
//   }

//   /* 设置表头字体颜色 */
//   .el-table__header .cell {
//     color: #8c8c8c !important;
//   }

//   /* 设置表体字体颜色 */
//   .el-table__body .cell {
//     color: #262626;
//   }

//   /* 覆盖表头第一列的样式 */
//   .el-table--border
//     .el-table__inner-wrapper
//     tr:first-child
//     th:first-child
//     .cell {
//     padding: 0 12px !important;
//   }

//   /* 覆盖数据行第一列的样式 */
//   .el-table--border .el-table__inner-wrapper tr td:first-child .cell {
//     padding: 0 12px !important;
//     display: flex;
//     align-items: center;
//   }
// }

// .device-log-1 {
//   /* 日期选择器样式 */
//   .el-input__wrapper {
//     background-color: transparent !important;
//     box-shadow: 0 0 0 1px #ffffff !important;

//     .el-input__inner {
//       color: #ffffff !important;
//       &::placeholder {
//         color: #ffffff !important;
//       }
//     }
//   }

//   .el-range-separator {
//     color: #ffffff !important;
//   }

//   .el-range__icon {
//     color: #ffffff !important;
//   }

//   .el-range__close-icon {
//     color: #ffffff !important;
//   }

//   /* 表格样式 */
//   .el-table {
//     background-color: #2f5d80 !important;

//     /* 表头背景渐变色 */
//     thead tr th {
//       border-bottom: 1px solid #ffffff !important;
//       background: linear-gradient(180deg, #0c93b5, #015d70) !important;
//       .cell {
//         color: #ffffff !important;
//       }
//     }

//     /* 确保表体的每一行背景色都是正确的 */
//     tr {
//       background-color: #2f5d80 !important;
//     }

//     /* 设置单元格背景色 */
//     .el-table__body td.el-table__cell {
//       border-color: #d9d9d9;
//       background-color: #2f5d80 !important;
//       .cell {
//         color: #ffffff !important;
//       }
//     }
//   }
//   .pagination-box {
//     .el-pagination {
//       color: #ffffff !important;
//       .el-pagination__total,
//       .el-pagination__jump,
//       .btn-prev,
//       .btn-next,
//       .el-pager li {
//         color: #ffffff !important;
//       }
//     }
//     .el-pagination.is-background .btn-prev.is-active,
//     .el-pagination.is-background .btn-next.is-active,
//     .el-pagination.is-background .el-pager li.is-active {
//       background-color: #07ddff !important;
//     }
//   }
// }
</style>

<style lang="scss" scoped>
:deep .el-range-editor.el-input__wrapper{
  width: 240px;
  margin-right: 12px;
}
.device-log {
  width: 100%;
  height: 100%;
  padding: 18px;
  padding-top: 15px;
  .search-box {
    display: flex;
    margin-top: 5px;
    padding-right: 20px;
    align-items: center;
    :deep(.el-date-picker-box) {
      margin-right: 12px;
    }
  }
  .pagination-box {
    .el-pagination {
      justify-content: center;
      margin-top: 20px;
    }
  }
}
.device-log-1 {
  .btn-search {
    border-color: #07ddff;
    background: #07ddff;
  }
}
.el-tag-custom{
  :deep(.el-tag__content){
    display: flex;
    align-items: center;
  }
}
</style>
