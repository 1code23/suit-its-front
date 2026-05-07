<template>
  <!-- 待复位设备 -->
  <div class="detail-dialog-wrapper">
    <el-dialog
      v-model="dialogVisible"
      :show-close="false"
      :before-close="handleClose"
    >
      <template #header="{ close, titleId, titleClass }">
        <div class="my-header">
          <div class="titleBox">待复位设备</div>
          <div style="width: 30px">
            <el-icon class="el-icon--left" @click="close"
              ><Close color="#fff"
            /></el-icon>
          </div>
        </div>
      </template>
      <div class="contentBox disfr">
        <div class="leftBox">
          <div class="disfr jsb topBox">
            <span>测控设备类型</span>
            <span class="resetTitleBtn" @click="allReset(true)">全部一件复位{{resetSum}}台</span>
          </div>
          <div  class="dataList">
             <TreeSearch
          ref="treeSearchRef"
          placeholder="请输入"
          btn-text="添加"
          :props-config="{selectLabel: 'name', selectValue: 'id', label: 'name', styleGroup: 2}"
          v-model:model-value="queryParams.params.name"
          :data-list="treeData"
          :menu-list="menuList1"
          @search="getDeviceTypeList"
          @nodeClick="nodeClickHandle1"
          @clickBtn="addDeviceType"
          @clickMenu="getMenuList"
        />
          </div>
          <div class="dataList" v-if="false">
            <el-table
              v-if="isShowTable"
              :data="elTableData"
              row-key="id"
              border
              stripe
              lazy
              size="mini"
              ref="treeTable"
              :tree-props="{ children: 'children', hasChildren: 'parent' }"
              :load="treeData1"
              @expand-change="expandChange"
            >
             <el-table-column prop="name" label="菜单名称" min-width="150px">
            <template #default="scope">
              <!-- tempData 表示是否是临时数据，用于判断是否显示分割线 -->
              <div :class="[(scope.row.treeLevel > 3||scope.row.treeLevel ==1) ? 'is-parent-line' : '']"></div>
              <div :class="[scope.row.treeLevel==4 ? 'is-child-line' : '']"></div>
              <!-- <div v-for="(item, index) in scope.row.peerClass || []" :key="index" :class="[item]"> -->
              <!-- <div :class="[scope.row.treeLevel > 3 ? 'is-parent-line' : '']"></div>
              <div :class="[!scope.row.leaf ? 'is-child-line' : '']"></div> -->
              <!-- <div v-for="(item, index) in scope.row.peerClass || []" :key="index" :class="[item]"></div> -->
              <span :class="[scope.row.tempData ? 'tempDataClass' : '']" @click="lookDetail(scope.row)">{{ scope.row.name }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="id" label="id" min-width="50px">
          </el-table-column>
            </el-table>
          </div>
        </div>
        <div class="rightBox">
          <div class="descBox">
            <div>复位说明：</div>
            <div>1.如测控设备未设置常规管控策略，复位时将该设备<span class="red">恢复至复位状态</span>。</div>
            <div>2.如其已设置常规管控策略，复位时将该设备<span  class="red">恢复至常规管控策略</span>。</div>
          </div>
          <div class="disfr ac jsb" style="margin-bottom: 13px">
            <div>{{showTitle}}</div>
            <el-button type="primary" style="margin-left:5px" @click="allReset(false)">一键复位</el-button>
          </div>
          <div class="dialog-content">
       <table-list
        height='300px'
        :columns="columns"
        :data="tableData"
        :loading="loading"
        :tooltip-effect="'light'"
        stripe/>
      <Pagination
        :total="total"
        :limit="queryParams.pageSize"
        :page="queryParams.currPage"
        :pageSizes="pageSizes"
        @pagination="currentChange">
      </Pagination>
      </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>
<script lang="ts" setup>
import { Search } from '@element-plus/icons-vue';
import { ElMessage,ElMessageBox } from 'element-plus';
import { watch, ref, reactive,getCurrentInstance } from 'vue';
import {expandChange, tableRowClass, transformTozTreeFormat} from "@/utils";
import { api } from '@/api/api';
import { async } from 'fast-glob';
const { proxy }: any = getCurrentInstance();
import {Dialog, DictPageResult, FormConfig, FormRef,DeviceTypeResult,TreeTableRef,paginationObject} from "@/types";
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
import { TaskQueryParam } from '@/types';
import TreeSearch from './TreeSearch.vue'
import useStore from '@/store'
import { dictTypeChange} from '@/utils/filter.ts';
import { ElTooltip, ElTag } from 'element-plus';
const { app } = useStore();
const props = defineProps({
  dialogVisible: {
    type: Boolean,
    required: true,
    default: false
  },
  presetStructuralDiagramStructureIdList: {
    type: Object,
    required: true,
    default: () => ({}) // 提供默认值
  },
  selectMenuInfo: {
    type: Object,
    required: true,
    default: () => ({ id: null }) // 提供默认值
  }
});
const emit = defineEmits(['update:dialogVisible']);
const dialogVisible = ref<boolean>(false);
const deviceTypeId =ref(null)
watch(props, (value: any) => {
  dialogVisible.value = value.dialogVisible;
  if (value.dialogVisible) {
    // searchData();
    // getChildCategoryData({id:430,type:'sys_category',entity:{name:'其它分类管理',code:'430'}})
    // getChildCategoryData({id:466,type:'sys_category'})
    getDeviceTypeList()
  }
});

const state = reactive({
  date: [],
  device: '',
  user: '',
  loading: false,
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {

    },
  } as TaskQueryParam,
  total: 0,
  pageSizes: [10, 15, 50, 100],
  tableData: [] as any,
  columns: [
{
      label: '设备名称',
      prop: 'deviceName',
      width: 150,
    },

    {
      label: '编码',
      prop: 'deviceCode',
      render(scope: any) {
        return h(ElTooltip, {
          content: scope.row.deviceCode,
          placement: 'top',
          effect: 'light',
        }, {
          default: () => h('svg', {
              t: "1732088238092",
              class: "icon",
              viewBox: "0 0 1024 1024",
              version: "1.1",
              xmlns: "http://www.w3.org/2000/svg",
              pId: "4406",
              width: "20",
              height: "20"
            },
            [
              h('path', {
                d: "M597.333333 597.333333h85.333334v-85.333333h85.333333v128h-85.333333v42.666667h-85.333334v-42.666667h-85.333333v-128h85.333333v85.333333z m-384-85.333333h256v256H213.333333v-256z m85.333334 85.333333v85.333334h85.333333v-85.333334H298.666667zM213.333333 213.333333h256v256H213.333333V213.333333z m85.333334 85.333334v85.333333h85.333333V298.666667H298.666667z m213.333333-85.333334h256v256h-256V213.333333z m85.333333 85.333334v85.333333h85.333334V298.666667h-85.333334z m85.333334 384h85.333333v85.333333h-85.333333v-85.333333z m-170.666667 0h85.333333v85.333333h-85.333333v-85.333333z",
                fill: "#8a969c",
                pId: "4407"
              })
            ]
          )
        })
      }
    },
   {
      label: '测控参数',
      prop: 'name'
    },
    {
      label: '里程号',
      prop: 'startMileage',
      render(scope) {
       return scope.row.startMileage+'( '+dictTypeChange(app.dictMap['space_direction'],scope.row.direction)+' )'
      }
    },
    {
        label: '操作',
        render(scope) {
        return h('div', {}, [
            h('span', { onClick: () => handleReset(scope.row), class: 'already'}, '复位')
        ]);
      }
    }
  ] as TableColumnCtx,
});
const {
  total,
  pageSizes,
  tableData,
  columns,
  loading,
  queryParams
} = toRefs(state)

