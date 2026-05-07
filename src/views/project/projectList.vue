<template>
  <div class="app-container">
    <MyCard title="项目列表">
      <search-bar v-model="queryParams.params" :list="searchConfig" @search="getProjectList" @reset="resetSearch">
        <template #right>
          <div>
            <el-button type="primary" class="add" @click="addProject">
              添加
            </el-button>
          </div>
        </template>
      </search-bar>
      <table-list  highlight-current-row :columns="columns" :data="projectList" :loading="loading" :tooltip-effect="'light'" stripe></table-list>
      <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="pageSizes" @pagination="currentChange"></Pagination>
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
        label-width="120px"                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              
        label-position="top"
        requireAsteriskPosition="right"
      />                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      
      <!-- <p style="margin-bottom:12px;margin-top:30px;color:#555555;">地址</p>
      <PositionSelect :title="dialog.title" :location="form.data.location" :isChoose="isChoose" @getLocation="getLocation" v-if="dialog.visible"/> -->
      <div class="upload">
        <p>图片</p>
        <el-upload
          action="#"
          ref="uploadRef"
          :auto-upload="false"
          :http-request="upload"
          :limit="3"
          :on-preview="handlePictureCardPreview"
          :on-remove="handleRemove"
          multiple
          :on-change="handleChangePic"
          :file-list="imgList"
          list-type="picture-card"
        >
          <el-icon class="avatar-uploader-icon"><Plus /></el-icon>
        </el-upload>
      </div>
      <ShowImg
        :imgUrl="dialogImageUrl"
        @close="show = false"
        v-show="show"/>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialog.visible=false">取 消</el-button>
          <el-button type="primary" :loading="saveLoading" @click="save">保存</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 结构配置弹框 -->
    <StructureConfig v-model:visible="structureVisible" :projectInfo="projectInfo"/>
    <!-- 配置权限弹框 -->
    <TreeDialog
      v-model:show="privilegeVisible"
      :list="privilegesList"
      :defaultCheckedKeys="privilegesKey"
      :ico="'icon-shouquan'"
      show-checkbox
      @save="savePrivilegeDialog()"
      ref="treeDialogRef"
    />
    <!-- 设置投影坐标系 -->
    <ProjectSetting 
      :project="projectInfo" 
      v-model:visible="projectVisible" 
      :title="title"
      v-if="projectVisible"
    />
  </div>
</template>
<script lang="ts">
export default {
  name: 'projectList'
}
</script>
<script setup lang="ts">
import {TableColumnsCtx} from "@suit/components-front/packages/Table/src/types";
import { onMounted, reactive, toRefs, getCurrentInstance, ref, watch, h } from 'vue'
import { FilePageResult, FormConfig, FormRef, modelMoveForm, paginationObject, Privilege, Project, ProjectItem, ProjectPageResult } from '@/types'
import { listToTree, parseTime } from '@/utils';
import { ElForm, ElMessage, ElMessageBox } from 'element-plus';
import { api } from '@/api/api';
import { sessionStorage } from '@/utils/storage';
import { useRouter } from 'vue-router';
import { resetRouter } from '@/router';
import StructureConfig from './structureConfig.vue';
import ProjectSetting from './components/projectSetting/index.vue';
// import CarouselUpload from '@/components/Upload/CarouselUpload.vue';
import useStore from '@/store';

const { proxy }:any = getCurrentInstance();
const router = useRouter();
const { app } = useStore();

