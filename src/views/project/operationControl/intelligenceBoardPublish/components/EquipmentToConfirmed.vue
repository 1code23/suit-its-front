<template>
  <el-dialog class="equipment-to-confirmed" style="width: 560px;" v-model="dialogVisible" title="待确认设备" :before-close="handleClose" :append-to-body="false">
    <div class="body-content">
      <el-tree-select @change="getDeviceList" v-model="deviceType" :data="deviceTypeList" placeholder="测控设备类型" :render-after-expand="false" :props="{label: 'name', value: 'id'}" clearable class="search-select" />

      <div class="content-list">
        <div v-for="(item, index) in deviceList" :key="index" class="content-item">
          <div class="item-title">
            <div>{{ item.deviceTypeName || '' }}</div>
          </div>

          <div v-for="(item1, index1) in item.children" :key="index1" class="list-item">
            <div class="top-header">
              <div class="num">{{ index1 + 1 }}</div>
              <div class="title">{{ item1.deviceName || '' }}【{{ item1.deviceCode || '' }}】</div>
            </div>

            <div class="desc-body">
              <div class="desc-item">
                <div>里程号</div>
                <div>{{ item1.mileage || '' }}（{{ item1.direction === 'ascending' ? '上行' : '下行' }}）</div>
              </div>
              <div class="desc-item">
                <div>当前</div>
                <div>{{ item1.commandName || '' }}</div>
              </div>
              <div v-for="(item2, index2) in item1.duplicateCommandList" :key="index2" class="desc-item">
                <div>新命令</div>
                <div class="desc-text">{{ item2.commandName || '' }}</div>
                <el-link @click="selectCommand(index, index1, index2, true)" v-if="!isSelect" :underline="false" type="primary">选择</el-link>
                <el-link @click="selectCommand(index, index1, index2, false)" v-else-if="item2.isSelect" :underline="false" type="primary">取消选择</el-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="footer-content">
      <div class="buttons">
        <el-button @click="submit" type="primary">完成</el-button>
        <el-button @click="dialogVisible = false">取消</el-button>
      </div>
    </div>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, getCurrentInstance, onMounted } from 'vue';
import { ElMessage } from 'element-plus';

let isLoading = false
let params = {} as any
let currentCommandIndex = -1
let selectData = null as any
const { proxy }:any = getCurrentInstance();
const deviceType = ref<any>(null)
const dialogVisible = ref<boolean>(false)
const isSelect = ref<boolean>(false)
const deviceTypeList = ref<Array<any>>([])
const deviceList = ref<Array<any>>([])
const duplicateDeviceList = ref<Array<any>>([])

onMounted(() => {
  getOptions()
})

const getOptions = async () => {
  const api = await proxy.$api();
  const res = await api.api.deviceTypeRest.list.request({ currPage: 1, pageSize: 99999, params: {projectId: 1} })
  if(res && res.success) {
    deviceTypeList.value = getTreeByArray(res.result.list || [])
  } else {
    if(res) ElMessage.error(res.success);
  }
}

const getTreeByArray = (dataArray, parentId?) => {
  const treeArray = [] as Array<any>
  let temp
  for (let i = 0; i < dataArray.length; i++) {
    if (dataArray[i].parentId === parentId) {
      const obj = dataArray[i]
      temp = getTreeByArray(dataArray, dataArray[i].id)
      if (temp.length > 0) {
        obj.children = temp
      }
      treeArray.push(obj)
    }
  }
  return treeArray
}

const getDeviceList = async () => {
  const tempArray = [] as Array<any>
  const newArray = duplicateDeviceList.value.filter(item => deviceType.value ? item.deviceTypeId === deviceType.value : true)
  for (const item of newArray) {
    const index = tempArray.findIndex(item1 => item1.deviceTypeId === item.deviceTypeId)
    if (index === -1) {
      tempArray.push({ deviceTypeId: item.deviceTypeId, deviceTypeName: item.deviceTypeName, children: [item] })
    } else {
      tempArray[index].children.push(item)
    }
  }
  deviceList.value = tempArray
}

