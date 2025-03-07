<template>
  <div class="device-row">
    <div class="top">
      <div class="top-item">
        <img src="../static/img/deviceSucc.png" alt="" srcset="" class="tl" />
        <div class="tr">
          <div>设备在线数</div>
          <div>{{ deviceSum.onlineCnt }}</div>
        </div>
      </div>
      <div class="top-item">
        <img src="../static/img/deviceFail.png" alt="" srcset="" class="tl" />
        <div class="tr">
          <div>设备离线数</div>
          <div>{{ deviceSum.offlineCnt }}</div>
        </div>
      </div>
    </div>
    <div class="bottom">
      <div class="bt">设备动态</div>
      <div className="planet">
        <div className="ball">
          <div class="num">{{ deviceSum.totalFlightDistance }}</div>
          <div class="text">飞行总航程</div>
        </div>
        <div className="ball">
          <div class="num">{{ deviceSum.totalFlightSorties }}</div>
          <div class="text">飞行总架次</div>
        </div>
        <div className="ball">
          <div class="num">{{ deviceSum.totalFlightStorage }}</div>
          <div class="text">飞行器总存储容量</div>
        </div>
        <div className="ball">
          <div class="num">{{ deviceSum.totalFlightTime }}</div>
          <div class="text">飞行总时长</div>
        </div>
        <div className="ball">
          <div class="num">{{ deviceSum.totalUsedStorage }}</div>
          <div class="text">飞行器已使用容量</div>
        </div>
        <div className="ball">
          <div class="num">{{ deviceSum.totalProject }}</div>
          <div class="text">飞行项目数</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref, onMounted } from "vue";
import statisticsApi from "../../api/statistics";
const deviceSum = ref({} as any);

const getAsyncData = () => {
  statisticsApi.sumUavDeviceStatusFlights({}).then((res) => {
    deviceSum.value = res;
  });
};
onMounted(() => {
  getAsyncData();
});
</script>

<style lang="less" scoped>
.device-row {
  width: 100%;
  height: 400px;

  .top {
    display: flex;
    padding: 36px 34px 7px 34px;
    justify-content: space-between;

    .top-item {
      display: flex;
      align-items: center;
    }

    .tl {
      width: 50px;
      height: 50px;
      margin-right: 15px;
    }

    .tr :first-child {
      font-family: MicrosoftYaHei;
      font-size: 16px;
      color: #f9f9f9;
    }

    .tr :last-child {
      margin-top: 8px;
      font-family: MicrosoftYaHei, MicrosoftYaHei;
      font-weight: bold;
      font-size: 20px;
      color: #00b5d7;
    }
  }

  .bottom {
    padding: 17px 8px 0 8px;
    width: 400px;
    height: 258px;
    background-image: url("../static/img/deviceCenter.png");
    background-size: 100% 100%;
    position: relative;
    left: 50%;
    top: 6%;
    transform: translateX(-50%);

    .bt {
      position: absolute;
      left: 166px;
      font-family: MicrosoftYaHei, MicrosoftYaHei;
      font-weight: bold;
      font-size: 20px;
      background: linear-gradient(to bottom, #eeeeee 0%, #a6e1fe 100%);
      -webkit-background-clip: text; /* 仅对文本应用背景 */
      -webkit-text-fill-color: transparent; /* 使文本颜色透明 */
    }

    .planet {
      transform: scaleY(0.5) rotateZ(45deg);
      position: absolute;
      top: -60px;
      right: 78px;
      transform-style: preserve-3d;
      width: 260px;
      height: 260px;
      background-image: url("../static/img/ellipse.png");
      background-size: 100% 100%;
    }
    .ball {
      width: 35px;
      height: 35px;
      background-image: url("../static/img/deviceMemo.png");
      background-size: 100% 100%;
      text-align: center;
      line-height: 35px;
      color: #f9f9f9;
      font-family: MicrosoftYaHei;
      position: absolute;
    }

    /* 为每个球体设置不同的旋转角度和位置 */
    .ball:nth-child(1) {
      top: 2px;
      right: 166px;
      transform: rotateZ(-45deg) scaleY(2);

      .num {
        font-weight: bold;
        font-size: 16px;
      }

      .text {
        position: absolute;
        left: -34px;
        top: 30px;
        font-size: 10px;
        width: 105px;
      }
    }
    .ball:nth-child(2) {
      top: 80px;
      left: -10px;
      transform: rotateZ(-45deg) scaleY(2);
      .num {
        font-weight: bold;
        font-size: 16px;
      }

      .text {
        position: absolute;
        left: -34px;
        top: 30px;
        font-size: 10px;
        width: 105px;
      }
    }
    .ball:nth-child(3) {
      top: 204px;
      left: 26px;
      transform: rotateZ(-45deg) scaleY(2);
      .num {
        font-weight: bold;
        font-size: 16px;
      }

      .text {
        position: absolute;
        left: -34px;
        top: 30px;
        font-size: 10px;
        width: 105px;
      }
    }
    .ball:nth-child(4) {
      top: 10px;
      left: 190px;
      transform: rotateZ(-45deg) scaleY(2);
      .num {
        font-weight: bold;
        font-size: 16px;
      }

      .text {
        position: absolute;
        left: -34px;
        top: 30px;
        font-size: 10px;
        width: 105px;
      }
    }
    .ball:nth-child(5) {
      top: 230px;
      left: 156px;
      transform: rotateZ(-45deg) scaleY(2);
      .num {
        font-weight: bold;
        font-size: 16px;
      }

      .text {
        position: absolute;
        left: -34px;
        top: 30px;
        font-size: 10px;
        width: 105px;
      }
    }
    .ball:nth-child(6) {
      top: 156px;
      right: 0px;
      transform: rotateZ(-45deg) scaleY(2);
      .num {
        font-weight: bold;
        font-size: 16px;
      }

      .text {
        position: absolute;
        left: -34px;
        top: 30px;
        font-size: 10px;
        width: 105px;
      }
    }

    // 公转动画
    @keyframes planet-rotate {
      0% {
        transform: scaleY(0.5) rotate(0);
      }
      100% {
        transform: scaleY(0.5) rotate(360deg);
      }
    }
    // 自转动画
    @keyframes self-rotate {
      0% {
        transform: rotate(0) scaleY(2);
      }
      100% {
        transform: rotate(-360deg) scaleY(2);
      }
    }
    .planet {
      animation: planet-rotate 20s linear infinite;
    }
    .ball {
      animation: self-rotate 20s linear infinite;
    }
  }
}
</style>