const state = reactive({
  // 遮罩层
  loading: false,
  // 总条数
  total: 0,
  pageSizes: [10, 15, 50, 100],
  // 查询参数
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {
      name: '',
      orgId: ''
    }
  },
  // 项目分页数据
  projectList: [] as ProjectPageResult,
  columns: [
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
    {
      label: '项目名称',
      prop: 'name'
    },
    {
      label: '项目编码',
      prop: 'code'
    },
    {
      label: '组织',
      prop: 'org'
    },
    {
      label: '地址',
      prop: 'address'
    },
    {
      label: '备注',
      prop: 'remark'
    },
    {
      label: '创建时间',
      prop: 'createDate',
      filter: parseTime,
      render(scope: any) {
        scope.row.createDate = parseTime(scope.row.createDate)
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
          h('span', {}, scope.row.createDate)
        ])
      }
    },
    {
      isOperate: true,
      label: '操作',
      type: 'iconButton',
      fixed: 'right',
      width: 258,
      list: [
        {
          class: 'icon-jinru',
          label: '详情',
          click(scope: any) {
            goProject(scope)
          }
        },
        {
          class: 'icon-wenbenshuru',
          label: '编辑',
          click(scope: any) {
            updateProject(scope)
          }
        },
        // {
        //   class: 'icon-map-site-full',
        //   label: '结构配置',
        //   click(scope: any) {
        //     structure(scope)
        //   },
        //   privilege: 'P_xmlb_jgpz'
        // },
        {
          class: 'icon-shouquan',
          label: '配置权限',
          click(scope: any) {
            privilege(scope)
          }
        },
        {
          class: 'icon-zhanghaobangding',
          label: '设置投影坐标系',
          click(scope: any) {
            // bindBimProject(scope)
            projectSettingOpen(scope.row);
          }
        },
        {
          class: 'icon-shanchu1',
          label: '删除',
          click(scope: any) {
            deleteProject(scope)
          }
        }
      ]
    }
  ] as TableColumnsCtx,
  searchConfig: [
    {
      tag: 'el-input',
      prop: 'name',
      placeholder: '项目名称',
      maxlength: "30",
      clearable: true
    },
    {
      tag: 'el-tree-select',
      prop: 'orgId',
      placeholder: '组织',
      data: [],
      checkStrictly: true,
      clearable: true
    }
  ] as FormConfig,
  // 弹框
  dialog: {
    title: '添加',
    visible: false,
    type: 'create',
    ico: ''
  },
  // 表单
  form: {
    list: [{
      tag: 'el-input',
      prop: 'name',
      label: '项目名称',
      span: 24,
      placeholder: '请输入项目名称',
      maxlength: "30",
      rules: [{ required: true, message: '请填写项目名称'}]
    },{
    //   tag: 'el-input',
    //   prop: 'shortName',
    //   label: '项目简称',
    //   span: 24,
    //   placeholder: '请输入项目简称'
    // },{
    //   tag: 'el-input',
    //   prop: 'code',
    //   label: '项目编号',
    //   span: 24,
    //   placeholder: '请输入项目编号'
    // },{
    //   tag: 'el-date-picker',
    //   label: '计划起始时间',
    //   type: "daterange",
    //   span: 24,
    // },{
      tag: 'el-tree-select',
      prop: 'orgId',
      label: '组织',
      span: 24,
      placeholder: '请选择组织',
      data: [],
      checkStrictly: true,
      renderAfterExpand: false,
      rules: [{ required: true, message: '请选择组织'}]
    },{
      tag: 'el-input',
      prop: 'remark',
      label: '项目描述',
      span: 24,
      type: 'textarea',
      maxlength: "255",
      placeholder: '请输入项目描述',
    }] as FormConfig,
    data: {} as Project,
    isEdit: true
  },
  formRef: {} as FormRef,
  saveLoading: false,
  // 结构
  structureVisible: false,
  projectInfo: {} as ProjectItem,
  // 权限
  privilegeVisible: false,
  privilegesList: [] as Array<Privilege>,
  privilegesKey: [] as Array<number>,
  savePrivilegesForm: {} as api.ProjectPrivilegeConfigDto,
  file: {
    length: 9,
    isFile: false,
    fileName: ''
  },
  isShowUpLoadButton: true,
  isChoose: false,
  imgList: [] as FilePageResult,
  deleteImgId: [] as number[],
  formData: new FormData(),
  list: [] as any[],
  show: false,
  dialogImageUrl: '',
  settingDialog: {
    title: '设置投影坐标系',
    visible: false,
    type: 'create',
    ico: 'icon-zhanghaobangding'
  },
  bimForm: {
    matrix: [],
    location: {
      longitude: undefined,
      latitude: undefined,
      height: undefined,
      xDeg: undefined,
      yDeg: undefined,
      zDeg: undefined
    },
    proj4Code: '',
    name: '',
    projectId: undefined
  } as modelMoveForm,
  bimRules: {
    "location.longitude": [{ required: true, message: '请输入经度' }],
    "location.latitude": [{ required: true, message: '请输入纬度'}],
    "location.height": [{ required: true, message: '请输入高度' }]
  },
})

