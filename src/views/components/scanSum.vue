<template>
  <div class="contain">
    <div class="top">
      <div class="topItem" v-for="(item, index) in 3" :key="index">
        <div class="topItemTitle">收货数</div>
        <div class="topItemNum">45.2k</div>
      </div>
    </div>
    <div class="middle">
      <div class="title">扫码率展示</div>
      <div ref="scanRateRef" class="echart-box"></div>
    </div>
    <div class="bottom">
      <div class="title" style="margin-bottom: 16px;">TOP3省份（扫码率最低）</div>
      <div class="bottomItem" :class="{ 'hasBg': index === 0 || index === 2 }" v-for="(item, index) in dataList"
        :key="index">
        <div class="bottomItemLabel">
          <img :src="getRankImage(index)" alt="">
          {{ item.label }}
        </div>
        <div class="bottomItemValue">{{ item.value }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import * as ECharts from "echarts";
import { pxToRef } from "@/utils";
import one from "../static/img/one.png";
import two from "../static/img/two.png";
import three from "../static/img/three.png";

const scanRateRef = ref();
const dataList = ref([{
  label: '江西',
  value: '20%'
}, {
  label: '安徽',
  value: '25%'
}, {
  label: '江苏',
  value: '30%'
}])

// 根据排名获取对应的图片
const getRankImage = (index: number) => {
  const images = [one, two, three];
  return images[index] || images[0];
}

onMounted(() => {
  const eChartsInit = ECharts.init(scanRateRef.value);
  eChartsInit.setOption({
    grid: {
      top: pxToRef(20),
      left: pxToRef(0),
      bottom: pxToRef(0),
      containLabel: true, // 包含标签
    },
    xAxis: {
      type: "category",
      boundaryGap: false, // 让标签对齐到数据点，而不是显示在数据点之间
      data: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
      axisLabel: {
        textStyle: {
          fontSize: pxToRef(12),
          color: "#fff", // 设置字体颜色
        },
        interval: 0, // 强制显示所有标签
      },
      axisLine: {
        lineStyle: {
          color: "#fff",
        },
      },
    },
    yAxis: {
      type: "value",
      show: true, // 确保y轴显示
      axisLabel: {
        textStyle: {
          fontSize: pxToRef(12),
          color: "#fff", // 设置字体颜色
        },
        formatter: '{value}%', // 格式化y轴标签显示百分比
      },
      splitLine: {
        lineStyle: {
          color: "rgba(255, 255, 255, 0.1)",
        },
      },
    },
    series: [
      {
        data: [68, 78, 88, 80, 66, 55, 65, 70, 78, 58, 68, 65], // 转换为数值数组
        type: "line",
        symbol: "none", // 隐藏数据点
        lineStyle: {
          color: "#D7A3FF",
        },
        areaStyle: {
          color: {
            type: "linear",
            x: 0,
            y: 1, // 从底部开始
            x2: 0,
            y2: 0, // 到顶部结束（实现从下到上的渐变）
            colorStops: [
              {
                offset: 0,
                color: "rgba(171,81,240,0)", // 底部颜色（透明）
              },
              {
                offset: 1,
                color: "rgba(193,112,255,0.5)", // 顶部颜色
              },
            ],
          },
        },
      },
    ],
  });
});
</script>


<style scoped lang="less">
.contain {
  margin-top: 24px;

  .top {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 50px;

    .topItem {
      background-image: url("../static/img/scanPic.png");
      background-size: 100% 100%;
      width: 109px;
      height: 109px;
      position: relative;

      .topItemTitle {
        font-family: Source Han Sans CN, Source Han Sans CN;
        font-weight: 400;
        font-size: 16px;
        color: #FFFFFF;
        position: absolute;
        left: 50%;
        top: -14px;
        transform: translateX(-50%);
      }

      .topItemNum {
        font-family: DIN Alternate, DIN Alternate;
        font-weight: bold;
        font-size: 24px;
        color: #EF8100;
        position: absolute;
        left: 50%;
        top: 10px;
        transform: translateX(-50%);
      }
    }
  }

  .title {
    font-family: Source Han Sans CN, Source Han Sans CN;
    font-weight: 500;
    font-size: 18px;
    color: #FFFFFF;
  }

  .middle {
    width: 450rpx;

    .echart-box {
      width: 100%;
      height: 220px;
    }
  }

  .bottom {
    margin-top: 20px;

    .bottomItem {
      width: 435px;
      padding-left: 10px;
      height: 44px;
      display: flex;
      align-items: center;
      justify-content: space-between;

      &.hasBg {
        background: linear-gradient(90deg, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0) 100%);
      }

      .bottomItemLabel {
        display: flex;
        align-items: center;
        font-family: Source Han Sans CN, Source Han Sans CN;
        font-weight: 400;
        font-size: 16px;
        color: #FFFFFF;

        img {
          width: 20px;
          height: 20px;
          margin-right: 15px;
        }
      }

      .bottomItemValue {
        font-family: Source Han Sans CN, Source Han Sans CN;
        font-weight: 400;
        font-size: 16px;
        color: #FFFFFF;
      }
    }
  }
}
</style>