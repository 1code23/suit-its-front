<template>
  <el-dialog
    class="config-command"
    style="width: 920px"
    v-model="dialogVisible"
    title="配置命令内容"
    :before-close="handleClose"
    :append-to-body="false"
  >
    <div class="desc-content">
      <div class="desc-item">
        <div class="label">设备名称：</div>
        <div class="text">{{ currData.name || '' }}</div>
      </div>
      <div class="desc-item">
        <div class="label">测控设备类型：</div>
        <div class="text">{{ currData.deviceType || '' }}</div>
      </div>
      <div class="desc-item">
        <div class="label">设备编码：</div>
        <div class="text">{{ currData.code || '' }}</div>
      </div>
      <div class="desc-item">
        <div class="label">里程号：</div>
        <div class="text">{{ currData.startMileage || '' }}</div>
      </div>
    </div>

    <div class="config-command-content">
      <div class="left-content">
        <el-table
          ref="commandTemplateRef"
          :data="commandTemplateData"
          highlight-current-row
          height="250"
          style="width: 100%"
          @current-change="handleCurrentChange"
        >
          <el-table-column prop="name" label="选择命令内容" />
        </el-table>
      </div>
      <div class="right-content">
        <el-form :model="commandConfigForm" ref="commandConfigFormRef">
          <template
            v-for="(pointItem, index) in commandConfigForm.commandList"
            :key="index"
          >
            <el-form-item
              v-if="pointItem.controlType === 'measure'"
              :prop="`commandList[${index}]`"
            >
              <el-input-number
                class="el-input-number"
                v-model="pointItem.measure"
              />
            </el-form-item>
            <el-form-item
              v-else-if="pointItem.controlType === 'status'"
              :prop="`commandList[${index}]`"
            >
              <el-select v-model="pointItem.status" placeholder="请选择">
                <el-option
                  v-for="(item, index) in pointItem.configList"
                  :key="index"
                  :label="item.name"
                  :value="item.statusValue"
                />
              </el-select>
            </el-form-item>
            <el-form-item
              v-else-if="pointItem.controlType === 'control'"
              :prop="`commandList[${index}]`"
            >
              <!-- :value="pointItem.control" -->
              <el-radio-button v-model='radioBtnValue' :label="index" :name='1'>{{pointItem.control}}</el-radio-button>
               <!-- <radio name='1'></radio> -->
               <!-- <el-radio v-model="radioBtnValue" label="1">选项1</el-radio>
               <el-radio v-model="radioBtnValue" label="2">选项2</el-radio> -->
               <!-- <div class='active' @click='handleBtnClick(pointItem.control,index)'>{{pointItem.control}}</div> -->
            </el-form-item>
          </template>
        </el-form>

        <h4>选择命令内容</h4>
        <div class="preview"></div>
      </div>
    </div>

    <template #footer>
      <div class="dialog-footer">
        <el-button
          type="primary"
          @click="reset"
          style="width: auto !important; float: left"
          >恢复设备至复位状态</el-button
        >
        <el-button type="primary" @click="submit">提交</el-button>
        <el-button @click="dialogVisible = false">取消</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, getCurrentInstance, inject, nextTick } from 'vue';
import { ElMessage, ElTable } from 'element-plus';
import useStore from '@/store';
const emits = defineEmits(['updateDataList']);
const currentRow = ref();
const getMileageList = inject('getMileageList') as any;
let isLoading = false;
const { proxy }: any = getCurrentInstance();
const dialogVisible = ref<boolean>(false);
const iconSelectVisible = ref<boolean>(false);
const iconSelectRef = ref<any>(null);
const currentIndex = ref<number>(-1);
const { app } = useStore();
const currData = ref<any>({});
const commandList = ref<Array<any>>([]);
const rules = ref<any>({});
// const radioBtnValue = ref('')
// const radioBtnIndex = ref(0)
let operationType = '';

