<template>
  <div class="device-selector">
    <!-- 复制策略到其它设备时显示 -->
    <div class="header" v-if="thresholdType === 1">
      <div class="fw7 mb20 fz16 color3">原设备</div>
      <div class="color26 disfr mb10">
        <div class="color8c label100px" style="width: 100px;">设备名称:</div>
        {{ deviceInfo.deviceName }}
      </div>
      <div class="color26 disfr mb10">
        <div class="color8c label100px">测控设备类型:</div>
        {{ deviceInfo.deviceTypeName }}
      </div>
      <div class="color26 disfr mb10">
        <div class="color8c label100px">设备编码:</div>
        {{ deviceInfo.deviceCode }}
      </div>
    </div>

    <!-- 查询按钮 -->
    <div class="fw7 mb10 mt20 fz16 color3">
      {{ thresholdType === 1 ? '复制策略到其它设备' : '源设备' }}
    </div>
    <div class="filter">
      <div class="disfr ac">
        <el-input
          v-model="selectedSpace.name"
          placeholder="选择空间"
          readonly
          clearable
          @click="checkstructure"
        />
        <!-- <div v-if="selectedSpace.name">{{selectedSpace.name}}<span @click="selectedSpace = {id: '', name: ''}" class="pointer ml10"><el-icon color="#4f7aff"><CircleCloseFilled /></el-icon></span></div>
        <el-button type="primary" class="ml10" style="width: auto;" @click="checkstructure">选择空间</el-button>  -->
      </div>
      <el-tree-select
        v-model="selectedControlType"
        :data="monitorDeviceTypes"
        placeholder="请选择测控设备类型"
        :render-after-expand="false"
        clearable
      />
      <el-button type="primary" @click="handleSearch">查询</el-button>
      <el-button type="primary" @click="resetSearch" style="margin-left: 6px;">重置</el-button>
    </div>
    <!-- 单选的设备列表 从其它设备复制策略 多选 复制策略到其它设备-->
    <div class="device-list" @scroll="handleScroll">
      <el-checkbox-group v-model="selectedDevices" v-if="thresholdType == 1">
        <div class="fc">
          <el-checkbox
            v-for="device in deviceList"
            :key="device.deviceId"
            :label="device.deviceName"
            :value="device.deviceId"
          />
        </div>
      </el-checkbox-group>
      <el-radio-group v-model="selectedDevice" v-if="thresholdType != 1">
        <div class="fc">
          <el-radio
            v-for="device in deviceList"
            :key="device.deviceId"
            :label="device.deviceName"
            :value="device.deviceId"
          />
        </div>
      </el-radio-group>
    </div>

    <div class="header" v-if="thresholdType != 1">
      <div class="fw7 mb20 fz16 color3">目标设备</div>
      <div class="color26 disfr ac mb10">
        <div class="color8c label100px">设备名称:</div>
        {{ deviceInfo.deviceName }}
      </div>
      <div class="color26 disfr ac mb10">
        <div class="color8c label100px">测控设备类型:</div>
        {{ deviceInfo.deviceTypeName }}
      </div>
      <div class="color26 disfr ac mb10">
        <div class="color8c label100px">设备编码:</div>
        {{ deviceInfo.deviceCode }}
      </div>
    </div>
    <!-- 底部区域左侧展示已选择设备几个和清空按钮，右侧一个确定按钮和取消按钮 -->
    <div class="footer">
      <div class="selected-count">
        <div v-show="thresholdType === 1">
          已选择设备: {{ selectedDevices.length }} 个
          <el-button type="text" @click="handleClear">清空</el-button>
        </div>
      </div>
      <div class="actions">
        <el-button type="primary" @click="handleConfirm">确定</el-button>
        <el-button @click="handleCancel">取消</el-button>
      </div>
    </div>
    <SpaceDialog
      :multiSelect="false"
      ref="spaceDialogRef"
      @selectSpace="selectSpace"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, getCurrentInstance } from 'vue';
import { ElMessage } from 'element-plus';
import { api } from '@/api/api';
import useStore from '@/store';
import { to } from 'mathjs';
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
import { listToTree } from '@/utils';
// import SpaceDialog from '@/views/project/projectManage/operationControlConfig/components/SpaceDialog.vue';
import SpaceDialog from '@/views/project/monitorAlert/intelligentInspection/components/SpaceDialog.vue';

// 定义设备类型
interface Device {
  id: string;
  name: string;
}

// 定义下拉框选项类型
interface Option {
  value: string;
  label: string;
}

// 父组件传递过来的属性
const props = defineProps<{
  deviceInfo: {
    id: string | number; // 明确地定义 id 属性为 string 或 number
    [key: string]: string | number | object; // 允许其它属性为 string 或 number
  };
  thresholdType: number;
}>();

// 设备列表数据
const deviceList = ref<Device[]>([]); // 假设这是设备列表
const selectedDevices = ref<string[]>([]);
const total = ref<number>(0);
const pageSize = ref<number>(20); // 每页显示的数量
const currentPage = ref<number>(1);

const selectedDevice = ref<string | null>(null); // 初始设置为空或根据需求初始化 单选的情况

