<template>
    <el-scrollbar height="100vh">
        <el-container class="page-body">
            <img src="../views/static/img/ltPic.png" alt="" srcset="" class="ltPic">
            <img src="../views/static/img/rtPic.png" alt="" srcset="" class="rtPic">
            <img src="../views/static/img/bottom.png" alt="" srcset="" class="bottomPic">
            <el-header class="head-row">
                <myHeader />
            </el-header>
            <el-container class="content">
                <el-aside class="lt">
                    <div class="count-box">
                        <view-title :pic="title1Img" />
                        <warning-sum />
                    </div>
                    <div class="count-box" style="margin-top: 30px;">
                        <view-title :pic="title2Img" />
                        <scan-sum />
                    </div>
                </el-aside>
                <el-main class="body">
                    <!-- <body-box></body-box> -->
                    <main-box></main-box>
                </el-main>
                <el-aside class="rt">
                    <div class="count-box">
                        <view-title :pic="title3Img" />
                        <channel-distribution />
                    </div>
                    <div class="count-box" style="margin-top: 14px;">
                        <view-title :pic="title4Img" />
                        <warning-distribution />
                    </div>
                    <div class="count-box" style="margin-top: 14px;">
                        <view-title :pic="title5Img" />
                        <area-box />
                    </div>
                </el-aside>
            </el-container>
        </el-container>
    </el-scrollbar>
</template>

<script lang="ts" setup>
import viewTitle from "./components/-title.vue";
import myHeader from "./components/-header.vue";
import warningSum from "./components/warningSum.vue";
import scanSum from "./components/scanSum.vue";
import channelDistribution from "./components/channelDistribution.vue";
import warningDistribution from "./components/warningDistribution.vue";
import areaBox from "./components/areaBox.vue";
import mainBox from "./components/mainBox.vue";
import { onMounted, onUnmounted, ref } from "vue";
import title1Img from "./static/img/title1.png";
import title2Img from "./static/img/title2.png";
import title3Img from "./static/img/title3.png";
import title4Img from "./static/img/title4.png";
import title5Img from "./static/img/title5.png";

const isShow = ref(false);
const eventInfo = ref({})
const trafficRef = ref(null)

onMounted(() => {
    // 保持实例引用，避免被垃圾回收导致 SSE 断开
    // eventSourceClient.value = new AsyncEventSource(setData);
});

onUnmounted(() => {
});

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

.ltPic {
    height: 1080px;
    width: 30px;
    position: absolute;
    left: 0px;
}

.rtPic {
    height: 1080px;
    width: 30px;
    position: absolute;
    right: 0px;
}

.bottomPic {
    height: 50px;
    width: 100%;
    position: absolute;
    bottom: 0px;
}

.head-row {
    width: 100%;
    height: 150px;
    padding: 0;
}

.content {
    width: 100%;
    position: relative;

    .lt,
    .rt {
        z-index: 5;
        width: 480px;
        margin-top: -64px;
        position: absolute;
    }

    .lt {
        left: 30px;
        z-index: 9;
    }

    .rt {
        right: 30px;
    }

    .rt::-webkit-scrollbar {
        display: none;
    }

    .lt::-webkit-scrollbar {
        display: none;
    }

    .body {
        z-index: 100;
        left: 520px;
        right: 520px;
        top: 0;
        bottom: 0;
        position: absolute;
        /* 确保内容可见 */
        background: transparent;
        overflow: visible;

        :deep(.el-main) {
            padding: 0;
            background: transparent;
            overflow: visible;
            height: 100%;
        }
    }
}
</style>
