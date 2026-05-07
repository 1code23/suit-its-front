<template>
  <div class="cameraInnerContainer">
    <el-dialog title="配置摄像机内参" :modelValue="visible" :close-on-click-modal="false" @update:modelValue="updateShow" draggable class="el-dialog_two">
      <template #header>
        <div class="my-header">
          <i class="icon iconfont icon-a-18Fshexiangji"></i>
          <h4>配置摄像机内参</h4>
        </div>
      </template>
      <!-- 搜索 -->
      <search-bar v-model="queryParams.params" :list="searchConfig" @search="getCameraInnerList" @reset="resetSearch">
        <template #right>
          <div>
            <el-button type="primary" class="add" @click="addCameraInner">
              添加
            </el-button>
          </div>
        </template>
      </search-bar>
      <!-- 表格 -->
      <table-list  highlight-current-row :columns="columns" :data="cameraInnerList" :loading="loading" :tooltip-effect="'light'" stripe></table-list>
      <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="[queryParams.pageSize]" @pagination="currentChange"></Pagination>
    </el-dialog>
    <!-- 添加弹框 -->
    <el-dialog
      :title="dialog.title"
      v-model="dialog.visible"
      :close-on-click-modal="false"
      draggable
    >
      <template #header v-if="dialog.ico">
        <div class="my-header">
          <i class="icon iconfont" :class="dialog.ico"></i>
          <h4>{{ dialog.title }}</h4>
        </div>
      </template>
      <el-form
        :model="form.data"
        :rules="form.rules"
        ref="formRef"
        label-width="100px"
        label-position="top"
        requireAsteriskPosition="right"
      >
        <el-form-item label="名称" prop="name">
          <el-input v-model="form.data.name" placeholder="请输入名称" maxlength="30"/>
        </el-form-item>
        <el-form-item label="编码" prop="code">
          <el-input v-model="form.data.code" placeholder="请输入编码" maxlength="30"/>
        </el-form-item>
        <el-form-item label="分辨率" prop="resolutionRatio">
          <el-select v-model="form.data.resolutionRatio" placeholder="请选择分辨率">
            <el-option
              v-for="item in resolutionRatioList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="内参参数" prop="innerParam">
          <VAceEditor
            v-if="show"
            v-model:value="form.data.innerParam"
            lang="json"
            :theme="aceConfig.theme"
            :options="aceConfig.options"
            :readonly="aceConfig.readOnly"
            class="ace-editor"/>
            <!-- style="width: 99.5%;height:270px" -->
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialog.visible=false">取 消</el-button>
          <el-button type="primary" :loading="saveLoading" @click="save">保存</el-button>
        </div>
      </template>
    </el-dialog>      
  </div>
</template>
<script lang="ts">
export default {
  name: 'CameraInnerParams'
}
</script>
<script setup lang="ts">
import { getCurrentInstance, onMounted, PropType, reactive, ref, toRefs, watch, h } from 'vue';
import useStore from '@/store';
import { CameraInnerFormData, CameraInnerPageResult, CameraInnerQueryParam, paginationObject, ProductItem } from '@/types';
import { ElMessage, ElMessageBox } from 'element-plus';
import { getNameByCode } from '@/utils';

const { app } = useStore();
const { proxy }:any = getCurrentInstance();

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  product: {
    type: Object as PropType<ProductItem>,
    default: () => {}
  }
})
const emit = defineEmits(['update:visible'])

const state = reactive({
  show: false,
  loading: false,
  total: 0,
  queryParams: {
    currPage: 1,
    pageSize: 6,
    params: {
      name: undefined,
      productId: props.product.id,
      resolutionRatio: undefined
    }
  } as CameraInnerQueryParam,
  saveLoading: false,
  dialog: {
    title: '添加',
    visible: false,
    type: 'create',
    ico: ''
  },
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
  columns: [
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
    {
      label: '名称',
      prop: 'name'
    },
    {
      label: '视频分辨率',
      prop: 'resolutionRatio',
      filter: getNameByCode,
      filterParams: ['resolution_ratio']
    },
    {
      isOperate: true,
      label: '操作',
      fixed: 'right',
      width: 130,
      list: [
        {
          class: 'icon-wenbenshuru',
          label: '编辑',
          click(scope: any) {
            updateCameraInner(scope)
          }
        },
        {
          class: 'icon-shanchu1',
          label: '删除',
          click(scope: any) {
            deleteCameraInner(scope)
          }
        }
      ]
    }
  ],
  form: {
    rules: {
      name: { required: true, message: '名称不能为空', trigger: 'blur' },
      resolutionRatio: { required: true, message: '分辨率不能为空', trigger: 'blur' },
      innerParam: { required: true, message: '内参参数不能为空', trigger: 'blur' },
    },
    data: {} as CameraInnerFormData,
    isEdit: true
  },
  searchConfig: [
    {
      tag: 'el-input',
      prop: 'name',
      placeholder: '名称',
      maxlength: '255',
      clearable: true
    },{
      tag: 's-select',
      prop: 'resolutionRatio',
      placeholder: '视频分辨率',
      options: app.dictMap['resolution_ratio'].map((i: any) => ({ label: i.name, value: i.code })),
      checkStrictly: true,
      clearable: true
    }
  ],
  resolutionRatioList: app.dictMap['resolution_ratio'].map((i: any) => ({ label: i.name, value: i.code })),
  cameraInnerList: [] as CameraInnerPageResult
})

