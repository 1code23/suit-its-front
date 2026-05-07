<template>
  <el-dialog title="结构配置" :modelValue="visible" :close-on-click-modal="false" @update:modelValue="updateShow" draggable class="struct">
    <template #header>
      <div class="my-header">
        <i class="icon iconfont icon-map-site-full"></i>
        <h4>结构配置</h4>
      </div>
    </template>
      <el-form ref="structureRef" :model="structureForm" label-position="top" label-width="100px" requireAsteriskPosition="right">
        <el-row>
          <el-col :span="24">
            <el-form-item label="上级结构" prop="parentName">
              <el-input type="text" class="filter-item" maxlength="30" v-model="structureForm.parentName" :disabled="true"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="结构名称" prop="name">
              <el-input type="text" class="filter-item name" maxlength="30" placeholder="请输入结构名称" v-model="structureForm.name"></el-input>
              <el-button class="submit" type="primary" @click="saveStructure" size="small">确定</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <el-row>
        <el-col :span="24">
          <el-tree :data="structureList" node-key="id" ref="treeRef" :loading="loading" :props="treeProps" 
          :expand-on-click-node="false" @node-expand="handleNodeExpand" style="margin-left: 20px;" class="tree structure">
          <template #default="{ node, data }">
            <span class="custom-tree-node" >
              <img v-if="node.level === 1" src="../../assets/img/attach.jpg" alt="" />
              <img v-else src="../../assets/img/subtree.png" alt="" />
              <span>{{ node.label }}</span>
              <span>
                <el-button class="tianjia" v-if="data.type && data.type === 'project'" size="small" link @click="addStructure(data)">
                  <i class="iconfont icon-tianjia" style="font-size: 12px;"></i>
                </el-button>
                <el-button v-else size="small" link @click="addStructure(data)">
                  <i class="iconfont icon-tianjia" style="margin-right: 5px; font-size: 12px;"></i>
                  添加
                </el-button>
                <el-button v-if="data.type && data.type !== 'project'" size="small" link @click="updateStructure(node)">
                  <i class="iconfont icon-wenbenshuru" style="margin-right: 5px"></i>
                  修改
                </el-button>
                <el-button v-if="data.type && data.type !== 'project' && data.leaf" size="small" link @click="deleteStructure(node)">
                  <i class="iconfont icon-shanchu1"></i>
                  删除
                </el-button>
              </span>
            </span>
          </template>
          </el-tree>
        </el-col>
      </el-row>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="updateShow(false)">取 消</el-button>
          <el-button type="primary" @click="updateShow(false)">确定</el-button>
        </span>
      </template>
    </el-dialog>
</template>
<script lang="ts">
export default {
  name: 'StructureConfig'
}
</script>
<script setup lang="ts">
import { onMounted, reactive, toRefs, getCurrentInstance, watch, ref } from 'vue'
import { api } from '@/api/api'
import { ProjectItem, ProjectStructureFormData, structureResult } from '@/types';
import { ElMessage, ElMessageBox } from 'element-plus';

const { proxy }:any = getCurrentInstance();

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  projectInfo: {
    required: true,
    default: {} as ProjectItem
  }
})
const emit = defineEmits(['update:visible'])

const state = reactive({
  structureForm: {} as ProjectStructureFormData,
  query: {} as api.TreeCondition,
  structureList: [] as structureResult,
  // 树结构
  treeProps: {
    label: 'name',
    children: 'children',
    isLeaf: 'leaf'
  },
  loading: false,
  currentTreeData: {} as any
})

