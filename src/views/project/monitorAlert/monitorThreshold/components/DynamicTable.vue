<template>
  <div>
    <el-table :data="tableData" style="width: 100%">
      <el-table-column
        label="系统等级"
        width="130px"
        align="center"
        header-align="center"
      >
        <template #default="{ row }">
          <el-select :disabled="useFault" v-model="row.alertLevel" placeholder="选择系统等级">
            <el-option
              v-for="level in levelList"
              :key="level"
              :label="level.name"
              :value="level.code"
            ></el-option>
          </el-select>
        </template>
      </el-table-column>
      <el-table-column
        label="外显等级名称"
        width="130px"
        align="center"
        header-align="center"
      >
        <template #default="{ row }">
          <el-input :disabled="useFault"
            v-model="row.name"
            placeholder="输入外显等级名称"
          ></el-input>
        </template>
      </el-table-column>
      <el-table-column
        label="文字颜色"
        width="130px"
        align="center"
        header-align="center"
      >
        <template #default="{ row }">
          <el-select :disabled="useFault" v-model="row.alertColor" placeholder="选择颜色">
            <el-option
              v-for="color in colorList"
              :key="color"
              :label="color.name"
              :value="color.code"
            ></el-option>
          </el-select>
        </template>
      </el-table-column>
      <el-table-column :label="props.type!='status'?'阈值区间':'阈值'" align="center" header-align="center">
        <template #default="{ row }">
          <div
            v-for="(range, index) in row.ranges"
            :key="index"
            class="range-item"
          >
            <div class="disfr ac mb8 flexWrap">
              <el-input :disabled="useFault"
              v-if="props.type=='status'"
                v-model="range.alertStatus"
                placeholder="输入遥信值"
                type="text"
                style="width: 140px"
                @input="handleAlphanumericInput"
                @compositionstart="handleCompositionStart"
                @compositionend="handleCompositionEnd"
              ></el-input>
              <span v-if="props.type!='status'" style="margin-right:8px;font-size:20px">[</span>
              <el-input :disabled="useFault"
              v-if="props.type!='status'"
                v-model.number="range.minLimit"
                placeholder="输入最小值"
                type="number"
                style="width: 100px"
              ></el-input>
              <span v-if="props.type!='status'">---</span>
              <el-input :disabled="useFault"
              v-if="props.type!='status'"
                v-model.number="range.maxLimit"
                placeholder="输入最大值"
                type="number"
                style="width: 100px"
              ></el-input>
              <span v-if="props.type!='status'" style="margin-left:8px;font-size:20px">)<!-- range.maxSymbol --></span>
              <span @click="removeRange(row, index)" style="margin: 0 10px"
                ><el-icon color="#f5222d" size="20px"
                  ><CircleCloseFilled /></el-icon
              ></span>
            </div>
          </div>
          <el-button size="mini" @click="addRange(row)" type="primary">添加一行</el-button>
        </template>
      </el-table-column>
      <el-table-column
        label="操作"
        width="80px"
        align="center"
        header-align="center"
      >
        <template #default="{ row }">
          <span @click="removeRow(row)" class="colorRed pointer">删除</span>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup lang="ts">
import useStore from '@/store';
import { api } from '@/api/api';
import { ElMessage, ElForm, ElMessageBox } from 'element-plus';
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
import {
  ref,
  watch,
  defineProps,
  getCurrentInstance,
  defineExpose,
  onMounted
} from 'vue';

const props = defineProps({
  channelId: {
    type: Number,
    default: 0
  },
  useFault: {
    type: Boolean,
    default: false
  },
  type: {
    type: String,
    default: ''
  }
});
const tableData = ref([
  {
    alertLevel: '',
    name: '',
    alertColor: '',
    channelId: props.channelId || '',
    ranges: [
      { id: '', alertStatus:'', minSymbol: '[', minLimit: 1, maxLimit: 1, maxSymbol: ')' }
    ]
  }
]);

const emit = defineEmits(['update:data']);

watch(tableData, newValue => {
  emit('update:data', newValue);
});
const colorList = ref(app.dictMap['warn_color_type'] || []);
const levelList = ref(
  app.dictMap['threshold_alarm_level'].map(item => ({
  // app.dictMap['congestion_level'].map(item => ({
    name: item.name,
    code: Number(item.code)
  }))
);
const addRow = () => {
  tableData.value.push({
    alertLevel: '',
    name: '',
    alertColor: '',
    channelId: props.channelId,
    ranges: [{ id: '', alertStatus:'', minSymbol: '[', minLimit: 1, maxLimit: 1, maxSymbol: ')' }]
  });
};

