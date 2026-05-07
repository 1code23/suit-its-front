/*
 * @Author: wangteng wangteng@suitbim.com
 * @Date: 2022-12-01 10:27:08
 * @LastEditors: wangteng wangteng@suitbim.com
 * @LastEditTime: 2023-03-08 14:08:56
 * @FilePath: \suit-admin\src\utils\request.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import axios, { AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';
import { ElMessage, ElMessageBox } from 'element-plus';
import { localStorage } from '@/utils/storage';
import router from '@/router';
import useStore from '@/store';

// 创建 axios 实例
const service = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_API,
  timeout: 0
});

// 全局标志：是否正在显示登录提示框（防止重复弹出）
let isReloginDialogShowing = false;
// 全局标志：是否正在跳转到登录页（防止重复处理）
let isRedirectingToLogin = false;

// 请求拦截器
service.interceptors.request.use(
  (config: AxiosRequestConfig) => {
    const { app } = useStore();
    // config && (config.baseURL = axios.defaults.baseURL);
    if (config && app.projectId) {
      config.data = config.data || {};
      if (config.data.currPage && config.data.pageSize && config.data.params) {
        config.data.params.projectId =
          config.data.params.projectId !== undefined ? config.data.params.projectId : app.projectId;
      } else {
        config.data.projectId = config.data.projectId !== undefined ? config.data.projectId : app.projectId;
      }
    }

    if (config && config.headers) {
      const token = localStorage.get('token');
      token && (config.headers['x-auth-token'] = token);
      config.headers['x-request-client'] = 'web';
    }
    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

/**
 * 处理登录超时，弹出提示框并跳转到登录页
 * @param redirectPath 登录后需要跳转的路径
 */
function handleLoginTimeout(redirectPath?: string) {
  // 如果正在显示对话框或正在跳转，直接返回（防止重复处理）
  if (isReloginDialogShowing || isRedirectingToLogin) {
    return;
  }

  // 如果已经在登录页，不需要再次跳转
  if (router.currentRoute.value.path === '/login') {
    return;
  }

  // 设置标志，防止重复弹出
  isReloginDialogShowing = true;

  // 获取当前路由路径，用于登录后跳转回来
  const currentPath = redirectPath || router.currentRoute.value.fullPath;

  // 弹出重新登录提示框
  ElMessageBox.confirm('登录超时，请重新登录', '登出', {
    confirmButtonText: '重新登录',
    cancelButtonText: '取消',
    customClass: 'warning',
    type: 'warning',
    // 防止用户通过点击遮罩层或按 ESC 键关闭对话框
    closeOnClickModal: false,
    closeOnPressEscape: false
  })
    .then(() => {
      // 用户点击"重新登录"，跳转到登录页
      handleRedirectToLogin(currentPath);
    })
    .catch(() => {
      // 用户点击"取消"，也跳转到登录页（确保安全性）
      handleRedirectToLogin(currentPath);
    })
    .finally(() => {
      // 重置对话框显示标志
      isReloginDialogShowing = false;
    });
}

/**
 * 执行跳转到登录页
 */
function handleRedirectToLogin(redirectPath: string) {
  // 清除用户相关数据
  localStorage.clear();
  sessionStorage.clear();

  // 清除 store 中的用户信息
  const { user } = useStore();
  user.RESET_STATE();

  // 跳转到登录页，保存当前路径用于登录后跳转回来
  router.push(`/login?redirect=${encodeURIComponent(redirectPath)}`).finally(() => {
    // 延迟重置标志，确保路由跳转完成
    setTimeout(() => {
      isRedirectingToLogin = false;
    }, 1000);
  });
}

// 响应拦截器
service.interceptors.response.use(
  async (response: AxiosResponse) => {
    const { user } = useStore();
    // 是否是第三方跳转的登录
    const res = response.data;
    if (res.status === 0) {
      const url = response.config.url;
      if (url && !url.endsWith('/rest/monitor/channelHisData')) {
        ElMessage({
          message: user.isThirdPartyRedirect && res.message === '用户不存在' ? '认证失败' : res.message, // 第三方跳转的登提示 由'用户不存在' 改为 '认证失败'
          type: 'error',
          duration: 5 * 1000
        });
      } else {
        return response.data;
      }
    } else {
      if (res.status === 1001) {
        const url = response.config.url;
        // 排除不需要弹出登录提示的接口
        if (
          url &&
          !url.endsWith('rest/doc/serverUrl') &&
          !url.endsWith('rest/dic/getDicMap') &&
          !url.endsWith('rest/message/unreadNum')
        ) {
          // 处理登录超时
          handleLoginTimeout();
        }
        return response.data;
      } else if (res.status === 2) {
        await ElMessageBox.confirm(res.message, '警告', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          customClass: 'BindBimRun',
          type: 'warning'
        })
          .then(() => {})
          .catch(() => {
            return response.data;
          });
        return response.data;
      } else {
        return response.data;
      }
    }
  },
  (error: AxiosError) => {
    // 处理 HTTP 错误响应（如 401 Unauthorized）
    if (error.response) {
      const { status, config } = error.response;

      // 处理 401 未授权错误
      if (status === 401) {
        const url = config?.url || '';
        // 排除不需要弹出登录提示的接口
        if (
          url &&
          !url.endsWith('rest/doc/serverUrl') &&
          !url.endsWith('rest/dic/getDicMap') &&
          !url.endsWith('rest/message/unreadNum')
        ) {
          // 处理登录超时
          handleLoginTimeout();
        }
        return Promise.reject(error);
      }
    }

    // 处理网络错误等其他错误
    if (error.message && error.message != 'canceled') {
      ElMessage({
        message: error.message || '请求失败，请稍后重试',
        type: 'error',
        duration: 5 * 1000
      });
    }

    return Promise.reject(error);
  }
);

// 导出 axios 实例
export default service;
