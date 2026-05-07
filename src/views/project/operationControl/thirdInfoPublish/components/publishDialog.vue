<template>
  <el-dialog
    class="_control-plan-dialog"
    style="width: 800px"
    v-model="dialogVisible"
    title="信息推送"
    :before-close="handleClose"
    :append-to-body="false"
  >
    <el-form
      ref="publishFormRef"
      :model="publishForm"
      :rules="rules"
      class="search-form"
    >
      <div
        style="display: flex; justify-content: space-between; flex-wrap: wrap"
      >
        <el-form-item class="input-style" label="推送名称" prop="name">
          <el-input
            v-model="publishForm.name"
            placeholder="请输入推送名称"
            :disabled="operateCode === 'view'"
          ></el-input>
        </el-form-item>
        <!-- <el-form-item class="input-style" label="事件名称" prop="version">
          <el-input
            v-model="publishForm.version"
            placeholder="请输入事件名称"
            :disabled="operateCode === 'view'"
          ></el-input>
        </el-form-item> -->
        <el-form-item label="推送平台" prop="publishType" class="input-style">
          <el-select v-model="publishForm.publishType" placeholder="请选择推送平台" :disabled="operateCode === 'view'">
            <el-option
              v-for="item in publishList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
          <!-- <el-input
            v-model="publishForm.publishType"
            placeholder="请输入推送平台"
            :disabled="operateCode === 'view'"
          ></el-input> -->
        </el-form-item>
        <el-form-item label="" prop="" style="width: 100%;padding: 0px 20px;">
          <el-button v-if="operateCode !== 'view'" type="primary" @click="changeEvent" round>选择事件</el-button>
        </el-form-item>
        <el-form-item label="" prop="" style="width: 100%;padding: 0px 20px;margin-top: 0px;">
          <el-table :data="tableData" style="width: 100%" height="230">
            <el-table-column label="序号" type="index" width="70"></el-table-column>
            <el-table-column prop="eventCategoryName" label="事件分类" />
            <el-table-column prop="mileage" label="事件位置" />
            <el-table-column prop="mapPosition" label="起始坐标" />
            <el-table-column prop="mapPosition1" label="终止坐标" />
            <el-table-column prop="emergencyStartTime" label="开始时间"><template #default="scope">{{moment(scope.row.emergencyStartTime).format('YYYY-MM-DD HH:mm:ss') }}</template></el-table-column>
            <el-table-column prop="emergencyEndTime" label="结束时间"> <template #default="scope">{{scope.row.emergencyEndTime?(moment(scope.row.emergencyEndTime).format('YYYY-MM-DD HH:mm:ss')):''}}</template></el-table-column>
            <el-table-column v-if="operateCode === 'add'" prop="" label="操作"><template #default="scope"><span class="DeleteBtn" @click="DeleteBtn(scope.$index)">删除</span></template></el-table-column>
          </el-table>
        </el-form-item>
        <el-form-item label="发布描述" style="width: 100%;padding: 0px 20px;">
          <el-input
            v-model="publishForm.description"
            placeholder="请输入发布描述"
            type="textarea"
            :disabled="operateCode === 'view'"
          ></el-input>
        </el-form-item>
      </div>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button v-if="operateCode !== 'view'" type="primary" @click="submit" :loading="isLoading"
          >提交</el-button
        >
        <el-button @click="dialogVisible = false">关闭</el-button>
      </div>
    </template>
 <el-dialog
  class="change-event-dialog"
  v-model="eventDialogVisible"
  title="选择事件"
  :width="1020"
  :append-to-body="false"
