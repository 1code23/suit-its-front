import { JumpLoginFormData, LoginFormData, LoginResponseData } from '@/types';
import request from '@/utils/request';
import { AxiosPromise } from 'axios';
/**
 * 登录
 * @param data
 */
export function login(data: LoginFormData, k: string): AxiosPromise<LoginResponseData> {
  return request({
    url: '/login',
    method: 'post',
    headers: {
      'prv-k': k, // 用于获取公钥的k（uuid）
      'captcha-k': 'uuid'
    },
    data
  });
}

/**
 * 第三方跳转登录
 * @param data
 */
export function jumpLogin(data: JumpLoginFormData): AxiosPromise<LoginResponseData> {
  return request({
    url: '/login',
    method: 'post',
    data
  });
}

/**
 * 注销
 */
export function logout() {
  return request({
    url: '/rest/auth/logout',
    method: 'post'
  });
}

/**
 * 验证码
 */
export function captcha(params: any) {
  return request({
    url: 'rest/auth/captcha',
    method: 'get',
    responseType: 'blob',
    params: params
  })
}
