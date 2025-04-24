<template>
  <div class="user-row">
    <div class="linePic" @click="line()">航线管理</div>
    <div class="top">
      <div class="top-item" v-for="item in tableData" :key="item.projectUuid">
        <!-- <div class="tl">
          <img src="../static/img/succ.png" alt="" srcset="" class="icon" />
          <img src="../static/img/lineBox.png" alt="" srcset="" class="box" />
        </div> -->
        <div class="tr">
          <div class="line">
            <div class="title">航线内容</div>
            <div class="memo1">{{ item.fileName }}</div>
          </div>
          <div class="line">
            <div class="title">动作类型</div>
            <div class="memo2">{{ item.actionTypeFmt }}</div>
          </div>
          <div class="line">
            <div class="title">更新时间</div>
            <div class="memo2">{{ item.modiTime }}</div>
          </div>
          <!-- <div class="line">
            <div class="title">数据</div>
            <div class="memo">12km</div>
          </div> -->
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from "vue";
import statisticsApi from "../../api/statistics";

const emit = defineEmits(["line"]);

function line() {
  emit("line");
}

const tableData = ref([] as any);
const getAsyncData = () => {
  statisticsApi.getAirlineList({}, { page: 1, pageSize: 20 }).then((res) => {
    tableData.value = res.rows;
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
  height: 445px;
  width: 100%;

  .linePic {
    background-image: url("../static/img/line.png");
    background-size: 100% 100%;
    position: absolute;
    right: 0;
    bottom: 90px;
    height: 255px;
    width: 50px;
    color: #53b5e5;
    writing-mode: vertical-rl; /* 文字从上到下排列，从右向左阅读（传统中文竖排方式） */
    letter-spacing: 6px;
    text-align: center; /* 水平居中（根据实际需求调整） */
    line-height: 3.8; /* 调整行间距 */
    font-size: 16px;
    cursor: pointer;
  }

  .top {
    padding: 22px 30px 0 30px;
    height: 410px;
    overflow-y: auto;

    .top-item {
      height: 114px;
      display: flex;
      align-items: center;
      background-image: url("../static/img/dangerBg.png");
      background-size: 100% 100%;
      margin-bottom: 20px;

      .tl {
        margin-left: 30px;
        position: relative;
        top: 10px;

        .icon {
          position: absolute;
          top: -8px;
          left: 32px;
          width: 45px;
          height: 45px;
        }

        .box {
          width: 112px;
          height: 84px;
        }
      }

      .tr {
        margin-left: 37px;

        .line {
          display: flex;
          margin-top: 10px;

          .title {
            width: 56px;
            font-family: MicrosoftYaHei;
            font-size: 14px;
            color: #6c91b5;
          }

          .memo1 {
            margin-left: 28px;
            width: 270px;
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
          .memo2 {
            margin-left: 28px;
            width: 270px;
            font-family: MicrosoftYaHei, MicrosoftYaHei;
            font-weight: bold;
            font-size: 16px;
            color: #ffffff;
            overflow: hidden;
          }
        }
      }
    }
  }

  .top :last-child {
    margin-bottom: 0;
  }

  .top::-webkit-scrollbar {
    display: none;
  }
}

.user-row::-webkit-scrollbar {
  display: none;
}
</style>
