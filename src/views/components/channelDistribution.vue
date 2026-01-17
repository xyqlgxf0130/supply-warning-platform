<template>
  <div class="contain">
    <div ref="chartRef" class="chart-container"></div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, onBeforeUnmount } from 'vue';
import * as ECharts from "echarts";
import { pxToRef } from "@/utils";

const chartRef = ref<HTMLDivElement | null>(null);
let chartInstance: ECharts.ECharts | null = null;

// 渠道数据
const chartData = [
  { name: 'NKA', value: 15.7, color: '#FFD700' }, // 黄色
  { name: 'HQ Snack Chain', value: 15.7, color: '#D7A3FF' }, // 紫色
  { name: 'RKA', value: 15.7, color: '#4169E1' }, // 深蓝色
  { name: 'eB2B', value: 15.7, color: '#00CED1' }, // 青色
  { name: 'EC', value: 15.7, color: '#87CEEB' }, // 浅蓝色
  { name: 'DT', value: 10.67, color: '#FF6B47' }, // 红橙色
];

onMounted(() => {
  if (!chartRef.value) return;

  chartInstance = ECharts.init(chartRef.value);

  // 将颜色转换为带透明度的浅色版本
  const getLightColor = (color: string, opacity: number = 0.3) => {
    // 如果是十六进制颜色，转换为rgba
    if (color.startsWith('#')) {
      const r = parseInt(color.slice(1, 3), 16);
      const g = parseInt(color.slice(3, 5), 16);
      const b = parseInt(color.slice(5, 7), 16);
      return `rgba(${r}, ${g}, ${b}, ${opacity})`;
    }
    return color;
  };

  // 构建富文本样式对象，为每个图例项设置对应的颜色
  const richTextStyle: any = {};
  chartData.forEach((item, index) => {
    richTextStyle[`value${index}`] = {
      color: item.color,
      fontSize: pxToRef(14),
      fontFamily: 'Source Han Sans CN, Source Han Sans CN',
      fontWeight: 500,
      align: 'right',
      width: 60
    };
  });
  richTextStyle.name = {
    color: '#FFFFFF',
    fontSize: pxToRef(14),
    fontFamily: 'Source Han Sans CN, Source Han Sans CN',
    fontWeight: 400,
    width: 160
  };

  const option = {
    legend: {
      show: true,
      orient: 'vertical',
      right: '7%',
      top: 'center',
      width: pxToRef(220),
      itemGap: pxToRef(12),
      itemWidth: pxToRef(8),
      itemHeight: pxToRef(8),
      textStyle: {
        color: '#FFFFFF',
        fontSize: pxToRef(14),
        fontFamily: 'Source Han Sans CN, Source Han Sans CN',
        fontWeight: 400,
        rich: richTextStyle
      },
      formatter: (name: string) => {
        const item = chartData.find(d => d.name === name);
        const index = chartData.findIndex(d => d.name === name);
        if (item && index !== -1) {
          return `{name|${item.name}}{value${index}|${item.value}%}`;
        }
        return name;
      },
      data: chartData.map(item => ({
        name: item.name,
        icon: 'circle'
      }))
    },
    series: [
      // 背景圆环（外层，颜色较浅，对应内层颜色）
      {
        name: '背景',
        type: 'pie',
        radius: ['40%', '94%'],
        center: ['20%', '50%'],
        avoidLabelOverlap: false,
        label: {
          show: false
        },
        labelLine: {
          show: false
        },
        data: chartData.map(item => ({
          value: item.value,
          name: '',
          itemStyle: {
            color: getLightColor(item.color, 0.3)
          }
        })),
        silent: true,
        emphasis: {
          disabled: true
        }
      },
      // 主数据圆环（内层，颜色较深）
      {
        name: '渠道分布',
        type: 'pie',
        radius: ['74%', '80%'],
        center: ['20%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 0,
          borderColor: 'transparent',
          borderWidth: 0
        },
        label: {
          show: false
        },
        labelLine: {
          show: false
        },
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        },
        data: chartData.map(item => ({
          value: item.value,
          name: item.name,
          itemStyle: {
            color: item.color
          }
        }))
      }
    ]
  };

  chartInstance.setOption(option);

  // 响应式调整
  window.addEventListener('resize', handleResize);
});

const handleResize = () => {
  if (chartInstance) {
    chartInstance.resize();
  }
};

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize);
  if (chartInstance) {
    chartInstance.dispose();
    chartInstance = null;
  }
});
</script>

<style scoped lang="less">
.contain {
  margin-top: 14px;
}

.chart-container {
  width: 100%;
  height: 200px;
}
</style>