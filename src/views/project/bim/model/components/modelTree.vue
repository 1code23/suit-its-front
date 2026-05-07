<template>
  <div class="model-tree">
    <!-- <el-button type="primary" size="small" class="add" @click="addFolder">
      <el-icon style="margin-right: 5px"><Plus /></el-icon>
      添加
    </el-button>
    <hr/> -->
    <el-tree  
      v-loading="loading"   
      :props="defaultProps"
      :highlight-current="true"      
      node-key="id"
      :load="loadNode"
      lazy
      @node-click="handleNodeClick"
      @node-contextmenu = "nodeContextmenu"
      @node-expand="handleNodeExpand"
      @node-collapse="handleNodeCollapse"
      :expand-on-click-node="false"
      :default-expanded-keys="defaultExpandIds"
      ref="tree"
      class="tree"
      v-if="treeVisible"
    >
      <template #default="{ node, data }">
        <div class = "childNode">
          <span class="model-tree-node">
            <img v-if="node.level === 1 || node.level === 2" src="@/assets/img/rootnode.png" alt="" style="width: 16px;">
            <span tabIndex="1++" :title="node.label" style="margin-left: 8px;" class="label">{{ hidde(node.label) }}</span>
            <div class="nodeMenu"  @click="foldMenu($event, data, node)"><el-icon><MoreFilled/></el-icon></div>
          </span>
        </div>
      </template>
    </el-tree>
    <!-- 右键菜单 -->
    <MyContextMenu ref="myContextMenu" v-model:show="showRightMenu" :menuList="menuList"></MyContextMenu>
    <!-- 新建 -->
    <el-dialog :title="dialog.title" v-model="dialog.visible" :close-on-click-modal="false" draggable>
      <s-form
        :list="form.list"
        v-model="form.data"
        :isEdit="form.isEdit"
        :formRef="formRef"
        label-width="100px"
        label-position="top"
        requireAsteriskPosition="right"
      />
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialog.visible=false">取 消</el-button>
          <el-button type="primary" @click="saveFolder">保存</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>
<script lang="ts">
export default {
  name: 'modelTree'
}
</script>
<script setup lang="ts">
import { reactive, toRefs, getCurrentInstance, onMounted, ref, computed, watch ,PropType} from 'vue';
import { BimCategory, BimModelItem, BimModelPageResult, FormConfig, FormRef, Project } from '@/types';
import { ElMessage, ElMessageBox } from 'element-plus';
import MyContextMenu from './myContextMenu.vue'
import { sessionStorage } from '@/utils/storage'
import useStore from '@/store';

const { proxy }:any = getCurrentInstance();
const { bim } = useStore();

