<template>
  <div class="map-box">
    <div id="mainMap" class="map-cont">
      <div id="mapContainer" class="map"></div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import statisticsApi from "@/api/statistics";
import { ref, defineProps, watch, createVNode, render, onMounted } from "vue";
import EventInfoComponent from "./EventInfoComponent.vue";

const props = defineProps({
  pointInfo: {
    type: Object,
    default: {},
  },
});
let lat = 32.060255;
let lng = 118.796877;
const mapInstance = ref(null);
let map: any = null;

function getRefrsh() {
  const T = (window as any).T;
  let TMAP_NORMAL_MAP = "";
  setTimeout(async () => {
    let data = await statisticsApi.cameraList({})
    let addr = data.map(item => {
      return {
        lat: item.latitude,
        lng: item.longitude,
        type: item.deviceStatus,
        name: item.cameraName,
      };
    })
    // // 初始化地图实例
    map = new T.Map("mapContainer", {
      projection: "EPSG:4326",
    });

    map.centerAndZoom(new T.LngLat(lng, lat), 14);
    const baseLayer = new T.TileLayer();
    map.addLayer(baseLayer);
    const mapTypeControl = new T.Control.MapType([
      {
        title: "矢量图",
        icon: "http://api.tianditu.gov.cn/v4.0/image/map/maptype/vector.png",
        layer: TMAP_NORMAL_MAP,
      },
    ]);
    map.addControl(mapTypeControl);

    addr.forEach((item) => {
      let point = new T.LngLat(item?.lng, item?.lat);
      let icon = new T.Icon({
        iconUrl:
          item.type == 0
            ? "data:image/png;base64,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"
            : "data:image/png;base64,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",
        iconSize: new T.Point(30, 43), // 图标尺寸
        iconAnchor: new T.Point(16, 32), // 锚点位置（底部中心）
      });

      const marker = new T.Marker(point, { icon });
      // 添加点击事件，弹出信息窗口
      marker.addEventListener("click", function () {
        // 使用自定义弹窗样式
        const infoWindow = createInfoWindow(item);
        // 去除原生框样式：直接生成无边框背景透明的InfoWindow
        console.log('infoWindow', infoWindow);

        if (infoWindow._div) {
          // 天地图InfoWindow存在div节点，可移除其样式
          infoWindow._div.style.background = "none";
          infoWindow._div.style.border = "none";
          infoWindow._div.style.boxShadow = "none";
          infoWindow._div.style.padding = "0";
        }
        // 移除关闭按钮
        if (infoWindow._closeBtn) {
          infoWindow._closeBtn.style.display = "none";
        }
        marker.openInfoWindow(infoWindow);
      });
      map.addOverLay(marker);
    });
    // 保存实例
    mapInstance.value = map;
  }, 500);
}

const createInfoWindow = (eventData) => {
  const container = document.createElement("div");
  const vnode = createVNode(EventInfoComponent, {
    eventName: eventData.name,
    lng: eventData.lng,
    lat: eventData.lat,
    eventType: eventData.type,
  });

  render(vnode, container);
  //@ts-ignore
  return new T.InfoWindow(container.innerHTML);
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

onMounted(() => {
  destructionTMap
  getRefrsh();
})
</script>

<style scoped lang="less">
.map-box {
  margin-top: 16px;
  width: 100%;
  height: 846px;
  position: relative;

  .map-cont {
    width: 100%;
    height: 100%;

    .map {
      width: 100%;
      height: 100%;
    }
  }
}
</style>
