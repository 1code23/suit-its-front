import request from '@/utils/request';
import { AxiosPromise } from 'axios';
import { sessionStorage } from '@/utils/storage';
import {
  UserFormData,
  UserInfo,
  UserPageResult,
  UserQueryParam
} from '@/types';
import { api } from '../api';

/**
 * 登录成功后获取用户信息（昵称、头像、权限集合和角色集合）
 */
export function getUserInfo(): AxiosPromise<UserInfo> {
  return request({
    url: '/rest/auth/getUserInfo',
    method: 'post'
  });
}

/**
 * 获取用户项目信息
 */
 export function getProjectUserInfo(): AxiosPromise<api.ProjectUserInfoDto> {
  return request({
    url: '/rest/projectAuth/projectUserInfo',
    data: {projectId: sessionStorage.get('project').id},
    method: 'post'
  });
}


