// src/utils/auth.js
// 存储 Token 的 key（保持不变）
const TOKEN_KEY = 'manage_admin_token';
// 存储用户信息的 key（保持不变）
const USER_INFO_KEY = 'manage_admin_user_info';

/**
 * 存储 Token（替换为 sessionStorage）
 * @param {string} token - 登录获取的 Token
 */
export const setToken = (token) => {
  sessionStorage.setItem(TOKEN_KEY, token); // 替换 localStorage 为 sessionStorage
};

/**
 * 获取 Token（替换为 sessionStorage）
 * @returns {string|null} - Token 字符串（未登录返回 null）
 */
export const getToken = () => {
  return sessionStorage.getItem(TOKEN_KEY) || null; // 替换 localStorage 为 sessionStorage
};

/**
 * 存储用户信息（替换为 sessionStorage）
 * @param {object} userInfo - 用户信息对象
 */
export const setUserInfo = (userInfo) => {
  sessionStorage.setItem(USER_INFO_KEY, JSON.stringify(userInfo)); // 替换 localStorage 为 sessionStorage
};

/**
 * 获取用户信息（替换为 sessionStorage）
 * @returns {object|null} - 用户信息对象（未登录返回 null）
 */
export const getUserInfo = () => {
  const userInfoStr = sessionStorage.getItem(USER_INFO_KEY); // 替换 localStorage 为 sessionStorage
  if (!userInfoStr) return null;
  try {
    return JSON.parse(userInfoStr);
  } catch (err) {
    console.error('解析用户信息失败：', err);
    return null;
  }
};

/**
 * 判断是否已登录（逻辑不变，仅依赖 sessionStorage 的 Token）
 * @returns {boolean} - true：已登录，false：未登录
 */
export const isLogin = () => {
  const token = getToken();
  return !!token;
};

/**
 * 退出登录（清除 sessionStorage 中的状态）
 */
export const logout = () => {
  sessionStorage.removeItem(TOKEN_KEY); // 替换 localStorage 为 sessionStorage
  sessionStorage.removeItem(USER_INFO_KEY); // 替换 localStorage 为 sessionStorage
};

/**
 * 清除登录状态
 */
export const clearLoginState = () => {
  sessionStorage.removeItem(TOKEN_KEY); // 使用 sessionStorage 并使用正确的 KEY
  sessionStorage.removeItem(USER_INFO_KEY); // 同时清除用户信息
};