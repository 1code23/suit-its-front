<template>
  <div class="app-container gis-resource-container">
    <MyCard title="GIS资源维护">
      <search-bar v-model="queryParams.params" :list="searchConfig" @search="getGisInfoList" @reset="resetSearch">
        <template #right>
          <div>
            <el-button type="primary" class="add" @click="addGisResource">
              添加
            </el-button>
          </div>
        </template>
      </search-bar>
      <table-list highlight-current-row :data="gisInfoList" :columns="columns" :loading="loading" :tooltip-effect="'light'" stripe></table-list>
      <!-- 分页 -->
      <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="pageSizes"
        @pagination="currentChange"></Pagination>
    </MyCard>
    <!-- 添加弹框 -->
    <el-dialog :title="dialog.title" v-model="dialog.visible" :close-on-click-modal="false" draggable>
      <template #header v-if="dialog.ico">
        <div class="my-header">
          <i class="icon iconfont" :class="dialog.ico"></i>
          <h4> {{ dialog.title }}</h4>
        </div>
      </template>
      <s-form class = 'dialogForm' ref = 'dialogForm' :list="form.list" v-model="form.data" :isEdit="form.isEdit" :formRef="formRef" label-width="100px"
        label-position="top" requireAsteriskPosition="right" />
      <el-form v-model="form.data" label-position="top" requireAsteriskPosition="right" class = 'dialogForm'>
        <el-form-item prop="bindingBox" v-if="isShowBoundBoxTooltip(form.data.gisType)">
          <template #label>
            <span>
              边框范围
              <el-tooltip placement="top" effect="light">
                <template #content > 
                  minLon,minLat,maxLon,maxLat(注意使用英文逗号)
                </template>
                <el-icon color="#a8abb2"><QuestionFilled /></el-icon>
              </el-tooltip>
            </span>
          </template>
          <el-input placeholder="请输入边框范围" maxlength="255" v-model="form.data.bindingBox"></el-input>
        </el-form-item>
        <el-form-item prop="gisConfig" v-if="form.data.gisType === 'wmts_services'">
          <template #label>
            <span>
              扩展参数
              <el-tooltip placement="top" effect="light">
                <template #content > 
                  请输入JSON格式扩展参数，示例如下：<br />
                  {<br />

                    "style": "default",<br />
                    "format": "image/png",<br />
                    "tileMatrixSetID": "default"<br />
                  }
                </template>
                <el-icon color="#a8abb2"><QuestionFilled /></el-icon>
              </el-tooltip>
            </span>
          </template>
          <VAceEditor
            v-model:value="form.data.gisConfig"
            lang="json"
            :theme="aceConfig.theme"
            :options="aceConfig.options"
            :readonly="aceConfig.readOnly"
            class="ace-editor"/>
        </el-form-item>
      </el-form>  
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialog.visible = false">取 消</el-button>
          <el-button type="primary" :loading="saveLoading" @click="save">保存</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 预览弹框 -->
    <el-dialog title="预览" v-model="viewDlgvisible" class="el-dialog_two" :close-on-click-modal="false" draggable  @close="handleClose">
        <template #header>
          <div class="my-header">
            <i class="icon iconfont icon-yulan1"></i>
            <h4>预览</h4>
          </div>
        </template>
        <div class="viewerContainer" v-if="viewDlgvisible">
          <CesiumViewer ref="suitCim" @createViewer="viewerCreated" :location="location" ></CesiumViewer>
        </div>
      </el-dialog>
  </div>
</template>
<script lang="ts">
export default {
  name: 'role'
}
</script>
<script setup lang="ts">
import { TableColumnsCtx } from '@suit/components-front/packages/Table/src/types'
import { paginationObject, FormConfig, FormRef, GisItem, GisListQueryParam, GisPageResult, Project } from '@/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getCurrentInstance, onMounted, reactive, ref, toRefs, h,watch, nextTick} from 'vue'
import useStore from '@/store'
import { sessionStorage } from '@/utils/storage';
import { getNameByCode, parseTime } from '@/utils';