>
  <SearchBar v-model="queryParams.params" :list="pageSearchConfig" @search="handleSearch" @reset="handleRest"></SearchBar>
    <el-radio-group v-model="tabRadioVal" @change="handleSearch" style="margin-top: 5px;">
      <el-radio-button
        :label="item.name"
        :value="item.code"
        :key="item.id"
        v-for="item in app.dictMap['emergency_status']"
      />
    </el-radio-group>
  <!-- 事件列表表格（添加多选框） -->
  <el-table 
    ref="eventTableRef"
    :data="eventList" 
    style="width: 100%;" 
    row-key="id"
    highlight-current-row
    @selection-change="handleSelectionChange" 
    height="393"
  >
    <!-- 多选框列 -->
    <el-table-column type="selection" width="55" :reserve-selection="true"></el-table-column>
    <el-table-column label="序号" type="index" width="70"></el-table-column>
    <el-table-column prop="eventCategoryName" label="事件类型"></el-table-column>
    <el-table-column prop="code" label="事件编号"></el-table-column>
    <el-table-column prop="occurTime" label="事件发生时间">
      <template #default="scope">{{moment(scope.row.occurTime).format('YYYY-MM-DD HH:mm:ss') }}</template>
    </el-table-column>
    <el-table-column prop="roadName" label="路段名称"></el-table-column>
    <el-table-column prop="roadDirection" label="线路方向"></el-table-column>
    <el-table-column prop="mileage" label="桩号位置"></el-table-column>
    <el-table-column prop="laneName" label="发生车道"></el-table-column>
    <el-table-column prop="dealTime" label="处置用时">
      <template #default="scope">{{dealTimeHandler(scope.row) }}</template>
    </el-table-column>
    <el-table-column prop="sourceType" label="事件来源"><template #default="scope">{{ getNameByCode(scope.row.sourceType,'order_source_type') }}</template></el-table-column>
    <el-table-column prop="levelCode" label="事件等级"><template #default="scope">{{ getNameByCode(scope.row.levelCode,'emergency_level') }}</template></el-table-column>
    <el-table-column prop="injuriesToll" label="受伤人数"><template #default="scope">{{scope.row.injuriesToll?scope.row.injuriesToll+'人':'无'}}</template></el-table-column>
    <el-table-column prop="loacion8" label="死亡人数"><template #default="scope">{{scope.row.deathToll?scope.row.deathToll+'人':'无'}}</template></el-table-column>
    <el-table-column prop="reporterName" label="上报人"></el-table-column>
    <el-table-column prop="recordCreateDate" label="上报时间">
      <template #default="scope">{{moment(scope.row.recordCreateDate).format('YYYY-MM-DD HH:mm:ss') }}</template>
    </el-table-column>
  </el-table>

  <!-- 分页组件 -->
  <div style="margin-top: 15px; text-align: right;">
    <el-pagination
      v-model:current-page="queryParams.currentPage"
      :page-size="queryParams.pageSize"
      layout="total, prev, pager, next"
      :total="totalEventCount"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
  </div>
  
  <!-- 弹框底部按钮 -->
  <template #footer>
    <el-button @click="eventDialogVisible = false">取消</el-button>
    <el-button type="primary" @click="confirmEventSelect">确定</el-button>
  </template>
</el-dialog>
  </el-dialog>
</template>
  
  <script setup lang="ts">
import { ref, reactive, getCurrentInstance, nextTick, onMounted } from 'vue';
import { FormConfig, FormRef, paginationObject, TaskPageResult, TaskQueryParam,FormItemConfig } from '@/types';
import { searchConfig, tableConfig } from './config_ts';
import moment from 'moment';
import { getNameByCode } from '@/utils';
import useStore from "@/store";
const { app } = useStore();
import type { FormRules } from 'element-plus';
import { ElMessage } from 'element-plus';

const emits = defineEmits(['updateTableList']);

const { proxy }: any = getCurrentInstance();
const publishFormRef = ref<any>(null);
const dialogVisible = ref<boolean>(false);
const publishList=ref(app.dictMap['publish_type'].map((i: any) => ({ label: i.name, value: i.code})))
// const publishList=ref([ { label: '华为V2X', value: '1' },
// { label: '百度地图', value: '2' },
// { label: '高德地图', value: '3' }])
const publishForm = ref<any>({
  name: '',
  description: '',
  // version: '',
  // type: ''
});
const rules = reactive<FormRules<any>>({
  name: [{ required: true, message: '请输入名称', trigger: 'blur' }]
});
const operateCode = ref<string>('');
const isLoading = ref<boolean>(false);

const handleClose = (done: () => void) => {
  done();
};

const open = (type: string, eventArray: any, data?: any) => {
  operateCode.value = type;
  if (data) {
    publishForm.value = { type, ...data };
    tableData.value = eventArray;
    // if (code === 'copy') {
    //   publishForm.value.id = undefined;
    //   publishForm.value.sourceId = data.id;
    // }
  } else {
    // publishForm.value = { name: '', version: '', description: '', type };
    publishForm.value = { name: '', description: ''};
    tableData.value = [];
    selectedRowKeys.value = [];
    selectedEvents.value = [];
  }
  dialogVisible.value = true;
};

