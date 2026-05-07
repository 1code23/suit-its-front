/*
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-03-27 15:10:40
 * @Description: 
 * @FilePath: \suit-its-front\src\router\index.ts
 * @LastEditTime: 2025-04-10 10:52:51
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
 */
import { createRouter, createWebHashHistory, RouteRecordRaw } from 'vue-router';
import useStore from '@/store';
import {sessionStorage} from "@/utils/storage";

export const Layout = () => import('@/layout/index.vue');

// 参数说明: https://panjiachen.github.io/vue-element-admin-site/guide/essentials/router-and-nav.html
// 静态路由
export const constantRoutes: Array<RouteRecordRaw> = [
  {
    path: '/redirect',
    component: Layout,
    meta: { hidden: true },
    children: [
      {
        path: '/redirect/:path(.*)',
        component: () => import('@/views/redirect/index.vue')
      }
    ]
  },
  {
    path: '/projectDashboard',
    component: () => import('@/views/projectDashboard/index.vue'),
    meta: { hidden: true },
  },
  {
    path: '/login',
    component: () => import('@/views/login/index.vue'),
    meta: { hidden: true }
  },
  {
    path: '/404',
    component: () => import('@/views/error-page/404.vue'),
    meta: { hidden: true }
  }
];

// // 判断是否是项目路由 设置不同首页
// constantRoutes.forEach((item:any) => {
//   if (item.path === '/') {
//     if(sessionStorage.get('project')) {
//       item.children[0].component = () => import('@/views/projectDashboard/index.vue')
//     } else {
//       item.children[0].component = () => import('@/views/dashboard/index.vue')
//     }
//   }
// })

// 创建路由
const router = createRouter({
  history: createWebHashHistory(),
  routes: constantRoutes as RouteRecordRaw[],
  // 刷新时，滚动条位置还原
  scrollBehavior: () => ({ left: 0, top: 0 })
});

// 重置路由
export function resetRouter() {
  const { permission } = useStore();
  permission.routes.forEach(route => {
    const name = route.name;
    if (name && router.hasRoute(name)) {
      router.removeRoute(name);
    }
  });
  permission.routes = [];
}

export default router;
