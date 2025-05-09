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

      <div
        v-show="isShowVideo"
        class="videoBox"
        @mouseenter="isHovering = true"
        @mouseleave="isHovering = false"
      >
        <video ref="hlsPlayer" controls class="video-js"></video>
        <!-- 刷新按钮 -->
        <el-icon
          v-show="isHovering"
          class="btn refreshBtn"
          :size="iconSize"
          @click="refreshStream"
          ><Refresh
        /></el-icon>
        <!-- 关闭按钮 -->
        <el-icon
          v-show="isHovering"
          class="btn closeBtn"
          :size="iconSize"
          @click="closePlayer"
          ><Close
        /></el-icon>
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
import { ref, onMounted, onUnmounted } from "vue";
import statisticsApi from "../api/statistics";
import { iframeBlank } from "@/utils/index";
import { ElTable } from "element-plus";
import { Message } from "@/utils/message";
import addOrder from "./components/addOrder.vue";
import Hls from "hls.js";
import WebRTCPlayer from "webrtc-player";
import { detectStreamType } from "@/utils/streamTypeDetector";
import flvjs from "flv.js";

const menuData = ref({} as any);
const hls = ref(null);
const hlsPlayer = ref(null);
const isShowVideo = ref(false);
const token = sessionStorage.getItem("token");
const player = ref(null);
const webrtcPlayer = ref(null); // WebRTC播放器实例
const isShowOrder = ref(false);
const orderList = ref([]);
const isHovering = ref(false);
const iconSize = ref(18);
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

const bitrate = 5000; // 根据实际码率动态获取
const targetBuffer = 60; // 目标缓冲秒数
const iframeUrl = ref("");
function shishi() {
  let parentsSn = sessionStorage.getItem("value");
  statisticsApi.getAnalysisTaskUrl({ parentsSn: parentsSn }).then((res) => {
    if (res) {
      isShowVideo.value = true;
      iframeUrl.value = res;
      initPlayer(iframeUrl.value);
      // iframeUrl.value = res + "&protocol=FLV&stretch=yes&iframe=yes";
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

async function initPlayer(videoUrl) {
  let streamType = await detectStreamType(videoUrl);
  if (streamType == "whep") {
    webrtcFn(videoUrl);
  } else {
    flvFn(videoUrl);
  }
}

function flvFn(flvUrl) {
  if (flvjs.isSupported()) {
    isShowVideo.value = true;
    player.value = flvjs.createPlayer({
      type: flvUrl.includes(".mp4") ? "mp4" : "flv", // 指定 FLV 格式
      url: flvUrl,
      isLive: flvUrl.includes(".mp4") ? false : true, // 声明是直播流
    });
    player.value.attachMediaElement(hlsPlayer.value!);
    player.value.load();
    player.value.play().catch((e) => console.error("播放失败:", e));
  } else {
    alert("浏览器不支持 flv.js");
  }
}
// 初始化WebRTC连接
const webrtcFn = async (url) => {
  webrtcPlayer.value = new WebRTCPlayer({
    url: url,
    video: hlsPlayer.value,
    // streamingMediaType: 'srs', //如果是srs需要加上这个参数
    autoplay: true,
    onPlay: (e) => {
      console.log("开始播放", e);
    },
    onPause: (e) => {
      console.log("暂停", e);
    },
  });
};

// 关闭播放器
function closePlayer() {
  if (player.value) {
    player.value.pause();
    player.value.unload();
    player.value.detachMediaElement();
    player.value.destroy();
    player.value = null;
  }
  if (webrtcPlayer.value) {
    webrtcPlayer.value.pause();
    webrtcPlayer.value.destroy();
    webrtcPlayer.value = null;
  }
  isShowVideo.value = false;
}
// 刷新视频流
function refreshStream() {
  if (!player.value) return;

  // 记录当前播放时间（适用于非直播流）
  const currentTime = hlsPlayer.value.currentTime;

  // 重新加载播放器
  closePlayer();
  initPlayer(iframeUrl.value);

  // 恢复播放进度（非直播流）
  if (!player.value.isLive) {
    hlsPlayer.value.currentTime = currentTime;
  }
}

onMounted(() => {
  getMenu();
});

onUnmounted(() => {
  closePlayer();
}); // 组件卸载时释放资源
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

  .btn {
    position: absolute;
    top: 10px;
    z-index: 99999;
    color: #fff;
    cursor: pointer;
    background: rgba(0, 0, 0, 0.6);
    padding: 6px;
    border-radius: 50%;
  }
  .closeBtn {
    right: 10px;
  }
  .refreshBtn {
    right: 50px;
  }
  .video-js {
    width: 100%;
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
  z-index: 5;
}

.content {
  width: 100%;
  position: relative;
  .lt,
  .rt {
    z-index: 5;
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
