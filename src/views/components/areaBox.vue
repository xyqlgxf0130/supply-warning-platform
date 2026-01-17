<template>
  <div class="container">
    <div ref="chartRef" class="chart-container"></div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, onBeforeUnmount } from 'vue';
import * as ECharts from "echarts";
import { pxToRef } from "@/utils";

const chartRef = ref<HTMLDivElement | null>(null);
let chartInstance: ECharts.ECharts | null = null;

onMounted(() => {
  if (!chartRef.value) return;

  chartInstance = ECharts.init(chartRef.value);

  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      },
      backgroundColor: 'rgba(0, 0, 0, 0.7)',
      borderColor: 'transparent',
      textStyle: {
        color: '#FFFFFF',
        fontSize: pxToRef(12)
      }
    },
    legend: {
      show: true,
      top: '3%',
      right: '10%',
      itemGap: pxToRef(20),
      itemWidth: pxToRef(12),
      itemHeight: pxToRef(12),
      textStyle: {
        color: '#FFFFFF',
        fontSize: pxToRef(14),
        fontFamily: 'Source Han Sans CN, Source Han Sans CN',
        fontWeight: 400
      },
      data: ['DEC', 'JAN', 'FEB']
    },
    grid: {
      top: '14%',
      left: 0,
      right: '10%',
      bottom: '12%',
      containLabel: true
    },
    xAxis: {
      type: 'value',
      boundaryGap: [0, 0.01],
      axisLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.3)'
        }
      },
      axisLabel: {
        color: '#FFFFFF',
        fontSize: pxToRef(12),
        fontFamily: 'Source Han Sans CN, Source Han Sans CN'
      },
      splitLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.1)',
          type: 'dashed'
        }
      }
    },
    yAxis: {
      type: 'category',
      data: ['湖北', '广东', '江苏', '浙江', '四川'],
      boundaryGap: [0.2, 0.2],
      axisLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.3)'
        }
      },
      axisLabel: {
        color: '#FFFFFF',
        fontSize: pxToRef(14),
        fontFamily: 'Source Han Sans CN, Source Han Sans CN',
        fontWeight: 400
      }
    },
    series: [
      {
        name: 'DEC',
        type: 'bar',
        data: [1550, 1480, 1450, 1450, 1480],
        itemStyle: {
          color: '#6F3FD3' // 深紫色
        },
        barWidth: '15%',
        barGap: '20%',
        barCategoryGap: '50%'
      },
      {
        name: 'JAN',
        type: 'bar',
        data: [1450, 1350, 1300, 1300, 1300],
        itemStyle: {
          color: '#B981E6' // 中紫色
        },
        barWidth: '15%',
        barGap: '20%',
        barCategoryGap: '50%'
      },
      {
        name: 'FEB',
        type: 'bar',
        data: [1300, 1180, 1150, 1180, 1180],
        itemStyle: {
          color: '#F7D5FF' // 浅粉色/紫色
        },
        barWidth: '15%',
        barGap: '20%',
        barCategoryGap: '50%'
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
.chart-container {
  width: 100%;
  height: 290px;
}
</style>