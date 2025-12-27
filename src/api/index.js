import request from '../utils/request';

// 统一导出所有模块的接口
export * from './userApi';
export * from './certificateApi';
export * from './projectApi';
export * from './specificationApi';
export * from './employeeApi';
// 修改导出语句，确保文件名大小写一致
export * from './ISOFormApi'; // 修正为大写的ISOFormApi

// 可在这里添加全局通用接口