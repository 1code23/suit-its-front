<template>
  <div class="app-container model-container">
    <MyCard title="型号管理">
      <search-bar v-model="queryParams.params" :list="searchConfig" @search="getModelList" @reset="resetSearch">
        <template #right>
          <div>
            <el-button type="primary" class="add" @click="addModel">
              添加
            </el-button>
          </div>
        </template>
      </search-bar>
      <table-list  highlight-current-row :columns="columns" :data="modelList" :loading="loading" :tooltip-effect="'light'" stripe/>
      <!-- 分页 -->
      <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" @pagination="currentChange"></Pagination>
    </MyCard>
    <!-- 添加、编辑弹框 -->
    <el-dialog :title="dialog.title" v-model="dialog.visible" :close-on-click-modal="false" draggable class="el-dialog_two">
      <template #header>
        <div class="my-header" v-if="dialog.ico">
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
        <div class="dialog-footer dialog-footer_center">
          <el-button @click="dialog.visible=false">取 消</el-button>
          <el-button type="primary" :loading="saveLoading" @click="saveModel">保存</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 配置摄像机内参 -->
    <CameraInnerParams v-model:visible="cameraVisible" :product="currProduct"/>
  </div>
</template>
<script lang="ts">
export default {
  name: 'model'
}
</script>
<script setup lang="ts">
import { onMounted, reactive, toRefs, getCurrentInstance, watch, ref, h } from 'vue'
import { FormConfig, FormRef, ProductItem, ProductPageResult, ModelQueryParam, paginationObject } from '@/types';
import { ElMessage, ElMessageBox } from 'element-plus';
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
import { api } from '@/api/api';
import CameraInnerParams from './cameraInnerParams.vue';
import useStore from '@/store';

const { proxy }:any = getCurrentInstance();
const { app } = useStore();
const sysParamsList = app.sysParamsMap['cameraTypeIds'].match(/\d+/g);

const state = reactive({
  loading: false,
  total: 0,
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {
      name: '',
      manufacturerId: null
    }
  } as ModelQueryParam,
  modelList: [] as ProductPageResult,
  columns: [
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
    {
      label: '型号名称',
      prop: 'name'
    },
    {
      label: '设备类型名称',
      prop: 'deviceType'
    },
    {
      label: '厂商名称',
      prop: 'manufacturer'
    },
    {
      label: '模型尺寸',
      prop: 'modelSize'
    },
    {
      label: '价格',
      prop: 'price'
    },
    {
      label: '单位',
      prop: 'unit'
    },
    {
      label: '保修期',
      prop: 'warrantyPeriod'
    },
    {
      isOperate: true,
      label: '操作',
      fixed: 'right',
      width: 165,
      list: [
        {
          class: 'icon-wenbenshuru',
          label: '编辑',
          click(scope: any) {
            updateModel(scope)
          }
        },
        {
          class: 'icon-shanchu1',
          label: '删除',
          click(scope: any) {
            deleteModel(scope)
          }
        },
        {
          class: 'icon-a-18Fshexiangji',
          label: '配置内参',
          filter(scope: any) {
            return sysParamsList.some((item: number) => Number(item) === scope.row.deviceTypeId)
          },
          click(scope: any) {
            state.currProduct = scope.row
            state.cameraVisible = true
          }
        }
      ]
    }
  ] as TableColumnCtx,
  form: {
    list: [{
      tag: 'el-input',
      prop: 'name',
      label: '型号名称',
      span: 11.5,
      placeholder: '请输入型号名称',
      maxlength: '255',
      rules: [{ required: true, message: '型号名称不能为空'}]
    },{
      tag: 'el-input',
      prop: 'code',
      label: '型号编码',
      span: 11.5,
      offset: 1,
      placeholder: '请输入型号编码',
      maxlength: '255',
      rules: [{ required: true, message: '型号编码不能为空'}]
    },{
      tag: 's-select',
      prop: 'deviceParentTypeId',
      label: '设备大类',
      span: 11.5,
      placeholder: '请选择设备大类',
      options: [],
      rules: [{ required: true, message: '设备大类不能为空'}],
      onChange: deviceTypeParentChange
    },{
      tag: 's-select',
      prop: 'deviceTypeId',
      label: '设备小类',
      span: 11.5,
      offset: 1,
      placeholder: '请选择设备小类',
      options: [],
      rules: [{ required: true, message: '设备小类不能为空'}],
      onChange: changeDeviceType
    },{
      tag: 'el-input',
      prop: 'modelSize',
      label: '模型尺寸',
      span: 11.5,
      placeholder: '请输入模型尺寸',
      maxlength: '255',
      rules: [{ required: true, message: '模型尺寸不能为空'}]
    },{
      tag: 'el-input',
      prop: 'unit',
      label: '单位',
      span: 11.5,
      offset: 1,
      placeholder: '请输入单位',
      maxlength: '255',
      rules: [{ required: true, message: '单位不能为空'}]
    },{
      tag: 's-select',
      prop: 'manufacturerId',
      label: '厂商',
      span: 11.5,
      placeholder: '请选择厂商',
      options: [],
      rules: [{ required: true, message: '厂商不能为空'}],
    },{
      tag: 'el-input-number',
      prop: 'price',
      label: '价格',
      span: 11.5,
      offset: 1,
      controls: false,
      maxlength: "30",
      min:'0',
      placeholder: '请输入价格'
    },{
      tag: 'el-input',
      prop: 'warrantyPeriod',
      label: '保修期',
      span: 11.5,
      maxlength: '255',
      placeholder: '请输入保修期'
    }] as FormConfig,
    data: {} as api.Product,
    isEdit: true
  },
  formRef: {} as FormRef,
  saveLoading: false,
  dialog: {
    title: '添加',
    visible: false,
    type: 'create',
    ico: ''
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
      prop: 'manufacturerId',
      placeholder: '厂商',
      options: [],
      checkStrictly: true,
      clearable: true
    }
  ] as FormConfig,
  cameraVisible: false,
  currProduct: {} as ProductItem
})

