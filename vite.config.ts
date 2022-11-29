import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path, { resolve } from "path"
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'

import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

const isProduction = process.env.NODE_ENV === 'production'
export default defineConfig({
  base: "./",
  plugins: [
    vue(),
    AutoImport({
      imports: [
        'vue',
        'vue-router',
        'pinia',
      ],
      eslintrc: {
        enabled: false,
        globalsPropValue: true,
        filepath: './.eslintrc-auto-import.json'
      },
      resolvers: [ElementPlusResolver()],
    }),
    Components({
      resolvers: [ElementPlusResolver()],
    }),
    createSvgIconsPlugin({
      iconDirs: [resolve(process.cwd(), 'src/assets/svg001')],
      symbolId: 'icon-[name]'
    })
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src")  //  __dirname 和 path 显示红色的波浪线需要安装插件npm i @types/node -S 
    }
  },
  // CSS 预处理器
  // css: {
  //   preprocessorOptions: {
  //     less: {
  //       lessOptions: {
  //         modifyVars: {
  //           'primary-color': '#1DA57A',
  //           'link-color': '#1DA57A',
  //           'border-radius-base': '2px',
  //         },
  //       },
  //       javascriptEnabled: true
  //     },
  //     scss:{
  //       additionalData:"@import './src/assets/style/index.scss';"
  //     }
  //   },
  // },
  build: {
    outDir: "super-manager",
    rollupOptions: {
      output: {
        //解决打包时Some chunks are larger警告
        manualChunks(id) {
          if (id.includes('node_modules')) {
            return id.toString().split('node_modules/')[1].split('/')[0].toString();
          }
        }
      }
    }
  },
  server: {
    host: '0.0.0.0',
    //port: 3000,
    //open: true,
    hmr: true,
    proxy: {
      "/api": {
        //target: 'http://127.0.0.1:18070/',//线上
        //target: 'http://192.168.100.131:18070/',//小勇本地
        // target: 'http://192.168.100.168:18070/',//张家乾本地
        // target: 'http://192.168.2.195:18081/',// 老测试地址
        target: 'http://192.168.100.234:18070/',// 邓永成地址
        // target: 'http://192.168.100.137:28078/',   // 陆世伟本地
        // target: 'http://192.168.2.190:28078/',// 新测试地址
        // target: "https://fqqtest.woyeepay.com/",
        // target: "http://192.168.2.195:8080/",
        rewrite: path => path.replace(/^\/api/, ''), // 重写传过来的path路径，比如 `/api/index/1?id=10&name=zs`（注意:path路径最前面有斜杠（/），因此，正则匹配的时候不要忘了是斜杠（/）开头的；选项的 key 也是斜杠（/）开头的）
        changeOrigin: true,
        secure: false,   
      },
    }
  },
  define: {}
  //-end--------------------
})

import { createStyleImportPlugin } from 'vite-plugin-style-import'
// export function createStyleImport(isProduction: boolean) {
//   //console.log("styleImport===>", createStyleImportPlugin)
//   //生产和开发先用一样的
//   const styleImportPlugin = createStyleImportPlugin({
//       libs: [
//           {
//               libraryName: 'ant-design-vue',
//               esModule: true,
//               resolveStyle: (name) => {
//                   // 组件样式按需加载，无需全局引入
//                   return `ant-design-vue/es/${name}/style/index`
//               },
//           },
//       ],
//    });
//   return styleImportPlugin;
// }
