// 懒加载导入证书模块页面
const CertificateList = () => import('../views/modules/certificate/CertificateList.vue');
const CertificateDetail = () => import('../views/modules/certificate/CertificateDetail.vue');

// 证书管理路由（作为MainLayout的子路由）
const certificateRoutes = [
  {
    path: '/certificate/list',
    name: 'CertificateList',
    component: CertificateList,
    meta: { title: '证书列表' }
  },
  {
    path: '/certificate/detail/:id',
    name: 'CertificateDetail',
    component: CertificateDetail,
    meta: { title: '证书详情' },
    props: true
  }
];

export default certificateRoutes;