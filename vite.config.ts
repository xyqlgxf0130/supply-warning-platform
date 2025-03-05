import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path, { resolve } from "path"
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import os from 'os';
// 引入postCssPxToRem
import postCssPxToRem from 'postcss-pxtorem'
import autoprefixer from 'autoprefixer'

// 按需引入element-plus
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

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
	build: {
		outDir: "drone-data-screen",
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
	css: {
		postcss: {
			plugins: [
				autoprefixer(),
				postCssPxToRem({
					rootValue: 192, //pc端建议：192，移动端建议：75；设计稿宽度的1 / 10,
					unitPrecision: 5,
					propList: ['*', '!border'],
					selectorBlackList: [], // 过滤掉norem-开头的class，不进行rem转换，这个内容可以不写
					replace: true, // 是否直接更换属性值而不添加备份属性
					minPixelValue: 4,
					mediaQuery: false,
				}),
			],
		},
	},
	server: {
		host: '0.0.0.0',
		port: 3102,
		// open: true,
		hmr: true,
		proxy: {
			"/chtest-api": {
				target: 'https://chtest.woyeepay.com/',
				rewrite: path => path.replace(/^\/chtest-api/, ''), // 重写传过来的path路径，比如 `/api/index/1?id=10&name=zs`（注意:path路径最前面有斜杠（/），因此，正则匹配的时候不要忘了是斜杠（/）开头的；选项的 key 也是斜杠（/）开头的）
				changeOrigin: true,
				secure: false,
			},
			"/map": {
				target: 'https://meilin.woyeepay.com',
				rewrite: path => path.replace(/^\/map/, ''), // 重写传过来的path路径，比如 `/api/index/1?id=10&name=zs`（注意:path路径最前面有斜杠（/），因此，正则匹配的时候不要忘了是斜杠（/）开头的；选项的 key 也是斜杠（/）开头的）
				changeOrigin: true,
				secure: false,
			},
		}
	},
})