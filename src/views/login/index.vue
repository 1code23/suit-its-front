<template>
  <!-- <img src="../../assets/img/loginlog.png" alt=""> -->
  <!-- <div class="login-container"> -->
  <!-- :style="{background: `url(${loginBg})`}" -->
  <div class="login-container">
    <!-- <img class="login-company" src="../../assets/img/logincompany.png" alt=""> -->
<!--    <img class="login-title" src="../../assets/img/titleText.png" alt="" style="z-index: 1" />-->
    <!-- autoplay -->
<!--    <video-->
<!--      id="bgVideo"-->
<!--      :src="loginVideo"-->
<!--      :loop="true"-->
<!--      type="video/mp4"-->
<!--      muted-->
<!--      autoplay-->
<!--      style="position: absolute; height: 100vh; width: 100vw; object-fit: fill"-->
<!--    ></video>-->
    <el-form ref="loginFormRef" :model="loginForm" :rules="loginRules" class="login-form" label-position="left">
      <div class="title-container">
        <!-- <h3 class="title">请输入您的帐户</h3> -->
        <img src="../../assets/img/login.png" alt="" />
        <!--        <lang-select class="set-language" />-->
      </div>

      <el-form-item prop="username">
        <span class="svg-container">
          <!-- <svg-icon  style="margin-right: 5px;" icon-class="yonghu" /> -->
          <!-- <i class="iconfont icon-yonghu"></i> -->
          <img src="../../assets/img/userLightBlue.png" alt="" />
        </span>
        <el-input
          ref="username"
          v-model="loginForm.username"
          placeholder="账户"
          name="username"
          type="text"
          tabindex="1"
          auto-complete="off"
        />
      </el-form-item>

      <el-tooltip :disabled="capslockTooltipDisabled" placement="right">
        <el-form-item prop="password">
          <span class="svg-container">
            <!-- <svg-icon icon-class="mima1" /> -->
            <!-- <i class="iconfont icon-mima1"></i> -->
            <img src="../../assets/img/passwordLightBlue.png" alt="" />
          </span>
          <!-- @keyup="checkCapslock" -->
          <el-input
            ref="passwordRef"
            :key="passwordType"
            v-model="loginForm.password"
            :type="passwordType"
            placeholder="密码"
            name="password"
            tabindex="2"
            auto-complete="off"
            @blur="capslockTooltipDisabled = true"
            @keyup.enter="handleLogin"
          />
          <span class="show-pwd" @click="showPwd">
            <i
              :aria-hidden="true"
              class="iconfont"
              :class="passwordType === 'password' ? 'icon-yanjing_yincang_o' : 'icon-yanjing_xianshi_o'"
            ></i>
          </span>
        </el-form-item>
      </el-tooltip>

      <el-form-item prop="captcha">
        <span class="svg-container">
          <img src="../../assets/img/userCode.png" alt="" />
        </span>
        <el-input type="text" clearable v-model="loginForm.captcha" auto-complete="off" placeholder="请输入验证码" />
        <img class="userCode" :src="captchaImg" @click="getCaptcha()" />
      </el-form-item>

      <el-button size="default" :loading="loading" @click.prevent="handleLogin" class="btn"
        >{{ $t('login.login') }}
      </el-button>
      <!-- type="primary" -->
      <div class="nav">
        <ul>
          <li><el-checkbox v-model="checked">记住密码</el-checkbox></li>
          <!-- <li><a href="#">手机登录</a></li>
          <li><a href="#">忘记密码</a></li>
          <li><a href="#">注册账户</a></li> -->
        </ul>
      </div>
    </el-form>

    <div v-if="showCopyright == true" class="copyright">
      <p>{{ $t('login.copyright') }}</p>
      <p>{{ $t('login.icp') }}</p>
    </div>
    <div class="footer">
      <!-- <ul>
        <li><a href="#">帮助</a></li>
        <li><a href="#">条款</a></li>
        <li><a href="#">隐私</a></li>
      </ul> -->
      <!-- <p>Copyright © 2023上海城建信息科技出品</p> -->
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref, toRefs, watch, nextTick, computed, getCurrentInstance } from 'vue';

// 组件依赖
import { ElForm, ElInput } from 'element-plus';
import router from '@/router';

// 状态管理依赖
import useStore from '@/store';

// API依赖
import { useRoute } from 'vue-router';
import { LoginFormData } from '@/types';
import { loadSystemParam } from '@/decorator';
// 用户信息存储
import { localStorage } from '@/utils/storage';
import loginVideo from '@/assets/platformLogin.mp4';
import { encrypt } from '@/utils/rsa';
// uuid
import { v4 as uuidv4 } from 'uuid';
import { api } from '@/api/api';
import { removeWatermark } from '@/utils/watermark';
import { captcha } from '@/api/login';
import { resetRouter } from '@/router';
import { sessionStorage } from '@/utils/storage';
// const loginVideo = 'https://tech.suitbim.com/stec-platform-doc/doc/wKhjGmQ-SMCESTD9AAAAAO2DEU8574.mp4'
// const loginVideo = 'https://tech.suitbim.com/stec-platform-doc/doc/wKhjGmQ-Zv6EBxt8AAAAALg-84A070.mp4';

