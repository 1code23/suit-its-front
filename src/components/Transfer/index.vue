<!-- 类穿梭框 -->
<template>
    <div class="transfer-contain">
        <div class="left">
            <div class="header">{{title[0]}}</div>
            <div class="main">
                <el-tree
                v-loading="loading"   
                :props="defaultProps"
                :highlight-current="true"      
                node-key="id"
                :load="loadNode"
                lazy
                @node-click="dataPass"
                @node-expand="handleNodeExpand"
                @node-collapse="handleNodeCollapse"
                :expand-on-click-node="false"
                :default-expanded-keys="defaultExpandIds"
                ref="tree"
                class="tree"
                >
                <template #default="{ node }">
                <div class = "childNode">
                    <span class="model-tree-node">
                    <img v-if="node.level === 1" src="@/assets/img/rootnode.png" alt="" style="width: 16px;">
                    <span tabIndex="1++" :title="node.label" style="margin-left: 8px;" class="label">{{ hidde(node.label) }}</span>
                </span>
                </div>    
                </template>
                </el-tree>
            </div>
        </div>
        <div class="midBtn">
            <el-button type="primary" :icon="ArrowLeft" />
            <el-button type="primary" :icon="ArrowRight"/>
        </div>
        <div class="right">
            <div class="header">{{ title[1]}}</div>
            <div class="main">
                <el-table :data="labelData">
                    <el-table-column prop="eName" label="设备名称"/>
                    <el-table-column prop="dName" label="测点名称"/>
                    <el-table-column fixed="right" label="操作">
                    <template #default>
                      <span @click="deleteData" class="textBtn">删除</span>
                    </template>
                  </el-table-column>
                </el-table>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import {
ArrowLeft,
  ArrowRight,
} from '@element-plus/icons-vue'
import { and, string } from "mathjs";
import { reactive, toRefs, getCurrentInstance, onMounted, computed, watch ,PropType} from 'vue';
import { BimCategory, BimModelItem, BimModelPageResult, FormConfig, FormRef, Project } from '@/types';
import { ElMessage, ElMessageBox } from 'element-plus';
import MyContextMenu from './myContextMenu.vue'
import { sessionStorage } from '@/utils/storage'
import useStore from '@/store';

const { proxy }:any = getCurrentInstance();
const { bim } = useStore();


const state = reactive({
  labelData: [
  ]as any,
  loading: false,
  treeData: [] as BimModelPageResult,
  defaultProps: {
    label: 'name',
    isLeaf: 'leaf'
  },
  showRightMenu: false,
  dialog: {
    title: '新建',
    visible: false,
    type: 'create'
  },
  form: {
    list: [{
      tag: 'el-input',
      prop: 'name',
      label: '名称',
      span: 24,
      maxlength: '255',
      placeholder: '请输入名称',
      rules: [{ required: true, message: '名称不能为空' }]
    },{
      tag: 'el-input',
      prop: 'code',
      label: '编码',
      span: 24,
      maxlength: '255',
      placeholder: '请输入编码'
    }] as FormConfig,
    data: {} as BimCategory,
    isEdit: true
  },
  formRef: {} as FormRef,
  currNode: {} as BimModelItem,
  saveLoading: false,
  project: {} as Project,
  node: {} as any,
  resolve: null,
  defaultExpandIds: [] as number[]
})
const {
  labelData,
  loading,
  treeData,
  defaultProps,
  showRightMenu,
  dialog,
  form,
  formRef,
  currNode,
  saveLoading,
  project,
  node,
  resolve,
  defaultExpandIds
} = toRefs(state)
const props = defineProps({
    title: {
    required: true,
    type: Array<string>,
    default: ['设备位置','已选测点']
  },
  type: {
    type: String,
    default: 'tree'
  },
    addTreeData : {
    type: Array as PropType<Array<BimModelItem>>,
    default: () => []
  },
});

function dataPass(a:any,b:any,c:any){
    if(a.level === 3 &&  labelData.value.length < 1){
      const dataObj = {
        eName : a.name,
        dName : '南湖',
        handle : '删除'
      }
      labelData.value.push(dataObj)
    }
}

