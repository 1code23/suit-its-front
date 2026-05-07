<template>
  <div v-if="dialogVisible" class="detail-dialog">
    <el-dialog
      v-model="dialogVisible"
      width="384"
      :modal="false"
      draggable
      @close="closeDialog"
      ><template #header><p>待确认设备</p></template>
      <div class="infinite-list">
      <div class="top-text">列表中的设备被同时设置了多个不同指冷，诗选择一个井添加至队列。</div>
      <div class="selected-control">
      <el-select v-model="selectedControlOptions" placeholder="请选择测控设备类型" clearable @change="selectControlType" style="width: 100%;">
    <el-option
      v-for="item in controlOptions"
      :key="item.deviceTypeId"
      :label="item.deviceTypeName"
      :value="item.deviceTypeId"
    />
  </el-select>
</div>
 <div v-for="item in deviceArray" :key="item.deviceTypeId">
        <div class="header-title">{{ item.deviceTypeName }}</div>
        <div
          class="content"
          v-for="itemDevice in item.deviceList"
          :key="itemDevice.deviceTypeId"
        >
          <div class="card-box">
            <div class="card-header">
              <span class="card-index"><el-tooltip
        class="box-item"
        effect="dark"
        :content="itemDevice.deviceName"
        placement="top-start"
      >{{itemDevice.deviceName}}</el-tooltip></span><span v-if="itemDevice.deviceCode" class="card-index"><el-tooltip
        class="box-item"
        effect="dark"
        :content="itemDevice.deviceCode"
        placement="top-start"
      >[{{ itemDevice.deviceCode }}]</el-tooltip></span>
            </div>
            <div class="card-content">
              <p class="device-content">里程号：{{ itemDevice.mileage }}</p>
              <p class="device-content">当前：{{ itemDevice.controlName }}</p>
              <div
                class="command-content"
                v-for="(itemCommand, index) in item.commandList"
                :key="index"
              >
                <div class="duplicateCommand">
                  <span class="card-index" v-if="itemCommand.controlName"><el-tooltip
        class="box-item"
        effect="dark"
        :content="itemCommand.controlName"
        placement="top-start"
                  >{{itemCommand.controlName}}</el-tooltip></span><span v-if="itemCommand.controlValue" class="card-index"><el-tooltip
                    class="box-item"
                    effect="dark"
                    :content="itemCommand.controlValue"
                    placement="top-start"
                  >{{ itemCommand.controlValue }}</el-tooltip></span>
                </div>
                <el-button  text size="small" @click="hanleSelect(itemDevice, index)"
      :class="{ 'selectedClass': selectedCommand[itemDevice.deviceId] === index }"
    >
      {{ selectedCommand[itemDevice.deviceId] === index ? '已选择' : '选择' }}</el-button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- <div v-for="item in dataList" :key="item.id">
        <div class="header-title">{{ item.title }}</div>
        <div
          class="content"
          v-for="itemDevice in item.deviceList"
          :key="itemDevice.id"
        >
          <div class="card-box">
            <div class="card-header">
              <span class="card-index">{{itemDevice.id}}</span>{{ itemDevice.deviceName }}
            </div>
            <div class="card-content">
              <p class="device-content">里程号：{{ itemDevice.mileage }}</p>
              <p class="device-content">当前：{{ itemDevice.earlyWarning }}</p>
              <div
                class="command-content"
                v-for="(itemCommand, index) in item.commandList"
                :key="index"
              >
                <div>{{ itemCommand.label }}</div>
                <el-button type="primary" text size="small" @click="hanleSelect">选择</el-button>
              </div>
            </div>
          </div>
        </div>
      </div> -->
    </div>
      <template #footer>
      <div class="dialog-footer">
        <el-button @click="closeDialog">取消</el-button>
        <el-button type="primary" @click="closeDialog">
          完成
        </el-button>
      </div>
    </template>
    </el-dialog>
  </div>
  <CtrlViewDialog @update:ctrlViewDialogVisible="updateCtrlViewDialog" :dialogVisible="ctrlDialogVisible"></CtrlViewDialog>
</template>
  <script setup lang="ts">
  import useStore from '@/store';
import { ElMessage } from 'element-plus';
import { api } from '@/api/api';
const { proxy }: any = getCurrentInstance();
const { app } = useStore();
import CtrlViewDialog from './ctrlViewDialog.vue'; //控制列表选择
const props = defineProps({
  dialogVisible: {
    type: Boolean,
    required: true,
    default: false
  },
    duplicateDeviceList: {
      type: Object,
      required: true,
      default: {}
    }
});
watch(props, (value: any) => {
  dialogVisible.value = value.dialogVisible;
  if(value.dialogVisible){
    controlOptions.value=value.duplicateDeviceList.reduce((arr, item) => {
      const { deviceTypeId, deviceTypeName } = item;
      // 查找是否已经存在该 deviceTypeId 的分组
      const existingGroup = arr.find(group => group.deviceTypeId === deviceTypeId);
      if (existingGroup) {
        // 如果存在，将当前设备添加到该分组的 deviceList 中
        existingGroup.deviceList.push(item);
      } else {
        // 如果不存在，创建一个新的分组
        arr.push({
          deviceTypeId,
          deviceTypeName,
          deviceList: [item],
          // commandList: item.duplicateCommandList
          commandList: [{controlValue:1,controlName:'11'},{controlValue:2,controlName:22},{controlValue:3,controlName:33}]
        });
      }
      return arr;
    }, []);
    deviceArray.value=controlOptions.value
  }
});
//选择的测控类型
const selectedControlOptions=ref('')
//全部测控设备类型
const deviceArray=ref([])
const selectedCommand = ref<Record<string, number>>({});

