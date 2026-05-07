<template>
  <!-- 测点详情弹框 -->
  <el-dialog title="测点配置" :modelValue="visible" :close-on-click-modal="false" @update:modelValue="updateShow" draggable class="el-dialog_two">
    <template #header v-if="ico">
      <div class="my-header">
        <i class="icon iconfont" :class="ico"></i>
        <h4>测点配置</h4>
      </div>
    </template>
    <!-- 查询 -->
    <search-bar v-model="queryParams" :list="searchConfig" @search="getMeasureList" @reset="resetSearch">
      <template #right>
        <div>
          <el-button type="primary" class="add" @click="addMeasure">
            添加
          </el-button>
        </div>
      </template>
    </search-bar>
    <!-- 表格 -->
    <!-- <table-list :columns="columns" :data="measureList" class="dataTable" :show-pagination="showPagination" :total="total"
      :expand="expand" :expand-list="expandList" :page-size="pageSize"></table-list> -->
    <el-table highlight-current-row :data="measureList" style="width: 100%;" :border="border" class="tableList" :tooltip-effect="'light'" stripe @expand-change="getMeasureAndConfig">
      <el-table-column type="expand" width="56px">
        <template #default="scope">
          <el-form label-position="left" inline class="demo-table-expand" requireAsteriskPosition="right">
            <el-form-item v-bind:style="{width: expandList[index].width}" :label="item.label" :key="index"
                          v-for="(item, index) in expandList">
              <span :title="scope.row[item.prop]" v-html="formatter(scope.row[item.prop],item.formatter,scope.row,item.filter,item.filterParams)" />
            </el-form-item>
          </el-form>
          <div class="status">
            <el-row class="item" v-for="(item, index) in configObject[scope.row.id]" :key="index">
              <el-col :span="3" class="index">
                <span>{{ index + 1 }}</span>
              </el-col>
              <el-col :span="7">
                <span class="label">值：</span>
                <span class="value">{{ item.value }}</span>
              </el-col>
              <el-col :span="7">
                <span class="label">释义：</span>
                <span class="value">{{ item.name }}</span>
              </el-col>
              <el-col :span="7">
                <span class="label">颜色：</span>
                <!-- <div style="width: 25px;height: 10px;display: inline-block;margin-right: 5px;" :style="{'background': item.warnColor}"></div> -->
                <span class="value">{{ item.warnColor }}</span>
              </el-col>
            </el-row>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="测点名称" prop="name" show-overflow-tooltip/>
      <el-table-column label="测点code" prop="code" show-overflow-tooltip/>
      <el-table-column label="测点类型" prop="type" :formatter="typeFormatter" show-overflow-tooltip/>
      <el-table-column label="操作" fixed="right" width="118" class="operList">
        <template #default="scope">
          <span v-for="(key, num) in operateList" :key="num">
            <el-tooltip :content="key.label"
                        placement="top"
                        effect="light"
                        >
              <i style="cursor: pointer;"
              :style="num === 1?'':'padding-right:5px;'"
                  class="icon iconfont projectColor pointer"
                  :class="key.class"
                  v-buttonPrivilege="key.privilege"
                  @click="key.click(scope)" />
            </el-tooltip>
          </span>
        </template>
      </el-table-column>
    </el-table>
    <!-- 添加弹框 -->
    <el-dialog :title="dialog.title" v-model="dialog.visible" :close-on-click-modal="false" draggable class="el-dialog_fourH el-dialog_measure">
      <template #header v-if="dialog.ico">
        <div class="my-header">
          <i class="icon iconfont" :class="dialog.ico"></i>
          <h4>{{ dialog.title }}</h4>
        </div>
      </template>
      <s-form
        :list="form.list"
        v-model="form.data.measurePoint"
        :isEdit="form.isEdit"
        :formRef="formRef"
        label-width="100px"
        label-position="top"
        requireAsteriskPosition="right"
        class="el-form_fourH"
      />
      <EditTable
        :title="'状态值'"
        v-model:tableData="form.data.configList"
        v-if="form.data.measurePoint && form.data.measurePoint.type === 'status'"
      />
      <template #footer>
        <div class="dialog-footer dialog-footer_center">
          <el-button @click="dialog.visible=false">取 消</el-button>
          <el-button type="primary" :loading="saveLoading" @click="save">保存</el-button>
        </div>
      </template>
    </el-dialog>
  </el-dialog>
