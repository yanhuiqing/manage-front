// 懒加载导入员工模块页面
const EmployeeList = () => import('../views/modules/Employee/EmployeeList.vue');
const EmployeeDetail = () => import('../views/modules/Employee/EmployeeDetail.vue');

// 员工管理路由（作为MainLayout的子路由）
const employeeRoutes = [
  {
    path: '/employee/list',
    name: 'EmployeeList',
    component: EmployeeList,
    meta: { title: '员工列表' }
  },
  {
    path: '/employee/detail/:id',
    name: 'EmployeeDetail',
    component: EmployeeDetail,
    meta: { title: '员工详情' },
    props: true // 开启props传参，接收URL中的id
  }
];

export default employeeRoutes;