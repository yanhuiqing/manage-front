// 懒加载导入总首页组件
const Dashboard = () => import('../views/modules/dashboard/Dashboard.vue');

// 总首页路由（作为MainLayout的子路由）
const dashboardRoutes = [
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: Dashboard,
    meta: { title: '后台首页' }
  }
];

export default dashboardRoutes;