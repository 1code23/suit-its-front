<template>
  <div class="navbar">
    <div class="left-menu">
      <img class="img" src='@/assets/img/iconHome.png' alt=""/>
      <span class="text">智慧交通平台</span>
    </div>
    <div class="right-menu">
      <el-button v-if="app.projectStatus" style="margin-left: 12px;width:auto" class="custom-button" >{{ optionsList && optionsList.find((item) => item.id === projectId)?.name }}</el-button>
      <!-- <el-select v-model="projectId" filterable placeholder="请输入" :suffix-icon="CaretBottom" v-if="app.projectStatus" @change="change" class="select">
        <template v-slot:prefix >
          {{ optionsList && optionsList.find((item) => item.id === projectId)?.name }}
        </template>
        <el-option
          v-for="item in optionsList"
          :key="item.id"
          :label="item.name"
          :value="item.id"
        />
      </el-select> -->

      <el-button v-if="app.projectStatus && hasSidebar" style="margin-left: 12px;" class="custom-button" @click="goMap()"><svg-icon icon-class="a-zu6785"/>地图模式</el-button>
      <el-button v-if="app.projectStatus && hasSidebar" style="margin-left: 12px;" class="custom-button" @click="goBigScreen()"><svg-icon icon-class="a-zu6785"/>大屏模式</el-button>
<!--      <el-button v-if="app.projectStatus && hasSidebar" style="margin-left: 12px;" class="custom-button" @click="goMap2()"><svg-icon icon-class="diqiu"/>地图模式</el-button>-->
      <el-button v-if="app.projectStatus && !hasSidebar" style="margin-left: 12px;" class="custom-button" @click="goManage()"><svg-icon icon-class="moxingguanli1"/>管理模式</el-button>
      <el-button v-if="app.projectStatus" class="custom-button" @click="goBack"  size="small"><svg-icon icon-class="xitongguanli1"/>系统</el-button>

      <template v-if="device !== 'mobile'">
<!--        <svg-icon-->
<!--          icon-class="a-zu6785"-->
<!--          v-if="app.projectStatus"-->
<!--          @click="goBack"-->
<!--        />-->
        <Screenfull id="screenfull" class="right-menu-item hover-effect" />
        <el-tooltip content="布局大小" effect="dark" placement="bottom">
          <SizeSelect id="size-select" class="right-menu-item hover-effect" />
        </el-tooltip>
        <LangSelect class="right-menu-item hover-effect" />
        <div class="setting-container right-menu-item hover-effect">
          <svg-icon
            icon-class="a-Group121"
            @click="open()"
          />
        </div>
        <RightPanel :buttonTop="50" :show=show v-if="showSettings" @show="show = $event">
          <settings />
        </RightPanel>
      </template>

      <el-dropdown
       popper-class="dropMenuFloat"
        class="avatar-container right-menu-item hover-effect"
        trigger="click"
      >
        <div class="avatar-wrapper">
          <img :src="avatar === undefined?defaultImg:app.fileUrl + 'img/' + avatar" class="user-avatar" />
          <CaretBottom style="width: 0.6em; height: 0.6em; margin-left: 5px; display: none;" />
          <span>{{user.user.name}}</span>
        </div>

        <template #dropdown>
          <el-dropdown-menu>
            <div class="menu">
             <div class="name">
                <div class="header">
                  <img :src="avatar === undefined?defaultImg:app.fileUrl + 'img/' + avatar" alt="" @click="imagecropperShow = true">
                </div>
                <div>
                  <p class="username">{{user.user.name}}</p>
                </div>
             </div>
             <div class="footer">
                <div class="changepas" @click="visible = true">
                  <p><img class="logout" src="../../assets/img/audit.png" alt="">修改密码</p>
                </div>
                <div class="logoutname" @click="logout">
                  <p><img class="logout" src="../../assets/img/layOut.png" alt="">{{ $t('navbar.logout') }}</p>
                </div>
             </div>

            </div>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>

    <el-dialog title="修改密码" v-model="visible" :close-on-click-modal="false" draggable>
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
          <el-button @click="visible=false">取 消</el-button>
          <el-button type="primary" @click="save">保存</el-button>
        </div>
      </template>
    </el-dialog>

    <!-- 头像上传 -->
    <ImageCropper
      :width="300"
      :height="300"
      url="/rest/user/uploadPhoto"
      @close="imagecropperShow = false"
      @crop-upload-success="cropSuccess"
      field="attach"
      :key="imagecropperKey"
      v-show="imagecropperShow"
    />
  </div>
</template>
<script setup lang="ts">
import {computed, reactive, toRefs, getCurrentInstance, ref, watch, onMounted, PropType} from 'vue';
import { Settings } from '../components/index';
import { Setting } from '@element-plus/icons-vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessageBox, ElMessage } from 'element-plus';
import {sessionStorage} from "@/utils/storage";
import {resetRouter} from "@/router";
import useStore from '@/store';
// 图标依赖
import { CaretBottom } from '@element-plus/icons-vue';
import {FormConfig, FormRef, Org, Project, ProjectPageResult} from '@/types';
import { api } from '@/api/api';
import defaultImg from '../../assets/img/maleUser2.png'
import { removeWatermark } from '@/utils/watermark';

