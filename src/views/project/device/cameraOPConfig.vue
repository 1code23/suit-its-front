<template>
  <div class="cameraOContainer">
    <el-dialog
      title="配置相机外参"
      :modelValue="visible"
      :close-on-click-modal="false"
      @update:modelValue="updateShow"
      draggable
      class="el-dialog_two"
    >
      <template #header v-if="ico">
        <div class="my-header">
          <i class="icon iconfont" :class="ico"></i>
          <h4>配置相机外参</h4>
        </div>
      </template>
      <search-bar v-model="queryParams.params" :list="searchConfig" @search="getOuterList" @reset="resetSearch">
        <template #right>
          <div>
            <el-button type="primary" class="add" @click="addOuter">
              添加
            </el-button>
          </div>
        </template>
      </search-bar>
      <!-- 表格 -->
      <table-list  highlight-current-row :columns="columns" :data="outerList" :loading="loading" :total="total" :page-size="queryParams.pageSize" @currentChange="currentChange" :tooltip-effect="'light'" stripe></table-list>
    </el-dialog>
    <!-- 添加弹框 -->
    <el-dialog :title="dialog.title" v-model="dialog.visible" :close-on-click-modal="false" draggable class="el-dialog_two">
      <template #header v-if="dialog.ico">
        <div class="my-header">
          <i class="icon iconfont" :class="dialog.ico"></i>
          <h4>{{ dialog.title }}</h4>
        </div>
      </template>
      <el-form
        :model="form.data"
        :rules="form.rules"
        :inline="true"
        ref="formRef"
        label-width="100px"
        label-position="top"
        requireAsteriskPosition="right"
      >
        <el-form-item label="名称" prop="name">
          <el-input v-model="form.data.name" placeholder="请输入名称" maxlength="30"/>
        </el-form-item>
        <el-form-item label="编码" prop="code" class="el-form-item-right">
          <el-input v-model="form.data.code" placeholder="请输入编码" maxlength="30"/>
        </el-form-item>        
        <el-form-item label="摄像头内参" prop="cameraInnerConfigId">
          <el-select v-model="form.data.cameraInnerConfigId" placeholder="请选择摄像头内参">
            <el-option
              v-for="item in resolutionRatioList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="是否ARCamera" prop="arCamera" class="el-form-item-right">
          <el-switch v-model="form.data.arCamera" inline-prompt active-text="是" inactive-text="否"/>
        </el-form-item>
        <el-form-item label="视频平台" prop="cameraPlatform">
          <el-select v-model="form.data.cameraPlatform" placeholder="请选择视频平台">
            <el-option
              v-for="item in cameraPlatformList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="码流类型" prop="streamType" class="el-form-item-right">
          <el-select v-model="form.data.streamType" placeholder="请选择码流类型">
            <el-option
              v-for="item in streamTypeList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="外参参数" prop="outerParam">
          <VAceEditor
            v-if="show"
            v-model:value="form.data.outerParam"           
            lang="json"
            :theme="aceConfig.theme"
            :options="aceConfig.options"
            :readonly="aceConfig.readOnly"
            class="ace-editor"/>
        </el-form-item>
        <el-form-item label="码流参数" prop="streamParam" class="el-form-item-right">
          <VAceEditor
            v-if="show"
            v-model:value="form.data.streamParam"           
            lang="json"
            :theme="aceConfig.theme"
            :options="aceConfig.options"
            :readonly="aceConfig.readOnly"
            class="ace-editor"/>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialog.visible=false; show = false;">取 消</el-button>
          <el-button type="primary" :loading="saveLoading" @click="outerSave">保存</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 预览弹框 -->
    <ARCamera v-model:visible="cameraVisible" :cameraOuter="currCameraOuter"/>
  </div>
</template>
<script lang="ts">

export default {
  name: 'CameraOuterParamsConfig'
}
</script>
<script setup lang="ts">
import { getCurrentInstance, onMounted, PropType, reactive, ref, toRefs, watch, h } from 'vue';
import useStore from '@/store';
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
import { ElMessage, ElMessageBox } from 'element-plus';
import { CameraOuterFormData, CameraOuterItem, CameraOuterPageResult, CameraOuterQueryParam, paginationObject, ProjectDeviceItem } from '@/types';
import { getNameByCode } from '@/utils';
import ARCamera from '@/views/project/ARCamera/index.vue'