const searchData = async (isOnload: boolean = false) => {
  // console.log(state);
  // state.loading = true;
  // const api = await proxy.$api();
  // const res = await api.api.opAlertRest.list.request(state.queryParams);
  // if(res && res.success) {
  //   state.tableData = res.result.list;
  //   state.total = res.result.total;
  //   state.loading = false
  // } else {
  //   state.loading = false
  //   if(res) ElMessage.error(res.message);
  // }
  // state.tableData=[
  //   {startDate:'2022-01-01 10:00:00',user:'张垚垚',device:'小类名称',num:10,noNum:2,parameter
  // :'测控参数',resulet:'成功'},
  //   {startDate:'2022-01-01 10:00:00',user:'王垚',device:'小类名称',num:10,noNum:2,parameter
  // :'测控参数1',resulet:'成功'},
  //   {startDate:'2022-01-01 10:00:00',user:'王垚',device:'小类名称',num:10,noNum:2,parameter
  // :'测控参数1',resulet:'成功'},
  //   ];
  // state.total=3;
    if(!props.presetStructuralDiagramStructureIdList.structureIdList||props.presetStructuralDiagramStructureIdList.structureIdList.length===0){
      return 
    }
     let obj={
      currPage:state.queryParams.currPage,pageSize:state.queryParams.pageSize,
      params:{
        projectId:app.projectId,
        deviceTypeId:deviceTypeId.value,
        // structureIds:props.selectMenuInfo?.presetStructureList?.[0]?.structureIdList ?? []
        structureIds:props.presetStructuralDiagramStructureIdList.structureIdList||[]
      }
    }
    if(!deviceTypeId.value){
    ElMessage.warning('请选择测控设备类型')
    return
    }
    const api = await proxy.$api();
    const res = await api.api.opControlRealTimeDevice.resetList.request(obj)
    if (res && res.success) {
     state.tableData=res.result.list||[] 
     state.total=res.result.total||0;
     if(!isOnload){
      getDeviceTypeList()
     }
    }
};
// 复位按钮
function handleReset(row) {
  ElMessageBox.confirm('确定要将该设备进行复位吗？', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    customClass: 'warning',
  })
    .then(async () => {
      let obj={
        projectId:app.projectId,
        businessType:'preset_structure',
        sourceType:'op_real_control',
        // businessId: props.selectMenuInfo?.presetStructureList?.[0]?.id ?? null,
        businessId: props.presetStructuralDiagramStructureIdList?.ids ?? null,
        deviceIds:row.deviceId?[row.deviceId]:[],
        measurePointId:row.measurePointId?row.measurePointId:null
      }
        const api = await proxy.$api();
        const res = await api.api.opControlRealTimeDevice.batchControlReset.request(obj);
        if(res && res.success) {
          ElMessage.success(res.message)
          searchData();
        } else {
          ElMessage.error(res.message)
        }
    })
    .catch(() => {})
}
function allReset(isAll) {
  if(!deviceTypeId.value&&!isAll){
    ElMessage.warning('请选择测控设备类型')
    return
  }
  let deviceName=isAll?props.selectMenuInfo.name:showTitle.value
   ElMessageBox.confirm(isAll?`确定将“${deviceName}”下的所有设备全部一键复位吗？`:`确定要将“${deviceName}”下的所有设备进行复位吗？`, '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    customClass: 'warning',
  })
    .then(async () => {
      let obj={
        projectId:app.projectId,
        // businessId: props.selectMenuInfo?.presetStructureList?.[0]?.id ?? null,
        businessId: props.presetStructuralDiagramStructureIdList?.ids ?? null,
        businessType:'preset_structure',
        deviceTypeId:isAll? null : deviceTypeId.value,
        // structureIds:props.selectMenuInfo?.presetStructureList?.[0]?.structureIdList ?? []
        structureIds:props.presetStructuralDiagramStructureIdList.structureIdList||[]
      }
        const api = await proxy.$api();
        const res = await api.api.opControlRealTimeDevice.batchResetList.request(obj);
        if(res && res.success) {
          ElMessage.success(res.message)
          searchData();
        } else {
          ElMessage.error(res.message)
        }
    })
    .catch(() => {})
}
const handleClose = () => {
  elTableData.value = []
  state.tableData=[]
  state.total=0;
  state.queryParams.currPage=1;
  state.queryParams.pageSize=10;
  deviceTypeId.value=null;
  showTitle.value='';
  dialogVisible.value = false;
  emit('update:dialogVisible', false);
};
// 左侧表格数据
// Emits
// 响应式变量定义
let recordCategoryData = [] as Array<any>
const tableRef = ref<any>(null);
let isLoading = false
let isShowTable = ref<boolean>(true)
const clickIds = ref<Set<any>>(new Set())
const searchValue = ref<string>('');
// const rootCategoryCode = 'root'
// const rootCategoryId = undefined
const rootCategoryCode = 'page_category'
const rootCategoryId = 430
let isVisible = ref<boolean>(true)
let pageDesc = ref<string>('这是其它分类管理页面')
let queryTree = ref<string>('');
let categoryData = ref<any[]>([]);
let elTableData = ref<DictPageResult>([]);
let orginalData = ref<DictPageResult>([]);
const allData=ref([])

