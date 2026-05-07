<template>
  <div class="app-container">
    <MyCard title="特殊路段管理" class="mgt20">
      <div class="disfr jsb ac">
        <div class="disfr ac">
          <el-input
            v-model="params.name"
            style="width: 240px"
            placeholder="特殊路段名称"
            :suffix-icon="Search"
            clearable
            @input="handleSearchChange"
          />
          <el-select
            v-model="params.features"
            clearable
            style="margin-left: 10px; width: 160px"
            placeholder="请选择路段特征"
            @change="fetchData"
          >
            <el-option
              v-for="item in filterOptions"
              :key="item.code"
              :label="item.name"
              :value="item.code"
            />
          </el-select>
        </div>
        <div>
          <el-button type="primary" @click="handleAdd">新增</el-button>
        </div>
      </div>

      <!-- 表格 -->
      <el-table :data="tableData" border style="width: 100%;height:630px !important" :span-method="spanMethod">
        <!-- 序号列 -->
        <el-table-column label="序号" width="115">
          <template #default="{ row, $index }">
          <div style="padding-left:70px !important;width:100%">{{ getMergedIndex($index) }}</div>
          </template>
        </el-table-column>

        <!-- 特殊路段名称列 -->
        <el-table-column prop="name" label="特殊路段名称" width="180" />
        <!-- 路段特征列 -->
        <el-table-column prop="features" label="路段特征" width="180">
          <template #default="{ row }">
            <span>{{ getNamesByCodes(filterOptions,row.features) }}</span>
          </template>
        </el-table-column>
        <!-- 所在空间列 -->
        <el-table-column prop="structureName" label="所在空间" min-width="180" />
        <!-- 方向列 -->
        <el-table-column prop="direction" label="方向" width="180" />
        <!-- 起始里程号列 -->
        <el-table-column prop="startMileage" label="起始里程号" width="180" />
        <!-- 结束里程号列 -->
        <el-table-column prop="endMileage" label="结束里程号" width="180" />
        <!-- 路段长度（m）列 -->
        <el-table-column prop="length" label="路段长度（m）" width="180" />
        <!-- 移除列 -->
        <el-table-column label="移除" width="180">
          <template #default="{ row }">
            <span v-if="row.trafficSegmentStructureId" @click="deleteRow(row,1)" class="colorBlue cursor">移除</span>
          </template>
        </el-table-column>
        <!-- 操作列 -->
        <el-table-column label="操作" width="160">
          <template #default="{ row }">
           <span @click="addRow(row)" class="colorBlue cursor">添加</span>
            <span @click="editRow(row)" class="colorBlue cursor mhor10">编辑</span>
            <span @click="deleteRow(row,2)" v-if="![1,2].includes(row.id)" class="colorRed cursor">删除</span>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <el-pagination
        @current-change="handleCurrentChange"
        :current-page="currentPage"
        :page-size="pageSize"
        :total="totalItems"
        layout="total, prev, pager, next, jumper"
      />
    </MyCard>

    <!-- 编辑弹窗 -->
    <EditDialog ref="editDialog" @submit="fetchData" />
    <!-- 选择空间弹窗 -->
    <SpaceDialog :multiSelect="true" ref="spaceDialogRef" @selectSpace="selectSpace" />
  </div>
</template>

<script setup lang="ts">
import { reactive, getCurrentInstance, ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Search } from '@element-plus/icons-vue'
import EditDialog from './components/editDialog.vue'
import SpaceDialog from './components/SpaceDialog.vue'
// import SpaceDialog from '@/views/project/projectManage/operationControlConfig/components/SpaceDialog.vue'
import useStore from '@/store'
import { api } from '@/api/api'

const { proxy }: any = getCurrentInstance()
const { app } = useStore()
const spaceDialogRef = ref<any>(null)
// 搜索参数
const params = reactive({
  name: '',
  features: '',
})
// 筛选选项
const filterOptions = ref(app.dictMap['special_road_type'])//space_type
// 表格数据
const tableData = ref([])
const currentPage = ref(0)
const pageSize = ref(10)
const totalItems = ref(0)//总条数
const loading = ref(false)
const editId = ref(null)
// 加载数据
const fetchData = async () => {
  loading.value = true;
  const api = await proxy.$api();
  const res = await api.api.trafficSegmentRest.list.request({
    currPage: currentPage.value,
    pageSize: pageSize.value,
    params: {
      ...params
    }
  });
  if (res.success && res.result) {
  tableData.value = transformListToArr(res.result.list as []);
  totalItems.value = res.result.total;
  currentPage.value = res.result.currPage;
  }else{
    ElMessage.error(res.message);
  }
  loading.value = false;
}

// 页码变化处理
const handleCurrentChange = (newPage) => {
  currentPage.value = newPage
  fetchData()
}

// 新增按钮点击事件
const handleAdd = () => {
  editDialog.value.openDialog({name: '', code: [],id:''})
}

