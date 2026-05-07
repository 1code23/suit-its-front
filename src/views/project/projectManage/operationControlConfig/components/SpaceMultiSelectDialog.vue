<template>
  <el-dialog v-model="dialogVisible" title="指定空间" :before-close="handleClose" :append-to-body="false" class="space-dialog">
    <div style="color: #999; font-size: 12px; margin: 10px 0 0 20px;">小贴士：所有项目空间所对应的里程号之间不能有交集。</div>
    <el-table
      lazy
      highlight-current-row
      :row-class-name="tableRowClass"
      @expand-change="expandChange"
      @selection-change="handleSelectionChange"
      :rowKey="'Pid'"
      :data="projectList"
      ref="treeTable"
      class="treeTable"
      :tooltip-effect="'light'"
      :tree-props="{ children: 'children', hasChildren: 'parent' }"
      :load="load"
    >
      <el-table-column type="selection" :selectable="selectable" width="55" />
      <el-table-column prop="name" label="名称">
        <template #default="scope">
          <div>
            <img v-show="scope.row.type === undefined" src="@/assets/img/rootnode.png" alt="" style='margin-right: 10px; object-fit: cover; height: 16px;'>
            <span>{{ scope.row.name }}</span>
            <el-tag class="tag_structure" v-show="scope.row.facility" effect="light" size="small">设施</el-tag>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="空间类型">
        <template #default="scope">
          <span>{{ getSpaceTypeListStr(scope.row?.structureType || '') }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="code" label="编码"></el-table-column>
      <el-table-column prop="length" label="长度"></el-table-column>
    </el-table>

    <template #footer>
      <div class="dialog-footer">
        <el-button type="primary" @click="submit">确定</el-button>
        <el-button @click="dialogVisible = false">取消</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import {getCurrentInstance, onMounted, reactive, ref, h, computed, PropType} from 'vue'
import { treeListUtil, expandChange, tableRowClass } from '@/utils';
import {Project} from "@/types";
import {api} from "@/api/api";
import useStore from '@/store';
import { ElMessage, FormRules, ElMessageBox} from 'element-plus';
import { end } from '@/api/mods/opEmergencyRest';
import { start } from 'repl';

const emits = defineEmits(['selectSpace'])
let props = defineProps({
  multiSelect: {
    type: Boolean,
    default: true
  }
});

const { proxy }:any = getCurrentInstance();
const { app } = useStore();
const dialogVisible = ref<boolean>(false)
const treeTable = ref<any>(null)
let currentProject = {} as any
// 获取项目结构树
let projectList = ref<Project[]>([]);
let treeData = ref<any[]>([]);
let multipleSelection = ref<any[]>([]);
let params = ref<api.ProjectIdDto>({
  projectId: 0
}); // 查询参数
const mileageList = ref<Array<any>>([])
const spaceTypeList = app.dictMap['space_type'] || []

// 初始化
onMounted(() => {
  if(app.projectId){
    params.value.projectId = app.projectId;
    getProjectList();
  }
  getMileageList()
})

const getMileageList = async (mileageType?: string) => {
  mileageList.value = []
  const api = await proxy.$api()
  api.api.trafficMileageRest.list.request({
    currPage: 1,
    pageSize: 99999,
    params: {
      // mileageType
      structureId: 1
    }
  }).then(res => {
    if (res && res.result && Array.isArray(res.result.list)) {
      mileageList.value = res.result.list || []
    }
  })
}

async function getProjectList() {
  const api = await proxy.$api();
  const res = await api.api.projectRest.singleTreeData.request(params.value);
  let projectArray = [] as Array<any>
  if(res && res.success) {
    res.result.forEach(item => {
      item.parent = true;
      item.Pid = 'project' + item.id
    });
    treeData.value = treeListUtil(res.result);//平面树化为深度树
    if('children' in treeData.value[0]){
      projectArray = [treeData.value[0].children[0]];
    }else{
      projectArray = [treeData.value[0]];
    }
  } else {
    if(res) ElMessage.error(res.message);
  }
  // 过滤顶级节点
  if (projectArray.length) {
    const row = projectArray[0] || {}
    const projectId = row.type === 'structure' ? row.projectId : row.id;
    const id = row.type === 'structure' ? row.id : undefined;
    currentProject = row
    projectList.value = await getTreeData(projectId, id, row)
  }
}

// 获取结构数据
async function getTreeData(projectId: number, id?: number, parentData?: any) {
  let queryForm = {type: 'structure', projectId} as api.TreeCondition;
  id ? queryForm.id = id : 0;
  const api = await proxy.$api();
  const res = await api.api.structureRest.treeData.request(queryForm);
  if(res && res.success) {
    return res.result.map((item: { entity: any; parent: any; type: any; id: number}) => ({
      ...item.entity,
      Pid: item.type + item.id,
      parent: item.parent,
      type: item.type,
      parentData: parentData,
      facility: Boolean(item.entity.facility)
    }));
  } else {
    if(res) ElMessage.error(res.message);
    return []
  }
}

const getSpaceTypeListStr = code => {
  const temp = spaceTypeList.find(item => item.code === code)
  if (temp) {
    return temp.name
  } else {
    return ''
  }
}

//项目懒加载
async function load(row: any, treeNode: any, resolve: any) {
  let list = [] as any
  const projectId = row.type === 'structure' ? row.projectId : row.id;
  const id = row.type === 'structure' ? row.id : undefined;
  list = await getTreeData(projectId, id, row)
  resolve(row.children ? row.children.concat(list) : list)
}

const open = () => {
  multipleSelection.value = []
  dialogVisible.value = true
}

const handleClose = (done: () => void) => {
  done()
}
// start
const selectable = (row: any) => {
  // 检查是否存在冲突的选择
  for (const selectedRow of multipleSelection.value) {
    if (isAncestor(selectedRow, row) || isAncestor(row, selectedRow)) {
      return false;
    }
  }
  return true;
};

// 判断 node1 是否是 node2 的祖先节点
const isAncestor = (node1: any, node2: any): boolean => {
  let current = node2.parentData;
  while (current) {
    if (current.Pid === node1.Pid) {
      return true;
    }
    current = current.parentData;
  }
  return false;
};
// end
const handleSelectionChange = (val: Array<any>) => {
  if(val.length > 1 && !props.multiSelect) {
    const preSelected = val[0]
    treeTable.value.toggleRowSelection(preSelected)
    return
  }
  multipleSelection.value = val
}

const submit = () => {
  emits('selectSpace', multipleSelection.value)
  dialogVisible.value = false
  treeTable.value.clearSelection()
}

defineExpose({
  open
})
</script>

<style lang="scss">
.space-dialog {
  max-width: 70vw;
  width: 1100px;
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
  .el-table {
    // 背景样式
    .el-table__header-wrapper .el-table__cell {
      background-color: #e1e1e1 !important;
    }
    .el-table__row:hover .el-table__cell {
      background-color: #eaeaea !important;
    }
    .el-table__cell {
      background-color: #fff !important;
    }
    .el-table__row--level-0 .el-table__cell {
      background-color: #fafafa !important;
    }
    .current-row td .cell, .current-row td .el-table__expand-icon .el-icon {
      color: var(--el-text-color-secondary) !important;
    }
    .el-table__header-wrapper .el-checkbox__input {
      display: none !important;
    }
  }
}
</style>
<style scoped lang="scss">
.space-dialog {
  .treeTable {
    width: calc(100% - 40px);
    margin: 20px auto;
  }
}
</style>