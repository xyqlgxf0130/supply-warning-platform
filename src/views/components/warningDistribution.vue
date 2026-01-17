<template>
  <div class="container">
    <img class="yuanhuan" src="../static/img/yuanhuan.png" alt="" srcset="">
    <div class="chartsGl" id="charts"></div>
  </div>
</template>

<script setup>
import * as echarts from "echarts";
import "echarts-gl";
import { nextTick, onMounted, ref } from "vue";
const pieHeight = ref(20); // 饼图高度 0 自适应高度  其他值固定高度
const hollow = ref(0.75); // 空心的大小  0 实心  大于0 小于1 (空心的大小根据数据的大小来决定) 0.5表示中间50%是空的，形成圆环

onMounted(() => {
  init();
});
const optionData = ref([
  { id: 0, name: "文案1", num: 40, rate: '33%', itemStyle: { color: "#7C5CBC" } },
  { id: 1, name: "文案2", num: 30, rate: '17%', itemStyle: { color: "#F2B75C" } },
  { id: 2, name: "文案3", num: 20, rate: '20%', itemStyle: { color: "#28CDAA" } },
  { id: 3, name: "文案4", num: 10, rate: '12%', itemStyle: { color: "#337AE1" } },
  { id: 4, name: "文案5", num: 20, rate: '18%', itemStyle: { color: "#CD8CFF" } },
]);

