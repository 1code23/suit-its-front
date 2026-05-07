<template>
  <div class="app-container">
    <MyCard title="厂商管理">
      <search-bar v-model="queryParams.params" :list="searchConfig" @search="getManufacturerList" @reset="resetSearch">
        <template #right>
          <div>
            <el-button type="primary" class="add" @click="addManufacturer">
              添加
            </el-button>
          </div>
        </template>
      </search-bar>
      <table-list  highlight-current-row :columns="columns" :data="data" :loading="loading" @sort-change="changeTableSort" :tooltip-effect="'light'" stripe/>
      <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="pageSizes" @pagination="currentChange"></Pagination>
    </MyCard>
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
      <p style="margin-bottom:12px;margin-top:30px;color:#555555;">厂商地址</p>
      <PositionSelect :title="dialog.title" :location="form.data.location" :isChoose="isChoose" @getLocation="getLocation" v-if="dialog.visible"/>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialog.visible=false">取 消</el-button>
          <el-button type="primary" :loading="saveLoading" @click="saveManufacturer">保存</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>
<script lang="ts">
export default {
  name: 'manufacturer'
}
</script>
<script setup lang="ts">
import { onMounted, reactive, toRefs, getCurrentInstance, h } from 'vue'
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types'
import { FormConfig, FormRef, ManufacturerPageResult, ManufacturerQueryParam, paginationObject } from '@/types';
import { ElMessage, ElMessageBox } from 'element-plus';
import { api } from '@/api/api';

const { proxy }: any = getCurrentInstance();

const state = reactive({
  loading: false,
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {
      name: '',
      code: ''
    },
    sortRule: ''
  } as ManufacturerQueryParam,
  total: 0,
  pageSizes: [10, 15, 50, 100],
  searchConfig: [
    {
      tag: 'el-input',
      prop: 'name',
      placeholder: '厂商名称',
      maxlength: "30",
      clearable: true
    },
    {
      tag: 'el-input',
      prop: 'code',
      placeholder: '厂商编码',
      maxlength: "30",
      clearable: true
    }
  ] as FormConfig,
  columns: [
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
    {
      label: '厂商名称',
      prop: 'name',
      sortable: 'custom'
    },
    {
      label: '厂商编码',
      prop: 'code'
    },
    {
      label: '厂商电话',
      prop: 'phone'
    },
    {
      label: '厂商地址',
      prop: 'address'
    },
    {
      label: '联系人',
      prop: 'contact'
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
            editManufacturer(scope);
          }
        },
        {
          class: 'icon-shanchu1',
          label: '删除',
          click(scope: any) {
            deleteManufacturer(scope);
          }
        },
        // {
        //   class: 'icon-guigexinghao',
        //   label: '型号',
        //   click(scope: any) {
        //     state.currManufacturer = scope.row
        //     state.modelVisible = true
        //   }
        // }
      ]
    }
  ] as TableColumnCtx,
  data: [] as ManufacturerPageResult[],
  dialog: {
    title: '添加供应商',
    visible: false,
    type: 'create',
    ico: ''
  },
  saveLoading: false,
  form: {
    list: [{
      tag: 'el-input',
      prop: 'name',
      label: '厂商名称',
      span: 24,
      placeholder: '请输入名称',
      maxlength: "30",
      rules: [{ required: true, message: '名称不能为空'}]
    }, {
      tag: 'el-input',
      prop: 'code',
      label: '厂商编码',
      span: 24,
      placeholder: '请输入编码',
      maxlength: "30",
      rules: [{ required: true, message: '编码不能为空'}]
    }, {
      tag: 'el-input',
      prop: 'phone',
      label: '厂商电话',
      span: 24,
      maxlength: "30",
      placeholder: '请输入厂商电话'
    }, {
      tag: 'el-input',
      prop: 'contact',
      label: '联系人',
      span: 24,
      maxlength: "30",
      placeholder: '请输入联系人'
      }
      // , {
      // tag: 'el-input',
      // prop: 'address',
      // label: '厂商地址',
      // span: 24,
      // type: 'textarea',
      // maxlength: "30",
      // placeholder: '请输入厂商地址'
      // }
    ] as FormConfig,
    data: {} as api.Manufacturer,
    isEdit: true
  },
  formRef: {} as FormRef,
  modelVisible: false,
  currManufacturer: {} as any,
  isChoose: false,
})

const {
  loading,
  queryParams,
  total,
  pageSizes,
  searchConfig,
  columns,
  data,
  dialog,
  saveLoading,
  form,
  formRef,
  modelVisible,
  currManufacturer,
  isChoose
} = toRefs(state)

  // 初始化
  onMounted(() => {
    getManufacturerList();
  })

  // 排序
  function changeTableSort(column: any) {
    const sort = column.order === 'ascending' ? 'asc' : 'desc';
    state.queryParams.sortRule = column.prop + ':' + sort;
    getManufacturerList();
  }

  /**
   * 分页方法
   */
  function currentChange(val: paginationObject) {
    state.queryParams.currPage = val.page;
    state.queryParams.pageSize = val.limit;
    getManufacturerList();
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
        code: ''
      }
    }
    getManufacturerList();
  }

  // 获取厂商列表
  async function getManufacturerList() {
    state.loading = true;
    const api = await proxy.$api();
    const res = await api.api.manufacturerRest.list.request(state.queryParams);
    if(res && res.success) {
      state.total = res.result.total;
      state.data = res.result.list;
      state.loading = false;
    } else {
      state.loading = false;
      if(res) ElMessage.error(res.message);
    }
  }
  // 地址
  function getLocation(val: any) {
    state.form.data.location = val;
    state.form.data.streetId = val.streetId;
    state.form.data.longitude = val.longitude;
    state.form.data.latitude = val.latitude;
    state.form.data.cityId = val.cityId;
    state.form.data.countyId = val.countyId;
    state.form.data.provinceId = val.provinceId;
    state.form.data.detailAddress = val.detailAddress;
    state.form.data.address = val.address;
  }

  // 添加
  function addManufacturer() {
    state.form.data = {}
    state.dialog = {
      title: '添加供应商',
      visible: true,
      type: 'create',
      ico: 'icon-tianjia1'
    }
  }

  // 保存
  function saveManufacturer() {
    state.formRef.validate!(async (valid: any) => {
      if(valid) {
        state.saveLoading = true;
        const api = await proxy.$api();
        const res = await api.api.manufacturerRest.save.request(state.form.data);
        if(res && res.success) {
          state.saveLoading = false;
          ElMessage.success(res.message);
          state.dialog.visible = false;
          getManufacturerList();
        } else {
          state.saveLoading = false;
          if(res) ElMessage.error(res.message);
          // state.dialog.visible = false;
        }
      }
    })
  }

  // 编辑
  function editManufacturer(val:any) {
    state.form.data = { ...val.row }
    state.dialog = {
      title: '编辑供应商',
      visible: true,
      type: 'update',
      ico: 'icon-wenbenshuru'
    }
  }

  // 删除
  function deleteManufacturer(val:any) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async () => {
        const api = await proxy.$api();
        const res = await api.api.manufacturerRest.remove.request({ id: val.row.id });
        if(res && res.success) {
          ElMessage.success(res.message);
          getManufacturerList();
        } else {
          ElMessage.error(res.message);
        }
      })
  }
</script>
