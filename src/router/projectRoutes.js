// 懒加载导入项目模块页面（预留）
const ProjectList = () => import('../views/modules/project/ProjectList.vue');
const ProjectDetail = () => import('../views/modules/project/ProjectDetail.vue');

// 项目管理路由（作为MainLayout的子路由）
const projectRoutes = [
  {
    path: '/project/list',
    name: 'ProjectList',
    component: ProjectList,
    meta: { title: '项目列表' }
  },
  {
    path: '/project/detail/:id',
    name: 'ProjectDetail',
    component: ProjectDetail,
    meta: { title: '项目详情' },
    props: true
  }
];

export default projectRoutes;