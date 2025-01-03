<script setup lang="ts">
import * as eCharts from "echarts";
import { ref, onMounted, nextTick, reactive } from "vue";
import { shopTop, vipCount, shopMap } from "@/api/base/dash";
import {
  canteenLogData,
  mchPayLogData,
  stationLogData,
} from "./dashHooks/eCharts";
import { refdata } from "@/hooks/refdata";
import { Md5 } from "ts-md5";
import { jsonp } from "vue-jsonp";
import { ips, geocoder } from "@/api/base/index";

const ModRadioList = ref([
  { label: "7天", value: "7" },
  { label: "15天", value: "15" },
  { label: "30天", value: "30" },
]);
// 食堂
const canteenVal = ref("7");
const canteenLoading = ref(false);
const canteenLogRef = ref<HTMLElement>();
// 商户
const mchPayVal = ref("7");
const mchPayLoading = ref(false);
const mchPayLogRef = ref<HTMLElement>();
// 站点
const stationVal = ref("7");
const stationLoading = ref(false);
const stationLogRef = ref<HTMLElement>();
// 排行
const numVal = ref("7");
const numLoading = ref(false);
const tableData = ref([] as any);
const tableCols = refdata.columnsRef([
  {
    label: "站点名称",
    propName: "shopName",
  },
  {
    label: "交易笔数",
    propName: "transCnt",
  },
  {
    label: "交易金额",
    propName: "transAmt",
    precision: 2,
  },
  {
    label: "退款笔数",
    propName: "refundCnt",
  },
  {
    label: "退款金额",
    propName: "refundAmt",
    precision: 2,
  },
]);

const stationData = ref([] as any);
async function getStationInfo() {
  const data: any = await shopMap({});
  stationData.value = data;

  // const mapScript = document.createElement("script");

  // let sig = Md5.hashStr(
  //   "/ws/location/v1/ip?key=YCZBZ-UANR7-ORHXT-HWLOA-ZU3W5-HUF3MPuStvhGqDVHfISsctyQBn5MSqL3hxvGI"
  // );
  // sig = encodeURI(sig);

  // ips({ key: "YCZBZ-UANR7-ORHXT-HWLOA-ZU3W5-HUF3M", sig: sig }).then(
  //   (res: any) => {
  //     if (res.status == "0") {
  //       initMap(res.result.location.lat, res.result.location.lng);
  //     }
  //   }
  // );

  // mapScript.type = "text/javascript";
  // mapScript.src = `https://map.qq.com/api/gljs?key=YCZBZ-UANR7-ORHXT-HWLOA-ZU3W5-HUF3M&sig=${sig}`;
  // // "https://map.qq.com/api/gljs?key=YCZBZ-UANR7-ORHXT-HWLOA-ZU3W5-HUF3M&sig=" +
  // // sig;
  // console.log("mapScript", mapScript);

  // document.body.appendChild(mapScript);
  // mapScript.onload = () => {
  //   //初始化地图
  //   initMap();
  // };
}

var map: any;
var newArray: any;
// function initMap() {
//   //初始化地图
//   map = new TMap.Map(document.getElementById("amp-container"), {
//     center: new TMap.LatLng("32.15", "118.879153"), //地图显示中心点
//     zoom: 10, //缩放级别
//   });

//   const routes = [
//     {
//       start: { latitude: 31.955558, longitude: 118.658814 },
//       end: { latitude: 31.93439, longitude: 118.682417 },
//     },
//     {
//       start: { latitude: 32.012345, longitude: 118.765432 },
//       end: { latitude: 32.098765, longitude: 118.654321 },
//     },
//     {
//       start: { latitude: 31.987654, longitude: 118.741852 },
//       end: { latitude: 31.923456, longitude: 118.678901 },
//     },
//   ];

//   routes.forEach((route) => {
//     // 构建每条路线的 WebServiceAPI 请求 URL
//     var url = "https://apis.map.qq.com/ws/direction/v1/driving/";
//     url += `?from=${route.start.latitude},${route.start.longitude}`; // 起点坐标
//     url += `&to=${route.end.latitude},${route.end.longitude}`; // 终点坐标
//     url += "&output=jsonp&callback=cb"; // JSONP 回调函数
//     url += "&key=UXGBZ-56U6X-KHL4W-TP7X6-M65F3-7LBUR"; // 开发密钥

//     // 发起 JSONP 请求以获取路线规划结果
//     jsonp_request(url);
//   });

