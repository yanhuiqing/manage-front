import request from '../utils/request';

/**
 * 创建员工（带文件上传）
 * @param {FormData} formData - 表单数据（包含员工信息和证书文件）
 * @returns {Promise}
 */
export const createEmployee = (formData) => {
  return request({
    url: '/api/employees',
    method: 'post',
    data: formData
  });
};

/**
 * 获取员工列表
 * @param {object} params - 查询参数
 * @returns {Promise}
 */
export const getEmployeeList = (params) => {
  return request({
    url: '/api/employees',
    method: 'get',
    params: params
  });
};

/**
 * 获取员工详情
 * @param {string} id - 员工ID
 * @returns {Promise}
 */
export const getEmployeeDetail = (id) => {
  return request({
    url: `/api/employees/${id}`,
    method: 'get'
  });
};

/**
 * 更新员工信息
 * @param {string} id - 员工ID
 * @param {FormData} formData - 表单数据（包含员工信息和证书文件）
 * @returns {Promise}
 */
export const updateEmployee = (id, formData) => {
  return request({
    url: `/api/employees/${id}`,
    method: 'put',
    data: formData
  });
};

/**
 * 删除员工
 * @param {string} id - 员工ID
 * @returns {Promise}
 */
export const deleteEmployee = (id) => {
  return request({
    url: `/api/employees/${id}`,
    method: 'delete'
  });
};

/**
 * 上传员工证书
 * @param {string} id - 员工ID
 * @param {FormData} formData - 表单数据（包含证书文件）
 * @returns {Promise}
 */
export const uploadCertificate = (id, formData) => {
  return request({
    url: `/api/employees/${id}/certificate`,
    method: 'post',
    data: formData
  });
};

/**
 * 下载员工证书
 * @param {string} id - 员工ID
 * @returns {Promise}
 */
export const downloadCertificate = (id) => {
  return request({
    url: `/api/employees/${id}/certificate/download`,
    method: 'get',
    responseType: 'blob',
    transformResponse: [data => data]
  });
};