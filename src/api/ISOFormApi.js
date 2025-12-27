import request from '../utils/request';

/**
 * 新增ISO表单（带文件上传）
 * @param {FormData} data - 表单数据（包含文件和其他字段）
 * @returns {Promise}
 */
export const createISOForm = (data) => {
  return request({
    url: '/api/isoForms',
    method: 'post',
    data: data
  });
};

/**
 * 获取ISO表单列表（支持分页和筛选）
 * @param {object} params - 查询参数
 * @returns {Promise}
 */
export const getISOFormList = (params) => {
  return request({
    url: '/api/isoForms',
    method: 'get',
    params: params // URL查询参数
  });
};

/**
 * 获取ISO表单详情
 * @param {string} id - ISO表单ID
 * @returns {Promise}
 */
export const getISOFormDetail = (id) => {
  return request({
    url: `/api/isoForms/${id}`,
    method: 'get'
  });
};

/**
 * 更新ISO表单（基础信息，不含文件）
 * @param {string} id - ISO表单ID
 * @param {object} params - 更新后的表单信息
 * @returns {Promise}
 */
export const updateISOForm = (id, params) => {
  return request({
    url: `/api/isoForms/${id}`,
    method: 'put',
    data: params
  });
};

/**
 * 删除ISO表单
 * @param {string} id - ISO表单ID
 * @returns {Promise}
 */
export const deleteISOForm = (id) => {
  return request({
    url: `/api/isoForms/${id}`,
    method: 'delete'
  });
};

/**
 * 下载ISO表单文件
 * @param {string} id - ISO表单ID
 * @returns {Promise}
 */
export const downloadISOForm = (id) => {
  return request({
    url: `/api/isoForms/${id}/download`,
    method: 'get',
    responseType: 'blob', // 设置响应类型为blob
    // 不使用响应拦截器处理，直接返回原始响应
    transformResponse: [data => data]
  });
};