async function getChildCategoryData(data: any) {
  isShowTable.value = false
  // currentCategory.value = data
  const {type, id, entity} = data
  const code  = entity.code
  await getTreeData(type, id, code, entity)
  isShowTable.value = true
}
// 查询分类子树
async function treeData1(row: any, treeNode: any, resolve: any) {
  if(row.presetStructureList.length>0){ //查询预设结构图
    let arr=JSON.parse(JSON.stringify(row.presetStructureList))
    arr.forEach((item:any) => {
      item.isPresetStrure=true;
    })
    resolve(arr)
    // resolve(row.presetStructureList)
    return
  }else{//获取子菜单
    const parentCode = row.code;
    // let list = [] as any[];
    // list = await getTreeData("sys_category", row.id, parentCode, row);
    let list=[
      {code: "LMFL11",id: 434,leaf: true,name: "栏目分1",parentId: 431,presetStructureList: [],treeLevel: 1},
      {code: "LMFL12",id: 432,leaf: true,name: "栏目1",parentId: 431,presetStructureList: [],treeLevel: 1},
      {code: "LMFL31",id: 433,leaf: true,name: "栏1",parentId: 431,presetStructureList: [],treeLevel: 1}]
    resolve(list)
  }
  // if(row.isPreset){ //查询预设结构图
  //  let list=await getChildPresetData(row)
  //   resolve(list)
  //   return
  // }
  // const parentCode = row.treeLevel >= 2 ? row.code : '';
  // let list = [] as any[];
  // list = await getTreeData("sys_category", row.id, parentCode, row);
  // resolve(list)
}
// 查询所有系统分类类型
async function getTreeData(type: string, id?: number, partialParentCode?: string, parentData?: any) {
  // if(parentData.parentId === rootCategoryId) {
  //   clearAddDom()
  //   elTableData.value = []
  // }
  let queryForm = {type} as api.TreeCondition;
  // id ? queryForm.id = id : 0
  id ? queryForm.id = parentId : 0
  const api = await proxy.$api();
  // const res = await api.api.sysCategoryRest.treeData.request(queryForm);
  const res = await api.api.presetStructureRest.getListByCategoryId.request(queryForm);
  // saveLoading.value = false;
  if(res && res.success) {
    let list = [] as any[];
    let data = [...elTableData.value]
    res.result.forEach((item: any) => {
      const {parent, type} = item;
      let peerClass = [] as Array<any>
      if (parentData.peerClass) {
        peerClass = peerClass.concat(parentData.peerClass)
      }
      if (res.result.length > 1 && parentData.treeLevel - 1) {
        peerClass.push(`is-peer-line-${parentData.treeLevel - 1}`)
      }
      const obj = {...item.entity, peerClass, parent, type, parentCode:partialParentCode, parentData,presetStructureList:item.presetStructureList,treeLevel:item.treeLevel,name:item.name,id:item.id,leaf:item.leaf}
      list.push(obj)
      const index = data.findIndex((row: any) => row.id === obj.id);
      index !== -1 ? data[index] = item : data.push(obj)
    })
    // if(parentData.parentId === rootCategoryId) {
    //   elTableData.value = list
    //   if (!elTableData.value.length && !menuList.value.find(item => item.name === '删除')) {
    //     menuList.value.push({ name: '删除', color: '#ff0000', click: row => deleteCategory(row), code: 'dbs_category_delete', param: data })
    //     if (leftSearchListRef.value && menuData) {
    //       leftSearchListRef.value.changeMenuState(menuData.event, menuData.data, menuData.isShow, menuList.value)
    //     }
    //   }
    // }
    list.forEach((item: any) => {
      item.parent=true;
      item.peerClass =  ['is-peer-line-1'];
      item.isPreset=(item.treeLevel==3||item.treeLevel==4)?false:true;
    })
    if(list.length === 0){
      list.push({treeLevel:1,tempData:true, name: '暂无数据', id: 0, leaf: true, parent: false, parentCode: '', parentData: {id: 0, name: ''}, type: 'preset_category', peerClass: ['is-peer-line-1']})
    }
    orginalData.value = [...data]
    elTableData.value = orginalData.value
    return list
  } else {
    return []
  }

}
const clearAddDom = () => {
  if (tableRef.value) {
    clickIds.value.clear()
    const domList = tableRef.value.querySelectorAll('.children-content')
    for (const item of domList) {
      item.remove()
    }
  }
}
// 左侧子分类点击查看详情
const showTitle = ref<string>('');
const lookDetail = (row: any) => {
  let parent=elTableData.value.find(item=>item.id==row.parentId)
  showTitle.value=parent.name+' > '+row.name;
  searchData();

}
// 左侧列表start
let treeData = ref<any[]>([]);
let menuList1 = ref<any[]>([]);
const treeSearchRef=ref(null)
const resetSum=ref(0)
  async function getDeviceTypeList() {
    treeSearchRef.value?.clearAddDom()
    treeData.value = [];
    if(!props.presetStructuralDiagramStructureIdList.structureIdList||props.presetStructuralDiagramStructureIdList.structureIdList.length===0){
      return 
    }
    // state.orginalData = [];
    const api = await proxy.$api();
    // const res1 = await api.api.opControlRealTimeDevice.resetCount.request({projectId:app.projectId,structureIds:props.selectMenuInfo?.presetStructureList?.[0]?.structureIdList ?? []})
    const res1 = await api.api.opControlRealTimeDevice.resetCount.request({projectId:app.projectId,structureIds:props.presetStructuralDiagramStructureIdList.structureIdList||[]})
    if(res1 && res1.success) {
      allData.value=res1.result||[]
      treeData.value = convertToTree(res1.result)
      resetSum.value = sumParentCount(res1.result)
    } else {
      ElMessage.error(res1.message);
    }
    // 测试数据start
    // const res = await api.api.deviceTypeRest.list.request({ currPage: 1,
    // pageSize: 1000,
    // params: {
    //   name: '',
    //   code: ''
    // }});
    // // const res = await api.api.deviceTypeRest.listChildrenAndParent.request({});
    // if(res && res.success) {
    //   resetExpendStatus(res.result.list)
    //   treeData.value = transformTozTreeFormat(treeData.value)
    //  console.log(treeData.value,111111);
    //   // state.queryParams.params.name && searchFun();
    //   // state.total = res.result.total;
    //   // state.loading = false;
    // } else {
    //   ElMessage.error(res.message);
    // }
    // 测试数据end
  }
  //将普通的数组转换为父子结构
