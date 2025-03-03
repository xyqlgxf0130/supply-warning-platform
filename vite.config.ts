import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path, { resolve } from "path"
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import os from 'os';

// 按需引入element-plus
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

const isProduction = process.env.NODE_ENV === 'production'

function getNetworkIp() {
	let needHost = '';
	try {
		const network = os.networkInterfaces();
		for (const dev in network) {
			const iface = network[dev];
			if (iface) { // 添加这个条件检查，确保iface有被定义
				for (let i = 0; i < iface.length; i++) {
					const alias = iface[i];
					if (
						alias.family === 'IPv4' &&
						alias.address !== '127.0.0.1' &&
						!alias.internal
					) {
						needHost = alias.address;
					}
				}
			}
		}
	} catch (e) {
		needHost = 'localhost';
	}
	return needHost;
}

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
	define: {
		'import.meta.env.BASE_IP': JSON.stringify(`http://${getNetworkIp()}:${process.env.PORT || 3000}`),
	}
})