const option = ref(null);
const init = () => {
  // 根据rate计算每个项的value（用于扇形大小）
  // rate是百分比字符串，需要转换为数值比例
  optionData.value.forEach((item) => {
    // 解析rate字符串，去掉%号并转换为小数
    const rateValue = parseFloat(item.rate.replace('%', '')) / 100;
    // value用于计算扇形大小，根据rate来设置
    item.value = rateValue;
    // bfb保持为rate字符串
    item.bfb = item.rate;
  });

  //构建3d饼状图
  let myChart = echarts.init(document.getElementById("charts"));
  // 传入数据生成 option ; getPie3D(数据，透明的空心占比（调节中间空心范围的0就是普通饼1就很镂空）)
  option.value = getPie3D(optionData.value, hollow.value);
  //将配置项设置进去
  myChart.setOption(option.value);
  // 是否需要label指引线，如果要就添加一个透明的2d饼状图并调整角度使得labelLine和3d的饼状图对齐，并再次 setOption
  //鼠标移动上去特效效果
  bindListen(myChart);
};
const getPie3D = (pieData, internalDiameterRatio) => {
  let series = [];
  let sumValue = 0;
  let startValue = 0;
  let endValue = 0;
  let legendData = [];
  let legendBfb = [];
  let k = 1 - internalDiameterRatio;
  // 为每一个饼图数据，生成一个 series-surface(参数曲面) 配置
  // 先计算总和（用于计算比例）
  for (let i = 0; i < pieData.length; i++) {
    sumValue += pieData[i].value;
  }
  // 为每一个饼图数据，生成一个 series-surface(参数曲面) 配置
  for (let i = 0; i < pieData.length; i++) {
    let seriesItem = {
      //系统名称
      name: typeof pieData[i].name === "undefined" ? `series${i}` : pieData[i].name,
      type: "surface",
      //是否为参数曲面（是）
      parametric: true,
      //曲面图网格线（否）上面一根一根的
      wireframe: {
        show: false,
      },
      pieData: pieData[i],
      pieStatus: {
        selected: false,
        hovered: false,
        k: k,
      },
      //设置饼图在容器中的位置(目前没发现啥用)
      // center: ["50%", "100%"],
    };

    //曲面的颜色、不透明度等样式。
    if (typeof pieData[i].itemStyle != "undefined") {
      let itemStyle = {};
      typeof pieData[i].itemStyle.color != "undefined" ? (itemStyle.color = pieData[i].itemStyle.color) : null;
      typeof pieData[i].itemStyle.opacity != "undefined" ? (itemStyle.opacity = pieData[i].itemStyle.opacity) : null;
      seriesItem.itemStyle = itemStyle;
    }
    series.push(seriesItem);
  }

  // 使用上一次遍历时，计算出的数据和 sumValue，调用 getParametricEquation 函数，
  // 向每个 series-surface 传入不同的参数方程 series-surface.parametricEquation，也就是实现每一个扇形。
  legendData = [];
  legendBfb = [];
  // 计算所有num的最大值和最小值，用于归一化高度
  const numValues = pieData.map(item => item.num);
  const maxNum = Math.max(...numValues);
  const minNum = Math.min(...numValues);
  const numRange = maxNum - minNum || 1; // 避免除零

  for (let i = 0; i < series.length; i++) {
    endValue = startValue + series[i].pieData.value;
    series[i].pieData.startRatio = startValue / sumValue;
    series[i].pieData.endRatio = endValue / sumValue;

    // 根据num的大小设置高度：num越大越高，num越小越矮
    // 将num归一化到合理的高度范围（例如10-50）
    const currentNum = pieData[i].num; // 从原始数据获取num
    const normalizedHeight = minNum === maxNum
      ? 30 // 如果所有num相同，使用默认高度
      : 10 + (currentNum - minNum) / numRange * 40; // 高度范围10-50
    series[i].pieData.value = normalizedHeight;
    // 保存num值到pieData中，以便后续使用
    series[i].pieData.num = currentNum;

    series[i].parametricEquation = getParametricEquation(series[i].pieData.startRatio, series[i].pieData.endRatio, false, false, k, series[i].pieData.value);
    startValue = endValue;
    let bfb = fomatFloat(series[i].pieData.value / sumValue, 4);
    legendData.push({
      name: series[i].name,
      value: bfb,
    });
    legendBfb.push({
      name: series[i].name,
      value: bfb,
    });
  }
  // 根据num值排序：num大的在前（先渲染，在后面），num小的在后（后渲染，在前面），避免大的挡住小的
  // 在3D渲染中，先渲染的会被后渲染的覆盖，所以要让小的后渲染，这样小的就在前面了
  series = series.sort((a, b) => {
    return b.pieData.num - a.pieData.num; // 从大到小排序
  });

  //(第二个参数可以设置你这个环形的高低程度)
  let boxHeight = getHeight3D(series, 16); //通过传参设定3d饼/环的高度
  // 准备待返回的配置项，把准备好的 legendData、series 传入。
  let option = {
    color: ["#1C9FFD", "#0FF0FF", "#EBC542"],
    //图例组件 //右侧展示的文案
    legend: {
      show: false, // 隐藏右侧配置项
    },
    //移动上去提示的文本内容(我没来得及改 你们可以根据需求改)
    tooltip: {
      formatter: (params) => {
        if (params.seriesName !== "mouseoutSeries" && params.seriesName !== "pie2d") {
          // 从排序后的 series 数组中获取对应的数据
          const pieData = series[params.seriesIndex]?.pieData;
          if (pieData) {
            return (
              `名称: ${params.seriesName}<br/>` + `值: ${pieData.num}<br/>` + `百分比: ${pieData.bfb || pieData.rate}`
            );
          }
        }
      },
    },
    itemStyle: {
      borderRadius: 5,
    },
    //这个可以变形 - 扩大x和y轴范围，使圆环横向拉大
    xAxis3D: {
      min: -1.5,
      max: 1.5,
    },
    yAxis3D: {
      min: -1.5,
      max: 1.5,
    },
    zAxis3D: {
      min: -1,
      max: 1,
    },
    //此处是修改样式的重点
    grid3D: {
      show: false,
      boxHeight: boxHeight, //圆环的高度
      //这是饼图的位置
      top: "middle",
      viewControl: {
        //3d效果可以放大、旋转等，请自己去查看官方配置
        alpha: 26, //角度(这个很重要 调节角度的) 增大角度让视角更接近水平，能看到柱体侧面
        beta: 0, //水平旋转角度
        distance: 250, //调整视角到主体的距离，减小距离使圆环看起来更大更宽
        rotateSensitivity: true, //设置为0无法旋转
        zoomSensitivity: 0, //设置为0无法缩放
        panSensitivity: 0, //设置为0无法平移
        autoRotate: false, //自动旋转
      },
    },
    series: series,
  };

  return option;
};

//获取3d丙图的最高扇区的高度
const getHeight3D = (series, height) => {
  if (pieHeight.value > 0) return pieHeight.value;
  series.sort((a, b) => {
    return b.pieData.value - a.pieData.value;
  });
  return (height * 35) / series[0].pieData.value;
};