//   newArray = routes.flatMap((route) => [
//     // {
//     //   id: "car",
//     //   styleId: "car-down",
//     //   position: new TMap.LatLng(route.start.latitude, route.start.longitude),
//     // },
//     {
//       id: "start",
//       styleId: "start",
//       position: new TMap.LatLng(route.start.latitude, route.start.longitude),
//     },
//     {
//       id: "end",
//       styleId: "end",
//       position: new TMap.LatLng(route.end.latitude, route.end.longitude),
//     },
//   ]);
// }

// //浏览器调用WebServiceAPI需要通过Jsonp的方式，此处定义了发送JOSNP请求的函数
// function jsonp_request(url: any) {
//   var script = document.createElement("script");
//   script.src = url;
//   document.body.appendChild(script);
// }

// // 定义请求回调函数，在此拿到计算得到的路线，并进行绘制
// // @ts-ignore
// window.cb = function (ret) {
//   var coords = ret.result.routes[0].polyline,
//     pl = [];
//   //坐标解压（返回的点串坐标，通过前向差分进行压缩）
//   var kr = 1000000;
//   for (var i = 2; i < coords.length; i++) {
//     coords[i] = Number(coords[i - 2]) + Number(coords[i]) / kr;
//   }
//   //将解压后的坐标放入点串数组pl中
//   for (var i = 0; i < coords.length; i += 2) {
//     pl.push(new TMap.LatLng(coords[i], coords[i + 1]));
//   }

//   //标记起终点marker
//   var marker = new TMap.MultiMarker({
//     map: map,
//     styles: {
//       // "car-down": new TMap.MarkerStyle({
//       //   width: 40,
//       //   height: 40,
//       //   faceTo: "map",
//       //   rotate: 180,
//       //   src: "https://mapapi.qq.com/web/lbs/javascriptGL/demo/img/car.png",
//       // }),
//       start: new TMap.MarkerStyle({
//         width: 25,
//         height: 35,
//         anchor: { x: 16, y: 32 },
//         src: "https://mapapi.qq.com/web/lbs/javascriptGL/demo/img/start.png",
//       }),
//       end: new TMap.MarkerStyle({
//         width: 25,
//         height: 35,
//         anchor: { x: 16, y: 32 },
//         src: "https://mapapi.qq.com/web/lbs/javascriptGL/demo/img/end.png",
//       }),
//     },
//     geometries: newArray,
//   });

//   // marker.moveAlong(
//   //   {
//   //     car: {
//   //       path: pl, // 使用有效的路径坐标数组,
//   //       speed: 250,
//   //     },
//   //   },
//   //   {
//   //     autoRotation: true,
//   //   }
//   // );

//   // @ts-ignore
//   window.display_polyline(pl); //显示路线
// };

// // @ts-ignore
// window.display_polyline = function (pl) {
//   //创建 MultiPolyline显示折线
//   var polylineLayer = new TMap.MultiPolyline({
//     map: map, //绘制到目标地图
//     styles: {
//       style_blue: new TMap.PolylineStyle({
//         color: "#3777FF", //线填充色
//         width: 4, //折线宽度
//         borderWidth: 2, //边线宽度
//         borderColor: "#FFF", //边线颜色
//         lineCap: "round", //线端头方式
//       }),
//     },
//     //折线数据定义
//     geometries: [
//       {
//         styleId: "style_blue", //绑定样式名
//         paths: pl,
//       },
//     ],
//   });
// };

