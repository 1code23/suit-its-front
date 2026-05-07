<template>
  <div class="app-container">
    <MyCard title="设备系统">
      <search-bar v-model="params" :list="searchConfig" @search="searchFun" @reset="resetSearch">
        <template #right>
          <div>
            <el-button type="primary" class="add" @click="addDS">
              添加
            </el-button>
          </div>
        </template>
      </search-bar>
      <table-list  highlight-current-row @expand-change="expandChange" :row-class-name="tableRowClass"  :rowKey="'id'" :columns="columns" :data="deviceSystemList" :loading="loading" class="treeTable" :tooltip-effect="'light'"/>
    </MyCard>
    <!-- 添加弹框 -->
    <el-dialog :title="dialog.title" v-model="dialog.visible" :close-on-click-modal="false" draggable @close="close">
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
      <div class="upload">
        <p>图片(与设备相关的各类图片)</p>
        <el-upload
          action="#"
          ref="uploadRef"
          :auto-upload="false"
          :http-request="upload"
          :limit="3"
          :on-remove="handleRemove"
          multiple
          :on-change="handleChangePic"
          :file-list="imgList"
          list-type="picture-card"
        >
          <el-icon class="avatar-uploader-icon"><Plus /></el-icon>
        </el-upload>
      </div>
      <template #footer>
        <div class="dialog-footer" >
          <el-button @click="dialog.visible=false">取 消</el-button>
          <el-button type="primary" :loading="saveLoading" @click="saveDS">保存</el-button>
        </div>
      </template>
    </el-dialog>     
  </div> 
</template>
<script lang="ts">
export default {
  name: 'deviceSystem'
}
</script>
<script setup lang="ts">
import { getCurrentInstance, onMounted, reactive, ref, toRefs, h } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import {api} from '@/api/api';
import { TableColumnsCtx } from '@suit/components-front/packages/Table/src/types';
import { DeviceSystemQueryParam, FilePageResult, FormConfig, FormRef, Project, ProjectDevicePageResult, ProjectDeviceQueryParam } from '@/types';
import { sessionStorage } from '@/utils/storage';
import useStore from '@/store';
import { setArrangeOrder, deepCloneArray, transformTozTreeFormat, getNameByCode, expandChange, tableRowClass } from '@/utils';
import TreeTableSearch from '@/utils/treeTableSearch';
import rootNode from '@/assets/img/rootnode.png'

const { proxy }:any = getCurrentInstance();
const { app } = useStore();

const state = reactive({
  loading: false,
  queryParams: {} as DeviceSystemQueryParam,
  deviceQueryParams: {
    currPage: 1,
    pageSize: 9999,
    params: {
      projectId: undefined
    }
  } as ProjectDeviceQueryParam,
  deviceList: [] as ProjectDevicePageResult,
  deviceSystemList: [] as Array<api.DeviceSystem>,
  orginalData: [] as Array<api.DeviceSystem>,
  columns: [
    {
      label: '系统名称',
      prop: 'name',
      render(scope: any) {
        if(scope.row.treeLevel === 1) {
          return h('div', {}, [
          h('img', {
            style:'margin-right: 10px; object-fit: cover; height: 16px;',
            src: rootNode } ),
          h('span', {}, scope.row.name)
        ])
        } else {
          return h('div', {}, [
          h('span', {}, scope.row.name)
          ])
        }
      }
    },
    {
      label: '系统编码',
      prop: 'code'
    },
    {
      label: '重要度',
      prop: 'priority',
      filter: getNameByCode,
      filterParams: ['device_priority']
    },
    {
      label: '单位',
      prop: 'unit'
    },
    {
      isOperate: true,
      label: '操作',
      fixed: 'right',
      width: 165,
      list: [
        {
          class: 'icon-xinzeng-tianjia',
          label: '新增',
          click(scope: any) {
            addDS(scope);
          }
        },
        {
          class: 'icon-wenbenshuru',
          label: '编辑',
          click(scope: any) {
            updateDS(scope)
          }
        },
        {
          class: 'icon-shanchu1',
          label: '删除',
          filter(scope: any) {
            return scope.row.leaf;
          },
          click(scope: any) {
            deleteDS(scope)
          }
        },

      ]
    }
  ] as TableColumnsCtx,
  dialog: {
    title: '添加',
    visible: false,
    type: 'create',
    ico: ''
  },
  saveLoading: false,
  form: {
    list: [{
      tag: 'el-input',
      prop: 'name',
      label: '系统名称',
      span: 24,
      placeholder: '请输入系统名称',
      maxlength: '255',
      rules: [{ required: true, message: '设备名称不能为空'}]
    },{
      tag: 'el-input',
      prop: 'code',
      label: '系统编码',
      span: 24,
      placeholder: '请输入系统编码',
      maxlength: '255'
    },{
      tag: 's-select',
      prop: 'deviceId',
      label: '设备',
      span: 24,
      placeholder: '请选择设备',
      options: [],
      onChange: deviceChange
    },{
      tag: 's-select',
      prop: 'priority',
      label: '重要度',
      span: 24,
      placeholder: '请选择重要度',
      options: app.dictMap['device_priority'].map((i: any) => ({ label: i.name, value: i.code })),
    },{
      tag: 'el-input',
      prop: 'unit',
      label: '单位',
      span: 24,
      placeholder: '请输入单位',
      maxlength: '255'
    },{
      tag: 'el-input',
      prop: 'remark',
      label: '备注',
      span: 24,
      placeholder: '请输入备注',
      maxlength: '255',
      type: 'textarea'
    }] as FormConfig,
    data: {} as api.DeviceSystem,
    isEdit: true
  },
  formRef: {} as FormRef,
  params: {
    searchKey: ''
  },
  searchConfig: [
    {
      tag: 'el-input',
      prop: 'searchKey',
      placeholder: '请输入关键字',
      maxlength: '255',
      clearable: true
    }
  ] as FormConfig,
  treeTableSearch: new TreeTableSearch({
    color: 'red',
    filterAttrs: ['name', 'code']
  }),
  imgList: [] as FilePageResult,
  deleteImgId: [] as number[],
  formData: new FormData(),
  list: [] as any[],
  project: {} as Project,
})

