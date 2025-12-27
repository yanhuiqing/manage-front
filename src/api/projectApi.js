import request from '../utils/request';

/**
 * 新增项目
 * @param {FormData} formData - 表单数据（包含项目信息和合同文件）
 * @returns {Promise}
 */
export const createProject = (formData) => {
  return request({
    url: '/api/projects',
    method: 'post',
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data' // 显式设置为 multipart/form-data
    },
    transformRequest: [data => data] // 确保不转换 FormData
  });
};

/**
 * 编辑项目
 * @param {string} id - 项目ID
 * @param {FormData} formData - 表单数据（包含项目信息和合同文件）
 * @returns {Promise}
 */
export const updateProject = (id, formData) => {
  return request({
    url: `/api/projects/${id}`,
    method: 'put',
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data' // 显式设置为 multipart/form-data
    },
    transformRequest: [data => data] // 确保不转换 FormData
  });
};

/**
 * 获取项目列表
 * @param {object} params - 查询参数
 * @returns {Promise}
 */
export const getProjectList = (params) => {
  return request({
    url: '/api/projects',
    method: 'get',
    params: params
  });
};

/**
 * 获取项目详情
 * @param {string} id - 项目ID
 * @returns {Promise}
 */
export const getProjectDetail = (id) => {
  return request({
    url: `/api/projects/${id}`,
    method: 'get'
  });
};

/**
 * 删除项目
 * @param {string} id - 项目ID
 * @returns {Promise}
 */
export const deleteProject = (id) => {
  return request({
    url: `/api/projects/${id}`,
    method: 'delete'
  });
};

/**
 * 下载合同文件
 * @param {string} id - 项目ID
 * @returns {Promise}
 */
export const downloadContract = (id) => {
  return request({
    url: `/api/projects/${id}/contract/download`, // 更新为正确的下载路径
    method: 'get',
    responseType: 'blob', // 设置响应类型为blob
    // 不使用响应拦截器处理，直接返回原始响应
    transformResponse: [data => data]
  });
};