const selectCommand = (index, index1, index2, state) => {
  currentCommandIndex = state ? index2 : -1
  selectData = state ? deviceList.value[index].children[index1] : null
  isSelect.value = state
  deviceList.value[index].children[index1].duplicateCommandList[index2].isSelect = state
}

const open = (dataArray: Array<any>, _params: any) => {
  deviceType.value = null
  currentCommandIndex = -1
  selectData = null
  params = _params || {}
  duplicateDeviceList.value = dataArray
  deviceList.value = dataArray
  isSelect.value = false
  getDeviceList()
  dialogVisible.value = true
}

const handleClose = (done: () => void) => {
  done()
}

const submit = async () => {
  if (isLoading) {
    return;
  }
  isLoading = true
  if (!isSelect.value) {
    ElMessage.error('列表中的设备被同时设置了多个不同指令，请选择一个并添加至队列。')
    isLoading = false
    return
  }
  const { id, deviceId, duplicateCommandList } = selectData
  const newDuplicateCommandList = duplicateCommandList.map(item => ({ ...item, isSelect: undefined, opControlStrategyId: undefined }))
  const api = await proxy.$api();
  const res = await api.api.opControlQueueRest.addByDevice.request({
    duplicateDeviceList: [{
      projectId: 1,
      id,
      deviceId,
      duplicateCommandList: newDuplicateCommandList[currentCommandIndex] ? [newDuplicateCommandList[currentCommandIndex]] : []
    }]
  })
  if (res && res.success) {
    ElMessage.success(res.message)
    dialogVisible.value = false
  } else {
    res && ElMessage.error(res.success)
  }
  isLoading = false
}

defineExpose({
  open,
})
</script>

<style lang="scss">
.equipment-to-confirmed {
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
}
</style>
<style scoped lang="scss">
.equipment-to-confirmed {
  height: calc(100% - 50px);
  .search-select {
    margin-bottom: 15px;
  }
  .body-content {
    padding: 15px 20px;
  }
  .content-list {
    height: 385px;
    overflow-y: auto;
    &::-webkit-scrollbar {
      display: none;
    }
    .content-item {
      .item-title {
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: 36px;
        background: #fafafa;
        padding: 0 20px;
        margin-bottom: 10px;
        div {
          font-size: 12px;
          font-weight: 700;
          color: #000000;
          line-height: 17px;
        }
        :deep(.el-button) {
          width: 105px !important;
          font-size: 12px !important;
          height: 24px;
        }
      }
      .list-item {
        margin-bottom: 10px;
        border: 1px solid #d9d9d9;
        border-radius: 8px;
        .top-header {
          background: #e9e9e9;
          height: 40px;
          display: flex;
          align-items: center;
          padding: 0 12px;
          .num {
            width: 23px;
            height: 23px;
            font-size: 12px;
            font-weight: 700;
            color: #ffffff;
            text-align: center;
            line-height: 23px;
            flex-shrink: 0;
            background: #1156be;
            border-radius: 50%;
          }
          .title {
            font-size: 12px;
            font-weight: 700;
            color: #000000;
            line-height: 17px;
            margin-left: 10px;
            flex: 1;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
          svg {
            justify-self: flex-end;
            cursor: pointer;
            flex-shrink: 0;
          }
        }
        .desc-body {
          padding: 15px 20px;
          .desc-item {
            margin-top: 10px;
            line-height: 16px;
            display: flex;
            align-items: center;
            font-size: 12px;
            font-weight: 400;
            &:nth-of-type(1) {
              margin-top: 0;
            }
            > div:nth-of-type(1) {
              color: #8e8e8e;
              width: 80px;
              flex-shrink: 0;
            }
            > div:nth-of-type(2) {
              color: #262626;
              flex-shrink: 0;
            }
            .desc-text {
              flex: 1;
            }
            :deep(.el-link) {
              flex-shrink: 0;
            }
          }
        }
      }
    }
  }
  .footer-content {
    background: #fafafa;
    padding: 20px 20px 15px;
    box-sizing: border-box;
    .buttons {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      :deep(.el-button) {
        width: auto !important;
      }
    }
  }
}
</style>
