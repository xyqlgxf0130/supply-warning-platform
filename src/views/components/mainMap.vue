<template>
  <div class="map-box">
    <div class="map-cont">
      <div id="mapContainer" class="map"></div>
    </div>

    <div class="bottom">
      <div class="bitem1" @click="zuocang">
        <img src="../static/img/zuocang.png" alt="" srcset="" />
      </div>
      <div class="bitem2" @click="shishi">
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

const baseURL = import.meta.env.VITE_APP_API_Map_URL;
const emit = defineEmits(["zuocang", "shishi"]);

function zuocang() {
  emit("zuocang");
}

function shishi() {
  emit("shishi");
}

const mapInstance = ref(null);

onMounted(() => {
  const T = (window as any).T;
  let TMAP_NORMAL_MAP = "";
  setTimeout(() => {
    let addr = JSON.parse(sessionStorage.getItem("addr"));
    // // 初始化地图实例
    const map = new T.Map("mapContainer", {
      projection: "EPSG:4326",
    });
    map.centerAndZoom(new T.LngLat(118.796877, 32.060255), 15);
    const baseLayer = new T.TileLayer();
    map.addLayer(baseLayer);
    const mapTypeControl = new T.Control.MapType([
      {
        title: "矢量图",
        icon: "http://api.tianditu.gov.cn/v4.0/image/map/maptype/vector.png",
        layer: TMAP_NORMAL_MAP,
      },
      // {
      //   title: "卫星图",
      //   icon: "http://api.tianditu.gov.cn/v4.0/image/map/maptype/satellite.png",
      //   layer: TMAP_SATELLITE_MAP,
      // },
    ]);
    map.addControl(mapTypeControl);

    addr.forEach((point) => {
      const icon = new T.Icon({
        iconUrl: "../../../../static/img/AI.png", // 替换为图标路径
        iconSize: new T.Point(32, 32), // 图标尺寸
        iconAnchor: new T.Point(16, 32), // 锚点位置（底部中心）
      });

      const marker = new T.Marker(new T.LngLat(point.lng, point.lat));
      map.addOverLay(marker);
      // 添加标记的标签
      const label = new T.Label({
        position: new T.LngLat(point.lng, point.lat),
        offset: new T.Point(0, -20), // 标签偏移量，避免与标记重叠
      });
      map.addOverLay(label);
    });
    // 保存实例
    mapInstance.value = map;
  }, 500);
});

// onMounted(() => {
//   nextTick(() => {
//     mapInit();
//   });
// });

const mapObj = ref();
const mapInit = () => {
  let dom = document.getElementById("map") as HTMLElement;
  mapObj.value = new Map({
    target: dom, // 绑定html元素
    view: new View({
      // 地图视图
      projection: "EPSG:4326",
      center: [118.796877, 32.060255],
      zoom: 10, // 调整初始缩放级别
      minZoom: 6,
      maxZoom: 10, // 调整最大缩放级别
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
      filter: grayscale(60%) invert(88%) sepia(15%) hue-rotate(205deg)
        saturate(220%) contrast(1.3) brightness(0.85)
        drop-shadow(0 0 1px rgba(4, 27, 84, 0.4));
    }
  }

  .bottom {
    z-index: 9999;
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