const {
  structureForm,
  query,
  structureList,
  treeProps,
  loading,
  currentTreeData
} = toRefs(state)

  function updateShow(val: boolean) {
    emit('update:visible', val)
    state.structureList = [];
  }

  watch(
    () => props.visible,
    (newVal) => {
      if(newVal) {
        state.query = {
          id: props.projectInfo.id,
          type: 'project'
        }       
        getStructure();
      }
    },
    {
      deep: true,
      immediate: true
    }
  )

  // 初始化
  onMounted(() => {
    
  })

  // 获取结构树
  async function getStructure() {
    const api = await proxy.$api();
    const res = await api.api.projectRest.structureTreeData.request(state.query);
    if(res && res.success) {
      if (res.result.length === 0) {
        if(props.projectInfo) state.structureList = [{ id: props.projectInfo.id, name: props.projectInfo.name, type: 'project', leaf: true }]
      } else {
        state.structureList = [{ id: props.projectInfo.id, name: props.projectInfo.name, type: 'project', children: [''] }]
      }
    }
  }

  function handleNodeExpand(data: any, node: any) {
    if (data.children && data.children[0] !== '') {
      return
    }
    state.loading = true;
    setTimeout(async () => {
      state.query = {
        id: node.data.id,
        type: node.data.type
      }
      const api = await proxy.$api();
      const res = await api.api.projectRest.structureTreeData.request(state.query);
      if(res && res.success) {
        res.result.forEach(function(item: any) {
          if (!item.leaf) {
            item.children = ['']
          }
        })
        data.children = res.result
        state.loading = false
      }
    }, 500)
  }

  // 添加结构
  function addStructure(data: any) {
    state.structureForm.name = ''
    state.structureForm.id = ''
    if (data.type === 'project') {
      state.structureForm.parentId = undefined
    } else {
      state.structureForm.parentId = data.id
    }
    state.structureForm.parentName = data.name
    state.currentTreeData = data
  }

  // 编辑结构
  function updateStructure(data: any) {
    state.structureForm.name = data.data.name;
    if(data.parent.data.type === 'project') {
      state.structureForm.parentId = undefined
    } else {
      state.structureForm.parentId = data.parent.data.id
    }
    state.structureForm.parentName = data.parent.data.name;
    state.structureForm.id = data.data.id
  }

  // 删除结构
  const treeRef = ref();
  function deleteStructure(data: any) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async () => {
        const api = await proxy.$api();
        const res = await api.api.projectRest.deleteStructure.request({ id: data.data.id });
        if(res && res.success) {
          treeRef.value.remove(data.data.id);
          if(data.data.entity.parentId) {
            const parentNode = treeRef.value.getNode(data.data.entity.parentId);
            if(parentNode.childNodes.length === 0) {
              parentNode.data.leaf = true;
              parentNode.data.entity.leaf = true;
              parentNode.expand();
            }
          }
          ElMessage.success(res.message);
        } else {
          ElMessage.error(res.message);
        }
      })
  }

  // 保存结构
  const structureRef = ref();  
  function saveStructure() {
    if(state.structureForm.parentId === '') {
      ElMessage.error('请先选择上级节点')
      return
    }
    structureRef.value.validate(async (valid: any) => {
      if(valid) {
        state.structureForm.projectId = props.projectInfo.id
        state.loading = true
        const api = await proxy.$api();
        const res = await api.api.projectRest.saveStructure.request(state.structureForm);
        if(res && res.success) {
          if (state.structureForm.id === '') {
            const newChild = {
              id: res.result.id,
              name: res.result.name,
              children: [],
              leaf: true,
              type: 'structure',
              entity: res.result
            }
            if (!state.currentTreeData.children) {
              state.currentTreeData.children = []
              state.currentTreeData = Object.assign({}, state.currentTreeData)
            }
            state.currentTreeData.children.push(newChild)
          } else {
            treeRef.value.getNode(state.structureForm.id).data.name = state.structureForm.name
            state.structureForm.id = ''
          }
          if(state.structureForm.parentId) {
            const parentNode = treeRef.value.getNode(state.structureForm.parentId);
            if(parentNode && parentNode.data) {
              parentNode.data.leaf = false;
              if(parentNode.data.entity) {
                parentNode.dataparentNode.data.entity.leaf = false;
              }
              parentNode.expand();
            }
          }
          state.structureForm = {
            parentName: '',
            parentId: '',
            name: '',
            id: '',
            projectId: ''
          }
          ElMessage.success(res.message);
          state.loading = false         
        }
      }
    })
  }
</script>
<style rel="stylesheet/scss" lang="scss" scoped>
  .name {
    box-sizing: border-box;
  }
  .submit {
    position: absolute;
    right: 0;
    font-size: 12px;
    font-weight: 400;
    color: var(--el-text-color-base);
    width: 80px;
    height: 32px;
    border-radius: none !important;
    z-index: 3;
  }
  .tree {
    position: absolute;
    width: 100%;
    max-height: 368px;
    overflow-y: auto;
    margin-left: 0 !important;
    margin-bottom: 30px;
    background: var(--el-bg-color-list);
    color: var(--el-text-color-regular) !important;
    border: 1px solid var(--el-border-color);
    .el-button {
      background: none;
    }
    :deep(.el-tree-node__content) {
      position: relative;
      padding: 6px 36px;
      
      .el-tree-node__expand-icon {
        padding: 10px;
        margin-left: 26px;
      }
      .tianjia {
        width: 22px;
        height: 22px;
        padding: 5px;
      }
      .custom-tree-node {
        .el-button {
          font-family: var(--el-font-family);
        }
        span:nth-of-type(2) {
          position: absolute;
          top: 12px;
          right: 36px; // pading 6  36
          .el-button--small {
            border-radius: 50%;
            span {
              i {
                text-align: center;
                color: var(--el-color-primary);
              }
              font-weight: normal;
              color: var(--el-text-color-secondary);
            }
          }
        }
      }
    }
    :deep(.el-tree-node__children) {
      .el-tree-node.is-focusable {
        position: relative;
        .custom-tree-node {
          span:nth-of-type(2) {
            position: absolute;
            top: 12px;
            right: 30px;
            .el-button--small {
              margin-left: 0;
              border: none;
              background-color: transparent;
              span {
                i {
                  color: var(--el-color-primary);
                  width: 16px;
                }
                font-weight: normal;
                color: var(--el-text-color-secondary);
              }
            }
          }
        }
      }
    }
  }
  .custom-tree-node {
    img {
      width: 16px;
      height: 16px;
      margin-right: 5px;
      vertical-align: middle;
    }
    span {
      font-size: 14px;
      font-weight: normal;
      vertical-align: middle;
    }
  }
</style>