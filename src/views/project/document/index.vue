<template>
  <Layout :title="'目录'">
    <template v-slot:aside>
      <Select @onQuery="onQueryChanged" class="select">
        <template v-slot:content>
          <LazyTree class="tree" :query="query" @loadNode="getTreeData" @nodeClick="nodeClickHandle" ref="docTree" v-if="treeData.length > 0">
            <template v-slot:nodeIcon="slotProps">
              <img :src="getImgUrl(slotProps.data.type)" alt="">
            </template>
          </LazyTree>
        </template>
      </Select>
    </template>
    <template v-slot:main>
      <el-card>
        <div class="top">
          <div class="btnList">
            <el-button type="primary" class="add" :disabled="folderDisabled" @click="add('doc_category')">新建文件夹</el-button>
            <el-button type="primary" class="add" :disabled="fileDisabled" @click="add('')">新建文件</el-button>
            <el-button type="primary" @click="zipDownload">下载</el-button>
            <el-button type="primary" @click="deleteHandle()">删除</el-button>
            <el-button type="primary" @click="move(true)">移动到</el-button>
            <el-button type="primary" @click="move(false)">复制到</el-button>
          </div>
          <Search @onQuery="onQueryToTable"/>
        </div>
        <!-- 面包屑 -->
        <BreadcrumbFull 
          :dataList="showBreadCrumbList"
          :currentLevel="currentLevel"
          @refresh="refreshHandle"
          @upper="upperHandle"
          @lower="lowerHandle"
          @breadcrumbClick="breadcrumbClick"
        />
        <!-- table -->
        <Table
          :operateList="operateList"
          v-model:tableData="filterTableData"
          class="docTable"
          ref="tableRef"
          :showIcon = "IconShow"
          @save="saveHandle"
          @click="tableClickHandle"
          @close="tableClose"
        />
      </el-card>
    </template>
  </Layout>
  <!-- 右侧附件列表 -->
  <Drawer
    v-model:display="appendixVisible"
    :inner="true"
    :mask="false"
    position="right"
    class="append_drawer"
  >
    <docAppendix
      v-if="appendixVisible"
      :cateId="categoryId"
      @uploadAttachments="handleData"
      :dataList="attachList"
      @getdataList = getattachList
      :docId = docId
      @closePannel="closePannel"/>
  </Drawer>
  <!-- 移动、复制弹框 -->
  <EditTreeDialog
    :title="dialogTitle"
    v-model:show="dialogVisible"
    v-if="dialogVisible"
    :treeData="treeData"
    :ico="icon"
    ref="editTreeRef"
    @save="saveMove"
    @getTreeData="getTreeData"
    @saveNode="saveHandle"
    @refresh="refresh"
  />

  <uploadDialog
    v-if="isShow"
    :title="title"
    :cateId="categoryId"
    :docId = "docId"
    :projectId = "projectId"
    @getDataList = "getattachList"
    v-model:dialogVisible="isShow"/>
  <!-- @nodeClickHandle="nodeClickHandle" -->

</template>
<script lang="ts">
export default {
  name: 'Document'
}
</script>
<script setup lang="ts">
import { computed, getCurrentInstance, onMounted, reactive,ref, toRefs, watch } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import Table from './component/tableList.vue';
import docAppendix from './component/docAppendix.vue';
import useStore from '@/store';
import { Project, ProjectDocCategory, ProjectDocInfo } from '@/types';
import { sessionStorage } from '@/utils/storage';
import { api } from '@/api/api';
import { remove } from '@/api/system/file';
const { proxy }:any = getCurrentInstance();
const { app, user } = useStore();
let IconShow = ref<boolean>(true)
const state = reactive({
  operateList: [
    {
      class: 'icon-wenbenshuru',
      label: '编辑',
      click(scope: any) {
        edit(scope);
      },
      filter:(scope:any)=>{
        return scope.row.id;
      }

    },
    {
      class: 'icon-shanchu1',
      label: '删除',
      click(scope: any) {
        // deleteFolder(scope.row.id)
        deleteHandle(scope)
      },
       filter:(scope:any)=>{
        return scope.row.id;
      }
    },
  ],
  project: {} as Project,

})
const {
  operateList,
} = toRefs(state)
let title =ref<string>('上传附件')