// 初始化地图
const initMap = (lat: string, lng: string) => {
  let sig = Md5.hashStr(
    `/ws/geocoder/v1?key=YCZBZ-UANR7-ORHXT-HWLOA-ZU3W5-HUF3M&location=${
      lat + "," + lng
    }PuStvhGqDVHfISsctyQBn5MSqL3hxvGI`
  );
  sig = encodeURI(sig);

  geocoder({
    key: "YCZBZ-UANR7-ORHXT-HWLOA-ZU3W5-HUF3M",
    sig: sig,
    location: lat + "," + lng,
  }).then((res) => {
    const TMap = (window as any).TMap;
    let center = new TMap.LatLng(lat, lng);
    let map = new TMap.Map(document.getElementById("amp-container"), {
      center: center, //设置地图中心点坐标
      zoom: 14, //设置地图缩放级别
      viewMode: "2D",
    });

    // //地图地点数据
    // const markerArr = stationData.value.map((item: any) => {
    //   return {
    //     position: new TMap.LatLng(item.lat, item.lng),
    //     shopName: item.shopName,
    //     maddress: item.maddress,
    //   };
    // });
    // const paths = [...markerArr]
    //   .sort((a, b) => b.position.floor - a.position.floor)
    //   .map((item) => item.position);
    //创建点聚合对象
    const markerCluster = new TMap.MarkerCluster({
      id: "cluster", //图层id
      map: map, //设置点聚合显示在哪个map对象中（创建map的段落省略）
      enableDefaultStyle: true, //使用默认样式
      minimumClusterSize: 2, //最小聚合点数：2个
      geometries: [
        {
          id: "1",
          position: new TMap.LatLng(lat, lng),
        },
      ],
      // geometries: markerArr,
      zoomOnClick: false, //点击聚合数字放大展开
      gridSize: 60, //聚合算法的可聚合距离，即距离小于该值的点会聚合至一起，默认为60，以像素为单位
      averageCenter: false, //每个聚和簇的中心是否应该是聚类中所有标记的平均值
      maxZoom: 8, //采用聚合策略的最大缩放级别，若地图缩放级别大于该值，则不进行聚合，标点将全部被展开
    });
    // var polylineLayer = new TMap.MultiPolyline({
    //   map: map, //绘制到目标地图
    //   //折线数据定义
    //   geometries: [
    //     {
    //       paths: paths,
    //     },
    //   ],
    // });
    // //初始化infoWindow
    // var infoWindow = new TMap.InfoWindow({
    //   map: map,
    //   position: center,
    //   zIndex: 10, //信息窗的z-index值
    //   offset: { x: -3, y: -35 },
    // });
    // infoWindow.close(); //初始关闭信息窗关闭
    // //监听标注点击事件
    // markerCluster.on("click", function (evt: any) {
    //   console.log("evt", evt.cluster.geometries[0]);
    //   let str =
    //     '<div style="text-align:left"><div class="title"><span style="font-weight:700">站名：</span>' +
    //     evt.cluster.geometries[0].shopName +
    //     '</div><div class="title"><span style="font-weight:700">地址：</span>' +
    //     evt.cluster.geometries[0].maddress +
    //     "</div>";
    //   //设置infoWindow
    //   infoWindow.open(); //打开信息窗
    //   infoWindow.setPosition(evt.cluster.center); //设置信息窗位置
    //   infoWindow.setContent(str); //设置信息窗内容
    // });
  });
};

const changeCanteenRadioVal = (val: string | number | boolean = "7") => {
  canteenLoading.value = true;
  canteenLogData(val as string).then((appModLogData) => {
    const appModLogECharts = eCharts.init(canteenLogRef.value as HTMLElement);
    appModLogECharts.setOption(appModLogData);
    canteenLoading.value = false;
  });
};

const changeMchPayRadioVal = (val: string | number | boolean = "7") => {
  mchPayLoading.value = true;
  mchPayLogData(val as string).then((appModLogData) => {
    const appModLogECharts = eCharts.init(mchPayLogRef.value as HTMLElement);
    appModLogECharts.setOption(appModLogData);
    mchPayLoading.value = false;
  });
};

const changeStationRadioVal = (val: string | number | boolean = "7") => {
  stationLoading.value = true;
  stationLogData(val as string).then((appModLogData) => {
    const appModLogECharts = eCharts.init(stationLogRef.value as HTMLElement);
    appModLogECharts.setOption(appModLogData);
    stationLoading.value = false;
  });
};

async function changeNumRadioVal(val: string | number | boolean = "7") {
  numLoading.value = true;
  tableData.value = await shopTop({ val });
  numLoading.value = false;
}

const vipCou = ref({} as any);
async function getVipCount() {
  let data = await vipCount({});
  vipCou.value = data;
}

onMounted(async () => {
  nextTick(() => {
    getStationInfo();
    getVipCount();
    changeCanteenRadioVal();
    changeMchPayRadioVal();
    changeStationRadioVal();
    changeNumRadioVal();
  });
});
</script>

