<template>
  <!-- 扩展字段 -->
  <el-dialog title="扩展字段" v-model="dialogVisible" :destroy-on-close="true" :close-on-click-modal="false" draggable class="el-dialog_two" @close="close">
    <template #header>
      <div class="my-header">
        <!-- <i class="icon iconfont" :class="dialog.ico"></i> -->
        <h4>扩展字段</h4>
      </div>
    </template>
    <el-table :data="tableDataList" class="extendTable" border stripe style="width: 100%" ref="tableRef" highlight-current-row>
      <el-table-column type="index" width="100">
        <template #header>
          <i class="icon iconfont icon-a-zu19742" @click="addTableExt"></i>
          <span>序号</span>
        </template>
      </el-table-column>
      <el-table-column label="字段名称" sortable property="name" width="220">
        <template #default="scope">
          <div v-if="scope.row.isEdit" class="edit">
            <el-input v-model="scope.row.name" type="text" placeholder="请输入字段名称" maxlength="255" clearable ></el-input>
          </div>
          <span class="name" v-else>{{ scope.row.name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="字段编码" sortable property="code" width="220">
        <template #default="scope">
          <div v-if="scope.row.isEdit" class="edit">
            <el-input v-model="scope.row.code" type="text" placeholder="请输入字段编码" maxlength="255" clearable ></el-input>
          </div>
          <span class="name" v-else>{{ scope.row.code }}</span>
        </template>
      </el-table-column> 
      <el-table-column label="字段类型" sortable property="name" width="220">
        <template #default="scope">
          <div v-if="scope.row.isEdit && !scope.row.id" class="edit">
            <el-select v-model="scope.row.dataType" filterable clearable placeholder="请选择字段类型" @change="changeHandle($event, scope.$index)">
              <el-option
                  v-for="(item, index) in dataTypeList"
                  :key="index"
                  :label="item.label"
                  :value="item.value"
                />
            </el-select>
          </div>
          <span class="name" v-else>{{ getNameByCode(scope.row.dataType, 'data_type') }}</span>
        </template>
      </el-table-column>
      <el-table-column fixed="right" label="操作" width="120">
        <template #default="scope">
          <el-tooltip
            effect="light"
            :content="item.label"
            placement="top"
            v-for="(item, index) in operateList"
            :key="index"
          >
          <span class="actionIcon">
            <i v-if="item.filter(scope)" class="iconfont oper-icon" :class="item.class" @click="item.click(scope);"></i>
          </span>
          </el-tooltip>
        </template>
      </el-table-column>
    </el-table>
    <template #footer>
      <div class="dialog-footer dialog-footer_center">
        <el-button @click="close">取 消</el-button>
        <el-button type="primary" @click="confirm">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script lang="ts">
export default {
  name: 'ExtendFieldDia'
}
</script>
<script setup lang="ts">
import { PropType, getCurrentInstance, inject, ref, watch } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { api } from '@/api/api';
import useStore from '@/store';
import { getNameByCode } from '@/utils';
import { TableExt, TableRecordExt } from '@/types';

const { app } = useStore()
const { proxy }: any = getCurrentInstance()

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  exampleTableExtList: {
    type: Array as PropType<Array<TableExt>>,
    default: () => []
  },
  tableExtList: {
    type: Array as PropType<Array<TableExt>>,
    default: () => []
  }
})
const emits = defineEmits(['update:visible', 'update:exampleTableExtList'])

  let dialogVisible = ref<boolean>(false);
  watch(
    () => props.visible,
    (newVal: boolean) => {
      dialogVisible.value = newVal;
      if(newVal) {
        tableDataList.value = [...props.exampleTableExtList]
      }
    },
    {
      deep: true,
      immediate: true
    }
  )

  let operateList = [{
    class: 'icon-wenbenshuru',
    label: '编辑',
    click(scope: any) {
      editTableExt(scope)
    },
    filter:(scope:any)=>{
      return !scope.row.isEdit;
    }
  }, {
    class: 'icon-shanchu1',
    label: '删除',
    click(scope: any) {
      deleteRecordExt(scope)
    },
    filter:(scope:any)=>{
      return !scope.row.isEdit;
    }
  }, {
    class: 'icon-a-lianhe172',
    label: '保存',
    click(scope: any) {
      saveTableExt(scope)
    },
    filter:(scope:any)=>{
      return scope.row.isEdit;
    }
  }, {
    class: 'icon-close1',
    label: '删除',
    click(scope: any) {
      // 清除当前行 或 还原
      if(isEdit.value) {
        // 还原
        tableDataList.value.splice(scope.$index, 1, Object.assign(currRowData.value, {isEdit: false}));
      } else {
        // 清除
        tableDataList.value.splice(scope.$index, 1);
      }
    },
    filter:(scope:any)=>{
      return scope.row.isEdit;
    }
  }]

  let dataTypeList = app.dictMap['data_type'].map((i: any) => ({
    label: i.name,
    value: i.code
  }))
  let isEdit = ref<boolean>(false);
  let currRowData = ref<TableRecordExt>({});

  /**
   * 保存扩展字段
   */
  function saveTableExt(scope: any) {
    // 判断当前编码是否重复
    // const index = currTableList.findIndex(item => item.code === scope.row.code && item.name === scope.row.name && item.dataType === scope.row.dataType)
    if((currTableList.value.length > 0 && currTableList.value.some(item => item.code === scope.row.code)) || props.tableExtList.some(item => item.code === scope.row.code)) {
    // if(currTableList.some((item, idx) => item.code === scope.row.code && idx !== index) || props.recordExtList.some(item => item.code === scope.row.code)) {
      ElMessage.warning('字段编码不可重复')
    } else {
      scope.row.isEdit = false;
    }
  }

  /**
   * 编辑扩展字段
   */
  let currTableList = ref<Array<TableRecordExt>>([])
  function editTableExt(scope: any) {
    // 判断是否有正在编辑的扩展字段
    if(currRowData.value.isEdit) {
      const index = tableDataList.value.findIndex(item => item.code === currRowData.value.code)
      tableDataList.value[index].isEdit = false
    }
    currRowData.value = {...scope.row};
    scope.row.isEdit = true;
    isEdit.value = true;
    currTableList.value = JSON.parse(JSON.stringify(tableDataList.value));
    currTableList.value.splice(scope.$index, 1)
  }

  /**
   * 当字段类型为Json字符串时，dataValue为，其余类型dataValue为undefined
   */
  function changeHandle(value: any, index: number) {
    tableDataList.value[index].dataValue = value === 'Json' ? JSON.stringify({}) : undefined;
  }

  /**
   * 添加扩展字段
   */
  const { recordId } = inject('Device', { recordId: undefined })
  let tableDataList = ref<Array<TableRecordExt>>([])
  function addTableExt() {
    currTableList.value = JSON.parse(JSON.stringify(tableDataList.value));
    tableDataList.value.push({
      isEdit: true,
      code: '',
      dataType: '',
      dataValue: undefined,
      name: '',
      projectId: app.projectId,
      recordId: recordId, // 资源记录ID(比如某一个设备的id)
      tableName: app.definition?.code // 扩展属性定义：资源类型编码
    })
  }
  
  /**
   * 删除实例扩展字段
   * 1、只有在id不为空时，才调接口
   * 2、没有id只是前端暂存数据的删除
   */
  async function deleteRecordExt(data: any) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async () => {
        if(data.row.recordId) {
          // 调接口
          const api = await proxy.$api();
          const res = await api.api.assetRest.deleteRecordExt.request({...data.row});
          if(res && res.success) {
            ElMessage.success(res.message)
            tableDataList.value.splice(data.$index, 1);
            const index = props.exampleTableExtList.findIndex(item => item.code === data.row.code && item.id === data.row.id)
            let exampleTableExtList = [...props.exampleTableExtList]
            exampleTableExtList.splice(index, 1)
            emits('update:exampleTableExtList', exampleTableExtList)
          } else {
            ElMessage.error(res.message)
          }
        } else {
          // 前端删除更新数据
          tableDataList.value.splice(data.$index, 1);
        }
      })
      .catch(() => {})
  }

  // 确定
  function confirm() {
    // 判断当前是否有正在编辑的扩展字段
    if(tableDataList.value.some(item => item.isEdit)) {
      ElMessage.warning('请先保存扩展字段')
    } else {
      // 判断是否有输入框或者下拉框没有填值
      if(tableDataList.value.some(item => !item.name || !item.code || !item.dataType)) {
        ElMessage.error('字段名称、字段编码、字段类型不能为空')
      } else {
        emits('update:exampleTableExtList', tableDataList.value)
        close();
      }
    }
  }
   
  function close() {
    emits('update:visible', false)
  }
</script>
<style lang="scss" scoped>
// :deep(.el-dialog) {
//   .el-table {
//     .el-table__inner-wrapper tr:first-child th:first-child .cell {
//       padding: 0 !important;
//       // padding: 0 12px 0 10px !important;
//     }
//   }
  
// }
.el-table {
  margin-bottom: 30px !important;
  margin-top: 10px;

  .icon-a-lianhe17 {
      font-size: 12px !important;
    }

    :deep(.el-table__body-wrapper .el-table-body .cell .oper-icon){
    font-size: 12px !important;
  }
}

:deep(.el-table__inner-wrapper) {
  tr:first-child th:first-child .cell {
    padding: 0 12px 0 30px !important;
  }
}

</style>