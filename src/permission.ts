import router from '@/router';
import useStore from '@/store';
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';
import { localStorage, sessionStorage } from '@/utils/storage';
import {NavigationGuardNext, RouteLocationNormalized} from "vue-router";
import { getProjectUserInfo } from './api/system/user';
import { getDefinition } from './utils';


NProgress.configure({ showSpinner: false }); // 进度环显示/隐藏

// 白名单路由
const whiteList = ['/login'];

router.beforeEach(async (to, from, next) => {
  NProgress.start();
  const { user, permission, app } = useStore();
  const query: any = to.query;
  if(query.loginCode && query.loginWay) {
    localStorage.remove('token');
    sessionStorage.remove('projectList');
    sessionStorage.remove('project');
    app.setProjectId(undefined);
    await user.jumpLogin({
      loginCode: query.loginCode,
      loginWay: query.loginWay
    })
  }

  const hasToken = localStorage.get('token');
  if (hasToken) {
    // 登录成功，跳转到首页
    if (to.path === '/login') {
      next({ path: '/' });
      NProgress.done();
    } else {
      // 获取当前页面的资源
      getDefinition(to.path);
      const hasGetUserInfo = user.user.id;
      if (hasGetUserInfo) {
        // 如果路由被清空需要重新加载
        const hasProject = sessionStorage.get('project');
        const routeName = hasProject ? 'projectDashboard' : 'dashboard';
        if (!router.hasRoute(routeName)) {
          // 判断是否有项目权限
          // if(sessionStorage.get('project') && user.projectPrivileges.length < 1) {
          if(hasProject) {
            await user.getProjectUserInfo()
          }
          addRoute(next,to)
        }
        if (to.matched.length === 0) {
          if (to.path === '/') {
            next('/');
          } else {
            from.name ? next({ name: from.name }) : next('/401');
          }
        } else {
          next();
        }
      } else {
        try {
          await user.getUserInfo();
          if(sessionStorage.get('project')) {
            await user.getProjectUserInfo()
          } else {
            // 系统级删除 store中存储的项目信息
            if(app.projectId) app.setProjectId(undefined);
            if(app.groupId) app.setGroupId(undefined);

          }
          addRoute(next,to);
        } catch (error) {
          // 移除 token 并跳转登录页
          // await user.resetToken();
          // ElMessage.error((error as any) || 'Has Error');
          NProgress.done();
          next(`/login?redirect=${to.path}`);
        }
      }
    }
  } else {
    // 未登录可以访问白名单页面(登录页面)
    if (whiteList.indexOf(to.path) !== -1) {
      next();
    } else {
      next(`/login?redirect=${to.path}`);
      NProgress.done();
    }
  }
});

async function addRoute(next:NavigationGuardNext, to:RouteLocationNormalized) {
  const { user, permission } = useStore();
  const privileges = user.privileges;
  const projectPrivileges = user.projectPrivileges;
  let accessRoutes:any = []
  if(sessionStorage.get('project')) {
    accessRoutes = await permission.generateProjectRoutes(projectPrivileges);
  } else {
    accessRoutes = await permission.generateRoutes(privileges);
  }
  accessRoutes.forEach((route: any) => {
      router.addRoute(route);
  });
  next({ ...to, replace: true });
}

router.afterEach(() => {
  NProgress.done();
});
