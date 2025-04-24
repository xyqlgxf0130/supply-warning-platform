<template>
  <el-scrollbar height="100vh">
    <el-container class="page-body">
      <el-header class="head-row">
        <myHeader />
      </el-header>
      <el-container class="content">
        <el-aside class="lt">
          <div class="count-box">
            <view-title title="警情统计" />
            <connector-pie />
          </div>
          <div class="count-box" style="margin-top: 20px">
            <view-title title="警情信息" />
            <danger-sum ref="dangerSumRef" @order="order" />
          </div>
        </el-aside>
        <el-main>
          <main-map
            ref="mainMapRef"
            @zuocang="openDevice"
            @shishi="shishi"
            :pointInfo="pointInfo"
          />
        </el-main>
        <el-aside class="rt">
          <div class="count-box">
            <device-manage @point="point" />
          </div>
          <div class="count-box" style="margin-top: 20px">
            <view-title title="航线管理" />
            <line-manage ref="lineManageRef" @line="jump(menuData.airline)" />
          </div>
        </el-aside>
      </el-container>
      <el-footer class="foot-row">
        <myFooter
          @live="jump(menuData.live)"
          @plan="jump(menuData.plan)"
          @sikong="jump(menuData.sikong)"
          @shibie="jump(menuData.identify)"
          @jumpOrder="jump(currentDomain)"
        />
      </el-footer>

      <div v-show="isShowVideo" class="videoBox">
        <img
          src="../views/static/img/close.png"
          alt=""
          srcset=""
          @click="close"
        />
        <iframe
          :src="iframeUrl"
          width="640"
          height="360"
          allowfullscreen
          allow="autoplay; fullscreen"
        ></iframe>
        <!-- <video ref="hlsPlayer" controls style="width: 100%"></video> -->
      </div>

      <addOrder
        v-if="isShowOrder"
        @cancel="cancel"
        :data="orderList"
      ></addOrder>
    </el-container>
  </el-scrollbar>
</template>

<script lang="ts" setup>
import viewTitle from "./components/-title.vue";
import myHeader from "./components/-header.vue";
import myFooter from "./components/-footer.vue";
import connectorPie from "./components/connector-pie.vue";
import dangerSum from "./components/dangerSum.vue";
import lineManage from "./components/lineManage.vue";
import deviceManage from "./components/deviceManage.vue";
import mainMap from "./components/mainMap.vue";
import { ref, onMounted } from "vue";
import statisticsApi from "../api/statistics";
import { iframeBlank } from "@/utils/index";
import { ElTable } from "element-plus";
import { Message } from "@/utils/message";
import addOrder from "./components/addOrder.vue";
import Hls from "hls.js";

const menuData = ref({} as any);
const hls = ref(null);
const hlsPlayer = ref(null);
const isShowVideo = ref(false);
const token = sessionStorage.getItem("token");
const isShowOrder = ref(false);
const orderList = ref([]);
const pointInfo = ref();

function point(e) {
  pointInfo.value = { ...e };
}

function order(val) {
  statisticsApi
    .getOrderList({ jobStatus: val }, { page: 1, pageSize: 50 })
    .then((res) => {
      isShowOrder.value = true;
      orderList.value = res.rows;
    });
}

function cancel() {
  isShowOrder.value = false;
}

const getMenu = () => {
  statisticsApi.menuList({}).then((res) => {
    menuData.value = res;
  });
};
const currentDomain =
  window.location.origin + "/uav-admin/#/jobOrderInfo?token=" + token;
// const currentDomain = " http://localhost:3101/#/jobOrderInfo?token=" + token;

function jump(path: string) {
  iframeBlank(path);
}

function openDevice() {
  let parentsSn = sessionStorage.getItem("value");
  statisticsApi
    .getVirtualUrl({
      hostSn: "",
      parentsSn: parentsSn,
    })
    .then((res) => {
      iframeBlank(res);
    });
}

function close() {
  isShowVideo.value = false;
  if (hls.value) {
    hls.value.destroy();
    hls.value = null;
  }
  if (hlsPlayer.value) {
    hlsPlayer.value.pause();
    hlsPlayer.value.src = "";
    hlsPlayer.value.removeAttribute("src");
    hlsPlayer.value.load();
  }
}

const bitrate = 5000; // 根据实际码率动态获取
const targetBuffer = 60; // 目标缓冲秒数
const iframeUrl = ref("");
function shishi() {
  statisticsApi.getAnalysisTaskUrl({}).then((res) => {
    if (res) {
      isShowVideo.value = true;
      iframeUrl.value = res + "&protocol=FLV&stretch=yes&iframe=yes";
      //   hls.value = new Hls({
      //     maxBufferLength: targetBuffer,
      //     maxBufferSize: Math.ceil(bitrate * 125 * targetBuffer),
      //   });
      //   hls.value.on(Hls.Events.ERROR, (event, data) => {
      //     if (data.fatal) {
      //       console.error("HLS.js fatal error:", data);
      //     }
      //   });
      //   hls.value.loadSource(res);
      //   hls.value.attachMedia(hlsPlayer.value);
      //   hlsPlayer.value.play().catch((error) => {
      //     console.error("播放失败:", error);
      //   });
      // } else if (hlsPlayer.value.canPlayType("application/vnd.apple.mpegurl")) {
      //   hlsPlayer.value.src = res;
      //   hlsPlayer.value.play().catch((error) => {
      //     console.error("播放失败:", error);
      //   });
      // }
    } else {
      Message.error("暂无飞行任务！");
      return false;
    }
  });
}

onMounted(() => {
  getMenu();
});
</script>

<style lang="less" scoped>
.videoBox {
  position: absolute;
  left: 50%;
  top: 200px;
  transform: translateX(-50%);
  width: 800px;

  img {
    width: 30px;
    height: 30px;
    position: absolute;
    right: 10px;
    top: 10px;
    z-index: 999;
  }
}

.page-body {
  background-image: url("./static/img/bg.png");
  background-size: 100% 100%;
  position: relative;
  // height: 100vh;
  height: 1080px;
}

.head-row {
  width: 100%;
  height: 80px;
  padding: 0;
}

.foot-row {
  width: 100%;
  height: 130px;
  position: absolute;
  bottom: 0;
}

.content {
  width: 100%;
  position: relative;
  .lt,
  .rt {
    width: 460px;
    // width: 24vw;
    margin-top: 20px;
    position: absolute;
  }
  .lt {
    left: 50px;
    z-index: 9;
    // margin-left: 50px;
  }
  .rt {
    right: 50px;
    // margin-right: 50px;
  }

  .rt::-webkit-scrollbar {
    display: none;
  }

  .lt::-webkit-scrollbar {
    display: none;
  }
}
</style>
