// 懒加载导入ISO表单模块页面
const ISOFormList = () => import('../views/modules/isoForm/ISOFormList.vue');
const ISOFormDetail = () => import('../views/modules/isoForm/ISOFormDetail.vue');

// ISO表单管理路由（作为MainLayout的子路由）
const isoFormRoutes = [
  {
    path: '/isoForm/list',
    name: 'ISOFormList',
    component: ISOFormList,
    meta: { title: 'ISO表单列表' }
  },
  {
    path: '/isoForm/detail/:id',
    name: 'ISOFormDetail',
    component: ISOFormDetail,
    meta: { title: 'ISO表单详情' }
  }
];

export default isoFormRoutes;