</template>
<script lang="ts">
export default {
  name: 'measure'
}
</script>
<script setup lang="ts">
import { getNameByCode } from '@/utils';
import { FormConfig, FormRef, MeasurePageResult } from '@/types';
import { reactive, toRefs, getCurrentInstance, onMounted, ref, watch } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import useStore from '@/store';
import { api } from '@/api/api';
import { Rule } from 'async-validator';

const { proxy }: any = getCurrentInstance();
const { app } = useStore();

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  deviceTypeId: {
    type: Number,
    required: true
  },
  ico: {
    type: String,
    default: ''
  }
})
const emit = defineEmits(['update:visible'])

const state = reactive({
  // 查询
  searchConfig: [
    {
      tag: 'el-input',
      prop: 'name',
      placeholder: '测点名称',
      maxlength: '255',
      clearable: true
    },
    {
      tag: 's-select',
      prop: 'type',
      placeholder: '请选择测点类型',
      options: app.dictMap['measure_type'].map((i: any) => ({ label: i.name, value: i.code})),
      clearable: true
    }
  ] as FormConfig,
  queryParams: {
    name: '',
    type: '',
    id: 0
  } as api.MeasurePointQueryDto,
  operateList: [
    {
      class: 'icon-wenbenshuru',
      label: '编辑',
      privilege: 'P_sblx_bjcd',
      click(scope: any) {
        updateMeasure(scope)
      }
    },
    {
      class: 'icon-shanchu1',
      label: '删除',
      privilege: 'P_sblx_sccd',
      click(scope: any) {
        deleteMeasure(scope)
      }
    }
  ],
  measureList: [] as MeasurePageResult,
  // 添加
  dialog: {
    title: '添加',
    visible: false,
    type: 'create',
    ico: ''
  },
  border: true,
  saveLoading: false,
  form: {
    list: [{
      tag: 'el-input',
      prop: 'name',
      label: '测点名称',
      span: 6,
      placeholder: '请输入测点名称',
      maxlength: '255',
      rules: [{ required: true, message: '测点名称不能为空'}]
    }, {
      tag: 'el-input',
      prop: 'code',
      label: '测点编码',
      span: 6,
      offset: 0.5,
      placeholder: '请输入测点编码',
      maxlength: '255',
      rules: [{ required: true, message: '测点编码不能为空'}]
    }, {
      tag: 's-select',
      prop: 'type',
      label: '测点类型',
      span: 6,
      offset: 0.5,
      placeholder: '请选择测点类型',
      options: app.dictMap['measure_type'].map((i: any) => ({ label: i.name, value: i.code})),
      rules: [{ required: true, message: '测点类型不能为空'}],
      onChange: changeHandle
    }, {
      tag: 'el-input',
      prop: 'unit',
      label: '单位',
      span: 5.5,
      placeholder: '请输入单位',
      maxlength: '30',
      rules: [{ required: true, message: '单位不能为空'}]
    }, {
      tag: 'el-input',
      prop: 'maxLimit',
      label: '上限值',
      span: 6,
      maxlength: '30',
      type: 'number',
      // min: '0',
      placeholder: '请输入上限值',
      rules: [{validator: validatePass1(), trigger: 'blur'}]
    }, {
      tag: 'el-input',
      prop: 'minLimit',
      label: '下限值',
      span: 6,
      offset: 0.5,
      maxlength: '30',
      type: 'number',
      // min: '0',
      placeholder: '请输入下限值',
      rules: [{validator: validatePass2(), trigger: 'blur'}]
    }, {
      tag: 'el-input',
      prop: 'maxValue',
      label: '最大值',
      span: 6,
      offset: 0.5,
      maxlength: '30',
      type: 'number',
      // min: '0',
      placeholder: '请输入最大值',
      rules: [{validator: validatePass3(), trigger: 'blur'}]
    }, {
      tag: 'el-input',
      prop: 'minValue',
      label: '最小值',
      span: 5.5,
      maxlength: '30',
      type: 'number',
      // min: '0',
      placeholder: '请输入最小值',
      rules: [{validator: validatePass4(), trigger: 'blur'}]
    }, {
      tag: 'el-input',
      prop: 'period',
      label: '采集周期',
      span: 5,
      maxlength: '255',
      placeholder: '请输入采集周期'
    }, {
      tag: 'el-input',
      prop: 'standard',
      label: '基准值',
      span: 18,
      offset: 1,
      maxlength: '255',
      placeholder: '请输入基准值'
    }] as FormConfig,
    // data: {} as api.MeasurePoint,
    data: {
      configList: [] as Array<api.MeasurePointConfig>,
      measurePoint: {} as api.MeasurePoint
    } as api.MeasureAndConfigDto,
    isEdit: true
  },
  formRef: {} as FormRef,
  expand: false,
  expandList: [
    {
      label: '测点名称',
      prop: 'name',
      width: '242px',
      formatter: null
    },
    {
      label: '测点code',
      prop: 'code',
      width: '242px',
      formatter: null
    },
    {
      label: '上限值',
      prop: 'maxLimit',
      width: '242px',
      formatter: null
    },
    {
      label: '最大值',
      prop: 'maxValue',
      width: '100px',
      formatter: null
    },
    {
      label: '下限值',
      prop: 'minLimit',
      width: '242px',
      formatter: null
    },
    {
      label: '最小值',
      prop: 'minValue',
      width: '242px',
      formatter: null
    },
    {
      label: '采集周期',
      prop: 'period',
      width: '242px',
      formatter: null
    },
    {
      label: '基准值',
      prop: 'standard',
      width: '100px',
      formatter: null
    },
    {
      label: '测点类型',
      prop: 'type',
      filter: getNameByCode,
      width: '242px',
      filterParams: ['measure_type'],
      formatter: null
    },
    {
      label: '单位',
      prop: 'unit',
      width: '242px',
      formatter: null
    }
  ]
})