const {
  loading,
  queryParams,
  deviceQueryParams,
  deviceList,
  deviceSystemList,
  orginalData,
  columns,
  dialog,
  saveLoading,
  form,
  formRef,
  params,
  searchConfig,
  treeTableSearch,
  imgList,
  formData,
  list,
  project
} = toRefs(state)

  // 初始化
  onMounted(() => {
    const project = sessionStorage.get('project');
    state.project = project;
    state.queryParams.projectId = project.id;
    state.deviceQueryParams.params.projectId = project.id;
    getDeviceSystem();
    getDeviceList();
  })
  
  // 重置
  function resetSearch() {
    state.params.searchKey = '';
    searchFun();
  }

  /** 列表关键字搜索
   * @function searchFun
   */
  // const treeTableRef = ref<TreeTableRef>({
  //   search: () => {},
  // });
  function searchFun() {
    // (treeTableRef.value as TreeTableRef).search(state.params.searchKey);
    const treeTableSearchObj = state.treeTableSearch.search(
      state.orginalData,
      state.params.searchKey
    )
    state.deviceSystemList = treeTableSearchObj.searchData
    state.deviceSystemList = transformTozTreeFormat(state.deviceSystemList)
  }

  // 查询
  async function getDeviceSystem() {
    state.loading = true;
    state.deviceSystemList = [];
    state.orginalData = [];
    const api = await proxy.$api();
    const res = await api.api.deviceSystemRest.list.request(state.queryParams);
    if(res && res.result) {
      resetExpendStatus(setArrangeOrder(res.result));
      state.deviceSystemList = transformTozTreeFormat(state.deviceSystemList);
      state.loading = false;
    } else {
      state.loading = false;
      if(res) ElMessage.error(res.message);
    }
  }

  function resetExpendStatus(result: Array<api.DeviceSystem>) {
    const oldData = state.deviceSystemList.slice()
    if (oldData.length === 0) {
      state.deviceSystemList = result
      state.orginalData = deepCloneArray(state.deviceSystemList)
      return
    }
    state.deviceSystemList = result.map((item: any, index) => {
      const find = oldData.find((innerItem: any) => innerItem.id === item.id)
      if (find) {
        return { ...find, ...item }
      } else {
        return item
      }
    })
    state.orginalData = state.deviceSystemList.slice(0)
  }

  // 添加
  function addDS(val?: any) {
    state.form.data = {};
    if(val && val.row) state.form.data.parentId = val.row.id;
    state.dialog = {
      title: '添加',
      visible: true,
      type: 'create',
      ico: 'icon-tianjia1'
    }
  }

  // 编辑
  function updateDS(val: any) {
    state.form.data = {...val.row};
    state.dialog = {
      title: '编辑',
      visible: true,
      type: 'update',
      ico: 'icon-wenbenshuru'
    };
    getImgList();
  }

  async function handleChangePic(file: any) {
    if(state.dialog.title === '编辑设备类型') {
      state.list = state.imgList
    }
    const ext = file.name.substring(file.name.lastIndexOf('.') + 1)
    const extension =
      ext === 'jpg' || ext === 'png' || ext === 'webp' || ext === 'gif'
    if (!extension) {
      ElMessage.error('只能上传图片')
      state.imgList = state.list.map((inner: any) => {
        if (inner.uid !== file.uid) {
          return inner
        }
      })
      return false
    }
    const isLt2M = file.size / 1024 / 1024 < 10;
    if (!isLt2M) {
      ElMessage.error('上传图片不能大于10M');
      state.imgList = state.list.map((inner: any) => {
        if (inner.uid !== file.uid) {
          return inner
        }
      })
      return false
    }
    if(state.dialog.title === '添加设备类型') {
      state.list.push(file)  
    }
    return true;
  }

  //删除图片
  function handleRemove(file: any) {
    state.list = state.list.filter((inner: any) => {
      if(inner.uid !== file.uid) {
        return inner
      }
    })
    if (file.status === 'success') {
      state.deleteImgId.push(file.id)
    }
  }

  async function upload(file: any) {
    state.formData.append('attach', file.file);
  }

  function close() {
    state.imgList = []
  }

  // 获取图片列表
  async function getImgList() {
    if (state.form.data.docId) {
      const api = await proxy.$api();
      const res = await api.api.docRest.attachList.request({ docId: state.form.data.docId });
      if(res.success) {
        for (let i = 0; i < res.result.length; i++) {
          state.imgList.push({
            url: app.fileUrl + 'img/' + res.result[i].fileName,
            id: res.result[i].id,
            name: res.result[i].originalFileName
          })
        }
      }else {
        ElMessage.error(res.message);
      }
    }
  }

  // 保存
  const uploadRef = ref()
  function saveDS() {
    state.formRef.validate!(async(valid: any) => {
      if(valid) {
        state.formData = new FormData()
        uploadRef.value.submit()
        if (state.deleteImgId && state.deleteImgId.length > 0) {
          state.formData.append('delIds', String(state.deleteImgId))
        } else {
          state.formData.append('delIds', String([]))
        }
        if (state.form.data.docId ) {
          state.formData.append('docId', String(state.form.data.docId))
        }
        const api = await proxy.$api();
        const res1 = await api.api.docRest.uploadDoc.request(state.formData);
        if(res1 && res1.success) {
          if(res1.result.id) state.form.data.docId = res1.result.id
        } else {
          if(res1) ElMessage.error(res1.message)
        }
        state.form.data.projectId = state.project.id;
        state.saveLoading = true;
        const res = await api.api.deviceSystemRest.saveEntity.request(state.form.data);
        if(res && res.success) {
          state.saveLoading = false;
          ElMessage.success(res.message);
          state.dialog.visible = false;
          getDeviceSystem();
        } else {
          state.saveLoading = false;
          if(res) ElMessage.error(res.message);
          // state.dialog.visible = false;
        }
      }
    })
  }

  // 设备改变时执行
  function deviceChange(id: number) {
    const device = state.deviceList.find((item: any) => item.id === id);
    if(device) state.form.data.deviceTypeId = device.deviceTypeId;
  }

  // 获取设备列表
  async function getDeviceList() {
    const api = await proxy.$api();
    const res = await api.api.deviceRest.list.request(state.deviceQueryParams);
    if(res && res.success) {
      state.deviceList = res.result.list;
      state.form.list[2].options = res.result.list.map((item: any) => {
        return {
          label: item.name,
          value: item.id
        }
      });
    } else {
      ElMessage.error(res.message);
    }
  }

  // 删除
  function deleteDS(val: any) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async() => {
        const api = await proxy.$api();
        const res = await api.api.deviceSystemRest.remove.request({id: val.row.id});
        if(res && res.success) {
          ElMessage.success(res.message);
          getDeviceSystem();
        } else {
          ElMessage.error(res.message);
        }
      })
  }
</script>
<style lang="scss" scoped>
// @use 'sass:map';
// @use '@/styles/elementVar.scss' as *;
.upload {
  margin-top: 30px;
  p {
    font-weight: 900;
    color: var(--el-text-color-secondary);
    margin:30px 0 12px 0 !important;
  }
  .single-uploader {
    border: 1px dashed var(--el-border-color);
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: var(--el-transition-duration-fast);
    text-align: center;
    width: 146px;
    height: 146px;
    &:hover {
      border-color: var(--el-color-primary);
    }

    &__image {
      width: 146px;
      height: 146px;
      display: inline-block;
      margin-right: 5px;
    }

    &__plus {
      width: 146px;
      // height: 157px;
      height: 146px;
      font-size: 28px;
      // color: map.get($icon-color, '');
      color: var(--icon-color-default);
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