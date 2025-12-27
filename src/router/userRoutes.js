// 懒加载导入用户模块页面
const UserList = () => import('../views/modules/user/UserList.vue');
const UserDetail = () => import('../views/modules/user/UserDetail.vue');

// 用户管理路由（作为MainLayout的子路由）
const userRoutes = [
  {
    path: '/user/list',
    name: 'UserList',
    component: UserList,
    meta: { title: '用户列表' }
  },
  {
    path: '/user/detail/:id',
    name: 'UserDetail',
    component: UserDetail,
    meta: { title: '用户详情' },
    props: true // 开启props传参，接收URL中的id
  }
];

export default userRoutes;