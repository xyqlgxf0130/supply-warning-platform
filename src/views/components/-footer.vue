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
      <div class="icon-item" @click="order()">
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

    <div class="loginContain" v-if="isShow">
      <div class="userTitle">工单列表</div>
      <div class="tableBox">
        <el-table
          :data="tableData"
          border
          style="width: 100%"
          ref="singleTableRef"
          highlight-current-row
        >
          <el-table-column prop="jobNo" label="工单编号" width="200px" />
          <el-table-column prop="jobTypeFmt" label="工单类型" />
          <el-table-column prop="jobStatusFmt" label="工单状态" />
          <el-table-column prop="priorityFmt" label="优先级" />
          <el-table-column prop="jobDesc" label="情况说明" />
        </el-table>
      </div>
      <div class="btns">
        <el-button class="cancel-btn" @click="cancel"> 取消 </el-button>
        <el-button class="sub-btn"> 确定 </el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import statisticsApi from "../../api/statistics";

const emit = defineEmits(["live", "plan", "sikong", "shibie"]);
const isShow = ref(false);
const tableData = ref([]);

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

function order() {
  isShow.value = true;
}

function cancel() {
  isShow.value = false;
}

function getOrder() {
  statisticsApi.getOrderList({}, { page: 1, pageSize: 20 }).then((res) => {
    tableData.value = res.rows;
  });
}

onMounted(() => {
  getOrder();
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
.loginContain {
  background-image: url("../static/img/loginBox.png");
  background-size: 100% 100%;
  width: 800px;
  height: 600px;
  padding-bottom: 60px;
  position: absolute;
  left: 50%;
  bottom: 280px;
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