// 下拉框选项
const selectedSpace = ref({ id: '', name: '' }); //空间
const selectedControlType = ref<string>(''); //类型
const spaceDialogRef = ref<any>(null);
const monitorDeviceTypes = ref<Array<any>>([]);

// 请求设备列表数据
onMounted(async () => {
  await getMonitorDeviceTypeData();
  // fetchData(1);
});

// 处理查询按钮点击事件
const handleSearch = (): void => {
  fetchData(1);
};
const resetSearch = (): void => {
  selectedSpace.value = { id: '', name: '' };
  selectedControlType.value = '';
  fetchData(1);
};
// 处理清空按钮点击事件
const handleClear = (): void => {
  selectedDevices.value = [];
};

// 处理确定按钮点击事件
const handleConfirm = (): void => {
  if (selectedDevices.value.length === 0 && props.thresholdType == 1) {
    ElMessage.error('请选择至少一个设备');
    return;
  }
  if (!selectedDevice.value && props.thresholdType != 1) {
    ElMessage.error('请选择至少一个设备');
    return;
  }
  let obj = {
    currentDeviceId: props.deviceInfo.deviceId,
    targetDeviceIdList:props.thresholdType == 1 ? selectedDevices.value.map((i: any) => i.deviceId):[selectedDevice.value]
  };
  emit('confirm', obj);
};

const handleCancel = (): void => {
  emit('cancel');
};

// 定义emit事件
const emit = defineEmits<{
  // (event: 'confirm', selectedDevices: string[]): void;
  (event: 'confirm', obj: {}): void;
  (event: 'cancel'): void;
}>();

// 处理滚动事件
const handleScroll = event => {
  const element = event.target;
  if (element.scrollHeight + element.clientHeight >= element.scrollTop) {
    // 滚动到底部时触发加载下一页数据
    handlePageChange(currentPage.value + 1);
  }
};

// 处理分页逻辑
const handlePageChange = page => {
  currentPage.value = page;
  fetchData(page);
};

// 获取数据的方法
const fetchData = async page => {
  if(!selectedSpace.value.id){
ElMessage.warning('请选择空间')
return
  }
  let obj = {
    params: {
      // monitor: true,
      // projectId: app.projectId, //undefined
      // deviceTypeId: selectedControlType.value ? selectedControlType.value : undefined, //|| undefined,//测控设备类型
      // structureId: selectedSpace.value ? selectedSpace.value.id : undefined //空间
      structureIds:[selectedSpace.value.id],
      deviceTypeId:selectedControlType.value,
      projectId:app.projectId
    },
    currPage: page,
    pageSize: pageSize.value
  };
  const api = await proxy.$api();
  const res = await api.api.opControlNormalDeviceRest.list.request(obj);
  // const res = await api.api.deviceRest.list.request(obj);
  if (res && res.success) {
    if (page == 1) {
      deviceList.value = res.result.list;
    } else {
      deviceList.value.push(...res.result.list);
    }
    total.value = res.result.total; // 保存总数据页数
    currentPage.value = page; // 更新当前页数
  } else {
    ElMessage.error(res.message);
  }
};
// 提前获取测控设备类型数据
async function getMonitorDeviceTypeData() {
  const api = await proxy.$api();
  const res = await api.api.deviceTypeRest.list.request({
    currPage: 1,
    pageSize: 1000,
    params: {
      projectId: 1
    }
  });
  if (res.result) {
    const flatData = res.result.list.map((i: any) => ({
      ...i,
      pid: i.parentId,
      label: i.name,
      value: i.id
      // value: i.id + '-' + i.name
    }));
    monitorDeviceTypes.value = listToTree(flatData);
  }
}
// 选择空间
const checkstructure = () => {
  spaceDialogRef.value.open();
};
const selectSpace = (dataArray: Array<any>) => {
  const temps = [] as Array<any>;
  selectedSpace.value = dataArray[0];
};
</script>

<style scoped lang="scss">
@import 'src/styles/mods/common';
.device-selector {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.header {
  /* display: flex;
  gap: 16px;
  font-size: 16px; */
  /* border: 1px solid red;
  border-radius: 20px; */
  .label100px {
    width: 100px;
    text-align: left;
  }
}
.filter {
  display: flex;
  gap: 16px;
}

.device-list {
  flex: 1;
  overflow-y: auto;
}

.footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.selected-count {
  // display: flex;
  // align-items: center;
  // gap: 8px;
  flex-grow: 1; /* 允许这是个占位符，即使内容为空也占据空间 */
}

.actions {
  display: flex;
  gap: 8px;
}
:deep .el-pagination .el-pager li.is-active {
  color: #5db1ff !important;
}
.device-list {
  max-height: 200px;
  min-height: 200px;
  overflow-y: auto;
}
:deep .el-checkbox__label {
  width: auto;
  white-space: nowrap; /* 不换行 */
  overflow: hidden; /* 隐藏超出部分 */
  text-overflow: ellipsis;
}
:deep .el-radio__label {
  display: block;
  width: auto;
  white-space: nowrap; /* 不换行 */
  overflow: hidden; /* 隐藏超出部分 */
  text-overflow: ellipsis;
}
</style>