const submit = () => {
  if (isLoading.value) {
    return;
  }
  isLoading.value = true;
  publishFormRef.value.validate!(async (valid: any) => {
    if (valid) {
      if(selectedEvents.value.length<=0){
        ElMessage.error('事件不可为空') 
        return;
      }
      let obj={...publishForm.value,projectId:app.projectId, detailList:selectedEvents.value.length>0?(selectedEvents.value.map(item=>({sourceId:item.id,sourceType:'op_emergency'}))):[]}
      const api = await proxy.$api();
      const res = await api.api.opEventPublishRest.save.request(obj);
      if (res&&res.success) {
        isLoading.value = false;
        ElMessage.success('保存成功');
        emits('updateTableList');
        dialogVisible.value = false
      } else {if(res) ElMessage.error(res.message);}
      isLoading.value = false;
    }
  });
};
const queryParams = reactive<any>({
  params: {},
  pageSize: 10,
  currPage: 1
});

const tabRadioVal = ref('event_processing');
const pageSearchConfig = ref(<FormConfig>[...searchConfig]);
// 重置搜索条件
const handleRest = () => {
  queryParams.params = {};
  queryParams.currPage = 1;
  queryParams.pageSize = 10;
  handleSearch();
};
const handleSearch = async () => {
  const { startAndEndTime, eventCategoryIds, ...restParams } = queryParams.params;
  let [startTime, endTime] = startAndEndTime || [];

  if (endTime) {
    endTime = endTime.split(' ')[0] + ' 23:59:59';
  }
  const params = {
    params: {
      ...restParams,
      ...(startTime && endTime ? { startTime, endTime } : {}),
      eventCategoryId: eventCategoryIds && Array.isArray(eventCategoryIds) ? eventCategoryIds.at(-1) : undefined,
      status: tabRadioVal.value,
      projectId: app.projectId
    },
    pageSize: queryParams.pageSize,
    currPage: queryParams.currPage
  };
  const api = await proxy.$api();
  const { result, success, message } = await api.api.opEmergencyRest.pageList.request(params);

  if (success) {
    eventList.value = result.list;
    totalEventCount.value = result.total;
    nextTick(() => {
      syncSelection();
    });
  } else {
    ElMessage.error(message);
  }
};
const DeleteBtn = (index: any) => {
  // tableData.value.splice(index, 1);
   // 获取要删除的数据
  const deletedItem = tableData.value[index];
  // 从主表格中删除
  tableData.value.splice(index, 1);
  
  // 关键：从选中记录中移除对应的id
  if (deletedItem.id) { // 确保数据有id标识
    // 移除选中的id
    selectedRowKeys.value = selectedRowKeys.value.filter(id => id !== deletedItem.id);
    // 移除选中的事件对象
    selectedEvents.value = selectedEvents.value.filter(item => item.id !== deletedItem.id);
  }
}
const tableData = ref<Array<any>>([]);

const eventDialogVisible = ref(false); // 事件选择弹框显示状态
const eventList = ref<Array<any>>([]);  // 事件列表数据
const currentPage = ref(1);         // 当前页码
const pageSize = ref(10);           // 每页条数
const totalEventCount = ref(0);    // 总事件数

// 跨页多选核心变量
const selectedRowKeys = ref<number[]>([]);
const selectedEvents = ref<any[]>([]);
const isSyncingSelection = ref(false);
// 监听弹窗关闭事件，重置选择状态
// watch(eventDialogVisible, (newVal) => {
//   if (!newVal) { // 当弹窗关闭时
//     // 清空选中的id和事件对象
//     selectedRowKeys.value = [];
//     selectedEvents.value = [];
//     // 清空表格的选中状态
//     nextTick(() => {
//       (eventTableRef.value as any)?.clearSelection();
//     });
//   }
// });
const changeEvent = () => {
  eventDialogVisible.value = true;
  nextTick(() => {
    syncSelection();
  });
};
// const changeEvent = () => {
//   // 打开弹窗前，先重置选中状态为当前tableData中的数据
//   selectedRowKeys.value = tableData.value.map(item => item.id);
//   selectedEvents.value = [...tableData.value];
//   eventDialogVisible.value = true;
//   nextTick(() => {
//     syncSelection();
//   });
// };
// 监听多选变化
const handleSelectionChange = (selection) => {
 if (isSyncingSelection.value) return;
  
  // 1. 获取当前页所有数据的 id
  const currentPageIds = eventList.value.map(row => row.id);
  
  // 2. 从全局选中列表中移除当前页已存在的 id（避免重复）
  const newSelectedRowKeys = selectedRowKeys.value.filter(id => !currentPageIds.includes(id));
  const newSelectedEvents = selectedEvents.value.filter(item => !currentPageIds.includes(item.id));
  
  // 3. 合并当前页选中项（保留所有历史选择）
  selection.forEach(item => {
    newSelectedRowKeys.push(item.id);
    newSelectedEvents.push(item);
  });
  
  // 4. 更新全局选中列表
  selectedRowKeys.value = newSelectedRowKeys;
  selectedEvents.value = newSelectedEvents;
};

