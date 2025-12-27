// 懒加载导入规范模块页面
const SpecificationList = () => import('../views/modules/specification/specificationList.vue');
const SpecificationDetail = () => import('../views/modules/specification/specificationDetail.vue');

// 规范管理路由（作为MainLayout的子路由）
const specificationRoutes = [
  {
    path: '/specification/list',
    name: 'SpecificationList',
    component: SpecificationList,
    meta: { title: '规范列表' }
  },
  {
    path: '/specification/detail/:id',
    name: 'SpecificationDetail',
    component: SpecificationDetail,
    meta: { title: '规范详情' },
    props: true
  }
];

export default specificationRoutes;