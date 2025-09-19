<template>
  <div class="contain">
    <div ref="BarRef"></div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, nextTick } from "vue";
import * as ECharts from "echarts";
import { pxToRef } from "@/utils";
const BarRef = ref();

onMounted(() => {
  getData();
});

function getData() {
  nextTick(() => {
    const BarInit = ECharts.init(BarRef.value);
    BarInit.setOption({
      grid: {
        left: 0,
        bottom: 0, // 底部距离
        right: pxToRef(0),
        top: pxToRef(40), // 顶部距离
        containLabel: true, // 包含标签
      },
      xAxis: {
        type: "category",
        data: ["机动车违停", "交通事故", "行人翻越"],
        axisLabel: {
          textStyle: {
            fontSize: pxToRef(10),
            color: "#E2EBF1", // 设置字体颜色
          },
        },
      },
      yAxis: {
        type: "value",
        axisLabel: {
          textStyle: {
            fontSize: pxToRef(10),
            color: "#E2EBF1", // 设置字体颜色
          },
        },
      },
      legend: {
        right: pxToRef(0),
        top: pxToRef(0), // 顶部距离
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
          data: [75, 90, 79],
          type: "bar",
          barWidth: "10px", // 控制柱宽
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
            global: false, // 缺省为 false
          },
        },
        {
          name: "未处理",
          data: [41, 43, 44],
          type: "bar",
          barWidth: "10px", // 控制柱宽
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
            global: false, // 缺省为 false
          },
        },
      ],
    });
  });
}
</script>


<style scoped lang="less">
.contain {
  padding: 30px 30px 20px 30px;
  height: 200px;
  background: rgba(23, 39, 66, 0.5);
  border: 1px solid;
  border-image: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0),
      rgba(73, 123, 207, 1)
    )
    1 1;

  div {
    height: 100%;
    width: 100%;
  }
}
</style>