/**
 * 将平铺的设备类型数据转换为父子层级结构（按父节点分组）
 * @param {Array} arr - 设备类型数据数组
 * @returns {Array} 转换后的树形结构
 */
  function convertToTree(arr) {
    if (!arr || !Array.isArray(arr) || arr.length === 0) {
      return [];
    }
    // 用于快速查找父节点的映射表
    const parentMap = new Map();
    // 结果树的根节点数组
    const tree = [];
    // 第一遍遍历：收集所有父节点信息
    arr.forEach(item => {
      const { deviceTypeParentId, deviceTypeParentName } = item;
      // 跳过无效父节点
      if (!deviceTypeParentId || !deviceTypeParentName) return;
      // 如果父节点尚未在映射表中，添加它
      if (!parentMap.has(deviceTypeParentId)) {
        parentMap.set(deviceTypeParentId, {
          id: deviceTypeParentId,
          count: 0,
          name: deviceTypeParentName,
          treeLevel:1,
          children: []
        });
      }
    });
    // 第二遍遍历：构建子节点并添加到对应的父节点
    arr.forEach(item => {
      const { deviceTypeId, deviceTypeName, deviceTypeParentId, childCount } = item;
      // 跳过无效子节点
      if (!deviceTypeId || !deviceTypeName) return;
      // 创建子节点对象
      const childNode = {
        count: childCount,
        id:deviceTypeId,
        treeLevel:2,
        name: deviceTypeName
      };
      // 如果有父节点且父节点已在映射表中，添加为子节点
      if (deviceTypeParentId && parentMap.has(deviceTypeParentId)) {
        const parentNode = parentMap.get(deviceTypeParentId);
        parentNode.children.push(childNode);
        parentNode.count += 1; // 更新父节点的子节点计数
      }
    });
    // 将所有父节点添加到结果树
    tree.push(...parentMap.values());
    return tree;
  }
  // 得到所有待复位设备台数
  function sumParentCount(arr) {
    if (!Array.isArray(arr) || arr.length === 0) {
      return 0;
    }
    return arr.reduce((sum, item) => {
      // 确保 parentCount 是数字类型，默认为 0
      const count = typeof item.parentCount === 'number' 
        ? item.parentCount 
        : Number(item.parentCount) || 0;
      return sum + count;
    }, 0);
  }
  function resetExpendStatus(result: DeviceTypeResult[]) {
    const oldData = treeData.value.slice()
    if (oldData.length === 0) {
      treeData.value = result
      // state.orginalData = deepCloneArray(treeData.value)
      return
    }
    treeData.value = result.map((item: any, index) => {
      const find = oldData.find((innerItem: any) => innerItem.id === item.id)
      if (find) {
        return { ...find, ...item }
      } else {
        return item
      }
    })
    // state.orginalData = treeData.value.slice(0)
  }
  function nodeClickHandle(data: any, isTreeClick?: boolean, node?: any) {
  // currentCategory.value = data
  // getMeasureList()
}
  function addDeviceType(val?: any) {
  //  console.log(111111);
  }
  function getMenuList(val?: any) {
    // console.log(2222222,val);
  }
  // 节点点击
  async function nodeClickHandle1(val?: any) {
    deviceTypeId.value=val.id||null
    showTitle.value=(allData.value.find(item=>val.id==item.deviceTypeId))?.deviceTypeParentName+' > '+val.name||'';
    searchData(true)
  }
   // 分页