const {
  searchConfig,
  queryParams,
  operateList,
  measureList,
  dialog,
  border,
  saveLoading,
  form,
  formRef,
  expand,
  expandList
} = toRefs(state)

  function updateShow(val: boolean) {
    emit('update:visible', val)
  }

  onMounted(() => {

  })

  watch(
    () => props.visible,
    (newVal) => {
      if(newVal) {
        getMeasureList();
      }
    },
    {
      deep: true,
      immediate: true
    }
  )
  // 大小比较校验
  function validatePass1() {
    return (rule:Rule, value:string, callback:any) => {
      if (state.form.data.measurePoint && state.form.data.measurePoint.minLimit && state.form.data.measurePoint.minLimit >= Number(value) ) {
        callback(new Error('上限值应大于下限值'))
      } else {
        callback()
      }
    }
  }
  function validatePass2() {
    return (rule:Rule, value:string, callback:any) => {
        if (state.form.data.measurePoint && state.form.data.measurePoint.maxLimit && state.form.data.measurePoint.maxLimit <= Number(value) ) {
        callback(new Error('下限值应小于上限值'))
      } else {
        callback()
      }
    }
  }
  function validatePass3() {
    return (rule:Rule, value:string, callback:any) => {
      if ((state.form.data.measurePoint && state.form.data.measurePoint.minValue && state.form.data.measurePoint.minValue >= Number(value))
      || (state.form.data.measurePoint && state.form.data.measurePoint.maxLimit && Number(value) >= state.form.data.measurePoint.maxLimit) ) {
        callback(new Error('最大值应大于最小值小于上限值'))
      } else {
        callback()
      }
    }
  }
  function validatePass4() {
    return (rule:Rule, value:string, callback:any) => {
      if ((state.form.data.measurePoint && state.form.data.measurePoint.maxValue && state.form.data.measurePoint.maxValue <= Number(value))
      || (state.form.data.measurePoint && state.form.data.measurePoint.minLimit && Number(value) <= state.form.data.measurePoint.minLimit) ) {
        callback(new Error('最小值应小于最大值大于下限值'))
      } else {
        callback()
      }
    }
  }

  // 查询
  async function getMeasureList() {
    state.queryParams.id = props.deviceTypeId;
    const api = await proxy.$api();
    const res = await api.api.deviceTypeRest.measureList.request(state.queryParams);
    if(res && res.success) {
      state.measureList = res.result;
    } else {
      ElMessage.error(res.message)
    }
  }

  function changeHandle(val: any) {
    console.log(val,'sssssss')
    if(!state.form.data.measurePoint?.id) {
      state.form.data.configList = [];
    }
  }

  // 获取单个测点及测点配置
  let configObject = ref<Record<number, api.MeasurePointConfig[]>>({});
  async function getMeasureAndConfig(row: any) {
    if(configObject.value[row.id] === undefined) {
      const api = await proxy.$api();
      const res = await api.api.deviceTypeRest.saveMeasureAndConfig.request({id: row.id});
      if(res && res.success) {
        configObject.value[row.id] = state.form.data.configList = res.result.configList;
      }
    } else {
      state.form.data.configList = configObject.value[row.id];
    }
  }

  // 重置
  function resetSearch() {
    state.queryParams = {
      name: '',
      type: '',
      id: 0
    }
    getMeasureList();
  }

  // 添加
  function addMeasure(val: any) {
    state.form.data = {
      configList: [],
      measurePoint: {}
    };
    state.dialog = {
      title: '添加',
      visible: true,
      type: 'create',
      ico: 'icon-tianjia1'
    }
  }

  // 保存
  function save() {
    state.formRef.validate!(async (valid:any) => {
      if(valid) {
        if(state.form.data.measurePoint?.id) {
          /**
           * 判断测点类型是否由状态值改为其它值
           *  是：判断状态值数据原来有值，现在为空
           */
          if(state.form.data.measurePoint?.type !== 'status' && state.form.data.configList && state.form.data.configList.length > 0) {
            ElMessageBox.confirm('已经添加了状态值，确定要删除吗？', '警告', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              type: 'warning',
              customClass: 'warning',
            })
              .then(async () => {
                await postSaveMeasureAndConfig();
              })
              .catch(() => {

              })
          } else {
            await postSaveMeasureAndConfig();
          }
        } else {
          await postSaveMeasureAndConfig();
        }
      }
    })
  }

  // 保存调接口
  async function postSaveMeasureAndConfig() {
    state.saveLoading = true;
    if(state.form.data.measurePoint) state.form.data.measurePoint.deviceTypeId = props.deviceTypeId;
    if(state.form.data.measurePoint?.type !== 'status') state.form.data.configList = [];
    state.form.data.configList?.forEach((item: api.MeasurePointConfig) => {
      if(!item.measurePointId) {
        delete item.recordCreateDate
        if(state.form.data.measurePoint?.id) item.measurePointId = state.form.data.measurePoint.id;
      }
    })
    const api = await proxy.$api();
    const res = await api.api.deviceTypeRest.postSaveMeasureAndConfig.request(state.form.data);
    if(res && res.success) {
      if(state.form.data.configList) {
        configObject.value[res.result.id] = [...state.form.data.configList];
      }
      state.saveLoading = false;
      ElMessage.success(res.message);
      state.dialog.visible = false;
      getMeasureList();
    } else {
      state.saveLoading = false;
      if(res) ElMessage.error(res.message);
      // state.dialog.visible = false;
    }
  }

  // 编辑
  async function updateMeasure(val: any) {
    await getMeasureAndConfig(val.row);
    state.form.data.measurePoint = {...val.row}
    state.dialog = {
      title: '编辑',
      visible: true,
      type: 'update',
      ico: 'icon-wenbenshuru'
    }
  }

  // 删除
  function deleteMeasure(val: any) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async () => {
        const api = await proxy.$api();
        const res = await api.api.deviceTypeRest.deleteMeasure.request({id: val.row.id});
        if(res && res.success) {
          ElMessage.success(res.message);
          getMeasureList();
        } else {
          ElMessage.error(res.message);
        }
      })
  }

  // expand中数据展示
  function formatter(value: any, formatter: any, row: any, filter: any, filterParams: any) {
    if (!formatter) {
      if (filter) {
        if (filterParams) {
          const tempArr = [value, ...filterParams]
          return filter(...tempArr)
        } else {
          return filter(value)
        }
      }
      return value
    } else {
      return formatter(row)
    }
  }

  // 测点类型formatter
  const typeFormatter = (row:any) => {
    const list = app.dictMap['measure_type'].filter((item: any) => item.code === row.type);
    if(list.length > 0) {
      return list[0].name
    }
  }


