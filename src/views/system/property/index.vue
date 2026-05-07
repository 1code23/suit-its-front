<template>
  <div class="app-container">
    <MyCard title="系统参数配置">
      <search-bar v-model="queryParams.params" :list="searchConfig" @search="getData" @reset="resetSearch">
        <template #right>
          <div>
            <el-button type="primary" class="add" @click="addProperty">
              添加
            </el-button>
          </div>
        </template>
      </search-bar>
      <table-list  highlight-current-row :columns="columns" :data="propertyList" :loading="loading" :tooltip-effect="'light'" stripe></table-list>
      <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="pageSizes" @pagination="currentChange"></Pagination>
    </MyCard>
    <!-- 添加弹框 -->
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
      <p class="uploadPic">上传图片</p>
      <div class="uploadP">
        <!-- 上传组件 -->
        <el-upload
          ref="singleUploadRef"
          action=""
          class="single-uploader"
          :show-file-list="false"
          :before-upload="handleBeforeUpload"
          :on-change="fileChange"
          :auto-upload="false"
        >
          <img v-if="form.data.value && form.data.value.indexOf('https') >= 0" :src="form.data.value" class="single-uploader__image" />
          <el-icon v-else class="single-uploader__plus">
            <Plus />
          </el-icon>

          <!-- 删除图标 -->
          <el-icon
            v-if="form.data.value && form.data.value.indexOf('https') >= 0"
            class="single-uploader__remove"
            @click.stop="handleRemove()"
          >
            <Close />
          </el-icon>
        </el-upload>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialog.visible=false">取 消</el-button>
          <el-button type="primary" v-show="form.isEdit" :loading="saveLoading" @click="saveProperty">保存</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 查看弹框 -->
    <el-dialog v-model="dialog_look.visible" :close-on-click-modal="false" draggable class="dialog_look">
      <template #header>
        <div class="my-header">
          <i class="icon iconfont icon-yulan1"></i>
          <h4>{{ dialog_look.title }}</h4>
        </div>
      </template>
      <s-form
        :list="form.list_look"
        v-model="form.data"
        :isEdit="form.isEdit"
        :formRef="formRef"
        label-width="100px"
        label-position="top"
        requireAsteriskPosition="right"
      />
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialog_look.visible=false">取 消</el-button>
          <el-button type="primary" v-show="form.isEdit" :loading="saveLoading" @click="saveProperty">保存</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>
<script lang="ts">
export default {
  name: 'property'
}
</script>
<script setup lang="ts">
import { onMounted, reactive, toRefs, getCurrentInstance, h } from 'vue'
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types'
import { api } from '@/api/api';
import { FormConfig, FormRef, paginationObject, PropertyPageResult, PropertyQueryParam } from '@/types';
import { ElMessage, ElMessageBox, UploadRawFile } from 'element-plus';
import { parseTime } from '@/utils';
import useStore from '@/store';
const { app } = useStore();

const { proxy }:any = getCurrentInstance();