// 跨页多选同步
const syncSelection = () => {
  nextTick(() => {
    if (!eventList.value.length) return;
    isSyncingSelection.value = true;
    
    // 先清空当前页选中状态
    (eventTableRef.value as any)?.clearSelection();
    
    // 再根据全局选中列表勾选
    eventList.value.forEach(row => {
      if (selectedRowKeys.value.includes(row.id)) {
        (eventTableRef.value as any)?.toggleRowSelection(row, true);
      }
    });
    
    // 关闭同步锁
    setTimeout(() => {
      isSyncingSelection.value = false;
    }, 50);
  });
};

const handleSizeChange = (val) => {
  // pageSize.value = val;
  // currentPage.value = 1;
  queryParams.pageSize = val;
  queryParams.currPage = 1;
  // fetchEventList();
  handleSearch();
};

const handleCurrentChange = (val) => {
  // currentPage.value = val;
  queryParams.currPage = val;
  // fetchEventList();
  handleSearch();
};

const fetchEventList = () => {
  totalEventCount.value = 14;
  if(currentPage.value==1){
    eventList.value = [
      { id: 1, eventType: '单车事故', loacion: 'K102+238', beginTime: '2025-01-03 19:19:19', endTime: '2025-01-03 09:00:19' },
      { id: 2, eventType: '多车事故', loacion: 'K3+2', beginTime: '2025-01-04 10:10:10', endTime: '2025-01-04 11:10:10' },
      { id: 3, eventType: '逆行', loacion: 'K5+600', beginTime: '2025-01-05 08:30:00', endTime: '2025-01-05 09:30:00' },
      { id: 4, eventType: '超速', loacion: 'K8+100', beginTime: '2025-01-06 14:20:00', endTime: '2025-01-06 15:00:00' },
      { id: 5, eventType: '急刹', loacion: 'K12+500', beginTime: '2025-01-07 16:40:00', endTime: '2025-01-07 17:10:00' }
    ];
  }else if(currentPage.value==2){
    eventList.value = [
      { id: 6, eventType: '单车事故1', loacion: 'K102+238', beginTime: '2025-01-03 19:19:19', endTime: '2025-01-03 09:00:19' },
      { id: 7, eventType: '多车事故1', loacion: 'K3+2', beginTime: '2025-01-04 10:10:10', endTime: '2025-01-04 11:10:10' },
      { id: 8, eventType: '逆行1', loacion: 'K5+600', beginTime: '2025-01-05 08:30:00', endTime: '2025-01-05 09:30:00' },
      { id: 9, eventType: '超速1', loacion: 'K8+100', beginTime: '2025-01-06 14:20:00', endTime: '2025-01-06 15:00:00' },
      { id: 10, eventType: '急刹1', loacion: 'K12+500', beginTime: '2025-01-07 16:40:00', endTime: '2025-01-07 17:10:00' }
    ];
  }else if(currentPage.value==3){
    eventList.value = [
      { id: 11, eventType: '单车事故2', loacion: 'K102+238', beginTime: '2025-01-03 19:19:19', endTime: '2025-01-03 09:00:19' },
      { id: 12, eventType: '多车事故2', loacion: 'K3+2', beginTime: '2025-01-04 10:10:10', endTime: '2025-01-04 11:10:10' },
      { id: 13, eventType: '逆行2', loacion: 'K5+600', beginTime: '2025-01-05 08:30:00', endTime: '2025-01-05 09:30:00' },
      { id: 14, eventType: '超速2', loacion: 'K8+100', beginTime: '2025-01-06 14:20:00', endTime: '2025-01-06 15:00:00' },
    ];
  }
  // nextTick(() => {
  //   syncSelection();
  // });
};
const roadData = ref<any>([]);
onMounted(async() => {
  const api = await proxy.$api();
  pageSearchConfig.value.forEach(async (item: FormItemConfig) => {
    // 路段
    if (item.prop == 'roadId') {
      const { result: roadResult } = await api.api.structureRest.listAll.request({
        projectId: app.projectId,
        treeLevel: 2
      });
      roadData.value = roadResult;
      item.options = roadResult.map((v: any) => {
        return {
          label: v.name,
          value: v.id
        };
      });
    }
    // 事件类型
    if (item.prop == 'eventCategoryIds') {
      const { result: eventCategoryResult } = await api.api.sysCategoryRest.treeData.request({
        id: 271,
        type: 'sys_category'
      });
      item.options = eventCategoryResult;

      item.props = {
        label: 'name',
        value: 'id',
        lazy: true,
        async lazyLoad(node, resolve) {
          const { value } = node;
          if (!value) return resolve([]);
          const { result } = await api.api.sysCategoryRest.treeData.request({
            id: value,
            type: 'sys_category'
          });

          resolve(result);
        }
      };
    }
  });
  // fetchEventList();
  handleSearch();
});

