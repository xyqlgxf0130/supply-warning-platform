<template>
  <div class="header-box">
    <div class="right">
      <div class="right-tip">
        系统运行状态：<span style="color: #00CB5B;">良好</span>
      </div>
      <div class="right-time">
        <div>{{ currentDate }}</div>
        <div>{{ currentTime }}</div>
        <div>{{ currentWeek }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";

const currentDate = ref("");
const currentTime = ref("");
const currentWeek = ref("");
let intervalId: any = null;

onMounted(() => {
  // 获取当前日期和时间
  const updateDateTime = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = (now.getMonth() + 1).toString().padStart(2, "0");
    const day = now.getDate().toString().padStart(2, "0");
    const hours = now.getHours().toString().padStart(2, "0");
    const minutes = now.getMinutes().toString().padStart(2, "0");
    const seconds = now.getSeconds().toString().padStart(2, "0");
    const dayOfWeek = now.getDay();
    const weekdays = [
      "星期日",
      "星期一",
      "星期二",
      "星期三",
      "星期四",
      "星期五",
      "星期六",
    ];
    currentDate.value = `${year}-${month}-${day}`;
    currentTime.value = `${hours}:${minutes}:${seconds}`;
    currentWeek.value = weekdays[dayOfWeek];
  };

  updateDateTime();

  // 每秒更新一次当前日期和时间
  intervalId = setInterval(() => {
    updateDateTime();
  }, 1000);

  // 页面失活后定时器会变慢，时间会不准确，所以切换回来后重启定时
  window.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      clearInterval(intervalId);
      updateDateTime();
    }
  });
});

// 在组件卸载时清除计时器
onUnmounted(() => {
  clearInterval(intervalId);
});
</script>

<style lang="less" scoped>
.header-box {
  position: relative;
  text-align: center;
  width: 100%;
  height: 100%;
  background-image: url(../static/img/header-top.png);
  background-size: cover;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  padding: 0;

  .right {
    position: absolute;
    right: 35px;
    top: 27px;
    display: flex;
    align-items: center;
    font-family: Source Han Sans CN;
    font-weight: 500;
    font-size: 16px;
    color: #FFFFFF;

    .right-tip {
      margin-right: 40px;
    }

    .right-time {
      display: flex;
      align-items: center;
    }
  }
}
</style>