const state = reactive({
  loading: false,
  total: 0,
  pageSizes: [10, 15, 50, 100],
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {
      name: null,
      code: null
    }
  } as PropertyQueryParam,
  searchConfig: [
    {
      tag: 'el-input',
      prop: 'name',
      placeholder: '名称',
      maxlength: '255',
      clearable: true
    },
    {
      tag: 'el-input',
      prop: 'code',
      placeholder: '编码',
      maxlength: '255',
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
      prop: 'name',
      label: '名称'
    },
    {
      prop: 'code',
      label: '编码'
    },
    {
      prop: 'value',
      label: '值',
      // width: 150
    },
    {
      prop: 'description',
      label: '描述'
    },
    {
      prop: 'recordUpdateDate',
      label: '更新时间',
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
      width: 195,
      list: [ 
        {
          class: 'icon-details_fill',
          label: '查看',
          click(scope: any) {
            state.form.isEdit = false
            state.form.data = {...scope.row}
            state.dialog_look.visible = true
            state.dialog_look.title = '查看'
          }
        },       
        {
          class: 'icon-wenbenshuru',
          label: '编辑',
          click(scope: any) {
            edit(scope);
          }
        },
        {
          class: 'icon-shuaxin',
          label: '刷新',
          click(scope: any) {
            refresh(scope)
          }
        },
        {
          class: 'icon-shanchu1',
          label: '删除',
          click(scope: any) {
            deleteProperty(scope)
          }
        }
      ]
    }
  ] as TableColumnCtx,
  propertyList: [] as PropertyPageResult[],
  // 弹框
  dialog: {
    title: '添加',
    visible: false,
    type: 'create',
    ico: '',
  },
  dialog_look: {
    title: '查看',
    visible: false,
    type: 'look'
  },
  form: {
    list:[{
      tag: 'el-input',
      prop: 'name',
      label: '名称',
      span: 24,
      placeholder: '请输入名称',
      width: 300,
      maxlength: '255',
      rules: [{ required: true, message: '名称不能为空'}]
    },{
      tag: 'el-input',
      prop: 'code',
      label: '编码',
      span: 24,
      placeholder: '请输入编码',
      maxlength: '255',
      rules: [{ required: true, message: '编码不能为空'}]
    },{
      tag: 'el-input',
      prop: 'value',
      label: '值',
      span: 24,
      placeholder: '请输入值',
      rules: [{ required: true, message: '值不能为空'}]
    },{
      tag: 'el-input',
      prop: 'description',
      label: '描述',
      span: 24,
      type: 'textarea',
      width: 500,
      maxlength: "255",
      placeholder: '请描述参数用途'
    }] as FormConfig,
    list_look:[{
      tag: 'el-input',
      prop: 'name',
      label: '名称',
      span: 12,
      placeholder: '请输入名称',
      width: 300,
      maxlength: '255',
    },{
      tag: 'el-input',
      prop: 'code',
      label: '编码',
      span: 12,
      placeholder: '请输入编码',
      maxlength: '255',
    },{
      tag: 'el-input',
      prop: 'value',
      label: '值',
      span: 24,
      placeholder: '请输入值',
    },{
      tag: 'el-input',
      prop: 'description',
      label: '描述',
      span: 24,
      type: 'textarea',
      width: 500,
      maxlength: "255",
      placeholder: ''
    }] as FormConfig,
    data: {} as api.SysProperty,
    isEdit: true
  },
  formRef: {} as FormRef,
  saveLoading: false,
  imgUrl: ''
})
const {
  loading,
  total,
  pageSizes,
  queryParams,
  searchConfig,
  columns,
  propertyList,
  dialog,
  dialog_look,
  form,
  formRef,
  saveLoading,
  imgUrl
} = toRefs(state)

  // 初始化
  onMounted(() => {
    getData();
  })

  async function fileChange(file:any) {
    const ext = file.name.substring(file.name.lastIndexOf('.') + 1)
    const extension =
      ext === 'jpg' || ext === 'png' || ext === 'webp' || ext === 'gif'
    if (!extension) {
        ElMessage.error('只能上传图片')
        return false
    }
    const isLt2M = file.size / 1024 / 1024 < 2;
    if (!isLt2M) {
      ElMessage.error('上传图片不能大于2M');
      return false
    }
    const formdata = new FormData()
    formdata.append('attach', file.raw)
    const api = await proxy.$api();
    const res = await api.api.docRest.uploadImg.request(formdata);
    if (res.result) {
      state.imgUrl = res.result
      state.form.data.value = app.fileUrl + 'img/' + state.imgUrl
    } else {
      ElMessage.error(res.message);
    }
    return true
  }
/**
 * 删除图片
 *
 * @param fileUrl
 */
async function handleRemove() { 
    // deleteFile(fileUrl);
    state.imgUrl = ''; // 这里会触发imgUrl的computed的set方法
    state.form.data.value = ''
}
/**
 * 在 before-upload 钩子中限制用户上传文件的格式和大小
 */
