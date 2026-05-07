import {PermissionState, Privileges, RouteObject} from '@/types';
import { RouteRecordRaw } from 'vue-router';
import { defineStore } from 'pinia';
import router, { constantRoutes } from '@/router';
import {sessionStorage} from "@/utils/storage";
import {transformTozTreeFormat, treeListUtil} from '@/utils/index'
import { api } from '@/api';
const modules = import.meta.glob('../../views/**/**.vue');
export const Layout = () => import('@/layout/index.vue');

const hasPermission = (privileges: Privileges[], route: RouteRecordRaw) => {
  // if (route.meta && route.meta.privilege) {
  //   // if (privileges.includes('ROOT')) {
  //   //   return true;
  //   // }
  //   return privileges.some(privilege => {
  //     if (route.meta?.privileges !== undefined) {
  //       return (route.meta.privilege as Privileges[]).includes(privilege);
  //     }
  //   });
  // }
  return true;
};

export const filterAsyncRoutes = (
  routes: RouteRecordRaw[],
) => {
  const res: RouteRecordRaw[] = [];
  routes.forEach(route => {
    const tmp = { ...route } as any;
    if (tmp.component == 'Layout') {
      tmp.component = Layout;
    } else {
      const component = modules[`../../views/${tmp.component}.vue`] as any;
      if (component) {
        tmp.component = modules[`../../views/${tmp.component}.vue`];
      } else {
        tmp.component = modules[`../../views/error-page/404.vue`];
      }
    }
    res.push(tmp);

    if (tmp.children) {
      tmp.children = filterAsyncRoutes(tmp.children);
    }
  });
  return res;
};

const usePermissionStore = defineStore({
  id: 'permission',
  state: (): PermissionState => ({
    routes: [],
    addRoutes: []
  }),
  actions: {
    setRoutes(routes: RouteRecordRaw[]) {
      this.addRoutes = routes;
      let dashboardRoute:any = {}
      // 判断是否是项目路由 设置不同首页
      if(sessionStorage.get('project')) {
        // dashboardRoute=
        //   {
        //     path: '/',
        //     component: Layout,
        //     name:'dashboard',
        //     redirect: '/dashboard',
        //     children: [
        //       {
        //         path: 'dashboard',
        //         component: () => import('@/views/projectDashboard/index.vue'),
        //         name: 'Dashboard',
        //         meta: { title: 'dashboard', icon: 'shouye', affix: true }
        //       },
        //       {
        //         path: '401',
        //         component: () => import('@/views/error-page/401.vue'),
        //         meta: { hidden: true }
        //       }
        //     ]
        //   }
        dashboardRoute=
        {
          path: '/',
          component: Layout,
          name:'projectDashboard',
          redirect: '/projectDashboard',
          meta:{hidden:true},
          children: [
            {
              path: 'projectDashboard',
              component: () => import('@/views/projectDashboard/index.vue'),
              name: 'ProjectDashboard',
              meta: { title: '首页', icon: 'shouye', affix: true }
            },
            {
              path: '401',
              component: () => import('@/views/error-page/401.vue'),
              meta: { hidden: true }
            }
          ]
        }
      } else {
        dashboardRoute=
          {
            path: '/',
            component: Layout,
            name:'dashboard',
            redirect: '/dashboard',
            children: [
              {
                path: 'dashboard',
                component: () => import('@/views/dashboard/index.vue'),
                name: 'Dashboard',
                meta: { title: 'dashboard', icon: 'shouye', affix: true }
              },
              {
                path: '401',
                component: () => import('@/views/error-page/401.vue'),
                meta: { hidden: true }
              }
            ]
          }
      }

      if (constantRoutes.findIndex(item => item.path==='/') !=-1) {
        constantRoutes.splice(constantRoutes.findIndex(item => item.path==='/') , 1)
      }
      constantRoutes.unshift(dashboardRoute)
      router.addRoute(dashboardRoute);
      this.routes = constantRoutes.concat(routes);
    },
   generateRoutes(privileges: Privileges[]) {
      //处理权限
      const privilegesList = privileges.filter((item:any) =>  item.route!=null && item.status)

      const sysArr = this.dealPrivilige(privilegesList)

      return new Promise((resolve, reject) => {
        const accessedRoutes = filterAsyncRoutes(transformTozTreeFormat(sysArr));
        this.setRoutes(accessedRoutes);
        resolve(accessedRoutes);
      });
    },
    // 项目路由
    generateProjectRoutes(privileges: api.SysPrivilege[]) {
      //处理权限
      const privilegesList = privileges.filter((item:any) =>  item.route!=null && item.status && item.scope=='project')
       // 过滤系统权限
      const projectArr = this.dealPrivilige(privilegesList)
      return new Promise((resolve, reject) => {
        // const asyncRoutes = response.data;
        const accessedRoutes = filterAsyncRoutes(transformTozTreeFormat(projectArr));
        this.setRoutes(accessedRoutes);
        resolve(accessedRoutes);
      });
    },
    dealPrivilige(sysArr:any) {

      // 数组转化需要的对象数组
      const routeArr:Array<RouteObject> = []
      let routeObject: RouteObject
      sysArr.forEach((item:any) => {
        routeObject = {
          id: item.id,
          parentId: item.parentId,
          path:item.route,
          redirect: item.routeParam,
          name: item.name ? item.name : null,
          component:   item.type==='catalog' ? item.treeLevel === 1 ? 'Layout' : 'routerView/index' : item.url,
          meta: {
            hidden: !item.display,
            icon: item.icon,
            status: item.status,
            privileges: [item.code],
            title: item.name
          }
        }
        routeArr.push(routeObject)
      })
      return routeArr
    }
  }
});

export default usePermissionStore;