function currentChange(val: paginationObject) {
  state.queryParams.currPage = val.page;
  state.queryParams.pageSize = val.limit;
  searchData(true);
}
// 左侧列表end
</script>
<style lang="scss" scoped>
.detail-dialog-wrapper {
  :deep(.el-dialog) {
    width: 920px !important;
    // max-height: calc(max-content - 100px) !important;
    max-height: 800px;
    // top: 44px;
    background: #fff !important;
    .el-dialog__header {
      // padding: 13px 30px 13px 30px !important;
      padding: 0px !important;
      background: #fafafa;
      .el-dialog__headerbtn {
        top: 16px;
      }
    }
    .el-dialog__body {
      // padding: 0 30px 30px 30px !important;
      // padding: 0 30px 20px 30px !important;
      // max-height: max-content;
      // overflow-y: auto;
      padding: 0px !important;
    }
  }

  .searchBox {
    display: flex;
    align-items: center;
    // margin-bottom: 10px;
  }
}
::v-deep .el-table .already {
  color: var(--el-color-primary);
  cursor: pointer;
}
::v-deep .el-table .current-row .didNot {
  color: #f0f0f0;
}
::v-deep .el-table .current-row .red {
  color: red;
}
::v-deep .el-table .current-row .blue {
  color: #1890ff;
}
.my-header {
  display: flex;
  align-items: center;
  // justify-content: center;
  background-color: #1890ff;
  // margin-bottom: 15px;
  height: 40px;
  color: #fff;
  .titleBox {
    display: flex;
    align-items: center;
    justify-content: center;
    width: calc(100% - 30px);
  }
}
  .contentBox {
    width: 100%;
    height: 530px;
    // overflow-y: auto;
    display: flex;
  flex-direction: row;
  }
