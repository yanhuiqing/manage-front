// 导入路由模块
import { createRouter, createWebHistory } from 'vue-router';
import MainLayout from '../layouts/MainLayout.vue';

// 导入各个模块的路由
import dashboardRoutes from './dashboardRoutes';
import userRoutes from './userRoutes';
import certificateRoutes from './certificateRoutes';
import projectRoutes from './projectRoutes';
import specificationRoutes from './specificationRoutes';
import employeeRoutes from './employeeRoutes';
import isoFormRoutes from './isoFormRoutes'; // 新增：导入ISO表单管理路由

// 登录页路由
const loginRoutes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/login/Login.vue')
  }
];

// 构建路由
const routes = [
  {
    path: '/',
    name: 'MainLayout',
    component: MainLayout,
    children: [
      ...dashboardRoutes,
      ...userRoutes,
      ...certificateRoutes,
      ...projectRoutes,
      ...specificationRoutes,
      ...employeeRoutes,
      ...isoFormRoutes // 新增：添加ISO表单管理路由
    ]
  },
  ...loginRoutes
];

// 创建路由实例
const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;