function handleBeforeUpload(file: UploadRawFile) {
  const testmsg = /^image\/(jpeg|png|jpg)$/.test(file.type)
  const isLt2M = file.size / 1024 / 1024 < 2;
  if(!testmsg) {
    ElMessage.warning('请上传图片');
  }
  if (!isLt2M) {
    ElMessage.warning('上传图片不能大于2M');
  }
  return true;
}
  /**
   * 分页方法
   */
  function currentChange(val: paginationObject) {
    state.queryParams.currPage = val.page;
    state.queryParams.pageSize = val.limit;
    getData();
  }

  // 查询
  async function getData() {
    if(state.queryParams.params.name === '') state.queryParams.params.name = null
    if(state.queryParams.params.code === '') state.queryParams.params.code = null
    state.loading = true
    const api = await proxy.$api();
    const res = await api.api.sysPropertyRest.list.request(state.queryParams);
    if(res && res.success) {
      state.propertyList = res.result.list;
      state.total = res.result.total;
      state.loading = false;
    }else {
      state.loading = false;
      if(res) ElMessage.error(res.message);
    }
  }

  /**
   * 重置
   */
  function resetSearch() {
    state.queryParams = {
      currPage: 1,
      pageSize: 10,
      params: {
        name: null,
        code: null
      }
    }
    getData();
  }

  // 添加
  function addProperty() {
    state.form.isEdit = true
    state.form.data = {}
    state.dialog = {
      title: '添加',
      visible: true,
      type: 'create',
      ico: 'icon-tianjia1'
    }
  }

  // 保存
  function saveProperty() {
    state.formRef.validate!(async (valid: any) => {
      if(valid) {
        if(state.imgUrl) {
          state.form.data.value = app.fileUrl + 'img/' + state.imgUrl
        }
        state.saveLoading = true;
        const api = await proxy.$api();
        const res = await api.api.sysPropertyRest.save.request(state.form.data);
        if(res && res.success) {
          state.saveLoading = false;
          ElMessage.success(res.message);
          state.dialog.visible = false;
          getData();
        } else {
          state.saveLoading = false;
          if(res) ElMessage.error(res.message);
          // state.dialog.visible = false;
        }
      }
    })
  }

  // 编辑
  function edit(val: any) {
    state.form.isEdit = true
    state.form.data = {...val.row}
    state.dialog = {
      title: '编辑',
      visible: true,
      type: 'update',
      ico: 'icon-wenbenshuru'
    }
  }

  // 删除
  function deleteProperty(val: any) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async () => {
        const api = await proxy.$api();
        const res = await api.api.sysPropertyRest.remove.request({ id: val.row.id });
        if(res && res.success) {
          ElMessage.success(res.message);
          getData();
        } else {
          ElMessage.error(res.message);
        }
      })
  }

  // 更新
  async function refresh(val: any) {
    const api = await proxy.$api();
    const res = await api.api.sysPropertyRest.refresh.request({ id: val.row.id });
    if(res && res.success) {
      ElMessage.success(res.message);
    } else {
      ElMessage.error(res.message);
    }
  }
</script>
<style lang="scss" scoped>
// @use 'sass:map';
// @use '@/styles/elementVar.scss' as *;
  .uploadPic {
    font-weight: 400;
    color: var(--el-text-color-secondary);
    font-size: 14px;
    line-height: 19px;
    margin: 30px 0 12px;
  }
  .uploadP {
  width: 100%;
  height: 125px;
  border: 1px solid var(--el-border-color);
  border-radius: 4px;
  padding: 8px;
  // margin-top: 30px;
  .single-uploader {
    border: 1px dashed var(--el-border-color);
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: var(--el-transition-duration-fast);
    text-align: center;
    width: 108px;
    height: 108px;
    &:hover {
      border-color: var(--el-color-primary);
    }

    :deep(.el-upload) {
      width: 108px !important;
      height: 108px !important;
    }

    .el-upload, .el-upload .el-icon.avatar-uploader-icon {
      width: 108px !important;
      height: 108px !important;
    }

    &__image {
      width: 146px;
      height: 146px;
      display: block;
    }

    &__plus {
      width: 146px;
      // height: 157px;
      height: 146px;
      font-size: 28px;
      // color: map.get($icon-color, '');
      color:var(--icon-color-default);
      text-align: center;
    }

    &__remove {
      font-size: 12px;
      color: var(--el-color-error) !important;
      margin-top: 0px !important;
      position: absolute;
      right: 0;
      top: 0;
      color: var(--el-color-primary);
    }
  }
}
</style>