const removeRow = row => {
   if(props.useFault){
    ElMessage.error('用于故障报不能新增等级');
    return;
  }
  const index = tableData.value.indexOf(row);
  if (index > -1) {
    tableData.value.splice(index, 1);
  }
};

const addRange = row => {
  if(props.useFault){
    ElMessage.error('用于故障报不能新增等级');
    return;
  }
  row.ranges.push({
    id: '',
     alertStatus:'', 
    minSymbol: '[',
    minLimit: 1,
    maxLimit: 1,
    maxSymbol: ']'
  });
};

const removeRange = (row, index) => {
  if(props.useFault){
    ElMessage.error('用于故障报不能新增等级');
    return;
  }
  row.ranges.splice(index, 1);
};
// 获取表格数据的方法
const getTableData = () => {
  if (tableData.value.length === 0) {
    return [];
  } else {
    const arr = transformArrTosubmit({data:tableData.value,type:props.type});
    return arr;
  }
};
defineExpose({
  addRow,
  getTableData
});
onMounted(async () => {
  const api = await proxy.$api();
  const res = await api.api.deviceRest.channelAlertConfigs.request({
    channelId: props.channelId
  });
  if (res && res.success) {
    if (res.result.length > 0) {
      tableData.value = transformData(res.result) as [];;
    } else {
      tableData.value = [
        {
          alertLevel: '',
          name: '',
          alertColor: '',
          channelId: props.channelId || '',
          ranges: [{id: '', alertStatus:'',  minSymbol: '[', minLimit: 1, maxLimit: 1, maxSymbol: ')' }]
        }
      ];
    }
  } else {
    if (res) ElMessage.error(res.message);
  }
});
// 将接口返回的数据转换为本地数据的格式
function transformData(arr) {
  const grouped = {};
  // 按 alertLevel 分组
  arr.forEach(item => {
    const key = item.alertLevel;
    if (!grouped[key]) {
      grouped[key] = {
        alertLevel: item.alertLevel,
        alertColor: item.alertColor,
        channelId: item.channelId,
        alertStatus: item.alertStatus,
        name: item.name,
        ranges: []
      };
    }
    grouped[key].ranges.push({
      id: item.id,
      minSymbol: '[',
      minLimit: item.minLimit||0,
      alertStatus: item.alertStatus,
      maxLimit: item.maxLimit||0,
      maxSymbol: ')'
    });
  });

  // 将分组后的数据转换为数组
  return Object.values(grouped);
}
// 转为提交要的格式数据
function transformArrTosubmit(data) {
  let arr=data.data
  let result: any[] = [];
  arr.forEach(item => {
    // 遍历 ranges 数组
    item.ranges.forEach(range => {
      // 将 range 对象与父对象的属性合并
      result.push({
        alertLevel: item.alertLevel,
        name: item.name,
        alertColor: item.alertColor,
        channelId: item.channelId,
        id: range.id,
        alertStatus: range.alertStatus,
        minLimit: range.minLimit,
        maxLimit: range.maxLimit
      });
    });
  });
  return result;
}
const isComposing = ref(false);
const handleAlphanumericInput = (e: Event) => {
  if (isComposing.value) return;
  const target = e.target as HTMLInputElement;
  if (!target) return;
  const start = target.selectionStart || 0;
  const end = target.selectionEnd || 0;
  // 只保留英文字母和数字，不改变输入顺序
  const filteredValue = target.value.replace(/[^a-zA-Z0-9]/g, '');
  // 更新输入框的值
  target.value = filteredValue;
  // 恢复光标位置
  target.setSelectionRange(start, end);
  // 更新数据模型
  if (proxy && proxy.scope && proxy.scope.row) {
    proxy.scope.row.alertStatus = filteredValue;
  }
};
const handleCompositionStart = (e: CompositionEvent) => {
  isComposing.value = true;
  e.preventDefault();
};
const handleCompositionEnd = (e: CompositionEvent) => {
  isComposing.value = false;
  const target = e.target as HTMLInputElement;
  if (target) {
    const filteredValue = target.value.replace(/[^a-zA-Z0-9]/g, '');
    target.value = filteredValue;
    if (proxy && proxy.scope && proxy.scope.row) {
      proxy.scope.row.alertStatus = filteredValue;
    }
  }
};
</script>

<style scoped lang="scss">
.colorRed {
  color: #e51c23;
}
.pointer {
  cursor: pointer;
}
.flexWrap {
  flex-wrap: wrap;
}
.disfr {
  display: flex;
}
.ac {
  align-items: center;
  justify-content: center;
}
.mb8 {
  margin-bottom: 8px;
}
:deep .el-select {
  width: 70px;
}
:deep .el-table .el-table__cell.is-center {
  text-align: center !important;
}
</style>
