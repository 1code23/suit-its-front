<template>
  <!-- 实时事件 -->
  <div class="detail-dialog-wrapper">
     <el-dialog v-model="dialogVisible" :show-close="false" :before-close="handleClose">
     <template #header="{ close, titleId, titleClass }">
      <div class="my-header">
        <div class="titleBox">实时事件</div>
        <div style="width:30px"><el-icon class="el-icon--left" @click="close"><Close color="#fff"  /></el-icon></div>
      </div>
    </template>
      <!-- <div class="searchBox">
         <el-date-picker
        v-model="state.date"
        type="daterange"
        range-separator="至"
        start-placeholder="开始日期"
        end-placeholder="结束日期"
        format="YYYY/MM/DD"
        value-format="YYYY-MM-DD"
        size="large"
        clearable
        @change="searchData"
      />
        <el-select
          v-model="state.device"
          placeholder="请选择测控设备类型"
          size="large"
          style="width: 200px; margin: 0 20px"
          @change="searchData"
          clearable
        >
          <el-option
            v-for="item in deciceType"
            :key="item.id"
            :label="item.name"
            :value="item.id"
          />
        </el-select>
        <el-select
          v-model="state.user"
          placeholder="请选择操作人"
          size="large"
          style="width: 200px"
          @change="searchData"
          clearable
        >
          <el-option
            v-for="item in userList"
            :key="item.id"
            :label="item.name"
            :value="item.id"
          />
        </el-select>
      </div> -->
      <div class="dialog-content">
        <el-table :loading="loading" :data="tableData" style="width: 100%" height="350px">
          <el-table-column label="事件类型" prop="device" show-overflow-tooltip>
             <template v-slot="scope">
              <!-- <img :src="getImageUrl(scope.row.device)" alt="" style="width:30px;height:30px;margin-right:10px">{{ scope.row.eventCategoryName }} -->
              {{ scope.row.eventCategoryName }}
            </template>
          </el-table-column>
          <el-table-column label="空间名称" prop="structureName" show-overflow-tooltip />
          <el-table-column label="里程" prop="mileage" show-overflow-tooltip>
             <template v-slot="scope">
               {{ scope.row.mileage }}
            </template>
          </el-table-column>
          <el-table-column label="现场情况" prop="sceneSituation" show-overflow-tooltip />
          <el-table-column label="报警时间" prop="emergencyStartTime" show-overflow-tooltip>
            <template v-slot="scope">
              {{ formatEmergencyStartTime(scope.row.emergencyStartTime) }}
            </template>
          </el-table-column>
          <el-table-column label="处置状态" prop="status" show-overflow-tooltip>
            <template v-slot="scope">
               <span v-if="scope.row.status">{{dictTypeChange(app.dictMap['processing_state'],scope.row.status)}}</span>
            </template>
          </el-table-column>
          <el-table-column label="查看" prop="num" show-overflow-tooltip>
             <template v-slot="scope">
              <span @click="handleDetail(scope.row)" class="already"><el-icon><Document /></el-icon></span>
            </template>
          </el-table-column>
        </el-table>
      <Pagination
        :total="total"
        :limit="queryParams.pageSize"
        :page="queryParams.currPage"
        :pageSizes="pageSizes"
        @pagination="currentChange">
      </Pagination>
      </div>
    </el-dialog>
    <el-dialog v-model="eventDetailVisible" :show-close="false" :before-close="CloseEventDetail">
      <template #header="{ close, titleId, titleClass }">
      <div class="my-header">
        <div class="titleBox">事件详情</div>
        <div style="width:30px"><el-icon class="el-icon--left" @click="close"><Close color="#fff"  /></el-icon></div>
      </div>
      </template>
      <div class="body-content-custom">
          <div class="base-title">基础信息</div>
      <el-form label-width="auto">
        <el-form-item label="发生位置：" class="el-form-item-custom">
          <div class="el-form-item-custom-content">
            <div class="el-form-item-custom-content-title">
              {{ eventDetailData.structureName }}{{ eventDetailData.mileage }}
            </div>
          </div>
        </el-form-item>
        <el-form-item label="发生时间：" class="el-form-item-custom">
          <div
            class="el-form-item-custom-content"
            v-if="eventDetailData.occurTime"
          >
            {{ formatEmergencyStartTime(eventDetailData.occurTime) }}（已持续{{
              getTimeDifference(eventDetailData.occurTime)
            }}）
          </div>
        </el-form-item>
        <el-form-item label="占用车道：" class="el-form-item-custom">
          <div class="el-form-item-custom-content">
            <span
              v-if="eventDetailData.occupiedLane && eventDetailData.laneName"
              >{{ eventDetailData.occupiedLane }}条({{
                eventDetailData.laneName
              }})</span
            >
            <span
              v-if="eventDetailData.occupiedLane && !eventDetailData.laneName"
              >{{ eventDetailData.occupiedLane }}条</span
            >
          </div>
        </el-form-item>
      </el-form>
      <!-- 处置工单、交通管控等详细信息 -->
      <div class="detail-info-content" style="margin-top: 2px">
        <el-row justify="space-between" :gutter="10">
          <el-col :span="12">
            <div class="detail-card">
              <div class="detail-card-header">调度资源</div>
              <div class="detail-card-content">
                <div class="detail-card-content-item">
                  <div class="detail-card-content-item-value">
                    {{
                      eventDetailData.mileage3 ? eventDetailData.mileage : '-'
                    }}
                  </div>
                  <div class="detail-card-content-item-label">处置工单</div>
                </div>
                <div class="detail-card-content-item">
                  <div class="detail-card-content-item-value">
                    {{
                      eventDetailData.mileage2 ? eventDetailData.mileage : '-'
                    }}
                  </div>
                  <div class="detail-card-content-item-label">调度人员</div>
                </div>
                <div class="detail-card-content-item">
                  <div class="detail-card-content-item-value">
                    {{
                      eventDetailData.mileage1 ? eventDetailData.mileage : '-'
                    }}
                  </div>
                  <div class="detail-card-content-item-label">调度车辆</div>
                </div>
              </div>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="detail-card">
              <div class="detail-card-header">伤亡情况</div>
              <div class="detail-card-content">
                <div class="detail-card-content-item">
                  <div class="detail-card-content-item-value">
                    {{
                      eventDetailData.injuriesToll ||
                      eventDetailData.injuriesToll == 0
                        ? eventDetailData.injuriesToll
                        : '-'
                    }}
                  </div>
                  <div class="detail-card-content-item-label">受伤</div>
                </div>
                <div class="detail-card-content-item">
                  <div class="detail-card-content-item-value">
                    {{
                      eventDetailData.deathToll ||
                      eventDetailData.deathToll == 0
                        ? eventDetailData.deathToll
                        : '-'
                    }}
                  </div>
                  <div class="detail-card-content-item-label">死亡</div>
                </div>
              </div>
            </div>
          </el-col>
          <el-col :span="24" style="margin-top: 6px">
            <div class="detail-card">
              <div class="detail-card-header">交通影响</div>
              <div class="detail-card-content">
                <div class="detail-card-content-item">
                  <div class="detail-card-content-item-value">120m</div>
                  <div class="detail-card-content-item-label">
                    后方实时拥堵长度
                  </div>
                </div>
                <div class="detail-card-content-item">
                  <div class="detail-card-content-item-value middle-color">
                    中度
                  </div>
                  <div class="detail-card-content-item-label">拥堵预警等级</div>
                </div>
                <div class="detail-card-content-item">
                  <div class="detail-card-content-item-value">5分钟</div>
                  <div class="detail-card-content-item-label">预计拥堵时长</div>
                </div>
                <div class="detail-card-content-item">
                  <div class="detail-card-content-item-value bad-color">
                    <el-icon color="#FF4A4A" size="20">
                      <Top /> </el-icon
                    >(恶化)
                  </div>
                  <div class="detail-card-content-item-label">拥堵趋势</div>
                </div>
              </div>
            </div>
          </el-col>
        </el-row>
      </div>
      <!-- 路况态势 -->
      <div class="traffic-situation">
        <div class="header-title">路况态势</div>
        <div class="traffic-situation-content">
          <el-tabs
            v-model="activeName"
            class="demo-tabs"
            @tab-click="handleClick"
          >
            <el-tab-pane label="后方拥堵长度" name="queueLength">
              <div class="traffic-situation-content-item">
                <div class="chart-container">
                  <LineChart
                    :chartData="LineChartData"
                    :width="'100%'"
                    height="180px"
                    markLineName="12:00"
                  />
                </div>
              </div>
            </el-tab-pane>
            <el-tab-pane label="过车量" name="carFlow">
              <div class="traffic-situation-content-item">过车量</div>
            </el-tab-pane>
            <el-tab-pane label="平均车速" name="evaluateSpeed">
              <div class="traffic-situation-content-item">平均车速</div>
            </el-tab-pane>
          </el-tabs>
        </div>
      </div>
      </div>
    </el-dialog>
  </div>
