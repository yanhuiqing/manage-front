import request from '../utils/request';

/**
 * 新增证书（带文件上传）
 * @param {FormData} formData - 表单数据（包含文件和其他字段）
 * @returns {Promise}
 */
export const createCertificate = (data) => {
  return request({
    url: '/api/certificates',
    method: 'post',
    data: data
  });
};

/**
 * 获取证书列表（支持分页和筛选）
 * @param {object} params - 查询参数 { category, year, page, pageSize }
 * @returns {Promise}
 */
export const getCertificateList = (params) => {
  return request({
    url: '/api/certificates',
    method: 'get',
    params: params // URL查询参数
  });
};

/**
 * 获取证书详情
 * @param {string} id - 证书ID
 * @returns {Promise}
 */
export const getCertificateDetail = (id) => {
  return request({
    url: `/api/certificates/${id}`,
    method: 'get'
  });
};

/**
 * 编辑证书（基础信息，不含文件）
 * @param {string} id - 证书ID
 * @param {object} params - 更新后的证书信息
 * @returns {Promise}
 */
export const updateCertificate = (id, params) => {
  return request({
    url: `/api/certificates/${id}`,
    method: 'put',
    data: params
  });
};

/**
 * 删除证书
 * @param {string} id - 证书ID
 * @returns {Promise}
 */
export const deleteCertificate = (id) => {
  return request({
    url: `/api/certificates/${id}`,
    method: 'delete'
  });
};

/**
 * 下载证书文件
 * @param {string} id - 证书ID
 * @returns {Promise}
 */
export const downloadCertificate = (id) => {
  return request({
    url: `/api/certificates/${id}/download`, // 修改为与后端路由一致的路径
    method: 'get',
    responseType: 'blob', // 设置响应类型为blob
    // 不使用响应拦截器处理，直接返回原始响应
    transformResponse: [data => data]
  });
};

/**
 * 续费证书
 * @param {string} id - 证书ID
 * @param {object} params - 续费信息
 * @returns {Promise}
 */
export const renewCertificate = (id, params) => {
  return request({
    url: `/api/certificates/${id}/renew`, // 续费证书接口
    method: 'patch',
    data: params
  });
};