// 老视频
// const loginVideo = 'https://tech.suitbim.com/stec-platform-doc/doc/wKhjGmQrgYyES_2bAAAAACHmDLc647.mp4'

const { user, app } = useStore();
const route = useRoute();
const { proxy }: any = getCurrentInstance();

const loginBg = computed(() => app.sysParamsMap.loginBg);

const loginFormRef = ref(ElForm);
const passwordRef = ref(ElInput);
// 项目列表
const projectList:any = ref([])

const state = reactive({
  redirect: '',
  loginForm: {
    username: localStorage.get('username'),
    password: localStorage.get('password'),
    captcha: ''
  } as LoginFormData,
  loginRules: {
    username: [{ required: true, trigger: 'blur', message: '用户名不能为空' }],
    password: [{ required: true, trigger: 'blur', validator: validatePassword }],
    captcha: [{ required: true, trigger: 'blur', message: '验证码不能为空' }]
  },
  loading: false,
  passwordType: 'password',
  // 大写提示禁用
  capslockTooltipDisabled: true,
  otherQuery: {},
  clientHeight: document.documentElement.clientHeight,
  showCopyright: true,
  // loginBg: null
  checked: false || localStorage.get('checked'),
  pubKeyRequest: {
    k: ''
  } as any
});

function validatePassword(rule: any, value: any, callback: any) {
  if (value.length < 6) {
    callback(new Error('密码长度不低于六位'));
  } else if (value.length > 30) {
    callback(new Error('密码长度不高于三十位'));
  } else {
    callback();
  }
}

const {
  loginForm,
  loginRules,
  loading,
  passwordType,
  capslockTooltipDisabled,
  showCopyright,
  checked,
  // loginBg,
  pubKeyRequest
} = toRefs(state);

function checkCapslock(e: any) {
  const { key } = e;
  state.capslockTooltipDisabled = key && key.length === 1 && key >= 'A' && key <= 'Z';
}

function showPwd() {
  if (state.passwordType === 'password') {
    state.passwordType = '';
  } else {
    state.passwordType = 'password';
  }
  nextTick(() => {
    passwordRef.value.focus();
  });
}

// 获取验证码
let captchaImg = ref<string>('');
function getCaptcha() {
  state.loginForm.captcha = '';
  captcha({
    width: 100,
    hight: 38,
    k: 'uuid',
    codeCount: 4,
    lineCount: 20
  }).then((res: any) => {
    if (res) captchaImg.value = window.URL.createObjectURL(res);
  });
}

function handleLogin() {
  loginFormRef.value.validate(async (valid: boolean) => {
    if (valid) {
      state.loading = true;
      // 生成uuid
      state.pubKeyRequest.k = uuidv4();
      // 获取公钥
      const api = await proxy.$api();
      const res = await api.api.authRest.getPub.request(state.pubKeyRequest);
      if (res && res.success && state.pubKeyRequest.k) {
        const publicKey = res.result;
        // 使用公钥加密密码
        const password = encrypt(publicKey, state.loginForm.password);
        user
          .login(
            {
              username: state.loginForm.username,
              password: password,
              captcha: state.loginForm.captcha
            },
            state.pubKeyRequest.k
          )
          .then(() => {
            getProjectList()
          })
          .catch(() => {
            getCaptcha();
            state.loading = false;
          });
      } else {
        getCaptcha();
      }
    } else {
      return false;
    }
  });
}

// 获取项目列表
async function getProjectList() {
    const api = await proxy.$api();
    const res = await api.api.projectAuthRest.projectList.request({});
    if(res && res.success) {
      projectList.value = res.result
      await user.getUserInfo()
      if(projectList.value.length === 1 && !user.roles.map(it => it.code).includes('super_admin')) {
        handleClickProject(projectList.value[0])
        sessionStorage.set('projectList', [...projectList.value]);
      } else {
        router.push({ path: state.redirect || '/', query: state.otherQuery });
        state.loading = false;
        app.setDictMap();
        app.setRootSysCategory(); // 临时注释报错或不存在的功能
        app.setFileUrl();
        app.setSysParamsMap();
        // 用户信息存储
        if (state.checked) {
          localStorage.set('username', state.loginForm.username);
          localStorage.set('password', state.loginForm.password);
          localStorage.set('checked', state.checked);
        } else {
          localStorage.set('checked', state.checked);
        }
      }
    }
  }
  // 点击项目
  const handleClickProject = (val:any)=>{
    sessionStorage.set('project', { ...val });
    app.setProjectId(val.id);
    app.setBimServerUrl();
    app.changeStatus(true)
    // 清空路由
    resetRouter()
    router.push({path: '/'})
  }

watch(
  route,
  () => {
    const query = route.query;
    if (query) {
      state.redirect = query.redirect as string;
      state.otherQuery = getOtherQuery(query);
    }
  },
  {
    immediate: true
  }
);

function getOtherQuery(query: any) {
  return Object.keys(query).reduce((acc: any, cur: any) => {
    if (cur !== 'redirect') {
      acc[cur] = query[cur];
    }
    return acc;
  }, {});
}

