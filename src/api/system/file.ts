import request from '@/utils/request';

/**
 * 上传文件
 *
 * @param file
 */
export function uploadFile(file: File) {
  const formData = new FormData();
  formData.append('file', file);
  return request({
    url: '/youlai-admin/api/v1/files',
    method: 'post',
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
}

/**
 * 删除文件
 *
 * @param path
 */
export function deleteFile(path?: string) {
  return request({
    url: '/youlai-admin/api/v1/files',
    method: 'delete',
    params: { path: path }
  });
}

/**
 * 获取文件路径
 */
export function getFileUrl() {
  return request({
    url: '/rest/doc/serverUrl',
    method: 'post'
  })
}

/**
 * 删除目录
 */
export function remove(id: number) {
  return request({
    url: '/rest/doc/delete',
    method: 'post',
    data: { id: id }
  });
}

/**
 * 删除文档
 */
export function deleteDocInfo(id: number) {
  return request({
    url: '/rest/doc/deleteDocInfo',
    method: 'post',
    data: { id: id }
  });
}