<template>
  <div>
    <img src="../assets/welcome-bg.png" alt="" srcset="" class="welcome" />
    <!-- <el-row :gutter="8" style="margin-top: 8px">
      <el-col :span="4">
        <div class="box">
          <div class="top">
            <span class="topTitle">会员数量(人)</span>
            <img src="../assets/images/home.png" alt="" />
          </div>
          <div class="sumTitle">总数：</div>
          <div class="sumNum">{{ vipCou.vipCntSum }}</div>
          <div style="display: flex; position: absolute; bottom: 30px">
            <div class="blockStyle">
              <span class="detailTitle">昨天</span>
              <span class="detailNum">{{ vipCou.vipCntYes }}</span>
            </div>
            <div class="blockStyle">
              <span class="detailTitle">近7天</span>
              <span class="detailNum">{{ vipCou.vipCntSev }}</span>
            </div>
            <div class="blockStyle">
              <span class="detailTitle">近30天</span>
              <span class="detailNum">{{ vipCou.vipCntMon }}</span>
            </div>
          </div>
        </div>
      </el-col>
      <el-col :span="20">
        <el-card class="count-card">
          <template #header>
            <div class="card-header">
              <div>支付商户汇总</div>
              <el-radio-group
                v-model="mchPayVal"
                size="small"
                @change="changeMchPayRadioVal"
              >
                <el-radio-button
                  :label="radio.value"
                  :key="radio.value"
                  v-for="radio in ModRadioList"
                >
                  {{ radio.label }}
                </el-radio-button>
              </el-radio-group>
            </div>
          </template>
          <div
            v-loading="mchPayLoading"
            ref="mchPayLogRef"
            style="width: 100%; height: 222px"
          ></div>
        </el-card>
      </el-col>
    </el-row>
    <el-row :gutter="8" style="margin-top: 8px">
      <el-col :span="24">
        <el-card class="count-card">
          <template #header>
            <div class="card-header">
              <div class="header-left">站点地图</div>
            </div>
          </template>
          <div id="amp-container" style="height: 580px; width: 100%"></div>
        </el-card>
      </el-col>
    </el-row>
    <el-row :gutter="8" style="margin-top: 8px">
      <el-col :span="8">
        <el-card class="count-card">
          <template #header>
            <div class="card-header">
              <div>站点收款汇总</div>
              <el-radio-group
                v-model="stationVal"
                size="small"
                @change="changeStationRadioVal"
              >
                <el-radio-button
                  :label="radio.value"
                  :key="radio.value"
                  v-for="radio in ModRadioList"
                >
                  {{ radio.label }}
                </el-radio-button>
              </el-radio-group>
            </div>
          </template>
          <div
            v-loading="stationLoading"
            ref="stationLogRef"
            style="width: 100%; height: 477px"
          ></div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card class="count-card">
          <template #header>
            <div class="card-header">
              <div>站点排行榜</div>
              <el-radio-group
                v-model="numVal"
                size="small"
                @change="changeNumRadioVal"
              >
                <el-radio-button
                  :label="radio.value"
                  :key="radio.value"
                  v-for="radio in ModRadioList"
                >
                  {{ radio.label }}
                </el-radio-button>
              </el-radio-group>
            </div>
          </template>

          <cu-table
            :columns="tableCols"
            :data-list="tableData"
            :pagination="false"
            style="width: 100%"
          >
            <template #left-columns>
              <el-table-column align="center" width="60">
                <template #default="{ $index }">
                  <img
                    src="../assets/images/home_rank_1.png"
                    alt=""
                    v-if="$index == 0"
                    width="25"
                    height="25"
                  />
                  <img
                    src="../assets/images/home_rank_2.png"
                    alt=""
                    v-else-if="$index == 1"
                    width="25"
                    height="25"
                  />
                  <img
                    src="../assets/images/home_rank_3.png"
                    alt=""
                    v-else-if="$index == 2"
                    width="25"
                    height="25"
                  />
                  <div v-else>{{ $index + 1 }}</div>
                </template>
              </el-table-column>
            </template>
          </cu-table>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card class="count-card">
          <template #header>
            <div class="card-header">
              <div>食堂销售汇总</div>
              <el-radio-group
                v-model="canteenVal"
                size="small"
                @change="changeCanteenRadioVal"
              >
                <el-radio-button
                  :label="radio.value"
                  :key="radio.value"
                  v-for="radio in ModRadioList"
                >
                  {{ radio.label }}
                </el-radio-button>
              </el-radio-group>
            </div>
          </template>
          <div
            v-loading="canteenLoading"
            ref="canteenLogRef"
            style="width: 100%; height: 477px"
          ></div>
        </el-card>
      </el-col>
    </el-row> -->
  </div>
</template>

<style scoped lang="less">
.welcome {
  width: 100%;
  height: 600px;
  text-align: center;
  background-color: #fff;
  border-radius: 8px;
}

.box {
  position: relative;
  // width: 100%;
  height: 255px;
  padding: 30px;
  border-radius: 30px;
  background: #4275f9;
  color: #fff;
  font-size: 14px;

  .top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    .topTitle {
      font-size: 22px;
      font-weight: bold;
    }
  }

  .sumTitle {
    margin-top: 10px;
  }

  .sumNum {
    font-size: 22px;
    margin-top: 3px;
    font-weight: bold;
  }

  .blockStyle {
    display: flex;
    flex-direction: column;
    margin-right: 40px;
  }

  .detailTitle {
    font-size: 16px;
  }

  .detailSum {
    font-size: 24px;
    font-weight: bold;
  }
}

.count-card {
  :deep(.el-card__header) {
    padding: 10px 20px;
  }
  :deep(.el-card__body) {
    padding: 20px;
  }
  .card-header {
    font-size: 16px;
    font-weight: 600;
    line-height: 30px;
    display: flex;
    justify-content: space-between;
  }
}
</style>
