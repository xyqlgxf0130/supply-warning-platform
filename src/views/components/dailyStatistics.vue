<template>
  <div class="contain">
    <div ref="BarRef"></div>
  </div>
</template>

<script setup lang="ts">
import statisticsApi from "@/api/statistics";
import { onMounted, ref, nextTick } from "vue";
import * as ECharts from "echarts";
import { pxToRef } from "@/utils";
const BarRef = ref();

onMounted(() => {
  statisticsApi.confirmAlarm({}).then((res) => {
    const raw = res || [];
    // 按固定顺序映射各类统计
    const categoryOrder = res.map(item => item.alarmName);
    const handled = [];
    const unhandled = [];
    categoryOrder.forEach((cat) => {
      const item = raw.find(i => i.alarmName === cat);
      handled.push(item ? item.confirmCountTotal : 0);
      unhandled.push(item ? item.unconfirmCountTotal : 0);
    });

    nextTick(() => {
      const BarInit = ECharts.init(BarRef.value);
      BarInit.setOption({
        grid: {
          left: 0,
          bottom: 0,
          right: pxToRef(0),
          top: pxToRef(40),
          containLabel: true,
        },
        xAxis: {
          type: "category",
          data: categoryOrder,
          axisLabel: {
            textStyle: {
              fontSize: pxToRef(10),
              color: "#E2EBF1",
            },
          },
        },
        yAxis: {
          type: "value",
          axisLabel: {
            textStyle: {
              fontSize: pxToRef(10),
              color: "#E2EBF1",
            },
          },
        },
        legend: {
          right: pxToRef(0),
          top: pxToRef(0),
          data: ["已处理", "未处理"],
          textStyle: {
            fontSize: pxToRef(12),
            color: "#E2EBF1",
          },
        },
        tooltip: {
          trigger: "axis",
          axisPointer: {
            type: "shadow",
          },
        },
        series: [
          {
            name: "已处理",
            type: "bar",
            barWidth: pxToRef(20),
            stack: "total",
            emphasis: {
              focus: "series",
            },
            itemStyle: {
              color: {
                type: "linear",
                x: 0,
                y: 1,
                colorStops: [
                  {
                    offset: 0,
                    color: "#0E5FFF",
                  },
                  {
                    offset: 0.5,
                    color: "#0E95FF",
                  },
                  {
                    offset: 1,
                    color: "#0EC7FF",
                  },
                ],
                global: false,
              },
            },
            data: handled,
          },
          {
            name: "未处理",
            type: "bar",
            barWidth: pxToRef(20),
            stack: "total",
            emphasis: {
              focus: "series",
            },
            itemStyle: {
              color: {
                type: "linear",
                x: 0,
                y: 1,
                colorStops: [
                  {
                    offset: 0,
                    color: "#DE8414",
                  },
                  {
                    offset: 0.5,
                    color: "#EEAB55",
                  },
                  {
                    offset: 1,
                    color: "#FED49B",
                  },
                ],
                global: false,
              },
            },
            data: unhandled,
          },
        ],
      });
    });
  });
});
</script>


<style scoped lang="less">
.contain {
  padding: 30px 30px 20px 30px;
  height: 200px;
  background: rgba(23, 39, 66, 0.5);
  border: 1px solid;
  border-image: linear-gradient(180deg,
      rgba(255, 255, 255, 0),
      rgba(73, 123, 207, 1)) 1 1;

  div {
    height: 100%;
    width: 100%;
  }
}
</style>