const open = async (data, type) => {
  operationType = type;
  currData.value = data || {};
  // 重新配置时，对表单数据重置
  commandConfigForm.value = { commandList: [] };
  getCommandList();
  dialogVisible.value = true;
};
// const handleBtnClick = (value,index)=>{
//   radioBtnValue.value = value
//   radioBtnIndex
// }
const handleClose = (done: () => void) => {
  done();
};
const commandConfigForm = ref<any>({
  commandList: [{ measure: null, status: null }]
});
const commandTemplateRef = ref<InstanceType<typeof ElTable>>();
// 查询某测点的状态配置数据
const executeGetControlConfig = async (controlPoint: any, index: number) => {
  const api = await proxy.$api();
  api.api.deviceTypeRest.getMeasureAndConfig
    .request({
      // id: controlPoint.controlPointId // 控制测量点id
      id: controlPoint.measurePointId // 控制测量点id
    })
    .then(res => {
      if (res && res.result) {
        if (controlPoint.controlType === 'status') {
          // 状态量的控制值从controlConfigList中的statusValue获取，statusValue是最终的控制命令值
          res.result.configList.forEach((item: any, index: number) => {
            item.value = res.result.controlConfigList[index].statusValue;
          });
          controlPoint.configList = res.result.controlConfigList; //如果控制点是测量值，获取测量值配置信息，是个对象，以数组第一个元素形式返回
        }
        // commandConfigForm.value.commandList[index]['control'] = 
        res.result.controlConfigList.forEach((item)=>{
          controlPoint.control = item.statusValue
        })
      }
    });
};
// const executeGetControlConfig = async (controlPoint: any, index: number) => {
//   const api = await proxy.$api();
//   api.api.deviceTypeRest.getMeasureAndConfig
//     .request({
//       id: controlPoint.controlPointId // 控制测量点id
//     })
//     .then(res => {
//       if (res && res.result) {
//         if (controlPoint.controlType === 'status') {
//           // 状态量的控制值从controlConfigList中的statusValue获取，statusValue是最终的控制命令值
//           res.result.configList.forEach((item: any, index: number) => {
//             item.value = res.result.controlConfigList[index].statusValue;
//           });
//           controlPoint.configList = res.result.controlConfigList; //如果控制点是测量值，获取测量值配置信息，是个对象，以数组第一个元素形式返回
//         }
//       }
//     });
// };
//选择控制命令配置回调
const handleCurrentChange = (val: any | undefined) => {
  if (val) {
    currentRow.value = val;
    // 请求该接口所有的测点
    executeGetMeasurePointByTemplate(currentRow.value.id);
  }
};
//获取控制命令配置数据
const getConfigData = async templateId => {
  // if (!currData.value.deviceId) {
  if (!currData.value.id) {
    return;
  }
  const api = await proxy.$api();
  const res = await api.api.opControlQueueRest.getConfig.request({
    projectId: app.projectId,
    id: currData.value.id
    // id: currData.value.deviceId
  });
  if (res && res.success) {
    res.result.forEach((item: any, index: number) => {
      if (
        item.controlType === 'status' &&
        templateId == currData.value.controlCommandTemplateId
      ) {
        //赋值状态
        commandConfigForm.value.commandList[index]['status'] =
          item.controlValue;
      } else if (
        item.controlType === 'measure' &&
        templateId == currData.value.controlCommandTemplateId
      ) {
        commandConfigForm.value.commandList[index]['measure'] = Number(
          item.controlValue
        );
      }
    });
  } else {
    res && ElMessage.error(res.message);
  }
};
// 获取单条控制命令模板关联的测点
const executeGetMeasurePointByTemplate = async (templateId: string) => {
  const api = await proxy.$api();
  api.api.opControlCommandTemplateRest.getDetail
    .request({
      id: templateId
    })
    .then(res => {
      if (res && res.result) {
        commandConfigForm.value.commandList = res.result
        // 状态值测点调接口获取测点状态值数据
        commandConfigForm.value.commandList.forEach(
          (item: any, index: number) => {
            executeGetControlConfig(item, index);
          }
        );
        //将templateId传入（回显用）
        getConfigData(templateId);
      }
    });
};

