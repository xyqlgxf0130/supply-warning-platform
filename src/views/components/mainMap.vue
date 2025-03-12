<template>
  <div class="map-box">
    <div class="map-cont">
      <div id="map" class="map"></div>
    </div>

    <!-- <video ref="hlsPlayer" controls width="800"></video> -->

    <div class="bottom">
      <div class="bitem1" @click="zuocang">
        <img src="../static/img/zuocang.png" alt="" srcset="" />
      </div>
      <div class="bitem2" @click="shibie">
        <img src="../static/img/shibie.png" alt="" srcset="" />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, nextTick, ref, reactive } from "vue";
import { Map, View } from "ol";
import { defaults as defaultControls } from "ol/control";
import { Tile as TileLayer, Vector as VectorLayer } from "ol/layer";
import XYZ from "ol/source/XYZ";
import Hls from "hls.js";

const baseURL = import.meta.env.VITE_APP_API_Map_URL;
const hls = ref(null);
const hlsPlayer = ref(null);

const emit = defineEmits(["zuocang", "shibie"]);

function zuocang() {
  emit("zuocang");
}

function shibie() {
  emit("shibie");
}

onMounted(() => {
  // if (Hls.isSupported()) {
  //   hls.value = new Hls();
  //   hls.value.loadSource("rtmp://chtest.woyeepay.com/live/eC0tVKbn");
  //   hls.value.attachMedia(hlsPlayer.value);
  //   // hlsPlayer.value.play();
  // } else if (hlsPlayer.value.canPlayType("application/vnd.apple.mpegurl")) {
  //   hlsPlayer.value.src = "rtmp://chtest.woyeepay.com/live/eC0tVKbn";
  // }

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

  .map-cont {
    height: 800px;
    width: 780px;
    margin: 0 auto;
    .map {
      width: 100%;
      height: 100%;
    }
  }

  .bottom {
    position: absolute;
    bottom: 140px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 600px;
    left: 50%;
    transform: translateX(-50%);

    .bitem1 {
      width: 240px;
      height: 190px;
      background-image: url("../static/img/mainBox.png");
      background-size: 100% 100%;
      position: relative;

      img {
        width: 90px;
        height: 23px;
        position: absolute;
        left: 50%;
        top: 70px;
        transform: translateX(-50%);
      }
    }

    .bitem2 {
      margin-left: 196px;
      width: 240px;
      height: 190px;
      background-image: url("../static/img/mainBox.png");
      background-size: 100% 100%;
      position: relative;

      img {
        width: 90px;
        height: 23px;
        position: absolute;
        left: 50%;
        top: 70px;
        transform: translateX(-50%);
      }
    }
  }
}
</style>