const props = defineProps({
  hasSidebar: {
    type: Boolean,
    default: true
  }
})
const { app, user, tagsView, setting } = useStore();
const { proxy }: any = getCurrentInstance();

const route = useRoute();
const router = useRouter();

const sidebar = computed(() => app.sidebar);
const device = computed(() => app.device);
const logo = computed(() => app.sysParamsMap.logo);
const avatar = computed(() => user.user.photo);
const show = ref(false)
const projectId = ref()
const state = reactive({
  visible: false,
  form: {
    list: [{
      tag: 'el-input',
      prop: 'password',
      label: '旧密码',
      span: 24,
      type: 'password',
      placeholder: '请输入旧密码',
      maxlength: "30",
      rules: [
        { required: true, message: '旧密码不能为空'},
        { min: 6, max: 30, trigger: 'blur', message: '新密码应6-30位'}
      ]
    }, {
      tag: 'el-input',
      prop: 'newPassword',
      label: '新密码',
      span: 24,
      type: 'password',
      maxlength: "31",
      placeholder: '请输入新密码',
      rules: [
        { required: true, message: '新密码不能为空'},
        { min: 6, max: 30, trigger: 'blur', message: '新密码应6-30位'}
      ]
    }, {
      tag: 'el-input',
      prop: 'newPasswordPre',
      label: '确认密码',
      span: 24,
      type: 'password',
      maxlength: "31",
      placeholder: '请输入确认密码',
      rules: [
        { required: true, message: '确认密码不能为空'},
        { min: 6, max: 30, trigger: 'blur', message: '新密码应6-30位'}
      ]
    }] as FormConfig,
    data: {
      password: '',
      newPassword: '',
      newPasswordPre: ''
    },
    isEdit: true
  },
  formData: {} as api.PasswordResetDto,
  formRef: {} as FormRef,
  imagecropperKey: 0,
  imagecropperShow: false,
  cropSuccess: {} as any,
  optionsList: [] as ProjectPageResult,
  project: {} as Project
})

const showSettings = computed(() => setting.showSettings);

const {
  visible,
  form,
  formData,
  formRef,
  imagecropperKey,
  imagecropperShow,
  cropSuccess,
  optionsList
} = toRefs(state)

watch(
  () => app.projectStatus,
  async () => {
    state.project = sessionStorage.get('project');
    state.optionsList = sessionStorage.get('projectList')
    if(state.project) {
      projectId.value = state.project.id
      state.project.id && (app.setProjectId(state.project.id))
    }
  },
  {
    immediate:true,
    deep:true
  }
)

// 更改下拉框
function change() {
  let project = state.optionsList.filter((item:any) => item.id === projectId.value)[0]
  sessionStorage.set('project', project);
  app.setProjectId(project.id);
  app.setBimServerUrl();
  // 清空路由
  resetRouter()
  router.push({path: '/'})
}
// 返回
function goBack() {
  const projectList = sessionStorage.get('projectList')
  if(projectList.length == 1 && !user.roles.map(it => it.code).includes('super_admin')) {
    router.push({path: '/projectDashboard'})
  } else {
    if(app.projectStatus) {
      sessionStorage.remove('project')
      app.setProjectId(undefined)
      sessionStorage.remove('bimView')
      app.changeStatus(false)
      // 清空路由
      resetRouter()
      router.push({path: '/'})
    }
  }
}
// 返回地图模式
function goMap() {
  if(app.projectStatus) {
    router.push({path: '/operationScreen/visualizedOperationScreen'})
  }
}
// 进入大屏模式
function goBigScreen(){
  if(app.projectStatus) {
    router.push({path: '/intelHighway/index'})
  }
}
// 返回地图模式
function goMap2() {
  if(app.projectStatus) {
    router.push({path: '/operationScreen2/visualizedOperationScreen2'})
  }
}
// 返回管理模式
function goManage() {
  if(app.projectStatus) {
    // router.push({path: '/dashboard'})
    router.push({path: '/monitorAlert/deviceAlarm'})
  }
}

state.cropSuccess = (res: any) => {
  state.imagecropperShow = false;
  state.imagecropperKey = imagecropperKey.value + 1;
  user.getUserInfo();
}

function open() {
  show.value = !show.value
  let picker = document.querySelector('.el-color-picker__panel') as HTMLElement
  picker.style.transform = "translate(0)"
  picker.style.transition = "all .25s cubic-bezier(0.7, 0.3, 0.1, 1)"
  picker.classList.remove("is-light")
}
function toggleSideBar() {
  app.toggleSidebar();
}

function logout() {
  ElMessageBox.confirm('确定注销并退出系统吗？', '登出', {
    customClass: 'info',
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    user
      .logout()
      .then(() => {
        tagsView.delAllViews();
        sessionStorage.remove('project')
        app.setProjectId(undefined)
        sessionStorage.remove('bimView')
        app.changeStatus(false)
        // 清空路由
        resetRouter()
        router.push(`/login`);
        removeWatermark();
      })
  });
}

