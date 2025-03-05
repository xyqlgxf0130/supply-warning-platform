<template>
  <div class="user-row">
    <div class="top">
      <div class="top-item" v-for="item in 8" :key="item">
        <img src="../static/img/dangerIcon.png" alt="" srcset="" class="tl" />
        <div class="tr">
          <div class="line">
            <div class="title">事件类型</div>
            <div class="memo">交通事故</div>
          </div>
          <div class="line" style="margin-top: 10px">
            <div class="title">巡检状态</div>
            <div class="memo">xxxx路发生连续车祸，案件还在处理案件还在处理</div>
          </div>
        </div>
      </div>
    </div>
    <div class="bottom">
      <div class="bttom-item">
        <div class="btitle">待处理工单</div>
        <div class="nums">
          <div>{{ jobOrder.todoJobCnt }}</div>
          <!-- <div class="nr">
            <img src="../static/img/down.png" alt="" srcset="" /> 12%
          </div> -->
        </div>
      </div>
      <div class="bttom-item">
        <div class="btitle">已处理工单</div>
        <div class="nums">
          <div>{{ jobOrder.doneJobCnt }}</div>
          <!-- <div class="nr">
            <img src="../static/img/up.png" alt="" srcset="" /> 12%
          </div> -->
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, reactive } from "vue";
import statisticsApi from "../../api/statistics";

const jobOrder = ref({} as any);

const getAsyncData = () => {
  statisticsApi.jobOrderInfo({}).then((res) => {
    jobOrder.value = res;
  });
};
onMounted(() => {
  getAsyncData();
});
</script>

<style lang="less" scoped>
.user-row {
  position: relative;
  background: rgba(23, 39, 66, 0.5);
  border: 1px solid;
  border-image: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0),
      rgba(73, 123, 207, 1)
    )
    1 1;

  overflow-y: auto;
  // height: calc(100vh - 500px);
  height: 570px;
  // height: 100%;
  overflow-x: hidden;

  .top {
    padding: 0 32px;
    height: 450px;
    // height: calc(100vh - 610px);
    overflow-y: auto;

    .top-item {
      // width: 100%;
      height: 114px;
      display: flex;
      align-items: center;
      background-image: url("../static/img/dangerBg.png");
      background-size: 100% 100%;
      margin-top: 20px;

      .tl {
        width: 80px;
        height: 72px;
        margin-left: 20px;
      }

      .tr {
        margin-left: 18px;

        .line {
          display: flex;

          .title {
            width: 56px;
            font-family: MicrosoftYaHei;
            font-size: 14px;
            color: #6c91b5;
          }

          .memo {
            margin-left: 28px;
            width: 220px;
            font-family: MicrosoftYaHei, MicrosoftYaHei;
            font-weight: bold;
            font-size: 16px;
            color: #ffffff;
            overflow: hidden;
            display: -webkit-box; /* 启用弹性盒子布局 ‌:ml-citation{ref="4,5" data="citationList"} */
            -webkit-box-orient: vertical; /* 设置子元素垂直排列 ‌:ml-citation{ref="4,7" data="citationList"} */
            -webkit-line-clamp: 2; /* 限制显示行数为两行 ‌:ml-citation{ref="4,5" data="citationList"} */
            overflow: hidden; /* 隐藏溢出内容 ‌:ml-citation{ref="2,4" data="citationList"} */
            text-overflow: ellipsis;
          }
        }
      }
    }
  }

  .top::-webkit-scrollbar {
    display: none;
  }

  .bottom {
    width: 100%;
    padding: 0 15px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: absolute;
    bottom: 20px;

    .bttom-item {
      padding: 14px 10px;
      // width: 168px;
      width: 48%;
      background-image: url("../static/img/workBg.png");
      background-size: 100% 100%;

      .btitle {
        font-family: MicrosoftYaHei;
        font-size: 16px;
        color: #6c91b5;
      }

      .nums {
        margin-top: 6px;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      .nr {
        display: flex;
        align-items: center;
      }

      .nums img {
        width: 20px;
        height: 20px;
      }

      .nums :first-child {
        font-family: MicrosoftYaHei, MicrosoftYaHei;
        font-weight: bold;
        font-size: 24px;
        color: #ffffff;
      }

      .nums :last-child {
        font-family: MicrosoftYaHei;
        font-size: 16px;
        color: #ffffff;
      }
    }
  }
}
</style>
