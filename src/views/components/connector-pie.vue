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

  // timeInterval = setInterval(() => {
  //   init();
  // }, 60000);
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

const init = () => {
  statisticsApi.sumWarningByRule({}).then((res) => {
    console.log("res", res);
    let cntData: { name: string; value: number }[] = [];
    if (res.length > 0) {
      cntData = res.map((item: any) => {
        return { name: item.ruleName, value: item.totalRecords };
      });
    }
    nextTick(() => {
      const eChartsInit = ECharts.init(EChartsRef.value);
      let options = {
        legend: {
          type: "scroll",
          orient: "vertical",
          right: pxToRef(40),
          top: pxToRef(50),
          data: cntData.map((item) => item.name),
          icon: "circle",
          itemStyle: {
            borderWidth: 0,
          },
          formatter: (name: string) => {
            // 查找对应系列数据
            for (var i = 0; i < cntData.length; i++) {
              if (cntData[i].name == name) {
                return `{a|${name}}{b|${cntData[i].value}}`;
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
                padding: [0, 0, 0, pxToRef(60)],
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
            // data: setGradientColorInItemSyle(
            //   cntData,
            //   color,
            //   startAlpha,
            //   endAlpha
            // ),
            data: cntData,
            animation: false,
            radius: ["51%", "61%"],
            center: ["26%", "50%"],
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
    });
  });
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
