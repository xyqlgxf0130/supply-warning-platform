<template>
  <div class="footer-box">
    <div class="icon-box">
      <div class="icon-item" @click="live()">
        <div class="top">
          <img src="../static/img/shipin.png" alt="" srcset="" class="pic" />
        </div>
        <div class="text">直播</div>
      </div>
      <div class="icon-item" @click="plan()">
        <div class="top">
          <img src="../static/img/plan.png" alt="" srcset="" class="pic" />
        </div>
        <div class="text">计划</div>
      </div>
      <div class="icon-item">
        <div class="top">
          <img src="../static/img/work.png" alt="" srcset="" class="pic" />
        </div>
        <div class="text">工单</div>
      </div>
      <div class="icon-item" @click="sikong()">
        <div class="top">
          <img src="../static/img/daohang.png" alt="" srcset="" class="pic" />
        </div>
        <div class="text">司空</div>
      </div>
      <div class="icon-item" @click="shibie()">
        <div class="top">
          <img src="../static/img/AI.png" alt="" srcset="" class="pic" />
        </div>
        <div class="text">识别</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits(["live", "plan", "sikong", "shibie"]);

function live() {
  emit("live");
}

function plan() {
  emit("plan");
}

function sikong() {
  emit("sikong");
}

function shibie() {
  emit("shibie");
}
</script>
<style lang="less" scoped>
.footer-box {
  position: relative;
  width: 100%;
  height: 100%;
  background-image: url(../static/img/footer.png);
  background-size: cover;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  padding: 0;

  .icon-box {
    width: 650px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: absolute;
    left: 50%;
    padding-top: 6px;
    transform: translateX(-50%);

    .icon-item {
      display: flex;
      flex-direction: column;
      align-items: center;

      .top {
        width: 72px;
        height: 67px;
        background-image: url(../static/img/iconBox.png);
        background-size: 100% 100%;
        background-repeat: no-repeat;
        display: flex;
        align-items: center;
        justify-content: center;

        .pic {
          width: 40px;
          height: 40px;
        }
      }

      .text {
        margin-top: 6px;
        color: #fff;
        font-weight: bold;
        font-size: 20px;
      }
    }
  }
}
</style>