const { proxy }: any = getCurrentInstance();
const { app } = useStore();

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  device: {
    type: Object as PropType<ProjectDeviceItem>,
    default: () => {}
  }
})
const emit = defineEmits(['update:visible'])

const state = reactive({
  show: false,
  loading: false,
  saveLoading: false,
  ico: 'icon-a-18Fshexiangji',
  total: 0,
  queryParams: {
    currPage: 1,
    pageSize: 6,
    params: {
      name: undefined,
      deviceId: props.device.id,
      cameraPlatform: undefined,
      streamType: undefined
    }
  } as CameraOuterQueryParam,
  searchConfig: [
    {
      tag: 'el-input',
      prop: 'name',
      placeholder: '名称',
      maxlength: '255',
      clearable: true
    },{
      tag: 's-select',
      prop: 'cameraPlatform',
      placeholder: '视频平台',
      options: app.dictMap['camera_platform'].map((i: any) => ({ label: i.name, value: i.code })),
      checkStrictly: true,
      clearable: true
    },{
      tag: 's-select',
      prop: 'streamType',
      placeholder: '码流类型',
      options: app.dictMap['stream_type'].map((i: any) => ({ label: i.name, value: i.code })),
      checkStrictly: true,
      clearable: true
    }
  ],
  dialog: {
    title: '配置相机外参',
    visible: false,
    type: 'create',
    ico: ''
  },
  columns: [
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
    {
      prop: 'name',
      label: '名称'
    },
    {
      prop: 'arCamera',
      label: '是否ARCamera'
    },
    // {
    //   prop: 'cameraInnerConfigId',
    //   label: '分辨率'
    // },
    {
      prop: 'cameraPlatform',
      label: '视频平台',
      filter: getNameByCode,
      filterParams: ['camera_platform']
    },
    {
      prop: 'streamType',
      label: '码流类型',
      filter: getNameByCode,
      filterParams: ['stream_type']
    },
    {
      isOperate: true,
      label: '操作',
      fixed: 'right',
      width: 162,
      list: [
        {
          class: 'icon-wenbenshuru',
          label: '编辑',
          click(scope: any) {
            updateOuter(scope)
          }
        },
        {
          class: 'icon-shanchu1',
          label: '删除',
          click(scope: any) {
            deleteOuter(scope)
          }
        },
        {
          class: 'icon-yulan1',
          label: '预览',
          click(scope: any) {
            state.currCameraOuter = scope.row
            state.cameraVisible = true
          }
        }
      ]
    }
  ] as TableColumnCtx,
  outerList: [] as CameraOuterPageResult,
  form: {
    rules: {
      name: { required: true, message: '名称不能为空', trigger: 'blur' },
      streamType: { required: true, message: '码流类型不能为空', trigger: 'blur' },
      streamParam: { required: true, message: '码流参数不能为空', trigger: 'blur' },
      cameraInnerConfigId: { required: true, message: '摄像头内参不能为空', trigger: 'blur' },
      arCamera: { required: true, message: '是否是arCamera不能为空', trigger: 'blur' },
      outerParam: {}
    },
    data: {} as CameraOuterFormData,
    isEdit: true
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
  cameraPlatformList: app.dictMap['camera_platform'].map((i: any) => ({ label: i.name, value: i.code })),
  streamTypeList: app.dictMap['stream_type'].map((i: any) => ({ label: i.name, value: i.code })),
  resolutionRatioList: [] as any,
  cameraVisible: false,
  currCameraOuter: {} as CameraOuterItem
})

const {
  show,
  loading,
  saveLoading,
  ico,
  total,
  queryParams,
  searchConfig,
  dialog,
  columns,
  outerList,
  form,
  aceConfig,
  cameraPlatformList,
  streamTypeList,
  resolutionRatioList,
  cameraVisible,
  currCameraOuter
} = toRefs(state)

  onMounted(() => {
    getResolutionRatioList();
  })

  watch(
    () => props.visible,
    (val) => {
      if(val) getOuterList();
    },
    {
      deep: true,
      immediate: true
    }
  )

  watch(
    () => state.form.data.arCamera,
    (val) => {
      if(val) {
        state.form.rules.outerParam = { required: true, message: '摄像头外参不能为空', trigger: 'blur' }
      } else {
        state.form.rules.outerParam = {}
      }
    },
    {
      deep: true,
      immediate: true
    }
  )

  function updateShow(val: boolean) {
    emit('update:visible', val)
  }

  // 分页
  function currentChange(val: paginationObject) {
    state.queryParams.currPage = val.page;
    state.queryParams.pageSize = val.limit;
    getOuterList();
  }

  // 重置
  function resetSearch() {
    state.queryParams = {
      currPage: 1,
      pageSize: 6,
      params: {
        name: undefined,
        deviceId: props.device.id,
        cameraPlatform: undefined,
        streamType: undefined
      }
    }
    getOuterList();
  }

  // 查询
  async function getOuterList() {
    state.loading = true;
    state.queryParams.params.deviceId = props.device.id;
    if(state.queryParams.params.name === '') state.queryParams.params.name = undefined
    if(state.queryParams.params.cameraPlatform === '') state.queryParams.params.cameraPlatform = undefined
    if(state.queryParams.params.streamType === '') state.queryParams.params.streamType = undefined
    const api = await proxy.$api();
    const res = await api.api.cameraConfigRest.outerList.request(state.queryParams);
    if(res) {
      state.outerList = res.result.list;
      state.total = res.result.total;
      state.loading = false;
    } else {
      state.loading = false;
      if(res) ElMessage.error(res.message);
    }
  }

  // 添加
  function addOuter() {
    state.form.data = {};
    state.form.data.deviceId = props.device.id;
    setTimeout(() => {
      state.dialog = {
        title: '添加',
        visible: true,
        type: 'create',
        ico: ''
      }
      state.show = true
    }, 200)
  }

  // 保存
  const formRef = ref();
  function outerSave() {
    formRef.value.validate(async (valid: any) => {
      if(valid) {
        state.saveLoading = true;
        if(state.form.data.outerParam) state.form.data.outerParam = (state.form.data.outerParam.replace(/\s+/g, ""));
        if(state.form.data.streamParam) state.form.data.streamParam = (state.form.data.streamParam.replace(/\s+/g, ""));
        const api = await proxy.$api();
        const res = await api.api.cameraConfigRest.save.request(state.form.data);
        if(res && res.success) {
          state.saveLoading = false;
          state.dialog.visible = false;
          ElMessage.success(res.message);
          getOuterList();
        } else {
          state.saveLoading = false;
          // state.dialog.visible = false;
          if(res) ElMessage.error(res.message);
        }
      }
    })
  }

  // 编辑
  function updateOuter(val: any) {
    state.form.data = {...val.row};
    if(state.form.data.outerParam) state.form.data.outerParam = JSON.stringify(JSON.parse(state.form.data.outerParam),null,2)
    if(state.form.data.streamParam) state.form.data.streamParam = JSON.stringify(JSON.parse(state.form.data.streamParam),null,2)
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
  function deleteOuter(val: any) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async () => {
        const api = await proxy.$api();
        const res = await api.api.cameraConfigRest.outerDelete.request({id: val.row.id});
        if(res && res.success) {
          ElMessage.success(res.message);
          getOuterList();
        } else {
          ElMessage.error(res.message);
        }
      })
  }

  // 获取内参列表
  async function getResolutionRatioList() {
    const api = await proxy.$api();
    const res = await api.api.cameraConfigRest.innerList.request({currPage: 1, pageSize: 9999, params: {}});
    if(res && res.success) {
      state.resolutionRatioList = res.result.list.map((i: any) => ({ label: i.name, value: i.id }));
    } else {
      ElMessage.error(res.message);
    }
  }
</script>
<style rel="stylesheet/scss" lang="scss" scoped>
.cameraOContainer {
  :deep(.el-pagination) {
    margin-top: 20px;
  }
  :deep(.el-form-item-right) {
    width: 420px;
  }
  :deep(.el-dialog_two .el-dialog__body) {
    margin-bottom: 30px;
  }
}
</style>