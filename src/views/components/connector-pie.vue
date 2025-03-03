<template>
  <div
    class="connector-box"
    v-loading="loading"
    element-loading-background="rgba(122, 122, 122, 0.8)"
  >
    <img src="../static/img/piecenter.png" alt="" class="img-center" />
    <div ref="EChartsRef" class="echart-box"></div>
  </div>
</template>
<script setup lang="ts">
import { ref, onMounted, nextTick, onUnmounted } from "vue";
import * as ECharts from "echarts";
import statisticsApi from "../../api/statistics";
import { pxToRef, setGradientColorInItemSyle } from "../../utils";
const EChartsRef = ref();
let timeInterval: any = null;
const loading = ref(false);
onMounted(() => {
  init();

  timeInterval = setInterval(() => {
    init();
  }, 60000);
});

const startAlpha = 1;
const endAlpha = 0;

const color = [
  {
    r: 33,
    g: 122,
    b: 255,
  },
  {
    r: 255,
    g: 96,
    b: 41,
  },
  {
    r: 208,
    g: 0,
    b: 0,
  },
  {
    r: 253,
    g: 196,
    b: 81,
  },
];

const data = [
  {
    name: "拥堵侦察",
    value: 100,
    _startArc: 0,
    _endArc: 1.0471975511965976,
    _percent: 0.16666666666666666,
  },
  {
    name: "逃犯抓捕",
    value: 100,
    _startArc: 1.0471975511965976,
    _endArc: 3.665191429188092,
    _percent: 0.4166666666666667,
  },
  {
    name: "重大安保",
    value: 100,
    _startArc: 3.665191429188092,
    _endArc: 3.9269908169872414,
    _percent: 0.041666666666666664,
  },
  {
    name: "人员搜救",
    value: 100,
    _startArc: 3.9269908169872414,
    _endArc: 5.759586531581288,
    _percent: 0.2916666666666667,
  },
];

const init = () => {
  const eChartsInit = ECharts.init(EChartsRef.value);
  let options = {
    legend: {
      type: "scroll",
      orient: "vertical",
      right: pxToRef(40),
      top: pxToRef(40),
      data: data.map((item) => item.name),
      icon: "circle",
      itemStyle: {
        borderWidth: 0,
      },
      formatter: (name: string) => {
        // 查找对应系列数据
        for (var i = 0; i < data.length; i++) {
          if (data[i].name == name) {
            return `{a|${name}}{b|${data[i].value}}`;
          }
        }
      },
      textStyle: {
        rich: {
          a: {
            padding: [0, pxToRef(10), 0, pxToRef(5)],
            fontSize: pxToRef(12),
            width: pxToRef(48),
            color: "#6C91B5",
          },
          b: {
            padding: [0, 0, 0, pxToRef(13)],
            color: "#fff",
            fontSize: pxToRef(26),
            width: pxToRef(53),
          },
        },
      },
    },
    series: [
      {
        type: "pie",
        data: setGradientColorInItemSyle(data, color, startAlpha, endAlpha),
        animation: false,
        radius: ["51%", "61%"],
        center: ["23.7%", "50.2%"],
        labelLine: {
          show: false,
        },
        label: {
          show: false,
        },
        tooltip: {
          show: false,
        },
        itemStyle: {
          linearGradient: true,
        },
        hoverAnimation: false,
      },
    ],
  };
  eChartsInit.setOption(options);
};

onUnmounted(() => {
  clearInterval(timeInterval);
});
</script>

<style scoped lang="less">
.connector-box {
  width: 100%;
  position: relative;
  display: flex;

  .img-center {
    width: 236px;
    height: 236px;
    position: absolute;
  }
  .echart-box {
    width: 100%;
    height: 233px;
    background: rgba(23, 39, 66, 0.5);
    border: 1px solid;
    border-image: linear-gradient(
        180deg,
        rgba(255, 255, 255, 0),
        rgba(73, 123, 207, 1)
      )
      1 1;
  }
  .item {
    flex: 1;
    justify-content: space-between;
    text-align: center;
    .label {
      font-size: 14px;
      color: #808080;
    }
    .value {
      margin-top: 6px;
      font-size: 28px;
      color: #333;
      .unit {
        font-size: 14px;
        color: #808080;
      }
    }
  }
}

.content {
  :deep(.el-card__body) {
    padding: 20px 10px !important;
  }
}
</style>