</template>
<script lang="ts" setup>
import type { TabsPaneContext } from 'element-plus';
import LineChart from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/LineChart.vue';
import { Search } from '@element-plus/icons-vue';
import { ElMessage } from 'element-plus';
import { watch, ref,reactive } from 'vue';
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
import { TaskQueryParam, paginationObject } from '@/types';
import { dictTypeChange } from '@/utils/filter.ts';
import useStore from '@/store';
const { proxy }: any = getCurrentInstance();
const { app } = useStore();
import { formatEmergencyStartTime,getTimeDifference } from '@/utils/date';
const props = defineProps({
  dialogVisible: {
    type: Boolean,
    required: true,
    default: false
  },
  presetStructuralDiagramStructureIdList: {
    type: Object,
    required: true,
    default: () => ({}) // 提供默认值
  }
});
const emit = defineEmits(['update:dialogVisible']);
const dialogVisible = ref<boolean>(false);
watch(props, (value: any) => {
  dialogVisible.value = value.dialogVisible;
  if(value.dialogVisible){
    searchData();
  }
});

const state = reactive({
  date: [],
  device: '',
  user: '',
  loading: false,
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {

    },
  } as TaskQueryParam,
  total: 0,
  pageSizes: [10, 15, 50, 100],
  tableData: [] as any,

});
const {
  total,
  pageSizes,
  tableData,
  device,
  user,
  loading,
  queryParams
} = toRefs(state)