// 生成扇形的曲面参数方程，用于 series-surface.parametricEquation
const getParametricEquation = (startRatio, endRatio, isSelected, isHovered, k, h) => {
  // 计算
  let midRatio = (startRatio + endRatio) / 2;
  let startRadian = startRatio * Math.PI * 2;
  let endRadian = endRatio * Math.PI * 2;
  let midRadian = midRatio * Math.PI * 2;
  // 如果只有一个扇形，则不实现选中效果。
  if (startRatio === 0 && endRatio === 1) {
    isSelected = false;
  }
  // 通过扇形内径/外径的值，换算出辅助参数 k（默认值 1/3）
  k = typeof k !== "undefined" ? k : 1 / 3;

  // 计算选中效果分别在 x 轴、y 轴方向上的位移（未选中，则位移均为 0）
  let offsetX = isSelected ? Math.cos(midRadian) * 0.1 : 0;
  let offsetY = isSelected ? Math.sin(midRadian) * 0.1 : 0;
  // 计算高亮效果的放大比例（未高亮，则比例为 1）
  let hoverRate = isHovered ? 1.05 : 1;
  // 圆环缩放因子，用于横向拉大圆环
  const scaleFactor = 2.7; // 增大这个值可以让圆环更宽
  // 返回曲面参数方程
  return {
    u: {
      min: -Math.PI,
      max: Math.PI * 3,
      step: Math.PI / 32,
    },
    v: {
      min: 0,
      max: Math.PI * 2,
      step: Math.PI / 20,
    },
    x: function (u, v) {
      if (u < startRadian) {
        return offsetX + Math.cos(startRadian) * (1 + Math.cos(v) * k) * hoverRate * scaleFactor;
      }
      if (u > endRadian) {
        return offsetX + Math.cos(endRadian) * (1 + Math.cos(v) * k) * hoverRate * scaleFactor;
      }
      return offsetX + Math.cos(u) * (1 + Math.cos(v) * k) * hoverRate * scaleFactor;
    },
    y: function (u, v) {
      if (u < startRadian) {
        return offsetY + Math.sin(startRadian) * (1 + Math.cos(v) * k) * hoverRate * scaleFactor;
      }
      if (u > endRadian) {
        return offsetY + Math.sin(endRadian) * (1 + Math.cos(v) * k) * hoverRate * scaleFactor;
      }
      return offsetY + Math.sin(u) * (1 + Math.cos(v) * k) * hoverRate * scaleFactor;
    },
    z: function (u, v) {
      if (u < -Math.PI * 0.5) {
        return Math.sin(u);
      }
      if (u > Math.PI * 2.5) {
        return Math.sin(u) * h * 0.1;
      }
      return Math.sin(v) > 0 ? 1 * h * 0.1 : -1;
    },
  };
};

