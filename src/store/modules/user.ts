import { defineStore } from 'pinia';
import { JumpLoginFormData, LoginFormData, UserState } from '@/types';
import { localStorage } from '@/utils/storage';
import {jumpLogin, login, logout} from '@/api/login';
import { getProjectUserInfo, getUserInfo } from '@/api/system/user';
import { resetRouter } from '@/router';
import { registryPrivileges } from '@suit/components-front'
import { watermark } from '@/utils/watermark';
import { filterPhoneNumber } from '@/utils/index';
const useUserStore = defineStore({
  id: import.meta.env.VITE_APP_TITLE + '-' + 'user',
  state: (): UserState => ({
    token: localStorage.get('token') || '',
    user: {},
    privileges: [],
    projectPrivileges: [],
    roles: [],
    perms: [],
    projectButtonPrivileges: [],
    buttonPrivileges: [],
    isThirdPartyRedirect: false
  }),
  actions: {
    async RESET_STATE() {
      this.$reset();
    },
    /**
     * 用户登录请求
     * @param userInfo 登录用户信息
     *  username: 用户名
     *  password: 密码
     *  captcha: 验证码
     *  k: 获取公钥时向接口传的k(uuid)
     */
    login(userInfo: LoginFormData, k: string) {
      this.isThirdPartyRedirect = false;
      const { username, password, captcha} = userInfo;
      return new Promise((resolve, reject) => {
        login({
          username: username.trim(),
          password: password,
          captcha: captcha.trim()
        }, k)
          .then(response => {
            const token = response.result;
            localStorage.set('token', token);
            this.token = token.toString();
            resolve(token);
          })
          .catch(error => {
            reject(error);
          });
      });
    },

    /**
     * 用户登录请求
     * @param loginInfo 登录用户信息
     *  loginCode: 动态码
     *  loginWay: 登录方式
     */
    jumpLogin(loginInfo: JumpLoginFormData) {
      this.isThirdPartyRedirect = true;
      return new Promise((resolve, reject) => {
        jumpLogin(loginInfo)
          .then(response => {
            if(response && response.success) {
              const token = response.result;
              localStorage.set('token', token);
              this.token = token.toString();
              resolve(token);
            } else {
              reject(false);
            }
          })
          .catch(error => {
            reject(error);
          });
      });
    },
    /**
     *  获取用户信息（昵称、头像、角色集合、权限集合）
     */
    getUserInfo() {
      return new Promise((resolve, reject) => {
        getUserInfo()
          .then(response => {
            if (!response) {
              return reject('Verification failed, please Login again.');
            }
            const { user, roles, privileges } = response.result;
            this.privileges = privileges.filter((item:any) => item.type !== 'button')
            this.buttonPrivileges=privileges.filter((item:any) => item.type==='button')
            // 注册组件按钮权限
            registryPrivileges({buttonPrivileges: this.buttonPrivileges.map(item=>{return item.code})})
            this.roles = roles
            this.user = user
            watermark({ watermark_txt: user.name + ' ' + filterPhoneNumber(user.mobile) })
            resolve(response);
          })
          .catch(error => {
            if(error.message === 'Network Error') {
              localStorage.remove('token')
            }
            reject(error);
          });
      });
    },
    getProjectUserInfo() {
      return new Promise((resolve, reject) => {
        getProjectUserInfo()
          .then(response => {
            if (!response) {
              return reject('Verification failed, please Login again.');
            }
            if (response.success) {
              const projectPrivileges:any = response.result.projectPrivileges ? response.result.projectPrivileges : [];
              this.projectPrivileges = projectPrivileges.filter((item:any) => item.type!=='button');
              this.projectButtonPrivileges=projectPrivileges.filter((item:any) => item.type==='button' && item.scope==='project')

              // 注册组件按钮权限
              registryPrivileges({projectButtonPrivileges: this.projectButtonPrivileges.map(item=>{return item.code})})
              resolve(response);
            }
          })
          .catch(error => {
            reject(error);
          });
      });
    },
    /**
     *  注销
     */
    logout() {
      return new Promise((resolve, reject) => {
        logout()
          .then(() => {
            localStorage.remove('token');
            this.RESET_STATE();
            resetRouter();
            resolve(null);
          })
          .catch(error => {
            reject(error);
          });
      });
    },

    /**
     * 清除 Token
     */
    resetToken() {
      return new Promise(resolve => {
        localStorage.remove('token');
        this.RESET_STATE();
        resolve(null);
      });
    }
  }
});

export default useUserStore;