const deciceType = [
  { name: '温度计', id: 1 },
  { name: '小类名称', id: 2 },
  { name: '大类名称', id: 3 }
];
const userList = [
  { name: '王华', id: 1 },
  { name: '李明', id: 2 },
  { name: '张垚垚', id: 3 }
];
const searchData = async () => {
    let obj={
    currPage: state.queryParams.currPage,
    pageSize: state.queryParams.pageSize,
    params: {
      // tunnelStructureIds: props.presetStructuralDiagramStructureIdList,
      tunnelStructureIds: props.presetStructuralDiagramStructureIdList?.structureIdList || [],
      eventCategoryIds: [],
      projectId: app.projectId,
      vagueQuery: ""
    }
  }
  if(obj.params.tunnelStructureIds.length==0){
    return;
  }
  state.loading = true;
  const api = await proxy.$api();
  const res = await api.api.opEmergencyRest.statisticsList.request(obj);
  if(res && res.success) {
    state.tableData = res.result.list||[];
    state.total = res.result.total;
  } else {
    if(res) ElMessage.error(res.message);
  }
  state.loading = false
};
 // 分页
function currentChange(val: paginationObject) {
  state.queryParams.currPage = val.page;
  state.queryParams.pageSize = val.limit;
  searchData();
}
const resetBtn = (val: object) => {
  console.log(val);
};
async function handleDetail(row) {
const api = await proxy.$api();
const res = await api.api.opEmergencyRest.getInfo.request({id:row.id});
if(res && res.success) {
  eventDetailData.value = res.result;
  eventDetailVisible.value=true
} else {
  if(res) ElMessage.error(res.message);
}
}
const handleClose = () => {
  state.tableData=[]
  state.total=0;
  state.queryParams.currPage=1;
  state.queryParams.pageSize=10;
  dialogVisible.value = false;
  emit('update:dialogVisible', false);
};
// // 导入本地图片
// import image1 from '@/assets/btnbg.png'; 
// import image2 from '@/assets/logo.png'; 
// // 定义表格数据
// // 定义图片映射对象
// const imageMap = {
//   '小类': image1,
//   '小类名称': image2,
// };
// // 根据 device 值获取图片 URL 的方法
// const getImageUrl = (device) => {
//   return imageMap[device] || ''; // 如果没有匹配的图片，显示占位图
// };
// 详情相关start
const eventDetailVisible=ref(false)
const CloseEventDetail = () => {
  eventDetailVisible.value = false;
};
const eventDetailData = ref<any>({});
const activeName = ref('queueLength');
const handleClick = (tab: TabsPaneContext) => {
  console.log(tab);
};
const LineChartData = ref([
  { name: '00:00', value: 20 },
  { name: '01:00', value: 100 },
  { name: '02:00', value: 80 },
  { name: '03:00', value: 80 },
  { name: '04:00', value: 70 },
  { name: '05:00', value: 90 },
  { name: '06:00', value: 30 },
  { name: '07:00', value: 50 },
  { name: '08:00', value: 100 },
  { name: '09:00', value: 40 },
  { name: '10:00', value: 20 },
  { name: '11:00', value: 10 },
  { name: '12:00', value: 80 },
  { name: '13:00', value: 60 },
  { name: '14:00', value: 40 },
  { name: '15:00', value: 20 },
  { name: '16:00', value: 100 },
  { name: '17:00', value: 80 },
  { name: '18:00', value: 60 },
  { name: '19:00', value: 40 },
  { name: '20:00', value: 20 },
  { name: '21:00', value: 10 },
  { name: '22:00', value: 20 },
  { name: '23:00', value: 40 }
]);
// 详情相关end
</script>
<style lang="scss" scoped>
.detail-dialog-wrapper {
  :deep(.el-dialog) {
    width: 920px !important;
    // max-height: calc(max-content - 100px) !important;
    max-height: 800px;
    // top: 44px;
    background: #fff !important;
    .el-dialog__header {
      // padding: 13px 30px 13px 30px !important;
      padding: 0px !important;
      background: #fafafa;
      .el-dialog__headerbtn {
        top: 16px;
      }
    }
    .el-dialog__body {
      // padding: 0 30px 30px 30px !important;
      padding: 0 30px 20px 30px !important;
      // max-height: max-content;
      // overflow-y: auto;
    }
  }
  .dialog-content {
    width: 100%;
  }
  .searchBox {
    display: flex;
    align-items: center;
    margin-bottom: 10px;
  }
}
::v-deep .el-table .already {
  color: var(--el-color-primary);
  cursor: pointer;
}
::v-deep .el-table .current-row .didNot {
  color: #f0f0f0;
}
::v-deep .el-table .current-row .red {
  color: red;
}
::v-deep .el-table .current-row .blue {
  color: #1890ff;
}
.my-header{
  display: flex;
  align-items: center;
  // justify-content: center;
  background-color: #1890ff;
  margin-bottom: 15px;
  height: 40px;
  color: #fff;
  .titleBox{
    display: flex;
    align-items: center;
    justify-content: center;
    width: calc(100% - 30px);
  }
}
.already{
  color: #1890ff; 
  cursor: pointer;
}
 .body-content-custom {
    padding: 12px;
    padding-top: 14px;
    background: #fff;
    overflow-y: auto;
    &::-webkit-scrollbar {
      width: 6px;
      background-color: transparent;
    }

    &::-webkit-scrollbar-thumb {
      background-color: #c7c9cc;
      border-radius: 3px;
    }

    &::-webkit-scrollbar-track {
      background-color: transparent;
      border-radius: 3px;
    }
    .el-form-item-custom {
      margin-top: -11px;

      :deep(.el-form-item__label) {
        font-size: 12px;
        color: #262626;
        padding-right: 0;
      }
    }
     .base-title {
    font-size: 16px;
    font-family: Microsoft YaHei, Microsoft YaHei-Bold;
    font-weight: 700;
    text-align: left;
    color: #262626;
    line-height: 24px;
    margin-bottom: 6px;
  }
   .detail-info-content {
    .detail-card {
      width: 100%;
      height: 110px;
      background: #f3f8ff;
      border-radius: 7px;

      .detail-card-header {
        font-size: 15px;
        font-family: Microsoft YaHei, Microsoft YaHei-Bold;
        font-weight: 700;
        color: #262626;
        height: 31px;
        line-height: 30px;
        width: 100%;
        height: 31px;
        text-align: center;
        background: #deebfe;
        border-radius: 7px;
      }

      .detail-card-content {
        display: flex;
        align-items: center;
        justify-content: space-around;
        height: 80px;

        .detail-card-content-item {
          text-align: center;

          .detail-card-content-item-value {
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: Microsoft YaHei, Microsoft YaHei-Bold;
            font-size: 16px;
            line-height: 10px;
            color: #44c6ff;
          }

          .detail-card-content-item-label {
            font-family: Microsoft YaHei, Microsoft YaHei-Regular;
            font-size: 12px;
            color: #262626;
            line-height: 26px;
          }
        }
      }
    }
  }
   .traffic-situation {
    margin-top: 14px;
  }
   .header-title {
    font-size: 16px;
    font-family: Microsoft YaHei, Microsoft YaHei-Bold;
    font-weight: 700;
    text-align: left;
    color: #262626;
    line-height: 24px;
  }
    .traffic-situation-content-item {
    width: 100%;
    height: 180px;
    background: #f3f8ff;
    border-radius: 7px;

    .chart-container {
      width: 100%;
      height: 180px;
    }
  }
    .demo-tabs {
    :deep(.el-tabs__item) {
      width: auto;
      height: 24px;
      font-size: 14px;
      font-family: Microsoft YaHei, Microsoft YaHei-Bold;
      color: #262626;
    }

    :deep(.el-tabs__nav-wrap) {
      &:after {
        display: none;
      }
    }
  }
  }
</style>