// 命令模板数据
const commandTemplateData = ref<Array<any>>([]);
const getCommandList = async () => {
  commandList.value = [];
  const api = await proxy.$api();
  const res = await api.api.opControlCommandTemplateRest.listAll.request({
    projectId: 1,
    deviceTypeId: currData.value.deviceTypeId
  });
  if (res && res.success) {
    commandList.value = res.result || [];
    currentIndex.value = 0;
    commandTemplateData.value = res.result.map(item => {
      return { name: item.name, id: item.id };
    });
    //进入页面默认选中指令内容
    commandTemplateRef.value?.setCurrentRow(
      commandTemplateData.value.find(item => {
        return item.id == currData.value.controlCommandTemplateId;
      })
    );
  } else {
    res && ElMessage.error(res.message);
  }
};
//修改命令
const update = async () => {
  if (isLoading) {
    return;
  }
  isLoading = true;
  const api = await proxy.$api();
  const res = await api.api.opControlQueueRest.editConfig.request({
    projectId: 1,
    id: currData.value?.id,
    // id: currData.value?.deviceId,
    controlCommandTemplateId: currentRow.value.id,
    commandName: currentRow.value.name,
    commandList: commandConfigForm.value.commandList.map(item => {
      let { id, controlPointId, controlType, state, measurePointId } = item;
      if (item.controlType === 'status') {
        return {
          // id,
          controlPointId,
          controlType,
          state,
          measurePointId,
          iconCode: '',
          controlValue: item.status
        };
      } else if (item.controlType === 'measure') {
        return {
          // id,
          controlPointId,
          controlType,
          state,
          measurePointId,
          controlValue: item.measure
        };
      } else {
        return item;
      }
    })
  });
  if (res && res.success) {
    emits('updateDataList');
    dialogVisible.value = false;
    ElMessage.success(res.message);
  } else {
    res && ElMessage.error(res.message);
  }
  isLoading = false;
};
//添加命令队列
const add = async () => {
  if (isLoading) {
    return;
  }
  isLoading = true;
  const api = await proxy.$api();
  const { id, code, startMileage, name, direction, deviceTypeId, deviceType } =
    currData.value;
  const temp = (getMileageList() || []).find(
    item => item.mileage === startMileage
  );
  const res = await api.api.opControlQueueRest.addByDevice.request({
    duplicateDeviceList: [
      {
        projectId: 1,
        deviceId: id,
        deviceCode: code,
        deviceName: name,
        direction,
        deviceTypeId,
        deviceType,
        mileage: startMileage,
        mileageId: temp ? temp.id : undefined,
        controlCommandTemplateId: currentRow.value.id || undefined,
        source_type:"op_dynamic_control",
        duplicateCommandList: [
          {
            commandName: currentRow.value.name || undefined,
            commandParamList: commandConfigForm.value.commandList.map(item => {
              let { id, controlPointId, controlType, state, measurePointId } =
                item;
              if (item.controlType === 'status') {
                return {
                  id,
                  controlPointId,
                  controlType,
                  state,
                  measurePointId,
                  iconCode: '',
                  controlValue: item.status
                };
              } else if (item.controlType === 'measure') {
                return {
                  id,
                  controlPointId,
                  controlType,
                  state,
                  measurePointId,
                  controlValue: item.measure
                };
              } else if(item.controlType === 'control'){
                return {
                  id,
                  controlPointId,
                  controlType,
                  state,
                  measurePointId,
                  controlValue: item.control
                }
              }else{
                return item;
              }
            })
            // commandParamList: commandConfigForm.value.commandList.map(item => {
            //   let { id, controlPointId, controlType, state, measurePointId } =
            //     item;
            //   if(item.controlType === 'control'){
            //     return {
            //       id,
            //       controlPointId,
            //       controlType,
            //       state,
            //       measurePointId,
            //       controlValue: item.control
            //     }
            //   }else{
            //     return item;
            //   }
            // })
          }
        ]
      }
    ]
  });
  if (res && res.success) {
    emits('updateDataList');
    dialogVisible.value = false;
    ElMessage.success(res.message);
  } else {
    res && ElMessage.error(res.message);
  }
  isLoading = false;
};

const submit = async () => {
  if (operationType === 'update') {
    update();
  } else if (operationType === 'add') {
    add();
  }
};
const reset = () => {};
defineExpose({
  open
});
</script>

<style lang="scss">
.config-command {
  max-height: initial !important;
  .input-number .el-input__wrapper {
    padding-left: 32px !important;
    padding-right: 32px !important;
    .el-input__inner {
      text-align: center !important;
    }
  }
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
    padding: 0 !important;
    max-height: initial !important;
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
  .el-table--border .el-table__inner-wrapper .cell {
    padding: 0 12px !important;
  }
  .pagination-container {
    float: initial !important;
    padding-bottom: 0 !important;
  }
  .el-form-item__label {
    text-align-last: initial !important;
    text-align: initial !important;
  }
}
</style>
<style scoped lang="scss">
.config-command {
  .desc-content {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    padding: 20px 30px;
    gap: 20px 0;
    border-bottom: 1px solid #f5f5f5;
    .desc-item {
      width: 33.3333%;
      flex-shrink: 0;
      display: flex;
      .label {
        font-size: 12px;
        font-weight: 400;
        color: #8c8c8c;
        line-height: 19px;
        flex-shrink: 0;
      }
      .text {
        font-size: 12px;
        font-weight: 400;
        color: #262626;
        line-height: 19px;
        flex: 1;
        white-space: nowrap;
        text-overflow: ellipsis;
        overflow: hidden;
      }
    }
  }
  .config-command-content {
    display: flex;
    align-items: stretch;
    .left-content {
      width: 320px;
      flex-shrink: 0;
      padding: 0 20px 25px 30px;
      border-right: 1px solid #f5f5f5;
      h4 {
        font-size: 14px;
        font-weight: 700;
        color: #333333;
        margin: 0;
        padding: 0;
        line-height: 54px;
      }
      .list-content {
        max-height: 410px;
        overflow-y: auto;
        &::-webkit-scrollbar {
          display: none;
        }
        .list-item {
          height: 43px;
          display: flex;
          align-items: center;
          padding: 0 20px;
          font-size: 14px;
          font-weight: 400;
          color: #333333;
          cursor: pointer;
          background: #fafafa;
          &.active {
            cursor: initial;
            color: #fff;
            background: #1156be;
          }
        }
      }
    }
    .right-content {
      width: calc(100% - 320px);
      padding: 0 20px 20px;
      h4 {
        font-size: 14px;
        font-weight: 700;
        color: #333333;
        margin: 20px 0 20px 0;
      }
      .preview {
        background: #fafafa;
        height: 190px;
      }
    }
  }
}
.el-input-number {
  width: 138px !important;
  :deep(.el-input__inner) {
    text-align: center !important;
  }
}
</style>
