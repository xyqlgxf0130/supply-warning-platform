<template>
  <el-scrollbar height="100vh">
    <el-container class="page-body">
      <el-header class="head-row">
        <myHeader />
      </el-header>
      <el-container class="content">
        <el-aside class="lt">
          <div class="count-box">
            <view-title title="设备信息" />
            <device-info />
          </div>
          <div class="count-box" style="margin-top: 20px">
            <view-title title="设备事件" />
            <device-event />
          </div>
          <div class="count-box" style="margin-top: 20px">
            <view-title title="当日统计" />
            <daily-statistics></daily-statistics>
          </div>
        </el-aside>
        <el-main class="body">
          <body-box></body-box>
        </el-main>
        <el-aside class="rt">
          <div class="count-box">
            <traffic-event @see="see" ref="trafficRef"></traffic-event>
          </div>
        </el-aside>
      </el-container>
      <actItem v-if="isShow" @close="close" @closePost="closePost" :eventInfo="eventInfo"></actItem>
    </el-container>
  </el-scrollbar>
</template>

<script lang="ts" setup>
import viewTitle from "./components/-title.vue";
import myHeader from "./components/-header.vue";
import deviceInfo from "./components/deviceInfo.vue";
import deviceEvent from "./components/deviceEvent.vue";
import dailyStatistics from "./components/dailyStatistics.vue";
import trafficEvent from "./components/trafficEvent.vue";
import bodyBox from "./components/bodyBox.vue";
import actItem from "./components/actItem.vue";
import { onMounted, onUnmounted, ref } from "vue";
import AsyncEventSource from "./EventSource";

const isShow = ref(false);
const eventInfo = ref({})
const trafficRef = ref(null)
const eventSourceClient = ref<AsyncEventSource | null>(null)

onMounted(() => {
  // 保持实例引用，避免被垃圾回收导致 SSE 断开
  eventSourceClient.value = new AsyncEventSource(setData);
});

onUnmounted(() => {
  eventSourceClient.value?.close();
});

const setData = (data: { type: string; msg: any }) => {
  console.log('type', data.type);
  console.log('msg', data.msg);

  // if (["businessData", "incomeEcc", "incomeEbc"].includes(data.type)) {
  //   for (let key in data.msg) {
  //     // statisticData.value[key] = data.msg[key]
  //   }
  //   return false;
  // }

  // switch (data.type) {
  //   case "userData":
  //     // userNumRef.value.setUserNum(data.msg.countToday)
  //     break;
  //   case "chargerData":
  //     // chargeRealRef.value.pushSetData(data.msg)
  //     break;
  // }
};

function see(e) {
  eventInfo.value = e
  isShow.value = true;
}

function close() {
  eventInfo.value = {}
  isShow.value = false;
}

function closePost() {
  eventInfo.value = {}
  isShow.value = false;
  trafficRef.value.getInfo()
}
</script>

<style lang="less" scoped>
.page-body {
  background-image: url("./static/img/bg.png");
  background-size: 100% 100%;
  position: relative;
  height: 1080px;
}

.head-row {
  width: 100%;
  height: 80px;
  padding: 0;
}

.content {
  width: 100%;
  position: relative;

  .lt,
  .rt {
    z-index: 5;
    width: 420px;
    margin-top: 35px;
    position: absolute;
  }

  .lt {
    left: 50px;
    z-index: 9;
  }

  .rt {
    right: 50px;
  }

  .rt::-webkit-scrollbar {
    display: none;
  }

  .lt::-webkit-scrollbar {
    display: none;
  }

  .body {
    z-index: 5;
    left: 500px;
    right: 500px;
    position: absolute;
  }
}
</style>
