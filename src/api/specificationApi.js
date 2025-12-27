import request from '../utils/request';

/**
 * 新增规范（带文件上传）
 * @param {FormData} data - 表单数据（包含文件和其他字段）
 * @returns {Promise}
 */
export const createSpecification = (data) => {
  return request({
    url: '/api/specifications',
    method: 'post',
    data: data
  });
};

/**
 * 获取规范列表（支持分页和筛选）
 * @param {object} params - 查询参数 { category, year, page, pageSize }
 * @returns {Promise}
 */
export const getSpecificationList = (params) => {
  return request({
    url: '/api/specifications',
    method: 'get',
    params: params // URL查询参数
  });
};

/**
 * 获取规范详情
 * @param {string} id - 规范ID
 * @returns {Promise}
 */
export const getSpecificationDetail = (id) => {
  return request({
    url: `/api/specifications/${id}`,
    method: 'get'
  });
};

/**
 * 编辑规范（基础信息，不含文件）
 * @param {string} id - 规范ID
 * @param {object} params - 更新后的规范信息
 * @returns {Promise}
 */
export const updateSpecification = (id, params) => {
  return request({
    url: `/api/specifications/${id}`,
    method: 'put',
    data: params
  });
};

/**
 * 删除规范
 * @param {string} id - 规范ID
 * @returns {Promise}
 */
export const deleteSpecification = (id) => {
  return request({
    url: `/api/specifications/${id}`,
    method: 'delete'
  });
};

/**
 * 下载规范文件
 * @param {string} id - 规范ID
 * @returns {Promise}
 */
export const downloadSpecification = (id) => {
  return request({
    url: `/api/specifications/${id}/download`,
    method: 'get',
    responseType: 'blob', // 设置响应类型为blob
    // 不使用响应拦截器处理，直接返回原始响应
    transformResponse: [data => data]
  });
};