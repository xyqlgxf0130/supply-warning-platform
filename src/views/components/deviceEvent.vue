<template>
  <div class="contain">
    <div class="proBox">
      <div class="proItem" v-for="(item, index) in 6" :key="index">
        <img src="../static/img/progress.png" alt="" srcset="" class="pic" />
        <div class="proBody">
          <div class="time">2025.02.10 12:21:39</div>
          <div class="body">XXX摄像头上线</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>


<style scoped lang="less">
.contain {
  padding: 30px 30px 20px 30px;
  height: 200px;
  background: rgba(23, 39, 66, 0.5);
  border: 1px solid;
  border-image: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0),
      rgba(73, 123, 207, 1)
    )
    1 1;

  .proBox {
    height: 100%;
    overflow: auto;
  }

  .proBox::-webkit-scrollbar {
    display: none;
  }
  .proItem {
    height: 85px;
    display: flex;

    .pic {
      width: 14px;
      height: 83px;
    }

    .proBody {
      width: 100%;
      margin-left: 15px;

      .time {
        font-family: MicrosoftYaHei;
        font-size: 14px;
        color: #ffffff;
      }

      .body {
        margin-top: 12px;
        height: 40px;
        background: #0b1a30;
        border-radius: 6px;
        border: 1px solid #0d58ec;
        font-family: MicrosoftYaHei;
        font-size: 12px;
        color: #06b32b;
        line-height: 40px;
        padding-left: 15px;
      }
    }
  }
}
</style>