.leftBox {
  width: 260px;
  height: 100%;
  // background-color: red;
  border-right: 1px solid #d9d9d9;
  // overflow-y: auto;
  .resetTitleBtn {
    color: #1890ff;
    cursor: pointer;
  }
  .dataList{
    height: calc(100% - 40px);
    overflow-y: auto;
  }
}
.topBox {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 5px;
  border-bottom: 1px solid #ccc;
}
.rightBox {
  padding: 10px;
  flex: 1;
  .descBox{
    border: 1px solid #ccc;
    border-radius: 10px;
    padding: 5px 15px;
    background-color: #d7d7d7;
    margin-bottom: 13px;
  }
  .red{
    color: red;
  }
}
.scrollable {
  padding: 10px;
}
.disfr {
  display: flex;
}
.ac {
  align-items: center;
}
.jsb {
  justify-content: space-between;
}
:deep(.el-table) {
  // width: calc(100% - 24px);
  width: 100%;
  margin: auto;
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
  // 线条样式
  @for $i from 0 through 50 {
    .el-table__row--level-#{$i} {
      .is-parent-line {
        position: absolute;
        width: 1px;
        height: 50%;
        border: 1px dashed #7f7f7f;
        top: 0;
        // left: #{77 + 15.8 * ($i - 1)}px;
        left: #{16 + 15.8 * ($i - 1)}px;
        &::after {
          content: "";
          position: absolute;
          width: 16px;
          height: 1px;
          border: 1px dashed #7f7f7f;
          bottom: 0;
          transform: translateY(3px);
        }
      }
      .is-child-line {
        position: absolute;
        width: 1px;
        height: 50%;
        border: 1px dashed #7f7f7f;
        top: 50%;
        left: #{77 + 15.8 * $i}px;
      }
    }
    .is-peer-line-#{$i} {
      position: absolute;
      width: 1px;
      height: 50%;
      border: 1px dashed #7f7f7f;
      top: 0;
      left: #{77 + 15.8 * ($i - 1)}px;
    }
    @for $j from 0 to $i {
      .el-table__row--level-#{$i}:has(+ .el-table__row--level-#{$j}) {
        > td:nth-of-type(1) .cell > div[class^="is-peer-line-"] {
          height: 100%;
        }
        .is-peer-line-#{$i} {
          height: 50% !important;
        }
      }
    }
    .el-table__row--level-#{$i}:has(+ .el-table__row--level-#{$i}), .el-table__row--level-#{$i}:has(+ .el-table__row--level-#{$i + 1}) {
      > td:nth-of-type(1) .cell > div[class^="is-peer-line-"] {
        height: 100%;
      }
    }
  }
  .cell:has(.el-table__expand-icon) {
    .is-child-line {
      display: none;
    }
  }
  .cell:has(.el-table__expand-icon--expanded) {
    .is-child-line {
      display: block;
    }
  }
  .el-table__row {
    td:has(.cell > .el-table__expand-icon) {
      padding-top: 0;
      padding-bottom: 0;
    }
    .el-table__expand-icon {
      width: 20px !important;
      height: 50px !important;
      display: flex !important;
      transform: rotate(0) !important;
      .el-icon {
        content: url('@/assets/icons/add.svg');
        width: 20px !important;
        height: 20px !important;
        display: inline-block;
        align-self: center;
        position: absolute;
      }
    }
  }
}
:deep(.el-table__expand-icon--expanded) {
  .el-icon {
    content: url('@/assets/icons/minus.svg') !important;
    width: 20px !important;
    height: 20px !important;
    transform: rotate(0) !important;
    display: inline-block;
  }
}
:deep(.el-table--border .el-table__inner-wrapper tr td:first-child .cell){
padding:0 5px !important;
}
:deep(.el-table--border .el-table__inner-wrapper tr:first-child th:first-child .cell){
padding:0 5px !important;
}
</style>