// 添加行
const addRow = (row) => {
  editId.value = row.id;
  spaceDialogRef.value.open()
}
async function selectSpace(dataArray: Array<any>){
  let arr=dataArray.map(item=>item.id);
  const api = await proxy.$api();
  const res = await api.api.trafficSegmentRest.saveTrafficSegmentStructure.request({
    trafficSegmentId: editId.value,
    structureIdList: arr,
  })
  if (res.success) {
    fetchData()
  }else{
    ElMessage.error(res.message);
  }
}
// 编辑行
const editDialog = ref()
const editRow = (row) => {
  editDialog.value.openDialog(row)
}

// 删除行
const deleteRow = (row, typeDel) => {
  ElMessageBox.confirm('您确认要删除吗', '提示', {
    confirmButtonText: '确认',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    deleFun(row, typeDel)
  })
}

// 删除
async function deleFun(row, typeDel) {
  const api = await proxy.$api();
  let res;
  if(typeDel == 2){
    res = await api.api.trafficSegmentRest.remove.request({id: row.id});
  }else if(typeDel == 1){
    res = await api.api.trafficSegmentRest.deleteTrafficSegmentStructure.request({id: row.trafficSegmentStructureId});
  }
  if (res.success) {
    ElMessage.success('操作成功');
    fetchData()
  }else{
    ElMessage.error(res.message);
  }
}

const debounce = (func, delay) => {
  let timer
  return function (...args) {
    clearTimeout(timer)
    timer = setTimeout(() => {
      func(...args)
    }, delay)
  }
}

// 搜索输入框变化处理
const handleSearchChange = debounce(() => {
  fetchData()
}, 1500)
// 合并单元格
const spanMethod = ({ row, column, rowIndex, columnIndex }) => {
  if (columnIndex === 0 || columnIndex === 1 || columnIndex === 2 || columnIndex === 9) {
    // 0: 序号列, 1: 特殊路段名称列, 2: 路段特征列, lastColumnIndex: 最后一列
    const prevRow = tableData.value[rowIndex - 1];
    if (prevRow && row.id === prevRow.id) {
      return { rowspan: 0, colspan: 0 }; // 不显示当前单元格
    }
    let rowspan = 1;
    for (let i = rowIndex + 1; i < tableData.value.length; i++) {
      if (tableData.value[i].id === row.id) {
        rowspan++;
      } else {
        break;
      }
    }
    return { rowspan, colspan: 1 };
  }
}
// 获取合并后的序号
const getMergedIndex = (index) => {
  let mergedIndex = 1
  for (let i = 0; i < index; i++) {
    if (tableData.value[i].id !== tableData.value[i + 1]?.id) {
      mergedIndex++
    }
  }
  return mergedIndex
}
onMounted(() => {
  fetchData()
})
function transformListToArr(list) {
  const arr = [];
  list.forEach(item => {
    if (item.trafficSegmentStructureList && item.trafficSegmentStructureList.length <= 0) {
      const arrItem = {
        features: item.features,
        id: item.id,
        code: item.code ? item.code : '',
        name: item.name,
        state: '',
        direction: '',
        endMileage: '',
        length: '',
        startMileage: '',
        structureName: '',
        trafficSegmentStructureId: '',
      };
      arr.push(arrItem);
    } else {
      item.trafficSegmentStructureList.forEach(structure => {
        const arrayItem = {
          features: item.features,
          id: item.id,
          code: item.code ? item.code : '',
          name: item.name,
          state: item.state,
          direction: STRUCTURE_DIRECTION[structure.direction],
          endMileage: structure.endMileage,
          length: structure.length,
          startMileage: structure.startMileage,
          trafficSegmentStructureId: structure.trafficSegmentStructureId,
          structureName: structure.trafficSegmentStructureId?structure.structureName:'尚未添加子路段',
        };
        arr.push(arrayItem);
      });
    }
  });
  return arr;
}

// 上下行常量数据
const STRUCTURE_DIRECTION = {
  ascending: '上行',
  descending: '下行'
}


function getNamesByCodes(arr, findid) {
  if(!findid){
    return '';
  }
  const idArray = findid.split(',');
  const names = idArray.map(id => {
    const matchedItem = arr.find(item => item.code === id);
    return matchedItem ? matchedItem.name : null;
  });
  return names.filter(name => name !== null).join(',');
}
</script>

<style scoped lang="scss">
@import 'src/styles/mods/common';
.mgt20 {
  margin-top: 20px;
}

.app-container {
  :deep(.mxCard) {
    height: 100% !important;
    padding-bottom: 20px;
  }

  .dev-alarm-container {
    :deep(.el-card__body) {
      display: flex;
      justify-content: space-between;
      padding: 8px 30px 0px 30px !important;
    }

    :deep(.table) {
      margin-bottom: 0px;
      margin-top: 8px;
    }
  }
}
:deep .el-pagination .el-pager li.is-active {
  color: #1990ff;
}
:deep .el-table--enable-row-transition .el-table__body td.el-table__cell {
  border: 1px solid #e0e0e0 !important;
}
:deep .el-table--border .el-table__inner-wrapper tr td:first-child .cell{
  padding: 0px 12px !important;
}
</style>