const hanleSelect = (itemDevice: any, index: number) => {
  const deviceId = itemDevice.deviceId; // 假设每个设备有一个唯一的 deviceId
  if (selectedCommand.value[deviceId] === index) {
    // 如果再次点击已选中的项，则取消选择
    selectedCommand.value[deviceId] = -1;
  } else {
    // 否则，选择该项
    selectedCommand.value[deviceId] = index;
  }
};
const controlOptions = ref([
  // {
  //   value: '1',
  //   label: '设备1',
  // },
  // {
  //   value: '2',
  //   label: '设备2',
  //   disabled: true,
  // },
  // {
  //   value: '3',
  //   label: '设备3',
  // },
])
const selectControlType = (id) => {
  if (id) {
    deviceArray.value = controlOptions.value.filter(item => item.deviceTypeId === id);
  } else {
    deviceArray.value = controlOptions.value;
  }
};
const dataList = ref([
  {
    id: 1,
    title: '测控设备类型1',
    deviceList: [
      {
        id: '1',
        deviceName: '设备名称001',
        mileage: 'k150',
        earlyWarning: '霜冻蓝色预警'
      },
      {
        id: '2',
        deviceName: '设备名称002',
        mileage: 'k150',
        earlyWarning: '霜冻橙色预警'
      }
    ],
    commandList: [{ id:1,label: '车道合并限速1' }, { id:2,label: '车道合并限速2' }]
  },
  {
    id: 2,
    title: '测控设备类型2',
    deviceList: [
      {
        id: '1',
        deviceName: '设备名称001',
        mileage: 'k150',
        earlyWarning: '霜冻蓝色预警'
      }
    ],
    commandList: [
      { label: '车道合并限速1' },
      { label: '车道合并限速2' },
      { label: '车道合并限速3' }
    ]
  }
]);
const dialogVisible = ref(false);
const emit = defineEmits<{
  (e: 'update:dialogVisible', value: boolean): void;
  (e: 'detailDialogCallback', value: string): void;
}>();
const closeDialog = async() => {
  emit('update:dialogVisible', false);
  // let obj={}
  // const api = await proxy.$api();
  // const res = await api.api.opControlQueueRest.listAll.request(obj);
  //  if (res && res.success) {
  //     emit('update:dialogVisible', false);
  //  }else{
  //   ElMessage.error(res.message);
  // }
};
//设备列表
const ctrlDialogVisible=ref(false)
// 完成按钮
const selectSuccessBtn=()=>{  
  emit('update:dialogVisible', false);
  ctrlDialogVisible.value=true
}
const updateCtrlViewDialog= (value) => {
  if(value.type=='update'){
    dialogVisible.value=false
    emit('update:dialogVisible', false);
  }
    ctrlDialogVisible.value=false
};
</script>
  <style scoped lang="scss">
.detail-dialog {
  :deep(.el-dialog) {
    width: 384px !important;
    max-height: max-content;
    background: #fff !important;
    .el-dialog__header {
      padding: 20px !important;
    }
    .el-dialog__body {
      padding: 0 !important;
      max-height: max-content;
    }
    .el-dialog__footer {
      padding: 0 !important;
    }
  }
  .top-text{
    padding:10px 20px;
    font-size:11px;
    background-color:#ced9fa
  }
  .content {
    padding: 10px;
    .card-box {
      width: 100%;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);

      .card-header {
        width: 100%;
        background-color: #02a7f0;
        padding: 5px 10px;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .card-content {
        padding: 5px;
        .device-content {
          margin-bottom: 10px;
        }
        .command-content {
          margin-bottom: 10px;
          display: flex;
          justify-content: space-between;
          .duplicateCommand {
            display: flex; justify-content: space-between; align-items: center;width: 270px;
            .card-index {
              width: 130px;
              height: 100%;
              display: inline-block;
              white-space: nowrap; /* 防止文本换行 */
              overflow: hidden; /* 隐藏超出部分 */
            }
          }
        }
      }
    }
  }
  .header-title {
    width: 100%;
    background: #81d3f8;
    padding: 5px 20px;
   
  }
  .card-index {
    width: 160px;
    height: 100%;
    display: inline-block;
    white-space: nowrap; /* 防止文本换行 */
    overflow: hidden; /* 隐藏超出部分 */
    text-overflow: ellipsis; /* 超出部分显示省略号 */
  }
  .dialog-footer{
  padding:15px
  }
  .selected-control{
    width: 100%;
    padding:5px
  }
}
.infinite-list {
    height: 590px;
    overflow-x: hidden;
    overflow-y: auto;
    padding-right: 5px;
    // 自定义滚动条样式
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
  }
  .selectedClass {
  color: #67C23A; // 选中的颜色
}
</style>
  