const {
  loading,
  total,
  queryParams,
  modelList,
  columns,
  form,
  formRef,
  saveLoading,
  dialog,
  searchConfig,
  cameraVisible,
  currProduct
} = toRefs(state)

  // 初始化
  onMounted(() => {
    getModelList();
    getDeviceTypeList();
    getManufacturerList();
  })

  /**
   * 分页方法
   */
  function currentChange(val: paginationObject) {
    state.queryParams.currPage = val.page;
    state.queryParams.pageSize = val.limit;
    getModelList();
  }

  /**
   * 重置
   */
  function resetSearch() {
    state.queryParams = {
      currPage: 1,
      pageSize: 10,
      params: {
        name: '',
        manufacturerId: null
      }
    }
    getModelList();
  }

  // 获取型号列表
  async function getModelList() {
    state.loading = true
    // state.queryParams.params.manufacturerId = props.currManufacturer.id;
    const api = await proxy.$api();
    const res = await api.api.manufacturerRest.productList.request(state.queryParams);
    if(res && res.success) {
      state.total = res.result.total;
      state.modelList = res.result.list;
      state.loading = false;
    } else {
      state.loading = false;
      if(res) ElMessage.error(res.message);
    }
  }

  // 添加
  function addModel() {
    state.form.data = {};
    state.dialog = {
      title: '添加',
      visible: true,
      type: 'create',
      ico: ''
    }
  }

  // 保存
  function saveModel() {
    state.formRef.validate!(async (valid: any) => {
      if(valid) {
        if(state.form.data.manufacturerId) {
          state.form.data.manufacturer = state.searchConfig[1].options?.find(item => item.value === state.form.data.manufacturerId).label;
        }
        state.saveLoading = true;
        const api = await proxy.$api();
        const res = await api.api.manufacturerRest.saveProduct.request(state.form.data);
        if(res && res.success) {
          state.saveLoading = false;
          ElMessage.success(res.message);
          state.dialog.visible = false;
          getModelList();
        } else {
          state.saveLoading = false;
          if(res) ElMessage.error(res.message);
          // state.dialog.visible = false;
        }
      }
    })
  }

  // 编辑
  function updateModel(val:any) {
    state.form.data = { ...val.row }
    if(state.form.data.deviceParentTypeId) {
      getDeviceTypeListByParent(state.form.data.deviceParentTypeId);
    }
    state.dialog = {
      title: '编辑',
      visible: true,
      type: 'update',
      ico: 'icon-wenbenshuru'
    }
  }

  // 删除
  function deleteModel(val:any) {
     ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async () => {
        const api = await proxy.$api();
        const res = await api.api.manufacturerRest.deleteProduct.request({ id: val.row.id });
        if(res && res.success) {
          ElMessage.success(res.message);
          getModelList();
        } else {
          ElMessage.error(res.message);
        }
      })
  }

  // 获取设备大类
  async function getDeviceTypeList() {
    const api = await proxy.$api();
    const res = await api.api.deviceTypeRest.list.request({currPage: 1, pageSize: 999, params: {}});
    if(res && res.success) {
      const list = res.result.list.filter((item: any) => !item.parentId);
      state.form.list[2].options = list.map((itm: any) => ({label: itm.name, value: itm.id}));
    } else {
      ElMessage.error(res.message);
    }
  }

  // 设备大类改变时执行
  function deviceTypeParentChange(id: number) {
    getDeviceTypeListByParent(id);
    state.form.data.deviceTypeId = undefined;
  }

  // 添加下拉框 - 获取设备小类
  async function getDeviceTypeListByParent(id: number) {
    const api = await proxy.$api();
    const res = await api.api.deviceTypeRest.getSonListByParentId.request({currPage: 1, pageSize: 999, params: { id: id }});
    if(res && res.success) {
      state.form.list[3].options = res.result.map((item: any) => ({ label: item.name, value: item.id}));
    } else {
      ElMessage.error(res.message);
    }
  }

  // 改变设备类型获取供应商
  function changeDeviceType(val: any) {
    let deviceType = ref({label: ''});
    deviceType.value = state.form.list[3].options?.find((item:any) => item.value === val)
    state.form.data.deviceType = deviceType.value.label
  }

  // 获取厂商列表
  async function getManufacturerList() {
    const api = await proxy.$api();
    const res = await api.api.manufacturerRest.list.request({currPage: 1, pageSize: 9999, params: {}});
    if(res && res.success) {
      const list = res.result.list.map((item: any) => ({ label: item.name, value: item.id }))
      state.searchConfig[1].options = list;
      state.form.list[6].options = list;
    } else {
      ElMessage.error(res.message);
    }
  }

</script>
<style rel="stylesheet/scss" lang="scss" scoped>

</style>