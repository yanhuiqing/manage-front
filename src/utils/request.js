import axios from 'axios';
import { getToken, logout } from './auth';
import { ElMessage } from 'element-plus';

// 创建axios实例
const service = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
});

// 请求拦截器
service.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // 对于 FormData 请求，不要设置 Content-Type，让浏览器自动设置
    // 浏览器会自动添加正确的 Content-Type 和 boundary
    if (!(config.data instanceof FormData)) {
      config.headers['Content-Type'] = 'application/json;charset=utf-8';
    }
    
    return config;
  },
  (error) => {
    console.error('请求拦截器错误：', error);
    return Promise.reject(error);
  }
);

// 响应拦截器：统一处理响应、拦截错误
service.interceptors.response.use(
  (response) => {
    // 检查响应数据是否为Blob类型（文件下载场景）
    if (response.data instanceof Blob) {
      // 如果是Blob类型，直接返回完整响应（包含data、headers等信息）
      return response;
    }
    
    // 常规JSON响应处理
    const res = response.data;
    
    // 处理不同的成功响应格式
    const isSuccess = 
      // 标准格式：{code: 200/201, msg: '成功信息'}
      (res.code && (res.code === 200 || res.code === 201)) || 
      // ISO表单API格式：{message: '成功信息', data: [...]}
      (res.message && !res.code) ||
      // 其他可能的成功格式
      (res.success && res.success === true);
    
    if (!isSuccess) {
      ElMessage.error(res.msg || res.message || '请求失败');
      if (res.code === 401) {
        logout();
      }
      return Promise.reject(res);
    }
    return res;
  },
  (error) => {
    console.error('响应拦截器错误：', error);
    ElMessage.error(error.message || '服务器内部错误');
    return Promise.reject(error);
  }
);

export default service;