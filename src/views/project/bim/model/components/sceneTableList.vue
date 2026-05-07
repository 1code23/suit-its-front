<template>
  <div class="scene-Container">
    <!-- 查询 -->
    <search-bar v-model="queryParams.params" :list="searchConfig" @search="getScene" @reset="resetSearch" class="search-bar">
      <template #right>
        <div :class="bim.moveVisible?'lineFeed':''">
          <el-button type="primary" @click="sleectTransitionState">
           转换列表
          </el-button>
          <el-button type="primary" @click="openModelTree" :disabled="disabled">
            移动到
          </el-button>
          <el-button type="primary" class="add" @click="addScene">
            添加
          </el-button>
        </div>
      </template>
    </search-bar>
    <!-- 表格 -->
    <table-list ref="tableListRef" highlight-current-row :columns="columns" :data="data" :loading="loading" class="tableList" :tooltip-effect="'light'" stripe @selection-change="selectionChange"></table-list>
    <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="pageSizes" @pagination="currentChange"></Pagination>
    <!-- 添加 -->
    <el-dialog :title="dialog.title" v-model="dialog.visible" :close-on-click-modal="false" draggable>
      <template #header v-if="dialog.ico">
        <div class="my-header">
          <i class="icon iconfont" :class="dialog.ico"></i>
          <h4>{{ dialog.title }}</h4>
        </div>
      </template>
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
          <el-button type="primary" @click="saveScene" :loading="saveLoading">保 存</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 模型树打开弹框 -->
    <modelTreeDialog v-model:visible="dialogVisible" @save="saveTreeData"/>
    <!-- 坐标系设置 -->
    <el-dialog :title="coordinateDalog.title" v-model="coordinateDalog.visible" :close-on-click-modal="false" draggable>
      <template #header v-if="coordinateDalog.ico">
        <div class="my-header">
          <i class="icon iconfont" :class="coordinateDalog.ico"></i>
          <h4>{{ coordinateDalog.title }}</h4>
        </div>
      </template>
      <s-form
            :list="coordinateList"
            v-model="bimForm"
            :isEdit="state.coordinateIsEdit"
            :formRef="proFormRef"
            label-width="100px"
            label-position="top"
            requireAsteriskPosition="right"
          />
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="coordinateDalog.visible=false">取 消</el-button>
          <el-button type="primary" @click="saveSceneInfo" :loading="saveLoading">保 存</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 附件列表 -->
    <!-- <appendix v-model:visible="appendixVisible" :bimInfo="currBimInfo"></appendix> -->
    <!-- 场景级减面 -->
    <reduceFaceDialog v-if="reduceFaceVisible" v-model:dialogVisible="reduceFaceVisible" :sceneId = 'sceneId'/>
  </div>
</template>
<script lang="ts">
export default {
  name: 'SceneTableList'
}
</script>
<script setup lang="ts">
import { onMounted, reactive, ref, toRefs, getCurrentInstance, watch, onUnmounted, h, computed } from 'vue';
import { api } from '@/api/api';
import { BimInfoItem, BimModelItem, BimModelPageResult, BimInfoPageResult, bimQueryParam, FormConfig, FormRef, paginationObject, Project ,modelMoveForm ,Pro4ListQuery, BimSceneQueryParam} from '@/types';
import { getNameByCode, parseTime } from '@/utils';
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
import modelTreeDialog from './modelTreeDialog.vue';
import reduceFaceDialog from './reduceFaceDialog.vue';
import useStore from '@/store';
import { ElMessage, ElMessageBox } from 'element-plus';
import { sessionStorage } from '@/utils/storage'
// import appendix from './appendix.vue'

const { proxy }:any = getCurrentInstance();
const { bim, app } = useStore();

