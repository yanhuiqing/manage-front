import request from '../utils/request';

/**
 * 用户登录
 * @param {object} params - 登录参数 { username, password }
 * @returns {Promise}
 */
export const userLogin = (params) => {
  return request({
    url: '/admin/login',
    method: 'post',
    data: params
  });
};

/**
 * 获取用户列表
 * @returns {Promise}
 */
export const getUserList = () => {
  return request({
    url: '/api/users',
    method: 'get'
  });
};

/**
 * 新增用户
 * @param {object} params - 用户信息
 * @returns {Promise}
 */
export const createUser = (params) => {
  return request({
    url: '/api/users',
    method: 'post',
    data: params
  });
};

/**
 * 删除用户
 * @param {string} id - 用户ID
 * @returns {Promise}
 */
export const deleteUser = (id) => {
  return request({
    url: `/api/users/${id}`,
    method: 'delete'
  });
};

/**
 * 编辑用户
 * @param {string} id - 用户ID
 * @param {object} params - 更新后的用户信息
 * @returns {Promise}
 */
export const updateUser = (id, params) => {
  return request({
    url: `/api/users/${id}`,
    method: 'put',
    data: params
  });
};

/**
 * 获取用户详情
 * @param {string} id - 用户ID
 * @returns {Promise}
 */
export const getUserDetail = (id) => {
  return request({
    url: `/api/users/${id}`,
    method: 'get'
  });
};