function save() {
  state.formRef.validate!(async (valid:any) => {
    if(valid) {
      if (state.form.data.newPassword !== state.form.data.newPasswordPre) {
        ElMessage.error('两次密码输入不一致!');
        return;
      }
      state.formData.currentPassword = state.form.data.newPassword;
      state.formData.originPassword = state.form.data.password;
      const api = await proxy.$api();
      const res = await api.api.userRest.updatePassword.request(state.formData);
      if(res.success) {
        ElMessage.success(res.message);
        state.visible = false;
      } else {
        ElMessage.error(res.message);
        // state.visible = false;
      }
    }
  })
}

</script>

<style lang="scss" scoped>
.setting-container {
  line-height: 50px;
}
ul {
  list-style: none;
  margin: 0;
  padding: 0;
}
.navbar {
  display: flex;
  align-items: center;
  width: 100%;
  height: 50px;
  overflow: hidden;
  // position: relative;
  // position: fixed;
  // top: 0;
  // z-index: 333; //
  background: linear-gradient(90deg,#5592fc, #4f7aff);
  // background: no-repeat url('../../assets/img/navbar-bg.png');
  // background-size: 100% 100%;
  border-radius: 0px 0px 0px 0px;
  opacity: 1;
  &>img {
    position: absolute;
    top: 13.5px;
    left: 20px;
    cursor: pointer;
  }
  .hamburger-container {
    line-height: 50px;
    height: 100%;
    float: left;
    cursor: pointer;
    transition: background 0.3s;
    -webkit-tap-highlight-color: transparent;
    &:hover {
      background: rgba(0, 0, 0, 0.025);
    }
  }
  .left-menu{
    flex:1;
    padding-left:22px;
    img,.text{
      display: inline-block;
      vertical-align: middle;
    }
    img{
      width:32px;
      height:25px;
    }
    .text{
      padding-left:10px;
      font-family: YouSheBiaoTiHei, YouSheBiaoTiHei;
      font-weight: 400;
      font-size: 26px;
      color: #FFFFFF;
      line-height: 16px;
      text-shadow: 0px 1px 1px #002943;
      text-align: left;
      font-style: normal;
      text-transform: none;
    }
  }
  .right-menu {
    flex:1;
    // float: right;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    height: 100%;
    line-height: 50px;
    .custom-button{
      border: none;
      background-color: rgba(240, 243, 248, 0.19);
      color: #fff;
      font-size: 12px!important;
    }

    &:focus {
      outline: none;
    }
    &> svg {
      margin: 8px 10px 0 20px;
      cursor: pointer;
      color: var(--el-text-color-base);
    }
     .select {
      --el-select-border-color-hover: transparent;
      width: 250px;
      :deep(.el-select__prefix) {
        position: absolute;
        left: 0px;
        box-sizing: border-box;
        padding: 0 30px;
        visibility: hidden;
        min-height: 32px;
        min-width: 200px;
      }
      :deep(input) {
        position: absolute;
        padding-left: 20px;
      }
      :deep(.el-input) {
        --el-input-border-color: rgba(240, 243, 248, 0.19);
        --el-input-hover-border: rgba(240, 243, 248, 0.19);
      }
      :deep(.el-select__wrapper) {
        background-color: rgba(240, 243, 248, 0.19);
        box-shadow: none;
        .el-select__selected-item, .el-select__suffix .el-select__caret {
          color: rgba(255, 255, 255, 0.8);
        }
      }
      :deep(.el-select__wrapper.is-focused) {
        border: none !important;
        box-shadow: none !important;
      }
    }
    .right-menu-item {
      display: inline-block;
      padding: 0 10px;
      // height: 100%;
      font-size: 22px;
      color: var(--el-text-color-disabled);
      vertical-align: text-bottom;

      svg {
        color: var(--el-text-color-base);
      }

      &.hover-effect {
        cursor: pointer;
        // transition: background 0.3s;

        // &:hover {
        //   // background: rgba(0, 0, 0, 0.025);
        // }
      }
    }
    .setting {
      margin: 0;
    }
    .avatar-container {
      margin-right: 30px;

      .avatar-wrapper {
        // margin-top: 5px;
        position: relative;
        line-height: 50px;
        .user-avatar {
          cursor: pointer;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          object-fit: cover;
          vertical-align: middle;
        }
        span {
          // position: relative;
          // bottom: 10px;
          font-size: 14px;
          font-weight: 400;
          // color:#A6B1BC;;
          color: var(--el-text-color-base);
          margin-left: 5px;
        }

        .el-icon-caret-bottom {
          cursor: pointer;
          position: absolute;
          right: -20px;
          top: 25px;
          font-size: 12px;
        }
      }
    }
  }
}
.show {
  transition: all 3s cubic-bezier(0.7, 0.3, 0.1, 1);
}
</style>