function deleteData(){
  labelData.value.pop()
}
  onMounted(() => {
    state.project = sessionStorage.get('project');
  })

  // 保留8位字符
  const hidde = computed(() => {
      return function(index:string){
        if(index.length > 8) {
          return index.slice(0,8) + '...'
        } else {
          return index.slice(0,8)
        }
      }
    })
  // 获取模型树
  async function getModelTree() {
    state.loading = true;
    if(!sessionStorage.get('project')){
       state.treeData = props.addTreeData
        state.loading = false
    }else{
      const api = await proxy.$api();
      const res = await api.api.bimCategoryRest.treeData.request({type: 'project', projectId: state.project.id});
      if(res && res.success) {
        state.treeData = res.result;
        state.treeData.forEach((item: BimModelItem) => {
          item.leaf = !item.parent;
        })
        // state.treeData = res.result.filter((item: BimModelItem) => item.entity.projectId === state.project.id);
        state.loading = false;
      } else {
        state.loading = false;
        if(res) ElMessage.error(res.success);
      }
    }
  }
  
  // 懒加载叶子节点
  async function loadNode(node: any, resolve: any) {
    if(state.project){
      if(node.level === 0) {
      state.node = node;
      state.resolve = resolve;
      state.node.childNodes = []
      
      await getModelTree();
      return resolve(state.treeData)    
    } else {
      const id = node.entity ? node.entity.parentId : node.data.id;
      const api = await proxy.$api();
      const res = await api.api.bimCategoryRest.treeData.request({id: id, type: '', projectId: state.project.id});
      if(res.success) {
        return resolve(res.result)
      }
    }
    }else{
          if (node.level === 0) {
            return resolve([{ name: 'region' }])
          }
          if(node.level >= 1) {
            return resolve(node.data.children ||[])
          }

    }
  }

  // 树节点展开
  function handleNodeExpand(data: any) {
    // console.log(data)
    // 保存当前展开的节点
    let flag = false
    state.defaultExpandIds.some(item => {
      if (item === data.id) { // 判断当前节点是否存在， 存在不做处理
        flag = true
        console.log('this');
        return
      }
    })
    if (!flag) { // 不存在则存到数组里  
      state.defaultExpandIds.push(data.id)
      
    }
  }

  // 树节点关闭
  function handleNodeCollapse(data: any) {
    // 删除当前关闭的节点
    state.defaultExpandIds.some((item, i) => {
      if (item === data.id) {
        state.defaultExpandIds.splice(i, 1)
      }
    })
  // 这里主要针对多级树状结构，当关闭父节点时，递归删除父节点下的所有子节点
    removeChildrenIds(data) 
  }

  // 删除树子节点
  function removeChildrenIds(data: any) {
  //懒加载的时候想要删除子节点  得在加载下级数据时添加上data.children
    if (data.children) {
      data.children.forEach(function(item: any) {
        const index = state.defaultExpandIds.indexOf(item.id)
        if (index !== -1) {
          state.defaultExpandIds.splice(index, 1)
        }
        removeChildrenIds(item)
      })
    }
  }


</script>

<style rel="stylesheet/scss" lang="scss" scoped>
.transfer-contain{
    display: flex;
}

:deep .el-tree{
    background-color: var(--el-bg-color-list);
    .el-checkbox{
        order:1;
        margin-left: auto;
        margin-right: 40px;
    }

}

.left,.right{
    width: 420px;
    height: 350px;
    background-color: var(--el-bg-color-list);
    border: 1px solid var(--el-border-color);
    margin-bottom: 20px;
}
.header{
    height: 42px;
    line-height: 42px;
    font-size: 14px;
    padding-left: 30px;
    border-bottom: 1px solid var(--el-border-color);
    // text-align: left;
}
.main{
    width: 100%;
    height: 306px;
    overflow-y: auto;
    .title{
        display: flex;
        div{
            width: 33%;
            text-align: center;
            div{
                width: 100%;
            }
        }
    }
}
.midBtn{
 display: flex;
 margin: 0 40px;
 justify-content: center;
 flex-direction: column;

 button{
    display: none;
    width: 24px;
    height: 24px;
    padding: 8px 9px ;
    :deep .el-icon{
        font-size: 20px;
    }

 }
 .el-button:last-of-type{
    margin-left: 0;
    margin-top: 20px;
 }
}

.textBtn{
  font-size: 14px;
  font-weight: 400;
  color: var(--el-color-primary);
  cursor: pointer;
}
.right .main{
    overflow: hidden;
}
// 右侧表格修改
:deep .el-table{
    margin-top: 0;
    background-color: var(--el-bg-color-list);
    --el-table-border: 0px solid;
    .el-table-fixed-column--right{
    background-color: var(--el-bg-color-list);
      
    }
    .el-table__row{
    background-color: var(--el-bg-color-list) !important;

    }
    .el-scrollbar{
        overflow-y: hidden !important;
    }
    th{
        background-color: var(--el-bg-color-list) !important;
    }
    .cell{
        font-size: 14px;
        font-weight: 400;
        color: var(--el-text-color-regular);
        text-align: center;

    }
    .el-table__empty-block{
        background-image: url("@/assets/img/transfer0.png");
        background-position: 136px 30px;
        &::before{
            content: '暂无数据';
            position: relative;
            top: 40px;
            font-size: 14px;
            font-weight: 400;
            color: var(--el-color-primary);
        }
    }

}

</style>