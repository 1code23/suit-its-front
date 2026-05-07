import { UserConfig, ConfigEnv, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons';
import AutoImport from "unplugin-auto-import/vite";
import { ElementPlusResolver } from "unplugin-vue-components/resolvers";
import path from 'path';
// import cesium from 'vite-globe-cesium';
import htmlConfig from 'vite-plugin-html-config';
import { viteExternalsPlugin } from 'vite-plugin-externals'
import Components from 'unplugin-vue-components/vite'
import {codeInspectorPlugin} from "code-inspector-plugin"; // 按需加载自定义组件
import glob from 'glob'

// 获取所有API文件路径
const apiFiles = glob.sync('src/api/**/*.ts').map(file => `./${file}`)

// @see: https://gitee.com/holysheng/vite2-config-description/blob/master/vite.config.ts
export default ({ mode }: ConfigEnv): UserConfig => {
  // 获取 .env 环境配置文件
  const env = loadEnv(mode, process.cwd());

  return {
    plugins: [
      codeInspectorPlugin({
        bundler: 'vite',
      }),
      vue(),
      // cesium(), // 使用3.0的引擎先暂时注释掉
      createSvgIconsPlugin({
        // 指定需要缓存的图标文件夹
        iconDirs: [path.resolve(process.cwd(), 'src/assets/icons')],
        // 指定symbolId格式
        symbolId: 'icon-[dir]-[name]'
      }),
      viteExternalsPlugin({ // 使用3.0的引擎先暂时注释掉
        cesium: 'Cesium'
      }),
      htmlConfig({
        headScripts: [
          {
            src: '/cesium/Cesium.js'
            // src: '/node_modules/suit-cim/Build/Cesium/Cesium.js'
          }
        ],
        links: [
          {
            // ******* Always use external CesiumJS's style util official package output. *******
            // ******* 直到官方 CesiumJS 包导出样式文件前，都使用外部样式 *******
            rel: 'stylesheet',
            // href: '/node_modules/suit-cim/Build/cesium/Widgets/widgets.css'
            href: '/cesium/Widgets/widgets.css'
          }
        ]
      }),
      // 自动导入配置 https://github.com/sxzz/element-plus-best-practices/blob/main/vite.config.ts
      AutoImport({
        // 导入 Vue 函数，如：ref, reactive, toRef 等
        imports: ["vue", "@vueuse/core", "pinia", "vue-router", "vue-i18n"],
        resolvers: [
          // 导入 Element Plus函数，如：ElMessage, ElMessageBox 等
          // ElementPlusResolver(),
        ],
        eslintrc: {
          enabled: false, // Default `false`
          filepath: './.eslintrc-auto-import.json', // Default `./.eslintrc-auto-import.json`
          globalsPropValue: true, // Default `true`, (true | false | 'readonly' | 'readable' | 'writable' | 'writeable')
        },
        vueTemplate: true,
        // 导入函数类型声明文件路径 (false:关闭自动生成)
        // dts: true,
        dts: "./auto-imports.d.ts",
      }),
       // 按需引入
      Components({
        dts: true,
        dirs: ['src/components'], // 按需加载的文件夹
        resolvers: [
         ] // ElementPlus按需加载
      })
    ],
    // 本地反向代理解决浏览器跨域限制
    server: {
      host: '0.0.0.0',
      port: Number(env.VITE_APP_PORT),
      open: true// 运行自动打开浏览器

    },
    base: './',
    resolve: {
      // Vite路径别名配置
      alias: {
        '@': path.resolve('./src')
      }
    },
    build: {
      chunkSizeWarningLimit:5000,
      rollupOptions: {
        output:{
          manualChunks(id) {
            if (id.includes('node_modules')) {
              return id.toString().split('node_modules/')[1].split('/')[0].toString();
            }
          }
        }
      }
    },
    optimizeDeps: {
      include: [
        'suit-cim', 
        'suit-datav',
        'vue',
        'vue-router',
        'pinia',
        'axios',
        'element-plus',
        '@element-plus/icons-vue',
        'echarts',
        'lodash-es',
        '@suit/components-front',
        'vue-i18n',
        'moment',
        '@wangeditor/editor',
        '@wangeditor/editor-for-vue',
        ...apiFiles // 添加所有API文件
      ]
    }
  };
};