const { proxy }: any = getCurrentInstance();
const { cesium, app } = useStore();

const state = reactive({
  showToolTip : false,
  project: {} as Project,
  location: {} as any,
  currentItem: {} as GisItem,
  // 遮罩层
  loading: true,
  // 总条数
  total: 0,
  pageSizes: [10, 15, 50, 100],
  // 查询参数
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {
      // name: '',
      gisType: '',
      // startTime: '',
      // endTime: ''
    },
    sortRule: "recordUpdateDate:desc"
  } as GisListQueryParam,
  searchConfig: [
    // {
    //   tag: 'el-input',
    //   prop: 'name',
    //   placeholder: '名称',
    //   maxlength: "30",
    //   clearable: true,
    // },
    {
      tag: 's-select',
      prop: 'gisType',
      placeholder: '请选择数据类型',
      options: app.dictMap['gis_resource_type'].map((i: any) => ({ label: i.name, value: i.code })),
      clearable: true,
      // onChange: getGisInfoList
    },
    // {
    //   tag: 'el-date-picker',
    //   prop: 'startEndDate',
    //   type: 'datetimerange',
    //   startPlaceholder: '开始日期',
    //   endPlaceholder: '结束日期'
    // }
  ] as FormConfig,
  // gis数据分页
  gisInfoList: [] as GisPageResult[],
  columns: [
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index + 1)
      }
    },
    {
      prop: 'name',
      label: '名称'
    },
    {
      prop: 'gisType',
      label: '类型',
      filter: getNameByCode,
      filterParams: ['gis_resource_type']
    },
    {
      prop: 'recordUpdateDate',
      label: '更新时间',
      filter: parseTime,
    },
    {
      isOperate: true,
      label: '操作',
      type: 'iconButton',
      fixed: 'right',
      width: 162,
      list: [
        {
          class: 'icon-wenbenshuru',
          label: '编辑',
          click(scope: any) {
            updateGis(scope)
          }
        },
        {
          class: 'icon-yulan1',
          label: '预览',
          click(scope: any) {
            viewGis(scope.row)
          }
        },
        {
          class: 'icon-shanchu1',
          label: '删除',
          click(scope: any) {
            deleteGis(scope)
          }
        }
      ]
    }
  ] as TableColumnsCtx,
  // 弹框
  dialog: {
    title: '',
    visible: false,
    type: 'create',
    ico: ''
  },
  saveLoading: false,
  // 添加表单
  form: {
    list: [
      {
        tag: 's-select',
        prop: 'gisType',
        label: '类型',
        placeholder: '请选择数据类型',
        span: 24,
        rules: [{ required: true, message: '数据类型不能为空' }],
        options: app.dictMap['gis_resource_type'].map((i: any) => ({ label: i.name, value: i.code })),
        onChange: changeGisType
      },{
        tag: 'el-input',
        prop: 'name',
        label: '名称',
        placeholder: '请输入名称',
        maxlength: "30",
        span: 24,
        rules: [{ required: true, message: '请填写名称' }]
      }, {
        tag: 'el-input',
        prop: 'code',
        label: '编码',
        placeholder: '请输入编码',
        maxlength: "30",
        span: 24,
        rules: [{ required: true, message: '请填写编码' }]
      }, 
      {
        tag: 'el-input',
        prop: 'url',
        label: 'URL',
        maxlength: "255",
        span: 24,
        placeholder: '请输入URL',
        rules: [{ required: true, message: '请填写正确的URL' }]
        // rules: [{ required: true, message: '请填写正确的URL', validator: urlValidator }]
      }
      ] as FormConfig,
    data: {} as GisItem,
    isEdit: true
  },
  formRef: {} as FormRef,
  viewDlgvisible: false,
  aceConfig: {
    lang: 'json', //解析json
    theme: 'chrome', //主题
    readOnly: false, //是否只读
    options: {
      enableBasicAutocompletion: true,
      enableSnippets: true,
      enableLiveAutocompletion: true,
      tabSize: 2,
      showPrintMargin: false,
      fontSize: 13
    }
  },
})
const {
  loading,
  total,
  pageSizes,
  queryParams,
  searchConfig,
  gisInfoList,
  columns,
  dialog,
  saveLoading,
  form,
  formRef,
  viewDlgvisible,
  location,
  aceConfig
} = toRefs(state)
const suitCim = ref();