//这是一个自定义计算的方法
const fomatFloat = (num, n) => {
  var f = parseFloat(num);
  if (isNaN(f)) {
    return false;
  }
  f = Math.round(num * Math.pow(10, n)) / Math.pow(10, n); // n 幂
  var s = f.toString();
  var rs = s.indexOf(".");
  //判定如果是整数，增加小数点再补0
  if (rs < 0) {
    rs = s.length;
    s += ".";
  }
  while (s.length <= rs + n) {
    s += "0";
  }
  return s;
};
const bindListen = (myChart) => {
  let selectedIndex = "";
  let hoveredIndex = "";
  // 监听点击事件，实现选中效果（单选）
  myChart.on("click", function (params) {
    // 从 option.series 中读取重新渲染扇形所需的参数，将是否选中取反。
    let isSelected = !option.value.series[params.seriesIndex].pieStatus.selected;
    let isHovered = option.value.series[params.seriesIndex].pieStatus.hovered;
    let k = option.value.series[params.seriesIndex].pieStatus.k;
    let startRatio = option.value.series[params.seriesIndex].pieData.startRatio;
    let endRatio = option.value.series[params.seriesIndex].pieData.endRatio;
    let pieDataValue = option.value.series[params.seriesIndex].pieData.value;
    // 如果之前选中过其他扇形，将其取消选中（对 option 更新）
    if (selectedIndex !== "" && selectedIndex !== params.seriesIndex) {
      option.value.series[selectedIndex].parametricEquation = getParametricEquation(
        option.value.series[selectedIndex].pieData.startRatio,
        option.value.series[selectedIndex].pieData.endRatio,
        false,
        false,
        k,
        option.value.series[selectedIndex].pieData.value
      );
      option.value.series[selectedIndex].pieStatus.selected = false;
    }
    // 对当前点击的扇形，执行选中/取消选中操作（对 option 更新）
    option.value.series[params.seriesIndex].parametricEquation = getParametricEquation(
      startRatio,
      endRatio,
      isSelected,
      isHovered,
      k,
      pieDataValue
    );
    option.value.series[params.seriesIndex].pieStatus.selected = isSelected;
    // 如果本次是选中操作，记录上次选中的扇形对应的系列号 seriesIndex
    isSelected ? (selectedIndex = params.seriesIndex) : null;
    // 使用更新后的 option，渲染图表
    myChart.setOption(option.value);
  });
  // 监听 mouseover，近似实现高亮（放大）效果
  myChart.on("mouseover", function (params) {
    // 准备重新渲染扇形所需的参数
    let isSelected;
    let isHovered;
    let startRatio;
    let endRatio;
    let k;
    // 如果触发 mouseover 的扇形当前已高亮，则不做操作
    if (hoveredIndex === params.seriesIndex) {
      return;
      // 否则进行高亮及必要的取消高亮操作
    } else {
      // 如果当前有高亮的扇形，取消其高亮状态（对 option 更新）
      if (hoveredIndex !== "") {
        // 从 option.series 中读取重新渲染扇形所需的参数，将是否高亮设置为 false。
        isSelected = option.value.series[hoveredIndex].pieStatus.selected;
        isHovered = false;
        startRatio = option.value.series[hoveredIndex].pieData.startRatio;
        endRatio = option.value.series[hoveredIndex].pieData.endRatio;
        k = option.value.series[hoveredIndex].pieStatus.k;
        // 对当前点击的扇形，执行取消高亮操作（对 option 更新）
        option.value.series[hoveredIndex].parametricEquation = getParametricEquation(
          startRatio,
          endRatio,
          isSelected,
          isHovered,
          k,
          option.value.series[hoveredIndex].pieData.value
        );
        option.value.series[hoveredIndex].pieStatus.hovered = isHovered;
        // 将此前记录的上次选中的扇形对应的系列号 seriesIndex 清空
        hoveredIndex = "";
      }
      // 如果触发 mouseover 的扇形不是透明圆环，将其高亮（对 option 更新）
      if (params.seriesName !== "mouseoutSeries" && params.seriesName !== "pie2d") {
        // 从 option.series 中读取重新渲染扇形所需的参数，将是否高亮设置为 true。
        isSelected = option.value.series[params.seriesIndex].pieStatus.selected;
        isHovered = true;
        startRatio = option.value.series[params.seriesIndex].pieData.startRatio;
        endRatio = option.value.series[params.seriesIndex].pieData.endRatio;
        k = option.value.series[params.seriesIndex].pieStatus.k;
        // 对当前点击的扇形，执行高亮操作（对 option 更新）
        const hoverHeight = option.value.series[params.seriesIndex].pieData.value + 5;
        option.value.series[params.seriesIndex].parametricEquation = getParametricEquation(
          startRatio,
          endRatio,
          isSelected,
          isHovered,
          k,
          hoverHeight
        );
        option.value.series[params.seriesIndex].pieStatus.hovered = isHovered;
        // 记录上次高亮的扇形对应的系列号 seriesIndex
        hoveredIndex = params.seriesIndex;
      }
      // 使用更新后的 option，渲染图表
      myChart.setOption(option.value);
    }
  });
  // 修正取消高亮失败的 bug
  myChart.on("globalout", function () {
    // 准备重新渲染扇形所需的参数
    let isSelected;
    let isHovered;
    let startRatio;
    let endRatio;
    let k;
    if (hoveredIndex !== "") {
      // 从 option.series 中读取重新渲染扇形所需的参数，将是否高亮设置为 true。
      isSelected = option.value.series[hoveredIndex].pieStatus.selected;
      isHovered = false;
      k = option.value.series[hoveredIndex].pieStatus.k;
      startRatio = option.value.series[hoveredIndex].pieData.startRatio;
      endRatio = option.value.series[hoveredIndex].pieData.endRatio;
      // 对当前点击的扇形，执行取消高亮操作（对 option 更新）
      option.value.series[hoveredIndex].parametricEquation = getParametricEquation(
        startRatio,
        endRatio,
        isSelected,
        isHovered,
        k,
        option.value.series[hoveredIndex].pieData.value
      );
      option.value.series[hoveredIndex].pieStatus.hovered = isHovered;
      // 将此前记录的上次选中的扇形对应的系列号 seriesIndex 清空
      hoveredIndex = "";
    }
    // 使用更新后的 option，渲染图表
    myChart.setOption(option.value);
  });

  myChart.on("legendselectchanged", function (event) {
    // legend已隐藏，此事件不再需要处理
    // 保留函数以防后续需要
  });
};
</script>
<style scoped lang="less">
//饼图(外面的容器)
//饼图的大小
.chartsGl {
  height: 284px;
  width: 100%;
}
</style>