let isShow = ref<boolean>(false)

  // 表格查询
  let tableQuery = ref<string>('');
  const filterTableData = computed(() => {
    if(tableQuery.value === '') {
      return dataList.value
    } else {
      return dataList.value.filter((item) => item.name.indexOf(tableQuery.value) !== -1)
    }
  })
  
  let queryTreeForm = ref<api.TreeCondition>({});
  let appendixVisible = ref<boolean>(false);
  let folderDisabled = ref<boolean>(false);
  // let fileDisabled = ref<boolean>(true);
  let currentNode = ref<any>({});
  let categoryId = ref<number>(0)
  let docId = ref<number>(0)
  let projectId = ref<number>(0)
  // 获取附件列表
  let attachList = ref<api.DocAttach[]>([])
  onMounted(() => {
    state.project = sessionStorage.get('project');
    queryTreeForm.value.projectId = state.project.id;
    getRootTreeData();
  })

  const handleData = (data:boolean) => {
    isShow.value = data
  }
  // 获取文档目录结构树（异步）
  let treeData = ref<any[]>([]);
  let resolveObj= ref<any>(null);
    let fileDisabled = computed(() => {
    return treeData.value.length === 0
  });
  async function getTreeData(node: any, resolve: any, isFilter?: boolean) {
    queryTreeForm.value = {
      projectId: state.project.id,
      id: node.level !== 0 ? node.data.id : undefined,
      type: ''
    }
    const api = await proxy.$api();
    const res = await api.api.docRest.treeData.request(queryTreeForm.value);
    resolveObj.value = resolve;
    if(res && res.success) {
      const currSelectionIds = currSelectionRows.value.map((item: any) => item.id)
      if(node.level === 0) {
        res.result.forEach((item: any) => {
          item.treeId = item.entity.treeId,
          item.isEdit = false
        })
        treeData.value = res.result;
        // if(res.result.length > 0) fileDisabled.value = false;
        if(isFilter && dialogTitle.value === '移动到') {
          return resolve(treeData.value.filter(item => currSelectionIds.indexOf(item.id) === -1))
        } else {
          return resolve(treeData.value)
        }
      } else {
        // 获取文档
        const list = [...res.result];
        list.forEach((item) => {
          item.treeId = item.entity.treeId;
          item.isEdit = false;
        })
        if(isFilter && dialogTitle.value === '移动到') {
          return resolve(list.filter(item => currSelectionIds.indexOf(item.id) === -1))
        } else {
          return resolve(list)
        }
      }
    }
  }

  // 获取目录下的文档列表
  async function getDocInfoList(id: number) {
    const api = await proxy.$api();
    const res = await api.api.docRest.getDocInfoList.request({id: id});
    if(res && res.success) {
      return res.result
    }
  }

  // 点击表格行中名称
  async function tableClickHandle(val: any) {
    // console.log("当前行数据: ", val);
    if(val.type && val.type === 'doc_category') {
      // 目录 - 加载目录下的内容
      const docTree = proxy.$refs.docTree.getTreeRef();
      let node = null as any;
      node = docTree.getNode(val.treeId);
      // 判断该节点的子节点是否加载过了
      if(!node.loaded) {
        node.expand();
      }
      setTimeout(() => {
        node = docTree.getNode(val.treeId);
        currentNode.value = node;
        nodeClickHandle(node.data, true, node);
        breadcrumbList.value.push(node.data);
      }, 500)
    } else {
      categoryId.value = val.categoryId
      docId.value = val.id
      projectId.value = val.projectId
      // 文档 - 打开附件列表
      getattachList();
      appendixVisible.value = true;
    }
  }

  let newCategoryOrDoc = ref<any>({});
  let categoryList = ref<any[]>([])
  let docsList = ref<any[]>([])
  let dataList = computed(() => {
    if(JSON.stringify(newCategoryOrDoc.value) === '{}') {
      return [...categoryList.value, ...docsList.value]
    } else {
      return [...categoryList.value, ...docsList.value, {...newCategoryOrDoc.value}]
    }
  })
  

  // 点击树节点
  let breadcrumbList = ref<any[]>([]);
  let currentLevel = ref<number>(0);
  async function nodeClickHandle(data: any, isTreeClick?: boolean, node?: any) {
    // console.log(node,'node')
    if(!node.expanded) {
      node.expand();
      setTimeout(() => {
        const Node = proxy.$refs.docTree.getTreeRef().getNode(node.data.treeId);
        createData(Node);
      }, 500)
    } else {
      createData(node);
    }
  }

  function createData(node: any) {
    currentNode.value = node;
    // 组织表格中要展示的数据
    updateCategoryList(node);
    // 查询当前目录下的文档
    getDocInfo(node.data.id)
    // 组织面包屑数据
    breadcrumbList.value = [{node: node, ...node.data}];
    currentLevel.value = node.level;
    createBreadcrumbData(node);
  }

  const showBreadCrumbList = computed(() => {
    return breadcrumbList.value.slice(0, currentLevel.value)
  })

  // 面包屑刷新
  function refreshHandle() {
    newCategoryOrDoc.value = {};
    if(currentLevel.value === 0) {
      refreshRootTree(true)
    } else if(currentNode.value){
      updateCategoryList(currentNode.value);
      getDocInfo(currentNode.value.data.id);
    }
  }

  // 上一级
  function upperHandle() {
    if(currentLevel.value === 1) {
      docsList.value = [];
      currentLevel.value = 0;
      categoryList.value = treeData.value.map((item: any) => {
        return {
          ...item,
          ...item.entity
        }
      })
      currentNode.value = {level: 0}
    } else if(currentLevel.value !== 0){
      currentLevel.value -= 1;
      currentNode.value = currentNode.value.parent;
      refreshHandle();
    }
  }

  // 下一级
  function lowerHandle() {
    if(currentLevel.value !== breadcrumbList.value.length) {
      currentLevel.value += 1;
      currentNode.value = breadcrumbList.value[currentLevel.value - 1].node;
      refreshHandle();
    }
  }

  // 面包屑点击
  function breadcrumbClick(val: any) {
    currentLevel.value = val.entity.treeLevel;
    currentNode.value = val.node;
    refreshHandle();
  }

  // 查询当前目录下的文档
  async function getDocInfo(id: number) {
    const docList = await getDocInfoList(id);
    docsList.value = [...docList];
  }
                                                                                                                             
  // 更新树的某一个节点
  function updateCategoryList(node: any) {
    if(node.childNodes && node.childNodes.length > 0) {
      categoryList.value = node.childNodes.map((item: any) => {
        return {
          ...item.data,
          ...item.data.entity,
          node: item
        }
      })
    } else {
      categoryList.value = [];
    }
  }

  // 新建文件夹、文件未保存情况下取消
  function tableClose() {
    newCategoryOrDoc.value = {}
  }

  // 组织面包屑数据
  function createBreadcrumbData(node: any) {
    if(node.parent && node.parent.level !== 0) {
      breadcrumbList.value.unshift({
        node: node.parent,
        ...node.parent.data
      });
      createBreadcrumbData(node.parent);
    }
  }

  // 查询 - tree
  let query = ref<string>('');
  function onQueryChanged(val: string) {
    query.value = val;
  }

  // 查询 - table
  function onQueryToTable(query: string) {
    tableQuery.value = query;
  }

  /**
   * 新建
   * @param type 新建的类型是文档还是目录，folder为目录，file为文档
   */
  function add(type: string) {
    let obj = {
      name: '',
      createUserName: user.user.name,
      updateUserName: '',
      updateDate: '',
      projectId: state.project.id,
      type: type,
      isEdit: true
    } as any
    const key = type === 'doc_category' ? 'parentId' : 'categoryId';
    obj[key] = breadcrumbList.value.length > 0 && currentLevel.value !== 0 ? breadcrumbList.value[currentLevel.value - 1].id : null;
    newCategoryOrDoc.value = obj;
    // dataList.value.push({...obj});
  }

  function getImgUrl(type: string) {
    const url = type === 'doc_category' ? 'rootnode' : 'file';
    return new URL(`/src/assets/img/${url}.png` , import.meta.url).href;
  }

  // 保存
  function saveHandle(val: any, isRefresh?: boolean, node?: any) {
    delete val.isEdit
    if(val.type === 'doc_category') {
      if(!val.id) {
        delete val.type
        delete val.treeId
      }
      saveFolder(val, isRefresh, node);
    } else {
      if(!val.id) {
        delete val.type
        delete val.treeId
      }
      saveDocInfo(val);
    }
  }

  // 添加目录
  async function saveFolder(formData: ProjectDocCategory, isRefresh?: boolean, node?: any) {
    let rows = [] as any[]
    rows = tableRef.value.getTableRef().getSelectionRows();
    const formD = {...formData} as any;
    delete formD.node
    delete formD.entity
    const api = await proxy.$api();
    const res = await api.api.docRest.save.request(formD);
    if(res && res.success) {
      ElMessage.success(res.message);
      newCategoryOrDoc.value = {};
      // 更新目录和表格中数据
      if(treeData.value.length === 0) {
        getRootTreeData()
        return
      }
      if(currentLevel.value !== 0) refreshTree(currentNode.value);
      setTimeout(() => {
        if(currentLevel.value !== 0) {
          currentNode.value = proxy.$refs.docTree.getTreeRef().getNode(currentNode.value.data.treeId);
          refreshHandle();
        }
        if(currentLevel.value === 0) {
          refreshRootTree(true);
        } else if(node) {
          const currNode = proxy.$refs.docTree.getTreeRef().getNode(node.parent.data.treeId);
          if(currNode) {
            refreshTree(currNode)
          } else {
            refreshRootTree();
          }
        }
        if(isRefresh) {
          setTimeout(() => {
            dataList.value.forEach((row) => {
              if(rows.findIndex(item => item.id === row.id) !== -1) {
                tableRef.value.getTableRef().toggleRowSelection(row, true);
              }
            })
          }, 500)
        }
      }, 1000)
    }
  }

  // 添加文档
  async function saveDocInfo(formData: ProjectDocInfo) {
    const api = await proxy.$api();
    const res = await api.api.docRest.saveDocInfo.request(formData);
    if(res && res.success) {
      ElMessage.success(res.message);
      newCategoryOrDoc.value = {};
      // 更新文档
      getDocInfo(currentNode.value.data.id)
    }
  }

  // 编辑
  function edit(val: any) {
    val.row.isEdit = true;
  }

  // 下载压缩包
  async function zipDownload() {
    const {docCategoryIds, docInfoIds} = getSelectionRows();
    if(docCategoryIds.length > 0 || docInfoIds.length > 0) {
      const api = await proxy.$api();
      const res = await api.api.docRest.zipDownload.request({docCategoryIds, docInfoIds});
      if(res && res.success) {
        downLoad(res.result);
      }
    } else {
      ElMessage.warning('请先选择文件或文件夹');
    }
  }

  // 下载
  function downLoad(fileName: string) {
    window.open(app.fileUrl + 'doc/' + fileName)
  }

  // 获取表格当前选中的行
  const tableRef = ref();
  let currSelectionRows = ref<number[]>([]);
  function getSelectionRows() {
    let docCategoryIds = [] as number[];
    let docInfoIds = [] as number[];
    const list = tableRef.value.getTableRef().getSelectionRows();
    list.forEach((item: any) => {
      if(item.type === "doc_category") {
        docCategoryIds.push(item.id)
      } else {
        docInfoIds.push(item.id)
      }
    })
    return {docCategoryIds, docInfoIds}
  }

  //#region 删除功能
  // 删除
  async function deleteHandle(val?: any) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(() => {
        if(val){
          let categoryIds = [] as number[];
          let docIds = [] as number[];
          val.row.type === 'doc_category' ? categoryIds = [val.row.id] : docIds = [val.row.id]
          deleteAll(categoryIds, docIds);
          return
        }
        const {docCategoryIds, docInfoIds} = getSelectionRows();
        if(docCategoryIds.length > 0 || docInfoIds.length > 0) {
          deleteAll(docCategoryIds, docInfoIds);
        } else {
          ElMessage.warning('请先选择文件或文件夹');
        }
      })
  }

  // 所有的promise执行完之后更新树和表格
  function deleteAll(docCategoryIds: number[], docInfoIds: number[]) {
    let promiseList = [] as any[]
    docCategoryIds.forEach((id) => {
      promiseList.push(deleteFolder(id))
    })
    docInfoIds.forEach(async(id: number) => {
      promiseList.push(deleteDocInfo(id));
    })
    Promise.all(promiseList).then((response) => {
      currentLevel.value === 0 ? refreshRootTree(true) : refresh(currentNode.value);
    })
  }

  // 删除目录
  async function deleteFolder(id: number) {
    return new Promise((resolve) => {
      remove(id).then((res) => {
        ElMessage.success(res.message);
        resolve(res)
      })
    })
  }

  // 删除文档
  async function deleteDocInfo(id: number) {
    return new Promise((resolve) => {
      deleteDocInfo(id).then((res: any) => {
        ElMessage.success(res.message);
        resolve(res)
      })
    })
  }

  //#endregion

  /**
   * 移动到、复制到
   * @param move 是否移动，true标识操作为移动，false为拷贝
   */
  let dialogTitle = ref<string>('');
  let dialogVisible = ref<boolean>(false);
  let DocMoveForm = ref<api.DocMoveDto>({
    containSub: true
  });
  let icon = ref<string>('');
  function move(move: boolean) {
    dialogTitle.value = move ? '移动到' : '复制到';
    DocMoveForm.value.move = move;
    currSelectionRows.value = tableRef.value.getTableRef().getSelectionRows();
    // 复制不可以复制文档
    if(!move) {
      icon.value = 'icon-fuzhi';
      DocMoveForm.value.containSub = true
      // 当选中只有文件时，提示“文件无法被复制”；当选中文件和文件夹时，提示“文件无法被复制，文件夹可复制”
      const typeList = currSelectionRows.value.map((item: any) => item.type);
      if(typeList.every(type => type === undefined)) {
        ElMessage.error("文件无法被复制");
      } else if(typeList.every(type => type === 'doc_category')) {
        dialogVisible.value = true;
      } else {
        ElMessage.error("文件无法被复制，文件夹可复制");
      }
    } else {
      icon.value = 'icon-yidong';
      dialogVisible.value = true;
    }
  }

  // 复制、移动保存
  async function saveMove(val: any) {
    // console.log("选择的数据：", val)
    const {docCategoryIds, docInfoIds} = getSelectionRows();
    DocMoveForm.value.sourceIds = docCategoryIds;
    DocMoveForm.value.docInfoIds = docInfoIds;
    // null表示移动到根目录
    DocMoveForm.value.targetId = val ? val.data.id : null;
    const api = await proxy.$api();
    const res = await api.api.docRest.move.request(DocMoveForm.value);
    if(res && res.success) {
      ElMessage.success(res.message);
      DocMoveForm.value = {};
      dialogVisible.value = false;
      const docTree = proxy.$refs.docTree.getTreeRef()
      // 更新目录和表格中数据
      let time = 1000
      if(currentLevel.value === 0) {
        time = 1000;
        refreshRootTree(true);
      } else {
        time = 1000;
        refreshTree(currentNode.value);
      }
      setTimeout(() => {
        // if(currentLevel.value !== 0 && val && val.data.id === currentNode.value.data.id) {
          currentNode.value = docTree.getNode(currentNode.value.data.treeId);
          refreshHandle();
        // }
        // 更新移动到或复制到的目标目录
        if(val) {
          const node = docTree.getNode(val.data.treeId);
          refreshTree(node);
        } else {
          refreshRootTree();
        }
      }, time)
    }
  }

  function refreshRootTree(isUpdate?: boolean) {
    if(treeData.value.length > 0) {
      const node = proxy.$refs.docTree.getTreeRef().getNode(treeData.value[0].treeId);
      refreshTree(node.parent);
      if(isUpdate) {
        setTimeout(() => {
          docsList.value = [];
          categoryList.value = treeData.value.map((item: any) => {
            return {
              ...item,
              ...item.entity
            }
          })
          currentNode.value = {level: 0}
        }, 500)
      }
    }
  }

  async function getRootTreeData() {
    queryTreeForm.value = {
      projectId: state.project.id,
      id: undefined,
      type: ''
    }
    const api = await proxy.$api();
    const res = await api.api.docRest.treeData.request(queryTreeForm.value);
    if(res && res.success) {
      treeData.value = res.result;
    }
  }

  function refresh(node: any) {
    refreshTree(node);
    setTimeout(() => {
      currentNode.value = proxy.$refs.docTree.getTreeRef().getNode(currentNode.value.data.treeId);
      refreshHandle();
    }, 1000)
  }

  // 更新左侧的目录树
  function refreshTree(node: any) {
    node.loaded = false;
    node.expand() // 主动调用展开节点方法，重新查询该节点下的所有子节点
  }

  // 获取附件列表
  async function getattachList() {
    const api = await proxy.$api();
    const res = await api.api.docRest.attachList.request({docId: docId.value});
    if(res && res.success) {
      attachList.value = res.result;
    }
  }

  // 关闭附件列表
  function closePannel() {
    appendixVisible.value = false;
    attachList.value = [];
  }
</script>
<style lang="scss" scoped>
// @use '@/styles/variables.module.scss' as *;
.tree {
  max-height: calc(100% - 70px);
  overflow-y: auto;
}
.top {
  display: flex;
  justify-content: space-between;
}

.bread {
  margin: 10px 0;
}

:deep(.el-table) {
  margin-top: 0;
  height: calc(100% - 110px);

  .el-table__body-wrapper {   /* /deep/深度监听 */
    height: calc(100% - 60px) !important; /*给到固定的高度(内容高度要超过此高度)*/
    overflow-x: hidden !important;  /*y轴溢出显示滚动条*/
    overflow-y: scroll !important;  /*y轴溢出显示滚动条*/
    position: static;
    flex: none;
    &::-webkit-scrollbar{/* 取消滚动条宽度 */
        width: 0;
    }
  }
}

.btnList {
  .add {
    width: 114px;
  }
}

.append_drawer {
  height: calc(100vh - 100px) !important;
  bottom: 0;
  top: auto;
  background: var(--el-bg-color-list);
  box-shadow: -3px 3px 6px 0px var(--box-shadow-primary);
  z-index: 10;
}
</style>