// 初始化
onMounted(() => {
  state.project = sessionStorage.get('project');
  getGisInfoList();
  bimProjectInfo(state.project.id);
})

const toolTipList = ['wms_services', 'wmts_services', 'tms_services', 'tdt_img_services', 'tdt_cia_services']
function isShowBoundBoxTooltip(val?: string) {
  return val ? toolTipList.includes(val) : false
}

// 获取bim项目信息，包含投影及项目转换矩阵等
async function bimProjectInfo(projectId: number | undefined) {
  const api = await proxy.$api();
  const res = await api.api.bimTransRest.bimProjectInfo.request({ projectId: projectId });
  if (res && res.success) {
    if (res.result && res.result.location) {
      state.location = res.result.location;
      // console.log(state.location)
    }
  } else { 
    if (res) ElMessage.error(res.message);
  }
}
// 分页
function currentChange(val: paginationObject) {
  state.queryParams.currPage = val.page;
  state.queryParams.pageSize = val.limit;
  getGisInfoList();
}

// table - 分页查询
async function getGisInfoList() {
  if (!state.queryParams.params.gisType) { 
    delete state.queryParams.params.gisType
  }
  state.queryParams.params.projectId = state.project.id;
  const api = await proxy.$api();
  const res = await api.api.gisInfoRest.list.request(state.queryParams);
  if (res && res.success) {
    state.gisInfoList = res.result.list;
    state.total = res.result.total;
    state.loading = false;
  } else {
    if (res) ElMessage.error(res.message);
  }
}

const coordinateSystemList = [
  {label: 'WGS84/CGCS2000', value: 'WGS84/CGCS2000'},
  {label: 'Web墨卡托', value: 'Web墨卡托'}
]
function changeGisType(val: any) {
  state.form.list[3] = {
    tag: 'el-input',
    prop: 'url',
    label: 'URL',
    maxlength: "255",
    span: 24,
    placeholder: '请输入URL',
    rules: [{ required: true, message: '请填写正确的URL' }]
  }
  if (val === 'wms_services' || val === 'wmts_services') {
    state.form.list[4] = { // wms、wmts
      tag: 'el-input',
      prop: 'layer',
      label: 'layer',
      maxlength: "255",
      span: 24,
      placeholder: '请输入layer',
      rules: [{ required: true, message: '请填写layer' }]
    }
    state.form.list.length = 5
    if(val === 'wmts_services') {
      state.form.list[5] = { // wmts
        tag: 's-select',
        prop: 'coordinateSys',
        label: '坐标系',
        placeholder: '请选择坐标系',
        span: 24,
        options: coordinateSystemList
      }
      state.form.list.length = 6
    }
  } else if (val === 'tdt_img_services' || val === 'tdt_cia_services') {
    state.form.list[3] = {
      tag: 'el-input',
      prop: 'assetToken',
      label: 'token',
      maxlength: "255",
      span: 24,
      placeholder: '请输入token',
      rules: [{ required: true, message: '请填写正确的token' }]
    }
    state.form.list.length = 4
  }else {
    state.form.list.length = 4
  }
}
// 重置
function resetSearch() {
  state.queryParams = {
    currPage: 1,
    pageSize: 10,
    params: {
      // name: '',
      gisType: '',
      // startTime: '',
      // endTime: ''
    }
  }
  getGisInfoList();
}
// 添加
function addGisResource() {
  state.form.list.length = 4
  state.form.data = {};
  state.dialog = {
    title: '添加GIS资源',
    visible: true,
    type: 'create',
    ico: 'icon-tianjia1'
  }
}