onMounted(() => {
  // const bg = loadSystemParam('loginBg', { type: 'bg' })
  // console.log("beijingbeijign: ", bg)
  // bg(null,'',1);
  window.onresize = () => {
    if (state.clientHeight > document.documentElement.clientHeight) {
      state.showCopyright = false;
    } else {
      state.showCopyright = true;
    }
  };
  removeWatermark();
  getCaptcha();
});
</script>

<style lang="scss">
.hide {
  display: none;
}

/* reset element-ui css */
.login-container {
  .title-container {
    position: relative;
    display: flex;
    justify-content: center;
    margin-bottom: 72px;
  }

  .el-input.el-input--default {
    display: inline-block;
    height: 40px;
    width: 90% !important;
    .el-input__wrapper {
      // position: relative;
      display: flex;
      align-items: center;
      padding: 0;
      background: transparent;
      box-shadow: none !important;
      border: none !important;
      .el-input__inner {
        width: 250px;
        height: 38px;
        color: rgb(117, 168, 210);
        // position: absolute;
        // top: -25px;
        // // left: 40px;
        // background: red !important;
        // border: 0px;
        // -webkit-appearance: none;
        // border-radius: 0px;
        // color: $light_gray;
        // height: 36px;
        // caret-color: $cursor;

        // &:-webkit-autofill {
        //   box-shadow: 0 0 0px 1000px rgba(255, 255, 255, 0.7) inset !important;
        //   // -webkit-text-fill-color: $cursor !important;
        // }
      }
    }
  }

  .el-form-item {
    height: 40px;
    background-color: rgba(1, 25, 52, 0.24);
    border: none;
    border-radius: 4px;
    margin-bottom: 40px;
    .el-form-item__content {
      flex-wrap: nowrap;
    }
  }
  .el-form-item:nth-child(3) {
    margin-bottom: 30px;
  }
  .el-checkbox__label {
    font-size: 16px;
    font-weight: 400;
    color: rgba(117, 168, 210, 1);
  }
}

.copyright {
  width: 100%;
  position: absolute;
  bottom: 0;
  font-size: 12px;
  text-align: center;
  color: var(--el-text-color-disabled);
}

input:-webkit-autofill,
textarea:-webkit-autofill,
select:-webkit-autofill {
  -webkit-box-shadow: 0 0 0px 1000px transparent inset !important;
  background-color: transparent;
  background-image: none;
  transition: color 99999s ease-out, background-color 99999s ease-in-out 0s; //背景色透明  生效时长  过渡效果  启用时延迟的时间
  color: var(--el-text-color-special);
  // font-size: 20px !important;
}

input {
  background-color: transparent;
  color: rgb(117, 168, 210);
  // font-size: 20px !important;
}
</style>

<style lang="scss" scoped>
.login-container {
  // min-height: 100%;
  position: relative;
  width: 100%;
  height: 100%; // 74vh
  background: no-repeat url('../../assets/img/loginbg.png');
  background-size: 100% 100%; // cover
  box-sizing: border-box;
  .login-company {
    width: calc(100vw * 327 / 1920);
    position: absolute;
    top: calc(100vh * 40 / 1080);
    left: calc(100vw * 60 / 1920);
  }
  .login-title {
    width: calc(100vw * 921 / 1920);
    position: absolute;
    top: calc(100vh * 282 / 1080);
    left: calc(100vw * 186 / 1920);
  }

  .login-form {
    position: absolute;
    width: 400px;
    height: 538px;
    top: calc(100vh * 252 / 1080);
    right: calc(100vw * 240 / 1920);
    // border-radius: 4px 4px 4px 4px;
    background: no-repeat url('../../assets/img/loginFormBg.png');
    background-size: 100% 100%;
    // box-shadow: 0px 2px 9px 1px rgba(27,55,92,0.49);
    opacity: 1;
    padding: 52px 26px;
    .btn {
      width: 100%;
      margin-bottom: 15px;
      height: 40px;
      background: linear-gradient(176deg, #53b1fc 0%, #2f8dfe 55%, #2768ff 100%);
      border-radius: 4px 4px 4px 4px;
      font-weight: normal;
      color: var(--el-text-color-base);
      font-size: 19px;
      border: none;
    }
    .userCode {
      z-index: 1000;
      position: absolute;
      right: 0px;
      cursor: pointer;
      border-top-right-radius: 4px;
      border-bottom-right-radius: 4px;
    }
  }

  .svg-container {
    width: 10%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-left: 12px;
  }

  .show-pwd {
    position: absolute;
    right: 10px;
    top: 7px;
    color: rgba(117, 168, 210, 1);
    cursor: pointer;
    user-select: none;
  }
  .nav ul {
    display: flex;
    align-items: center;
    justify-content: space-between;
    list-style-type: none;
    padding-left: 0;
    margin: 0px;
  }
  .footer {
    position: absolute;
    left: 50%;
    bottom: 42px;
    transform: translate(-50%, -50%);
    p {
      font-size: 12px;
      font-weight: normal;
      color: var(--el-text-color-disabled);
      margin: 0;
    }
  }
}
</style>