const {
  show,
  loading,
  saveLoading,
  total,
  queryParams,
  dialog,
  aceConfig,
  columns,
  form,
  searchConfig,
  resolutionRatioList,
  cameraInnerList
} = toRefs(state)

  onMounted(() => {

  })

  function updateShow(val: boolean) {
    emit('update:visible', val)
  }

  watch(
    () => props.visible,
    (val) => {
      if(val) getCameraInnerList();
    },
    {
      deep: true,
      immediate: true
    }
  )

  // 分页
  function currentChange(val: paginationObject) {
    state.queryParams.currPage = val.page;
    state.queryParams.pageSize = val.limit;
    getCameraInnerList();
  }

  // 重置
  function resetSearch() {
    state.queryParams = {
      currPage: 1,
      pageSize: 6,
      params: {
        name: undefined,
        productId: props.product.id,
        resolutionRatio: undefined
      }
    }
    getCameraInnerList();
  }

  // 查询
  async function getCameraInnerList() {
    state.loading = true;
    state.queryParams.params.productId = props.product.id;
    if(state.queryParams.params.name === '') state.queryParams.params.name = undefined;
    if(state.queryParams.params.resolutionRatio === '') state.queryParams.params.resolutionRatio = undefined;
    const api = await proxy.$api();
    const res = await api.api.cameraConfigRest.innerList.request(state.queryParams);
    if(res && res.success) {
      state.total = res.result.total;
      state.cameraInnerList = res.result.list;
      state.loading = false;
    } else {
      state.loading = false;
      if(res) ElMessage.error(res.message);
    }
  }

  // 添加
  function addCameraInner() {
    state.form.data = {};
    state.form.data.productId = props.product.id;
    state.dialog = {
      title: '添加',
      visible: true,
      type: 'create',
      ico: ''
    }
  }

  // 保存
  const formRef = ref()
  function save() {
    formRef.value.validate(async(valid: any) => {
      if(valid) {
        state.saveLoading = true;
        state.form.data.productId = props.product.id;
        if(state.form.data.innerParam) state.form.data.innerParam = (state.form.data.innerParam.replace(/\s+/g, ""));
        const api = await proxy.$api();
        const res = await api.api.cameraConfigRest.innerSave.request(state.form.data);
        if(res && res.success) {
          state.saveLoading = false;
          state.dialog.visible = false;
          ElMessage.success(res.message);
          getCameraInnerList();
        } else {
          state.saveLoading = false;
          // state.dialog.visible = false;
          if(res) ElMessage.error(res.message);
        }
      }
    })
  }

  // 编辑
  function updateCameraInner(val: any) {
    state.form.data = { ...val.row };
    if(state.form.data.innerParam) state.form.data.innerParam = JSON.stringify(JSON.parse(state.form.data.innerParam),null,2)
    state.dialog = {
      title: '编辑',
      visible: true,
      type: 'update',
      ico: 'icon-wenbenshuru'
    }
    setTimeout(() => {
      state.show = true
    },200);
  }

  // 删除
  function deleteCameraInner(val: any) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async() => {
        const api = await proxy.$api();
        const res = await api.api.cameraConfigRest.innerDelete.request({id: val.row.id});
        if(res && res.success) {
          ElMessage.success(res.message);
          getCameraInnerList();
        } else {
          ElMessage.error(res.message);
        }
      })
  }

</script>
<style rel="stylesheet/scss" lang="scss" scoped>
.cameraInnerContainer {
  :deep(.el-pagination) {
    margin-top: 20px;
  }
  .el-form-item--default:first-child {
    margin-top: 0 !important;
  }
}
</style>