const state = reactive({
  loading: false,
  total: 0,
  pageSizes: [10, 15, 50, 100],
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {
      name: '',
      bimCategoryId: null,
      projectId: undefined
    }
  } as bimQueryParam,
  searchConfig: [
    {
      tag: 'el-input',
      prop: 'name',
      placeholder: '名称',
      maxlength: '255',
      clearable: true
    },
    {
      tag: 's-select',
      prop: 'majorType',
      placeholder: '专业类型',
      options: app.dictMap['major_type'].map((i: any) => ({ label: i.name, value: i.code})),
    },{
      tag: 's-select',
      prop: 'phaseType',
      placeholder: '阶段类型',
      options: app.dictMap['phase_type'].map((i: any) => ({ label: i.name, value: i.code})),
    }
  ] as FormConfig,
  data: [] as BimInfoPageResult,
  columns: [
    {
      type: 'selection',
      width: '50px',
      showOverflowTooltip: false
    },
    {
      label: '文件名称',
      prop: 'name',
      render(scope: any) {
        return h('div', {
          style: {
            cursor: 'pointer'
          },
          onClick: function(e: any) {
            openModelPreview(scope.row)
          }
        }, scope.row.name)
      }
    },
    {
      label: '专业类型',
      prop: 'majorType',
      filter: getNameByCode,
      filterParams: ['major_type']
    },
    {
      label: '阶段类型',
      prop: 'phaseType',
      filter: getNameByCode,
      filterParams: ['phase_type']
    },
    {
      label: '最新场景版本',
      prop: 'sceneVersion'
    },
    {
      label: '坐标系/抵偿高程',
      prop: ['proj4Code','compensatingLevelSurface'],
      render(scope:any){
          return h('div',{},[
            h('div',{},scope.row.proj4Code),
            h('div',{},scope.row.compensatingLevelSurface)
          ])
      }
    },
    {
      label: '最后更新时间',
      prop: 'recordUpdateDate',
      filter: parseTime,
      render(scope: any) {
        scope.row.recordUpdateDate = parseTime(scope.row.recordUpdateDate)
        return h('div', {}, [
          h('i', {
            class: 'iconfont icon-shijian',
              style: {
              fontSize: '14px',
              color: '#8A969C',
              verticalAlign: 'bottom',
              marginRight: '5px'
            }
          }),
          h('span', {}, scope.row.recordUpdateDate)
        ])
      }
    }, 
    {
      isOperate: true,
      label: '操作',
      fixed: 'right',
      width: 220,
      list: [
        {
          class: 'icon-wenbenshuru',
          label: '编辑',
          click(scope: any) {
            editScene(scope)
          }
        },
        {
          class: 'icon-shanchu1',
          label: '删除',
          click(scope: any) {
            deleteScene(scope)
          }
        },
        {
          class: 'icon-zhanghaobangding',
          label: '坐标系设置',
          click(scope: any) {
            setCoordinate(scope)
          }
        },
        {
          class: 'icon-shangchuanfujian-tianjiafujian-06',
          label: '附件列表',
          click(scope: any) {
            appendixList(scope)
          }
        },
        {
          class: 'icon-jian-mianxing',
          label: '减面',
          privilege: 'P_sceneReduce',
          filter(scope: any) {
            return scope.row.sceneId
          },
          click(scope: any) {
            ReduceFaceHandle(scope.row);
          }
        }
      ]
    }
  ] as TableColumnCtx,
  form: {
    list: [{
      tag: 'el-input',
      prop: 'name',
      label: '名称',
      span: 24,
      placeholder: '请输入名称',
      maxlength: '255',
      rules: [{ required: true, message: '名称不能为空'}]
    },{
      tag: 'el-input',
      prop: 'code',
      label: '编码',
      span: 24,
      maxlength: '255',
      placeholder: '请输入编码'
    },{
      tag: 's-select',
      prop: 'majorType',
      label: '专业',
      span: 24,
      placeholder: '请选择专业类型',
      options: app.dictMap['major_type'].map((i: any) => ({ label: i.name, value: i.code})),
      rules: [{ required: true, message: '专业类型不能为空'}]
    },{
      tag: 's-select',
      prop: 'phaseType',
      label: '阶段',
      span: 24,
      placeholder: '请选择阶段类型',
      options: app.dictMap['phase_type'].map((i: any) => ({ label: i.name, value: i.code})),
      rules: [{ required: true, message: '阶段类型不能为空'}]
    }] as FormConfig,
    data: {} as api.BimInfo,
    isEdit: true
  },
  formRef: {} as FormRef,
  proFormRef: {} as FormRef,
  saveLoading: false,
  dialog: {
    title: '添加',
    visible: false,
    type: 'create',
    ico: ''
  },
  coordinateDalog: {
    title: '坐标系设置',
    visible: false,
    type: 'create',
    ico: ''
  },
  coordinateList:[{
      tag:   's-select',
      prop:  'proj4Code',
      label: '投影',
      span: 24,
      placeholder: '请选择投影方式',
      options:[]
    }, {
      tag: 'el-input',
      prop: 'compensatingLevelSurface',
      label: '抵偿高程',
      span: 24,
      type: 'number',
      placeholder: '抵偿高程',
    }] as FormConfig,
  coordinateIsEdit:true,
  bimForm:{} as modelMoveForm,
  sceneListParam: {
    projectId: app.projectId,
  } as BimSceneQueryParam,
  project: {} as Project,
  appendixVisible: false,
  currBimInfo: {} as BimInfoItem,  
})
const {
  loading,
  total,
  pageSizes,
  queryParams,
  searchConfig,
  data,
  columns,
  form,
  formRef,
  proFormRef,
  saveLoading,
  dialog,
  coordinateDalog,
  bimForm,
  coordinateList
} = toRefs(state)
const emits = defineEmits(['openModelPreview'])

  // 初始化  
  onMounted(() => {
    state.project = sessionStorage.get('project');
    state.queryParams.params.projectId = state.project.id;
    bimProjectInfo(state.project.id?state.project.id:0);
    proj4List({projectId: state.project.id});
  })

  onUnmounted(() => {
    state.data = [];
  })

  watch(
    () => bim.currCategoryNode,
    (newVal) => {
      if(newVal.id !== undefined) {
        getScene();
      } else {
        state.data = [];
      }
    },
    {
      immediate:true,
      deep:true
    }
  )

  // 打开预览框
  function openModelPreview(val: any) {
    emits('openModelPreview', val)
  }

  
  // 点击减面按钮
  let reduceFaceVisible = ref<boolean>(false);
  let sceneId = ref<number>(0)
  function ReduceFaceHandle(val: any) {
    sceneId.value = val.sceneId
    reduceFaceVisible.value = true;
  }

  // 重置
  function resetSearch() {
    if(bim.currCategoryNode.id !== undefined) {
      state.queryParams = {
        currPage: 1,
        pageSize: 10,
        params: {
          name: null,
          bimCategoryId: null,
          projectId: state.project.id
        }
      }
      getScene();
    }
  }

  // 分页方法
  function currentChange(val: paginationObject) {
    state.queryParams.currPage = val.page;
    state.queryParams.pageSize = val.limit;
    getScene();
  }

  // 获取节点下的场景
  async function getScene() {
    const api = await proxy.$api();
    let res = null as any;
    let getItem = null as any;
    state.loading = true;
    if(bim.currCategoryNode.id !== 0) {
      state.queryParams.params.bimCategoryId = bim.currCategoryNode.id;
    } else {
      state.queryParams.params.bimCategoryId = null;
    }
    res = bim.currCategoryNode.id !== 0 
      ? await api.api.bimInfoRest.list.request(state.queryParams)
      : await api.api.bimInfoRest.grid.request(state.queryParams);
    if(res && res.success) {
      state.total = res.result.total;
      state.loading = false;
      // 获取场景ID数组
      state.sceneListParam.sceneIds=res.result.list.map((item:any)=>item.sceneId);
      await  getBimSceneMatrices();
      res.result.list.forEach((item:any)=>{
         if (item.sceneId) {
          getItem = sceneLevelMap.get(item.sceneId)
          if (getItem) {
            // 添加投影方式和抵偿高程
            item.proj4Code=getItem.proj4Code?getItem.proj4Code:parentProj4Code.value;
            item.compensatingLevelSurface=getItem.compensatingLevelSurface?getItem.compensatingLevelSurface:parentCompensatingLevelSurface.value;
          }
        }
      })
      state.data = res.result.list;
    } else {
       state.loading = false;
       if(res) ElMessage.error(res.message);
    }
  }

  // 获取场景级bim项目信息
  const sceneLevelMap = new Map()
  async function getBimSceneMatrices() {
    const api = await proxy.$api();
    let res = null as any;
    res= await api.api.bimTransRest.bimSceneMatrices.request(state.sceneListParam)
    if (res && res.success ) {
      res.result.forEach((item:any)=>{
        sceneLevelMap.set(item.id , item)
      })
    }
  }

  // 添加场景
  function addScene() {
    state.form.data = {};
    state.dialog = {
      title: '添加',
      visible: true,
      type: 'create',
      ico: 'icon-tianjia1'
    }
  }

  // 保存场景
  async function saveScene() {
    state.formRef.validate!(async (valid: any) => {
      if(valid) {
        state.saveLoading = true;
        if(bim.currCategoryNode.id) state.form.data.bimCategoryId = bim.currCategoryNode.id;
        state.form.data.projectId = state.project.id;
        const api = await proxy.$api();
        const res = await api.api.bimInfoRest.save.request(state.form.data);
        if(res && res.success) {
          ElMessage.success(res.message);
          state.dialog.visible = false;
          state.saveLoading = false;
          getScene();
        } else {
          // state.dialog.visible = false;
          state.saveLoading = false;
          if(res) ElMessage.error(res.message);
        }
      }
    })
  }

  // 编辑
  function editScene(val: any) {
    state.form.data = { ...val.row }
    state.dialog = {
      title: '编辑',
      visible: true,
      type: 'update',
      ico: 'icon-wenbenshuru'
    }
  }

  // 删除
  function deleteScene(val: any) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async () => {
        const api = await proxy.$api();
        const res = await api.api.bimInfoRest.remove.request({ id: val.row.id });
        if(res && res.success) {
          ElMessage.success(res.message);
          getScene();
        } else {
          ElMessage.error(res.message);
        }
      })
  }

  // 附件列表
  function appendixList(val:any) {
    bim.setInfoVisible(true);
    bim.setStateInfoVisible(false);
    bim.setBimInfo(val.row);
    bim.setMoveVisible(true);
  }

   // 筛选转换状态
   function sleectTransitionState() {
    bim.setStateInfoVisible(true);
    bim.setInfoVisible(false);
    if (!bim.moveVisible) {
      bim.setMoveVisible(true);
    }
  }

  // 坐标系设置
  function setCoordinate(val:any) {
    state.coordinateDalog.visible=true
    state.bimForm=sceneLevelMap.get(val.row.sceneId)
  }

  // 获取bim项目信息，包含投影及项目转换矩阵等
  //  项目投影坐标
  let parentProj4Code=ref<string>('')
  // 项目抵偿高程
  let parentCompensatingLevelSurface=ref<number>() 
  async function bimProjectInfo(projectId: number) {
    const api = await proxy.$api();
    const res=await api.api.bimTransRest.bimProjectInfo.request({projectId:projectId})
    if(res && res.success) {
      // 项目所属组ID   
      state.sceneListParam.groupId = res.result.groupId;
      if(res.result.proj4Code){
        parentProj4Code.value = res.result.proj4Code;
      }
      if (res.result.compensatingLevelSurface) {
        parentCompensatingLevelSurface.value = res.result.compensatingLevelSurface;
      }
    }
  }

   // 获取投影方式列表
   let perjectionList = ref<any[]>([]);
   async function proj4List(pro4ListQuery: Pro4ListQuery) {
      const api = await proxy.$api();
      const res = await api.api.bimTransRest.proj4List.request(pro4ListQuery);
      if(res && res.success) {
        state.coordinateList[0].options= perjectionList.value = res.result.map((item: any) => {
          return {
            label: item.name,
            value: item.proj4Code
          }
        });
      }
  }

  // 保存场景级bim项目详细信息
  async function saveSceneInfo(){
    state.proFormRef.validate!(async (valid:any)=>{
      if(valid){
        state.bimForm.compensatingLevelSurface=Number(state.bimForm.compensatingLevelSurface)
        if(state.bimForm.compensatingLevelSurface === null) delete state.bimForm.compensatingLevelSurface;
        const api = await proxy.$api();
        const res = await api.api.bimTransRest.saveSceneMatrices.request([state.bimForm]);
        if(res && res.success) {
          ElMessage.success(res.message);
          state.coordinateDalog.visible=false
          getScene()
        } else {
          if(res) ElMessage.error(res.message);
        }
      }
    })
  }
  // 批量移动场景
  // 打开模型树
  let dialogVisible = ref<boolean>(false);
  function openModelTree(){
    dialogVisible.value = true;
  }

  // 获取当前选中的行
  let currSelection = ref<BimInfoItem[]>([]);
  function selectionChange(newSelection: any[]) {
    currSelection.value = newSelection;
  }

  // 是否有选中的场景
  const disabled = computed(() => {
    return currSelection.value.length === 0;
  })

  // 保存按钮
  function saveTreeData(currNode: any) {
    if(currNode) {
      // 巡检调保存场景的接口，修改每个场景的bimCategoryId为当前树节点的id
      const promiseList = currSelection.value.map((item) => {
        return new Promise((resolve) => {
          item.bimCategoryId = currNode.id;
          resolve(saveAllScene(item))
        })
      })
      Promise.all(promiseList).then(() => {
        ElMessage.success('保存成功')
        dialogVisible.value = false;
        getScene();
      })
    } else {
      ElMessage.warning('请选择场景树节点')
    }
  }

  async function saveAllScene(formData: any) {
    const api = await proxy.$api();
    const res = await api.api.bimInfoRest.save.request(formData);
    if(res && res.success) {
      return true
    }
  }
</script>
<style rel="stylesheet/scss" lang="scss" scoped>
// .scene-Container {
//   height: 700px;
// }
.search-bar .el-button:first-child{
  width: 90px !important;
}
.search-bar {
  flex-flow: wrap;
  align-content:strech !important;
  .lineFeed {
    margin-top: 6px !important;
  }

  :deep(.searchBarItem .el-select) {
    min-width: 150px !important;
  }
}

:deep(.el-button:first-child span:before) {
  display: none !important;
}
// 调整多选框的位置
:deep(.el-table--border .el-table__inner-wrapper) {
  tr td:first-child .cell, tr:first-child th:first-child .cell {
    padding: 0 12px 0 25px !important;
  }
}
</style>