</script>
<style lang="scss">
.el-dialog_measure {
  .el-dialog__body {
    .el-form {
      .el-row {
        .el-col-18 {
          flex: 0 0 73.5% !important;
        }
      }
    }
  }
}
</style>
<style lang="scss" rel="stylesheet/scss" scoped>
// @use 'sass:map';
// @use '@/styles/elementVar.scss' as *;
:deep(.el-form-item--default) {
  margin-top: 15px;
}
:deep(.el-form-item--default:nth-child(3)), :deep(.el-form-item--default:nth-child(4)) {
   margin-top: 0;
}
:deep(.el-form-item__content){
  color:#8A969C !important;
  span {
    overflow:hidden;//超出一行文字自动隐藏
    text-overflow:ellipsis;//文字隐藏后添加省略号
    white-space:nowrap;//强制不换行
  }
}
:deep(.el-form-item__label){
  line-height: 32px !important;
}

:deep(.el-table) {
  tbody tr:hover > td {
    background: var(--el-bg-color-input) !important;
    color:var(--el-text-color-secondary) !important;
    i {
      color:var(--el-text-color-secondary) !important;
    }
    .iconfont {
      // color: map.get($icon-color, '') !important;
      color: var(--icon-color-default) !important;
    }
  }
}

:deep(.el-table__expand-icon){
      margin-left: -34px !important;
    }
