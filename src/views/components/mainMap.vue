<template>
  <div class="map-box">
    <div class="map-cont">
      <div id="map" class="map"></div>
    </div>

    <div class="bottom">
      <div
        class="bitem"
        style="margin-right: 158px"
        @click="jump(menuData.virtual)"
      >
        <img src="../static/img/zuocang.png" alt="" srcset="" />
      </div>
      <div class="bitem">
        <img src="../static/img/shibie.png" alt="" srcset="" />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, nextTick, ref } from "vue";
import { Map, View } from "ol";
import { defaults as defaultControls } from "ol/control";
import { Tile as TileLayer, Vector as VectorLayer } from "ol/layer";
import XYZ from "ol/source/XYZ";
import statisticsApi from "../../api/statistics";
import { iframeBlank } from "@/utils/index";

const baseURL = import.meta.env.VITE_APP_API_Map_URL;

function jump(path: string) {
  iframeBlank(path);
}

const menuData = ref({} as any);
const getMenu = () => {
  statisticsApi.menuList({}).then((res) => {
    menuData.value = res;
  });
};

onMounted(() => {
  getMenu();
  nextTick(() => {
    mapInit();
  });
});

const mapObj = ref();
const mapInit = () => {
  let dom = document.getElementById("map") as HTMLElement;
  mapObj.value = new Map({
    target: dom, // 绑定html元素
    view: new View({
      // 地图视图
      projection: "EPSG:4326", // 坐标系，有EPSG:4326 =WGS84和EPSG:3857=Web墨卡托投影坐标
      center: [118.796877, 32.060255],
      zoom: 10, // 地图缩放级别（打开页面时默认级别）
      minZoom: 6,
      maxZoom: 10,
    }),
    controls: defaultControls({
      zoom: false,
      rotate: false,
    }),
  });

  // 添加一个使用离线瓦片地图的层
  const offlineMapLayer = new TileLayer({
    source: new XYZ({
      // url: baseURL + "/obs/static/roadmap/{z}/{x}/{y}.png", // 设置本地离线瓦片所在路径
      url: "https://chtest.woyeepay.com/obs/static/roadmap/{z}/{x}/{y}.png",
      // crossOrigin: 'anonymous',
      tileLoadFunction: (imageTile: any, src) => {
        // console.log(imageTile,src)
        // 使用滤镜 将白色修改为深色

        let img = new Image();
        // 设置图片不从缓存取，从缓存取可能会出现跨域，导致加载失败
        img.setAttribute("crossOrigin", "anonymous");
        (img.onload = () => {
          let canvas = document.createElement("canvas");
          let w = img.width;
          let h = img.height;
          canvas.width = w;
          canvas.height = h;
          let context = canvas.getContext("2d") as CanvasRenderingContext2D;
          context.filter =
            "grayscale(98%) invert(100%) sepia(20%) hue-rotate(180deg) saturate(1600%) brightness(80%) contrast(90%)";
          context.drawImage(img, 0, 0, w, h, 0, 0, w, h);
          // console.log("canvas.toDataURL('image/png')", canvas.toDataURL('image/png'))
          imageTile.getImage().src = canvas.toDataURL("image/png");
        }),
          (img.src = src);
      },
    }),
  });

  mapObj.value.addLayer(offlineMapLayer);
};
</script>

<style scoped lang="less">
.map-box {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;

  .map-cont {
    // height: 580px;
    // height: 810px;
    height: calc(100vh - 260px);
    width: calc(100vw - 1200px);

    // width: 1000px;
    margin: 0 auto;
    position: relative;
    .map {
      width: 100%;
      height: 100%;
    }
  }

  .bottom {
    position: absolute;
    bottom: 150px;
    display: flex;
    align-items: center;

    .bitem {
      width: 240px;
      height: 190px;
      background-image: url("../static/img/mainBox.png");
      background-size: 100% 100%;
      position: relative;

      img {
        position: absolute;
        left: 50%;
        top: 70px;
        transform: translateX(-50%);
      }
    }
  }
}
</style>