// 保存
function save() {
  state.form.data.projectId = state.project.id;
  state.formRef.validate!(async (valid: any) => {
    if (valid) {
      if(state.form.data.gisConfig) {
        let obj = {...JSON.parse(state.form.data.gisConfig)}
        if(state.form.data.coordinateSys && state.form.data.coordinateSys !== '') obj["coordinateSys"] = state.form.data.coordinateSys
        state.form.data.gisConfig = JSON.stringify(obj)
      } else if(state.form.data.coordinateSys) {
        state.form.data.gisConfig = JSON.stringify({coordinateSys: state.form.data.coordinateSys})
      }
      state.saveLoading = true;
      const api = await proxy.$api();
      const res = await api.api.gisInfoRest.save.request(state.form.data);
      if (res && res.success) {
        state.saveLoading = false;
        ElMessage.success(res.message);
        state.dialog.visible = false;
        getGisInfoList();
      } else {
        state.saveLoading = false;
        if (res) ElMessage.error(res.message);
      }
    }
  })
}

// 编辑
function updateGis(val: any) {
  state.form.list.length = 4
  changeGisType(val.row.gisType)
  state.dialog = {
    title: '编辑GIS资源',
    visible: true,
    type: 'update',
    ico: 'icon-wenbenshuru'
  }
  state.form.data = { ...val.row }
  if(val.row.gisConfig) {
    const obj = JSON.parse(val.row.gisConfig);
    if(obj.coordinateSys) state.form.data.coordinateSys = obj.coordinateSys
    delete obj.coordinateSys
    state.form.data.gisConfig = JSON.stringify(obj,null,2)
  }
}

// 删除
function deleteGis(val: any) {
  ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    customClass: 'warning',
  })
    .then(async () => {
      const api = await proxy.$api();
      const res = await api.api.gisInfoRest.remove.request({ id: val.row.id });
      if (res && res.success) {
        ElMessage.success(res.message);
        getGisInfoList();
      } else {
        ElMessage.error(res.message);
      }
    })
}

function viewGis(v: any) { 
  // console.log(v)
  state.currentItem = v
  state.viewDlgvisible = true
  nextTick(() => {
    // console.log('nextTick 执行了')
    cesium.suitCim.loadGisResource(v)
  })
}
function viewerCreated() {
  cesium.setSuitCim(suitCim.value)
  // console.log('viewerCreated 执行了')
}
function handleClose() {
  // console.log('close 执行啦')
  cesium.suitCim.removeGisResource(state.currentItem)
  cesium.suitCim.destroyViewer();
  state.currentItem = {}
  setTimeout(() => {
    state.viewDlgvisible = false;
  })
}
function urlValidator(rule: { message: any }, value: string, callback: (arg0?: string | undefined) => void) {
  const urlRule = /^(http(s)?|ftp):\/\/([a-zA-Z0-9.-]+(:[a-zA-Z0-9.&%$-]+)*@)*((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]?)(\.(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])){3}|([a-zA-Z0-9-]+\.)*[a-zA-Z0-9-]+\.(com|edu|gov|int|mil|net|org|biz|arpa|info|name|pro|aero|coop|museum|[a-zA-Z]{2}))(:[0-9]+)*(\/($|[a-zA-Z0-9.,?'\\+&%$#=~_-]+))*$/
  if (value === '') {
    callback(rule.message ? rule.message : '该项为必填项')
  } else {
    if (urlRule.test(value) === false) {
      callback('请填写正确的URL')
    } else {
      callback()
    }
  }
}


</script>
<style rel="stylesheet/scss" lang="scss">
.viewerContainer {
  width: 900px;
  height: 587px;
  margin-bottom: 30px;
  position: relative;
  #cesiumViewer #cesiumContainer{
    width: 100% !important;
    height: 100% !important;
    left: 0;
    top: 0;
  }
}
</style>
<style rel="stylesheet/scss" lang="scss" scoped>
.gis-resource-container {
  :deep(.el-dialog_two .el-dialog__body) {
    max-height: 617px;
  }
}

:deep(.dialogForm){
  .el-form-item__label{
    display: inline-block !important;
  }
}


  .icon-bangzhu{
    &:hover{
      color: var(--el-color-primary);
    }
  }



</style>