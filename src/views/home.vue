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
            <danger-sum ref="dangerSumRef" />
          </div>
        </el-aside>
        <el-main>
          <main-map ref="mainMapRef" @zuocang="openDevice" @shishi="shishi" />
        </el-main>
        <el-aside class="rt">
          <div class="count-box">
            <device-manage />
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
        />
      </el-footer>

      <div class="loginContain" v-if="isShow">
        <div class="userTitle">机场列表</div>
        <div class="tableBox">
          <el-table
            :data="tableData"
            border
            style="width: 100%"
            ref="singleTableRef"
            highlight-current-row
            @current-change="handleCurrentChange"
          >
            <el-table-column
              prop="projectName"
              label="项目名称"
              width="200px"
            />
            <el-table-column
              prop="hostDeviceSn"
              label="无人机Sn"
              width="300px"
            />
            <el-table-column
              prop="hostNickName"
              label="无人机昵称"
              width="200px"
            />
            <el-table-column
              prop="parentsDeviceSn"
              label="机场Sn"
              width="300px"
            />
            <el-table-column
              prop="parentsNickName"
              label="机场昵称"
              width="200px"
            />
          </el-table>
        </div>
        <div class="btns">
          <el-button class="cancel-btn" @click="cancel"> 取消 </el-button>
          <el-button class="sub-btn" @click="submit"> 确定 </el-button>
        </div>
      </div>

      <div v-show="isShowVideo" class="videoBox">
        <img
          src="../views/static/img/close.png"
          alt=""
          srcset=""
          @click="close"
        />
        <video ref="hlsPlayer" controls style="width: 100%"></video>
      </div>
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
import Hls from "hls.js";

const menuData = ref({} as any);
const isShow = ref(false);
const tableData = ref([]);
const currentRow = ref({} as any);
const singleTableRef = ref<InstanceType<typeof ElTable>>();
const hls = ref(null);
const hlsPlayer = ref(null);
const isShowVideo = ref(false);

const handleCurrentChange = (val: any) => {
  currentRow.value = val;
};

function cancel() {
  isShow.value = false;
  currentRow.value = {};
}

function submit() {
  if (!currentRow.value.id) {
    Message.error("请选择机场！");
    return false;
  }
  statisticsApi
    .getVirtualUrl({
      hostSn: currentRow.value.hostDeviceSn,
      parentsSn: currentRow.value.parentsDeviceSn,
    })
    .then((res) => {
      isShow.value = false;
      currentRow.value = {};
      iframeBlank(res);
    });
}

const getMenu = () => {
  statisticsApi.menuList({}).then((res) => {
    menuData.value = res;
  });
};

function jump(path: string) {
  iframeBlank(path);
}

function openDevice() {
  statisticsApi.queryTopology({}).then((res) => {
    isShow.value = true;
    tableData.value = res;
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

function shishi() {
  statisticsApi.getAnalysisTaskUrl({}).then((res) => {
    if (res) {
      // const res = "rtmp://rtmp.woyeepay.com/live/mJ97rycp";

      isShowVideo.value = true;
      if (Hls.isSupported()) {
        hls.value = new Hls();
        hls.value.on(Hls.Events.ERROR, (event, data) => {
          if (data.fatal) {
            console.error("HLS.js fatal error:", data);
          }
        });
        hls.value.loadSource(res);
        hls.value.attachMedia(hlsPlayer.value);
        // hlsPlayer.value.play();
        hlsPlayer.value.play().catch((error) => {
          console.error("播放失败:", error);
        });
      } else if (hlsPlayer.value.canPlayType("application/vnd.apple.mpegurl")) {
        hlsPlayer.value.src = res;
        hlsPlayer.value.play().catch((error) => {
          console.error("播放失败:", error);
        });
      }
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

<style>
.el-table {
  --el-table-border-color: #63bbf8;
  --el-table-border: 1px solid #63bbf8;
  --el-table-text-color: #fff;
  --el-table-header-text-color: #fff;
  --el-table-bg-color: transparent; /* 表格背景透明 */
  --el-table-tr-bg-color: transparent; /* 行背景透明 */
  --el-table-header-bg-color: transparent;
  --el-table-row-hover-bg-color: #ccc;
}

.el-table__body tr.current-row > td.el-table__cell {
  background-color: #ccc;
}
</style>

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
    z-index: 9999;
  }
}

.loginContain {
  background-image: url("./static/img/loginBox.png");
  background-size: 100% 100%;
  width: 800px;
  height: 600px;
  padding-bottom: 60px;
  position: absolute;
  left: 50%;
  top: 200px;
  transform: translateX(-50%);
  z-index: 9999;
  padding: 0 30px;

  .userTitle {
    color: #63bbf8;
    font-size: 26px;
    font-weight: bold;
    font-family: Helvetica;
    letter-spacing: 8px;
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    top: 30px;
  }

  .tableBox {
    position: absolute;
    top: 80px;
    bottom: 90px;
    left: 30px;
    right: 30px;
    overflow: auto;
  }

  .tableBox::-webkit-scrollbar {
    display: none;
  }

  .btns {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    justify-content: space-between;
    bottom: 30px;
    width: 500px;

    .cancel-btn {
      width: 200px;
      text-align: center;
      background: #fff;
      color: #1f608e;
      border: none;
      height: 44px;
      line-height: 44px;
      font-weight: bold;
      font-size: 22px;
      letter-spacing: 8px;
    }

    .sub-btn {
      width: 200px;
      text-align: center;
      background: #63bbf8;
      color: #1f608e;
      border: none;
      height: 44px;
      line-height: 44px;
      font-weight: bold;
      font-size: 22px;
      letter-spacing: 8px;
    }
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
  .lt,
  .rt {
    width: 460px;
    // width: 24vw;
    margin-top: 20px;
  }
  .lt {
    margin-left: 50px;
  }
  .rt {
    margin-right: 50px;
  }

  .rt::-webkit-scrollbar {
    display: none;
  }

  .lt::-webkit-scrollbar {
    display: none;
  }
}

.count-box {
}
</style>