const confirmEventSelect = () => {
  if (selectedEvents.value.length === 0) {
    ElMessage.warning('请选择事件');
    return;
  }

  // 1. 获取当前选中项的id集合（用于比对）
  const selectedIds = selectedEvents.value.map(item => item.id);

  // 2. 过滤主表格数据：只保留仍在选中状态的项
  tableData.value = tableData.value.filter(item => selectedIds.includes(item.id));

  // 3. 添加新选中的项（避免重复）
  selectedEvents.value.forEach(event => {
    const isDuplicate = tableData.value.some(item => item.id === event.id);
    if (!isDuplicate) {
      tableData.value.push(event);
      // tableData.value.push({
      //   id: event.id,
      //   eventType: event.eventType,
      //   loacion: event.loacion,
      //   startlat: event.startlat,
      //   endlat: event.endlat,
      //   beginTime: event.beginTime,
      //   endTime: event.endTime
      // });
    }
  });

  eventDialogVisible.value = false;
  // ElMessage.success(`已选择 ${selectedEvents.value.length} 个事件`);
};

const eventTableRef = ref<any>(null);
const dealTimeHandler=(row:any)=>{
  if (row.status === 'event_end') {
    const duration = moment.duration(moment(row.emergencyEndTime).diff(moment(row.emergencyStartTime)));
    const days = duration.days();
    const hours = duration.hours();
    const minutes = duration.minutes();
    const seconds = duration.seconds();
    if (days) {
      return `${days}天${hours.toString().padStart(2, '0')}小时${minutes.toString().padStart(2, '0')}分钟${seconds
        .toString()
        .padStart(2, '0')}秒`;
    }
    if (hours) {
      return `${hours.toString().padStart(2, '0')}小时${minutes.toString().padStart(2, '0')}分钟${seconds
        .toString()
        .padStart(2, '0')}秒`;
    }
    return `${minutes.toString().padStart(2, '0')}分钟${seconds.toString().padStart(2, '0')}秒`;
  } else {
    return '--';
  }
}
defineExpose({
  open
});
</script>
  
  <style lang="scss" scoped>
.input-style {
  width: 50% !important;
  padding: 0px 20px;
  // margin: 0px;
}
._control-plan-dialog {
  .el-dialog__header {
    height: 50px;
    line-height: 50px;
    background-color: #fafafa;
    padding: 0 16px 0 19px !important;
    display: flex;
    align-items: center;
    justify-content: space-between;
    > button {
      position: static;
    }
  }
  .el-dialog__body {
    background: #fff;
  }
  .el-dialog__footer {
    border-top: 1px solid #d9d9d9;
  }
  .el-dialog__footer .dialog-footer .el-button--primary {
    background-color: var(--el-button-bg-color) !important;
    &:hover {
      background-color: var(--el-button-hover-bg-color) !important;
    }
  }
  // .search-form {
  //   padding-bottom: 20px;
  // }
}

.DeleteBtn{
  color: #1e98d7;
  cursor: pointer;
}
:deep .is-active{
  color: #1e98d7 !important;
}
</style>
<style lang="scss">
.el-dialog .el-dialog__body{
  height: 696px !important;
}
</style>
  