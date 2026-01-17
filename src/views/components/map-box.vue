<template>
  <!-- 3D地图容器 -->
  <div id="map3d-container"></div>
</template>

<script setup>
// 导入 Vue 3 生命周期钩子函数
import { onMounted, onUnmounted } from 'vue'
// 导入 ECharts 核心库
import * as echarts from 'echarts'
// 导入 ECharts-GL 扩展库，用于支持 3D 地图渲染
import 'echarts-gl'
// 导入纹理图片（Vite 会将图片路径转换为 URL）
// import textureImg from '../static/img/bgFigure.png'

// ECharts 实例变量，用于存储地图实例
let myChart = null

/**
 * 窗口大小变化处理函数
 * 当浏览器窗口大小改变时，重新调整地图尺寸以适应容器
 */
const handleResize = () => {
  if (myChart) {
    myChart.resize()
  }
}

/**
 * 初始化 3D 地图
 * 异步加载 geoJson 数据并初始化地图实例
 */
const initMap = async () => {
  try {
    // 加载中国地图的 geoJson 数据文件
    // 注意：需自行准备china.geojson文件，可从ECharts官方示例库获取
    const response = await fetch('/data/china.geojson')
    const geoJson = await response.json()

    // 注册地图数据，第一个参数是地图名称，第二个参数是 geoJson 数据
    echarts.registerMap('china', geoJson)

    // 获取地图容器 DOM 元素
    const container = document.getElementById('map3d-container')
    // 初始化 ECharts 实例，绑定到容器元素
    myChart = echarts.init(container)

    // ECharts 配置选项
    const option = {
      // 提示框配置
      tooltip: {
        show: true, // 是否显示提示框
        trigger: 'item', // 触发类型：'item' 表示数据项图形触发
        // 提示框样式配置
        backgroundColor: 'rgba(255, 255, 255, 0.2)', // 背景颜色（半透明白色）
        borderRadius: 4, // 圆角（像素）
        padding: [5, 10], // 内边距 [上下, 左右]
        // 提示框文字样式
        textStyle: {
          fontFamily: 'Source Han Sans CN, Source Han Sans CN', // 字体
          fontWeight: 500, // 字重
          fontSize: 14, // 字号（像素）
          color: '#FFFFFF' // 文字颜色（白色）
        },
        // 提示框内容格式化函数，params 包含当前数据项信息
        formatter: (params) => {
          return `${params.name}` // 显示省份名称
        }
      },
      // 系列列表配置
      series: [
        {
          type: 'map3D', // 图表类型：3D 地图
          map: 'china', // 使用已注册的地图名称
          // 地图在容器中的位置配置（用于居中显示）
          boxWidth: 'auto', // 地图盒子宽度，'auto' 表示自适应
          boxHeight: 'auto', // 地图盒子高度，'auto' 表示自适应
          boxDepth: 'auto', // 地图盒子深度，'auto' 表示自适应
          regionHeight: 4, // 地图区域高度（3D 拉伸高度）
          // 地图区域样式配置
          itemStyle: {
            // texture: textureImg, // 纹理图片路径
            color: '#CE6FFA', // 可选：作为纹理的底色（注释掉则只使用纹理）
            opacity: 0.1, // 图形不透明度，范围 0-1
            borderWidth: 1, // 边框宽度（像素）
            borderColor: '#fff' // 边框颜色（白色）
          },
          // 视角控制配置
          viewControl: {
            projection: 'perspective', // 投影方式：'perspective' 透视投影
            autoRotate: false, // 是否开启自动旋转
            distance: 90, // 视角距离地图的距离（初始缩放级别，数值越小地图越近）
            alpha: 60, // 视角绕 x 轴旋转的角度（上下旋转，单位：度，调整此值可上下居中）
            beta: 0, // 视角绕 y 轴旋转的角度（左右旋转，单位：度）
            center: [0, 12, 0], // 视角中心点 [x, y, z]，向左偏移以留出右侧空间
            minDistance: 40, // 视角距离的最小值（允许缩放的最小距离，控制最大放大程度）
            maxDistance: 60, // 视角距离的最大值（允许缩放的最大距离，控制最大缩小程度）
            zoomSensitivity: 0, // 缩放灵敏度（0-5，0 表示禁用缩放，默认 1）
            rotateSensitivity: 0, // 旋转灵敏度（0-5，0 表示禁用旋转，默认 1）
            panSensitivity: 1, // 平移灵敏度（0-5，默认 1）
            animation: false, // 是否开启视角旋转动画
            animationDurationUpdate: 1000 // 视角旋转动画的时长（毫秒）
          },
          // 光照配置
          light: {
            // 主光源配置（模拟太阳光）
            main: {
              color: '#fff', // 光源颜色（白色）
              intensity: 1.2, // 光源强度，数值越大越亮
              shadow: true, // 是否开启阴影
              shadowQuality: 'high', // 阴影质量：'low' | 'medium' | 'high' | 'ultra'
              alpha: 55, // 主光源绕 x 轴旋转的角度（单位：度）
              beta: 10 // 主光源绕 y 轴旋转的角度（单位：度）
            },
            // 环境光配置（模拟环境反射光）
            ambient: {
              color: '#fff', // 环境光颜色（白色）
              intensity: 0.3 // 环境光强度，数值越大整体越亮
            }
          }
        }
      ]
    }

    // 设置图表配置项和数据
    myChart.setOption(option)

    // 添加窗口大小变化事件监听，确保地图随窗口大小自适应
    window.addEventListener('resize', handleResize)
  } catch (error) {
    // 捕获并输出错误信息
    console.error('加载地图数据失败:', error)
  }
}

// 组件挂载完成后执行初始化
onMounted(() => {
  initMap()
})

// 组件卸载前清理资源
onUnmounted(() => {
  // 移除窗口大小变化事件监听
  window.removeEventListener('resize', handleResize)
  // 销毁 ECharts 实例，释放内存
  if (myChart) {
    myChart.dispose()
    myChart = null
  }
})
</script>

<style scoped>
/* 地图容器样式 */
#map3d-container {
  width: 100%;
  /* 高度占满父容器 */
  height: 550px;
  /* 确保地图容器居中显示 */
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>