const state = reactive({
  loading: false,
  treeData: [] as BimModelPageResult,
  defaultProps: {
    label: 'name',
    isLeaf: 'leaf'
  },
  showRightMenu: false,
  allMenuList: [
    {
      name: '新建子文件夹',
      click: addFolder,
      code: 'dbs_category_add'
    },
    {
      name: '修改',
      click: edit,
      code: 'dbs_category_update'
    },
    {
      name: '上移',
      click: updateToUp,
      code: 'dbs_sy',
      isNotAuth: true
    },
    {
      name: '下移',
      click: updateToDown,
      code: 'dbs_y',
      isNotAuth: true
    },
    {
      name: '升级',
      click: updateToUpLevel,
      code: 'dbs_sj',
      isNotAuth: true
    },
    {
      name: '降级',
      click: updateToDownLevel,
      code: 'dbs_jj',
      isNotAuth: true
    },
    {
      name: '置顶',
      click: updateToTop,
      code: 'dbs_top',
      isNotAuth: true
    },
    {
      name: '置底',
      click: updateToBottom,
      code: 'dbs_bottom',
      isNotAuth: true
    },
    {
      code: 'dbs_category_delete',
      name: '删除',
      click: deleteFolder
    }
  ],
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
  loading,
  treeData,
  defaultProps,
  showRightMenu,
  allMenuList,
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
    addTreeData : {
    type: Array as PropType<Array<BimModelItem>>,
    default: () => []
  },
});

  const tree = ref();
  let treeVisible = ref<boolean>(true)
  onMounted(() => {
    // console.log(treeData);
    state.project = sessionStorage.get('project');
  })

  let menuList = ref([] as any);

  // 保留8位字符
  function hidde(label: string){
    if(label.length > 8) {
      return label.slice(0,8) + '...'
    } else {
      return label.slice(0,8)
    }
  }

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

        state.project = sessionStorage.get('project');
        // 虚拟一个根节点
        state.treeData = state.project 
          ? [{id: 0, leaf: false, name: state.project.name, entity: {treeLevel: 0, projectId: state.project.id}}]
          : [];
        // await getModelTree();
        return resolve(state.treeData)    
      } else {
        const id = node.entity ? node.entity.parentId : node.data.id;
        let query = {}
        if(node.level === 1) {
          query = {type: 'project', projectId: state.project.id}
        } else {
          query = {id: id, type: '', projectId: state.project.id}
        }
        const api = await proxy.$api();
        const res = await api.api.bimCategoryRest.treeData.request(query);
        if(res.success) {
          return resolve(res.result)
        }
      }
    }else{
      if (node.level === 0) {
        return resolve([{ name: 'region' }])
      }
      if (node.level > 1) return resolve([])
      setTimeout(() => {
        const data   = [
          {
            name: '浦东大桥',
            leaf: true,
          },
          {
            name: '徐汇滨江',
            leaf:true
          },
        ]
        resolve(node.data.children)
      }, 500)
    }
  }

  // 更新节点内容
  async function updateKeyNode(node: any) {
    const id = node.entity ? node.entity.parentId ? node.entity.parentId : node.entity.id : node.data.id;
    const expandId = node.entity ? node.entity.id : node.data.id;
    const api = await proxy.$api();
    const res = await api.api.bimCategoryRest.treeData.request({id: id, type: '', projectId: state.project.id});
    if(res.success) {
      if(res.result.length > 0) {
        tree.value.updateKeyChildren(id, res.result);
      } else if(node.entity.parentId) {
        const parentNode = tree.value.getNode(node.entity.parentId).data;
        parentNode.leaf = parentNode.entity.leaf = true;
        parentNode.parent = false;
      }
      if(!state.defaultExpandIds.includes(expandId)) {
        state.defaultExpandIds.push(expandId);
      }
    }
  }


  // tree右键点击事件
  function nodeContextmenu(event: any, data: any, node: any) {
    menuList.value = [];
    menuList.value = state.allMenuList
    const dataIndex = node.parent.childNodes.findIndex((item: any) => item.data.id === data.id);
    let excludeList: string[] = [];
    if(data.id === 0) {
      menuList.value = state.allMenuList.filter((item: any) => item.name === '新建子文件夹')
    } else {
      if (data.entity.treeLevel === 1) {//上移和下移接口成功，但无效果
        excludeList.push('升级');
      } 
      if (!data.leaf){
        excludeList.push('删除');
      }
      if (dataIndex === 0) {
        excludeList.push('降级','上移');
      } else if (dataIndex === (node.parent.childNodes.length - 1)) {
        excludeList.push('下移');
      }
      menuList.value = state.allMenuList.filter((item: any) => !excludeList.includes(item.name));
    }
  }

  function foldMenu(event: any, data: any, node: any){
    // nodeContextmenu(event, data, node);
    state.showRightMenu = !state.showRightMenu;
    let clientY = null as any;
    let doc = {} as any;
    doc = document;
    if (doc.getElementById('app').clientHeight - event.clientY < 400) {
      clientY = event.clientY - 400;
    } else {
      clientY = event.clientY;
    }
    doc.getElementsByClassName('myContextMenu')[0].style.top = clientY + 'px';
    doc.getElementsByClassName('myContextMenu')[0].style.left = event.clientX +15+ 'px';
  }

  // 点击树节点，data当前点击
  function handleNodeClick(data:any,cNode: any,treeNode:any,event:any) {
    state.currNode = data
    nodeContextmenu(event, data, cNode);
    bim.setCurrNode(data)
    bim.setInfoVisible(false);
    bim.setMoveVisible(false)
  }

  // 树节点展开
  function handleNodeExpand(data: any) {
    // 保存当前展开的节点
    let flag = false
    state.defaultExpandIds.some(item => {
      if (item === data.id) { // 判断当前节点是否存在， 存在不做处理
        flag = true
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

  // 新建文件夹
  function addFolder(val?:any) {
    state.dialog = {
      title: '新建',
      visible: true,
      type: 'create'
    }
    state.form.data = {
      projectId: state.project.id,
      parentId: state.currNode.entity.id
    }
  }

  // 保存
  async function saveFolder() {
    state.formRef.validate!(async (valid: any) => {
      if(valid) {
        state.saveLoading = true;
        const api = await proxy.$api();
        const res = await api.api.bimCategoryRest.save.request(state.form.data);
        if(res && res.success) {
          ElMessage.success(res.message);
          state.saveLoading = false;
          state.dialog.visible = false;
          state.form.data.name = '';
          state.form.data.code = '';
          if(!state.form.data.parentId) {
            state.node.level = 0;
            loadNode(state.node, state.resolve)        
          } else {
            await updateKeyNode(state.currNode)
            await refeshParentNode();
            state.currNode = {};
          }
        } else {
          state.saveLoading = false;
          if(res) ElMessage.error(res.message);
          // state.dialog.visible = false;
        }
      }
    })
  }

  // 删除
  function deleteFolder() {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async () => {
        const api = await proxy.$api();
        const res = await api.api.bimCategoryRest.remove.request({ id: state.currNode.id});
        if(res && res.success) {
          tree.value.remove(state.currNode.id);
          await updateKeyNode(state.currNode);
          // loadNode(state.node, state.resolve);
          ElMessage.success(res.message);
          state.currNode = {}
        } else {
          ElMessage.error(res.message);
        }
      })
  }

  // 编辑
  function edit() {
    state.showRightMenu = false;
    state.form.data = {
      id: state.currNode.id, 
      leaf: state.currNode.leaf,
      name: state.currNode.name 
    }
    state.form.data.code = state.currNode.entity.code;
    state.form.data.parentId = state.currNode.entity.parentId;
    state.form.data.projectId = state.currNode.entity.projectId;
    state.dialog = {
      title: '编辑',
      visible: true,
      type: 'update'
    }
  }

  // 置底
  async function updateToBottom() {
    const api = await proxy.$api();
    const res = await api.api.bimCategoryRest.updateToBottom.request({ id: state.currNode.id });
    if(res && res.success) {
      ElMessage.success(res.message);
      refeshParentNode();
    } else {
      ElMessage.error(res.message);
    }
  }

  // 置顶
  async function updateToTop() {
    const api = await proxy.$api();
    const res = await api.api.bimCategoryRest.updateToTop.request({ id: state.currNode.id });
    if(res && res.success) {
      ElMessage.success(res.message);
      refeshParentNode();
    } else {
      ElMessage.error(res.message);
    }
  }

  // 上移
  async function updateToUp() {
    const api = await proxy.$api();
    const res = await api.api.bimCategoryRest.updateToUp.request({ id: state.currNode.id });
    if(res && res.success) {
      ElMessage.success(res.message);
      refeshParentNode();
    } else {
      ElMessage.error(res.message);
    }
  }

  // 下移
  async function updateToDown() {
    const api = await proxy.$api();
    const res = await api.api.bimCategoryRest.updateToDown.request({ id: state.currNode.id });
    if(res && res.success) {
      ElMessage.success(res.message);
      refeshParentNode();
    } else {
      ElMessage.error(res.message);
    }
  }

  // 升级
  async function updateToUpLevel() {
    const api = await proxy.$api();
    const res = await api.api.bimCategoryRest.updateToUpLevel.request({ id: state.currNode.id });
    if(res && res.success) {
      ElMessage.success(res.message);
      refeshParentNode(true);
    } else {
      ElMessage.error(res.message);
    }
  }

  // 降级
  async function updateToDownLevel() {
    const api = await proxy.$api();
    const res = await api.api.bimCategoryRest.updateToDownLevel.request({ id: state.currNode.id });
    if(res && res.success) {
      ElMessage.success(res.message);
      refeshParentNode();
    } else {
      ElMessage.error(res.message);
    }
  }

  // 更新节点
  function refeshParentNode(flag = false) {
    const node = tree.value.getNode(state.currNode.entity.parentId);
    if(node) {
      node.loaded = false
      node.expand()
      if(flag) {
        const parentNode = tree.value.getNode(node.data.entity.parentId);
        if(parentNode) {
          parentNode.loaded = false
          parentNode.expand()
        } else {
          updateTree()
        }
      }
    } else {
      updateTree()
    }
  }

  // 更新整棵树
  function updateTree() {
    treeVisible.value = false
    setTimeout(() => {
      treeVisible.value = true
    }, 1000)
  }

  defineExpose({
    updateTree
  })
</script>
<style lang="scss" scoped>
// @use '@/styles/variables.module.scss' as *;
.model-tree {
  background: transparent;
  opacity: 1;
  height: calc(100% - 42px);
  .add {
    position: relative;
    width: 100%;
    height: 32px;
    margin-bottom: 15px;
    box-shadow: 0px 3px 6px 1px var(--box-shadow-button);
    opacity: 0.9;
  }
  hr {
    height: 1px;
    background-color: var(--el-bg-color-input) !important;
    margin-bottom: 15px;
    margin-top: 0;
    opacity: 0.3;
  }
  // 滚动条样式修改
  .tree {
    overflow: auto;
    height: 100%; // calc(100% - 62px)
    .custom-tree-node {
      img {
        width: 16px;
        height: 16px;
        vertical-align: text-bottom;
        margin-right: 5px;
      }
    }
  }
  :deep(.el-tree-node.is-expanded>.el-tree-node__children) {
    // display: inline-block;
    min-width: 100%;
  }
  .tree {
    border-radius: 0px 0px 0px 0px;
    :deep(.el-tree-node__content) {
    &:hover {
      .nodeMenu{
        display: inline-block;
      }
    }
  }
  }
  .nodeMenu{
    display: none;
    position: absolute;
    right: 14px;
    transform : rotate(0.25turn);
    opacity: 0.5;
  }
  .model-tree-node {
    img {
      // vertical-align: baseline;
      margin-bottom: -2px;
    }
  }
}
</style>