:deep(.el-table__expand-icon--expanded .el-icon) {
  transform: rotate(90deg);
}
:deep(.el-table--border .el-table__inner-wrapper tr td:last-child){
  .cell {
    padding: 0 68px 0 12px !important;
  }

}
:deep(.el-table__expanded-cell) {
  background-color: rgba(230,240,255,0.7) !important;
}
.tableList {
  min-height: 300px;
  margin-bottom: 20px;

  .status {
    padding: 10px 30px 30px 30px;

    .item {
      line-height: 42px;
      background: rgba(255,255,255,0.81);
      border-radius: 8px;
      font-size: 14px;
      font-weight: 400;
      margin-bottom: 6px;

      .index {
        font-weight: 700;
        color: var(--el-text-color-secondary);

        span {
          padding-left: 20px;
          display: inline-block;
        }
      }
      .label {
        color: var(--el-text-color-placeholder);
      }
      .value {
        color: var(--el-text-color-secondary);
      }
    }
  }
}

.table-edit {
  margin-top: 30px;
}

.demo-table-expand {
  font-size: 0;
  padding-left: 68px;
}

.demo-table-expand .el-form-item__label {
  color: var(--el-text-color-special) !important;
}

.demo-table-expand .el-form-item {
  margin-right: 0;
  margin-bottom: 0;

}

.el-table__cell.el-table__expanded-cell {
  padding: 20px 50px;
}

.el-table__row {
  td {
    height: 50px;
  }
}

.el-table th {
  height: 50px;
}

.el-table thead {
  color: var(--el-text-color-regular);
}
</style>
