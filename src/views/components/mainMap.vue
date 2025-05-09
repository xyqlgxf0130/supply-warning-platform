<template>
  <div class="map-box">
    <div id="mainMap" class="map-cont">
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
import { onMounted, nextTick, ref, reactive, defineProps, watch } from "vue";
import { Map, View } from "ol";
import { defaults as defaultControls } from "ol/control";
import { Tile as TileLayer, Vector as VectorLayer } from "ol/layer";
import XYZ from "ol/source/XYZ";

const props = defineProps({
  pointInfo: {
    type: Object,
    default: {},
  },
});
let lat = 32.060255;
let lng = 118.796877;
const baseURL = import.meta.env.VITE_APP_API_Map_URL;
const emit = defineEmits(["zuocang", "shishi"]);

function zuocang() {
  emit("zuocang");
}

function shishi() {
  emit("shishi");
}

const mapInstance = ref(null);
let map: any = null;

function getRefrsh() {
  const T = (window as any).T;
  let TMAP_NORMAL_MAP = "";
  setTimeout(() => {
    let addr = JSON.parse(sessionStorage.getItem("addr"));
    // // 初始化地图实例
    map = new T.Map("mapContainer", {
      projection: "EPSG:4326",
    });
    console.log("lng", lng);
    console.log("lat", lat);

    map.centerAndZoom(new T.LngLat(lng, lat), 15);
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

    addr.forEach((item) => {
      let point = "";
      let icon = "";

      point = new T.LngLat(item?.lng, item?.lat);
      icon = new T.Icon({
        iconUrl:
          "data:image/png;base64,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",
        iconSize: new T.Point(48, 48), // 图标尺寸
        iconAnchor: new T.Point(16, 32), // 锚点位置（底部中心）
      });

      const marker = new T.Marker(point, { icon });
      map.addOverLay(marker);
      // 添加标记的标签
      const label = new T.Label({
        position: new T.LngLat(item.lng, item.lat),
        offset: new T.Point(0, -20), // 标签偏移量，避免与标记重叠
      });
      map.addOverLay(label);
    });
    // 保存实例
    mapInstance.value = map;
  }, 500);
}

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
      url: baseURL + "/obs/static/roadmap/{z}/{x}/{y}.png", // 设置本地离线瓦片所在路径
      // url: "https://chtest.woyeepay.com/obs/static/roadmap/{z}/{x}/{y}.png",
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

async function destructionTMap() {
  if (map) {
    map = null;
    // 直接将节点给删掉
    const parentEl = document.getElementById("mainMap");
    const cahildrenEl = document.getElementById("mapContainer");
    if (cahildrenEl) parentEl.removeChild(cahildrenEl);
    // 然后再手动将节点加进来
    const newCahildrenEl = document.createElement("div");
    newCahildrenEl.id = "mapContainer";
    newCahildrenEl.style.cssText =
      "height: 100%; width: 100%; position: relative; z-index: 1;" +
      "filter: grayscale(60%) invert(88%) sepia(15%) hue-rotate(205deg)" +
      "saturate(220%) contrast(1.3) brightness(0.85)" +
      "drop-shadow(0 0 1px rgba(4, 27, 84, 0.4));";
    parentEl.appendChild(newCahildrenEl);
  }
}

watch(
  () => props.pointInfo,
  (newValue) => {
    if (newValue) {
      destructionTMap();
      if (newValue.lat && newValue.lng) {
        lat = newValue.lat;
        lng = newValue.lng;
        getRefrsh();
      } else {
        // lat = 32.060255;
        // lng = 118.796877;
        // getRefrsh();
      }
    } else {
      lat = 32.060255;
      lng = 118.796877;
      getRefrsh();
    }
  },
  { deep: true }
);
</script>

<style scoped lang="less">
.map-box {
  width: 100%;
  height: 100%;
  position: relative;

  .map-cont {
    width: 100%;
    height: 100%;

    .map {
      width: 100%;
      height: 100%;
      filter: grayscale(60%) invert(88%) sepia(15%) hue-rotate(205deg)
        saturate(220%) contrast(1.3) brightness(0.85)
        drop-shadow(0 0 1px rgba(4, 27, 84, 0.4));
    }
  }

  .bottom {
    z-index: 5;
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
