<template>
  <div>
    <!-- 当list只有1个数据时，显示contain1 -->
    <div class="contain1" v-if="list.length === 1">
      <div class="title1">
        <img src="../static/img/titleBg.png" alt="" class="img-line1" />
        <span>{{ list[0]?.cameraName }} {{ list[0]?.startTime }}</span>
      </div>
      <div class="body1">
        <div class="btop1"></div>
        <div class="bBottom1">
          <div class="bBottom1-left"></div>
          <div class="bBottom1-right"></div>
        </div>
      </div>
      <div class="buttons1">
        <div class="left1"></div>
        <div class="right1">
          <div class="btn1" @click="submit(list[0]?.alarmId, '2')">误报</div>
          <div class="btn1" @click="submit(list[0]?.alarmId, '1')">确认</div>
          <img src="../static/img/more.png" alt="" srcset="" class="pic1" />
        </div>
      </div>
    </div>
    <!-- 当list有2个及以上数据时，显示contain2，只取前两个 -->
    <div class="contain2" v-for="(item, index) in displayList" :key="index" v-else-if="list.length >= 2">
      <div class="title2">
        <img src="../static/img/titleBg.png" alt="" class="img-line2" />
        <span>{{ item?.cameraName }} {{ item?.startTime }}</span>
      </div>
      <div class="body2">
        <div class="bLeft2">
          <div class="leftVideo"></div>
          <div class="buttons2">
            <div class="left2"></div>
            <div class="right2">
              <div class="btn2" @click="submit(item?.alarmId, '2')">误报</div>
              <div class="btn2" @click="submit(item?.alarmId, '1')">确认</div>
              <img src="../static/img/more.png" alt="" srcset="" class="pic2" />
            </div>
          </div>
        </div>
        <div class="bRight2">
          <div class="bRight2-top"></div>
          <div class="bRight2-bottom"></div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { defineProps, onMounted, ref, computed } from "vue";
import statisticsApi from "@/api/statistics";
import { ElLoading, ElMessage, ElMessageBox } from 'element-plus'

const props = defineProps({
  // title: {
  //   type: String,
  //   default: "标题",
  // },
});
const list = ref([])
console.log('123');


// 处理状态
function submit(val, status) {
  statisticsApi.confirmStatus({ alarmId: val, confirmMethod: status }).then(res => {
    ElMessage.success("处理成功")
    getInfo()
  })
}

// 计算属性：当list有2个及以上数据时，只取前两个
const displayList = computed(() => {
  if (list.value.length >= 2) {
    return list.value.slice(0, 2);
  }
  return [];
});

function getInfo() {
  statisticsApi.alarmList({}).then(res => {
    list.value = res.map(item => {
      if (item.imgAddress) {
        try {
          const data = JSON.parse(item.imgAddress);
          return { ...item, pic: Array.isArray(data) ? data[0] : data };
        } catch (e) {
          return { ...item, pic: null };
        }
      }
      return { ...item, pic: null };
    });
  })
}

onMounted(() => {
  getInfo()
})

</script>
<style lang="less" scoped>
.contain1 {
  .title1 {
    width: 100%;
    height: 40px;
    flex-basis: 0.427083rem;
    position: relative;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: start;
    -ms-flex-pack: start;
    justify-content: flex-start;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .title1 .img-line1 {
    position: absolute;
    bottom: -8px;
    width: 100%;
  }

  .title1 span {
    position: absolute;
    left: 30px;
    top: 15px;
    font-family: MicrosoftYaHei;
    font-size: 18px;
    font-style: normal;
    background: linear-gradient(to bottom, #eeeeee 0%, #a6e1fe 100%);
    -webkit-background-clip: text;
    /* 仅对文本应用背景 */
    -webkit-text-fill-color: transparent;
    /* 使文本颜色透明 */
  }

  .body1 {
    height: 760px;
    background: rgba(23, 39, 66, 0.5);
    border: 1px solid;
    border-image: linear-gradient(180deg,
        rgba(255, 255, 255, 0),
        rgba(73, 123, 207, 1)) 1 1;

    .btop1 {
      height: 55%;
      border-bottom: 1px solid #497acf;
    }

    .bBottom1 {
      height: 45%;
      display: flex;
      align-items: center;

      .bBottom1-left,
      .bBottom1-right {
        width: 50%;
        height: 100%;
      }

      .bBottom1-left {
        border-right: 1px solid #497acf;
      }
    }
  }

  .buttons1 {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 20px;

    .left1 {
      margin-left: 10px;
      width: 100px;
      height: 40px;
      border-radius: 4px;
      font-family: MicrosoftYaHei;
      font-size: 14px;
      color: #ffffff;
      line-height: 40px;
      text-align: center;
      cursor: pointer;
    }

    .right1 {
      display: flex;
      align-items: center;
      justify-content: space-between;

      .btn1 {
        margin-right: 18px;
        width: 80px;
        height: 40px;
        background: #0d58ec;
        border-radius: 4px;
        font-family: MicrosoftYaHei;
        font-size: 14px;
        color: #ffffff;
        line-height: 40px;
        text-align: center;
        cursor: pointer;
      }

      .pic1 {
        width: 26px;
        height: 26px;
        margin-right: 10px;
        cursor: pointer;
      }
    }
  }
}

// 两个事件
.contain2 {
  .title2 {
    width: 100%;
    height: 40px;
    flex-basis: 0.427083rem;
    position: relative;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: start;
    -ms-flex-pack: start;
    justify-content: flex-start;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
  }

  .title2 .img-line2 {
    position: absolute;
    bottom: -8px;
    width: 100%;
  }

  .title2 span {
    position: absolute;
    left: 30px;
    top: 15px;
    font-family: MicrosoftYaHei;
    font-size: 18px;
    font-style: normal;
    background: linear-gradient(to bottom, #eeeeee 0%, #a6e1fe 100%);
    -webkit-background-clip: text;
    /* 仅对文本应用背景 */
    -webkit-text-fill-color: transparent;
    /* 使文本颜色透明 */
  }

  .body2 {
    height: 389px;
    background: rgba(23, 39, 66, 0.5);
    border: 1px solid;
    border-image: linear-gradient(180deg,
        rgba(255, 255, 255, 0),
        rgba(73, 123, 207, 1)) 1 1;
    display: flex;

    .bLeft2 {
      width: 50%;
      height: 100%;
      border-right: 1px solid #497acf;

      .leftVideo {
        height: calc(100% - 80px);
      }

      .buttons2 {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin: 20px 0;

        .left2 {
          margin-left: 10px;
          width: 100px;
          height: 40px;
          border-radius: 4px;
          font-family: MicrosoftYaHei;
          font-size: 14px;
          color: #ffffff;
          line-height: 40px;
          text-align: center;
          cursor: pointer;
        }

        .right2 {
          display: flex;
          align-items: center;
          justify-content: space-between;

          .btn2 {
            margin-right: 18px;
            width: 80px;
            height: 40px;
            background: #0d58ec;
            border-radius: 4px;
            font-family: MicrosoftYaHei;
            font-size: 14px;
            color: #ffffff;
            line-height: 40px;
            text-align: center;
            cursor: pointer;
          }

          .pic2 {
            width: 26px;
            height: 26px;
            margin-right: 10px;
            cursor: pointer;
          }
        }
      }
    }

    .bRight2 {
      width: 50%;

      .bRight2-top,
      .bRight2-bottom {
        width: 100%;
        height: 50%;
      }

      .bRight2-top {
        border-bottom: 1px solid #497acf;
      }
    }
  }
}
</style>