const {
  loading,
  total,
  pageSizes,
  queryParams,
  projectList,
  columns,
  searchConfig,
  dialog,
  form,
  formRef,
  saveLoading,
  structureVisible,
  projectInfo,
  privilegeVisible,
  privilegesList,
  privilegesKey,
  savePrivilegesForm,
  file,
  isShowUpLoadButton,
  isChoose,
  imgList,
  formData,
  show,
  dialogImageUrl,
  settingDialog,
  bimForm,
  bimRules
} = toRefs(state)

  // 初始化
  onMounted(() => {
    getProjectList();
    getOrgList();
    getProjectListAll();
  })


  
  let projectVisible = ref<boolean>(false);
  let title = ref<string>('项目设置');
  let isBindBim = ref<boolean>(false);
  let icon = ref<string>('');
  function projectSettingOpen(val: any) {
    projectVisible.value = true;
    state.projectInfo = val;
    // 判断是否绑定过bimrun的项目
    if(isBindBim.value) {
      title.value = '设置投影坐标系',
      icon.value = 'icon-zhanghaobangding'
    } else {
      title.value = '项目设置';
      icon.value = 'icon-zhanghaobangding'
    }
  }

  function close() {
    state.imgList = []
  }
  // 获取图片列表
  async function getImgList() {
    if (state.form.data.docId) {
      const api = await proxy.$api();
      const res = await api.api.docRest.attachList.request({ docId: state.form.data.docId });
      if(res && res.success) {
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

  //放大
  function handlePictureCardPreview(file: any) {
    state.dialogImageUrl = file.url!
    state.show = true
  }

  //删除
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

  watch(
    () => state.dialog.visible,
    (val) => {
      if(!val) {
        sessionStorage.remove('location');
        sessionStorage.remove('_location');
      }
    }
  )

  /**
   * 分页方法
   */
  function currentChange(val: paginationObject) {
    state.queryParams.currPage = val.page;
    state.queryParams.pageSize = val.limit;
    getProjectList();
  }

  // 查询
  async function getProjectList() {
    state.loading = true;
    const api = await proxy.$api();
    const res = await api.api.projectRest.list.request(state.queryParams);
    if(res && res.success) {
      state.projectList = res.result.list;
      state.total = res.result.total;
      state.loading = false;
    } else {
      state.loading = false;
      if(res) ElMessage.error(res.message);
    }
  }
  // 获取所有项目列表
  async function getProjectListAll() {
    const api = await proxy.$api();
    const res = await api.api.projectRest.list.request({
      currPage: 1, 
      pageSize: 9999,
      params: {
        name: '',
        orgId: ''
      }});
    if(res && res.result) {
      sessionStorage.set('projectList', res.result.list);
    }
  }
  // 重置
  function resetSearch() {
    state.queryParams = {
      currPage: 1,
      pageSize: 10,
      params: {
        name: '',
        orgId: ''
      }
    };
    getProjectList();
  }

  // 获取组织列表
  async function getOrgList() {
    const api = await proxy.$api();
    const res = await api.api.orgRest.list.request({})
    if(res && res.success) {
      res.result.forEach((item: any) => {
        item.pid = item.parentId,
        item.value = item.id,
        item.label = item.name
      });
      state.searchConfig[1].data = listToTree(res.result as any);
      state.form.list[1].data = state.searchConfig[1].data;
    }
  }

  // 添加
  function addProject() {
    state.form.data = {}
    state.isChoose = false;
    state.dialog = {
      title: '添加',
      visible: true,
      type: 'create',
      ico: 'icon-tianjia1'
    }
    state.list = []
  }

  // function getLocation(val: any) {
  //   state.form.data.location = val;
  //   state.form.data.streetId = val.streetId;
  //   state.form.data.longitude = val.longitude;
  //   state.form.data.latitude = val.latitude;
  //   state.form.data.cityId = val.cityId;
  //   state.form.data.countyId = val.countyId;
  //   state.form.data.provinceId = val.provinceId;
  //   state.form.data.detailAddress = val.detailAddress;
  //   state.form.data.address = val.address;
  // }

  // 保存
  const uploadRef = ref()
  function save() {
    state.formRef.validate!(async (valid:any) => {
      if(valid) {
      // if(valid && state.form.data.location && state.form.data.latitude && state.form.data.longitude) {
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
            state.form.data.docId = res1.result.id
          } else if(res1) {
            ElMessage.error(res1.message)
          }
        state.saveLoading = true;
        // const api = await proxy.$api();
        const res = await api.api.projectRest.save.request(state.form.data);
        if(res && res.success) {
          state.saveLoading = false;
          ElMessage.success(res.message);
          state.dialog.visible = false;
          getProjectList();
        } else {
          state.saveLoading = false;
          // state.dialog.visible = false;
          if(res) ElMessage.error(res.message);
        }
      // } else if(valid){
      //   ElMessage.error('请选择地址')
      }
    })
  }

  // 编辑
  function updateProject(val: any) {
    state.form.data = {...val.row};
    // if(!val.row.docId) {
    //   state.form.data.docId = ''
    // }
    if (val.row.location && JSON.stringify(val.row.location) !== '{}') {
      state.isChoose = true;
    } else {
      state.isChoose = false;
    }
    sessionStorage.set('location', JSON.stringify(val.row.location));
    state.dialog = {
      title: '编辑',
      visible: true,
      type: 'update',
      ico: 'icon-wenbenshuru'
    }
    getImgList();
  }

  // 删除
  async function deleteProject(val: any) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      customClass: 'warning',
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
      .then(async () => {
        const api = await proxy.$api();
        const res= await api.api.projectRest.remove.request({ id: val.row.id});
        if(res && res.success) {
          ElMessage.success(res.message);
          getProjectList();
        } else {
          ElMessage.error(res.message);
        }
      })
  }

  // 进入项目
  function goProject(val: any) {
    sessionStorage.set('project', { ...val.row });
    app.setProjectId(val.row.id);
    app.setBimServerUrl();
    app.changeStatus(true)
    // 清空路由
    resetRouter()
    router.push({path: '/'})
  }

  // 权限
  async function privilege(val: any) {
    state.savePrivilegesForm.projectId = val.row.id;
    const api = await proxy.$api();
    // 获取权限列表
    const privileges = await api.api.privilegeRest.list.request({scope: 'project'});
    if(privileges.success) {
      state.privilegesList = privileges.result;
      state.privilegesKey = [];
      state.privilegeVisible = true;
    } else {
      if(privileges) ElMessage.error(privileges.message);
    }
    // 获取项目权限
    const ProjectPrivileges = await api.api.projectPrivilegeRest.projectPrivileges.request({projectId: val.row.id});
    if(ProjectPrivileges.success) {
      state.privilegesKey = [];
      ProjectPrivileges.result.forEach(function fn(item: any) {
        // 回显时将父节点筛选掉，只保留子节点
        if (item.leaf) {
          state.privilegesKey.push(item.id);
        }
      })
    } else {
      ElMessage.error(ProjectPrivileges.message);
    }
  }

  // 保存权限
  const treeDialogRef = ref();
  async function savePrivilegeDialog() {
    const treeRef = treeDialogRef.value.getTreeRef();
    const keys = treeRef.getCheckedKeys();
    const halfkeys = treeRef.getHalfCheckedKeys();
    state.savePrivilegesForm.privilegeIds = keys.concat(halfkeys);
    const api = await proxy.$api();
    const res = await api.api.projectPrivilegeRest.configProjectPrivileges.request(state.savePrivilegesForm)
    if(res && res.success) {
      ElMessage.success(res.message);
      state.privilegeVisible = false;
    } else {
      if(res) ElMessage.error(res.message);
      // state.privilegeVisible = false;
    }
  }

  // 结构配置
  // function structure(val: any) {
  //   state.projectInfo = val.row;
  //   state.structureVisible = true
  // }
</script>
<style lang="scss" scoped>
// @use 'sass:map';
// @use '@/styles/elementVar.scss' as *;
.app-container {
  :deep(.originalLabel) {
    .el-form-item__label {
      margin-bottom: 0 !important;
    }
  }
  .upload {
    margin-top: 30px;
    p {
      font-weight: 400;
      color: var(--el-text-color-secondary);
      margin:0 0 12px 0 !important;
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
} 

:deep(.textInput){
  input::-webkit-outer-spin-button,
    input::-webkit-inner-spin-button {
        -webkit-appearance: none;
    }
    input[type="number"]{
        -moz-appearance: textfield;
    }
  }
</style>
