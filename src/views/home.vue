<template>
  <el-scrollbar height="100vh">
    <el-container class="page-body">
      <el-header class="head-row">
        <myHeader />
      </el-header>
      <el-container class="content">
        <el-aside class="lt">
          <div class="count-box">
            <view-title title="警情统计" />
            <connector-pie />
          </div>
          <div class="count-box" style="margin-top: 20px">
            <view-title title="警情信息" />
            <danger-sum ref="dangerSumRef" />
          </div>
        </el-aside>
        <el-main>
          <main-map ref="mainMapRef" @zuocang="openDevice" />
        </el-main>
        <el-aside class="rt">
          <div class="count-box">
            <device-manage />
          </div>
          <div class="count-box" style="margin-top: 20px">
            <view-title title="航线管理" />
            <line-manage ref="lineManageRef" @line="jump(menuData.airline)" />
          </div>
        </el-aside>
      </el-container>
      <el-footer class="foot-row">
        <myFooter
          @live="jump(menuData.live)"
          @plan="jump(menuData.plan)"
          @sikong="jump(menuData.sikong)"
          @shibie="jump(menuData.identify)"
        />
      </el-footer>

      <div class="loginContain" v-if="isShow">
        <div class="userTitle">设备列表</div>
        <div class="tableBox">
          <el-table
            :data="tableData"
            border
            style="width: 100%"
            ref="singleTableRef"
            highlight-current-row
            @current-change="handleCurrentChange"
          >
            <el-table-column prop="projectName" label="项目名称" />
            <el-table-column prop="deviceName" label="设备名称" />
            <el-table-column prop="deviceDomainFmt" label="设备类型" />
            <el-table-column prop="statusFmt" label="状态" />
          </el-table>
        </div>
        <div class="btns">
          <el-button class="cancel-btn" @click="cancel"> 取消 </el-button>
          <el-button class="sub-btn"> 确定 </el-button>
        </div>
      </div>
    </el-container>
  </el-scrollbar>
</template>

<script lang="ts" setup>
import viewTitle from "./components/-title.vue";
import myHeader from "./components/-header.vue";
import myFooter from "./components/-footer.vue";
import connectorPie from "./components/connector-pie.vue";
import dangerSum from "./components/dangerSum.vue";
import lineManage from "./components/lineManage.vue";
import deviceManage from "./components/deviceManage.vue";
import mainMap from "./components/mainMap.vue";
import { ref, onMounted } from "vue";
import statisticsApi from "../api/statistics";
import { iframeBlank } from "@/utils/index";
import { ElTable } from "element-plus";

const menuData = ref({} as any);
const isShow = ref(false);
const tableData = ref([]);
const currentRow = ref({});
const singleTableRef = ref<InstanceType<typeof ElTable>>();

const handleCurrentChange = (val: any) => {
  currentRow.value = val;
};

function cancel() {
  isShow.value = false;
  currentRow.value = {};
}

const getMenu = () => {
  statisticsApi.menuList({}).then((res) => {
    menuData.value = res;
  });
};

function getDevice() {
  statisticsApi.getDeviceList({}, { page: 1, pageSize: 20 }).then((res) => {
    tableData.value = res.rows;
  });
}

function jump(path: string) {
  iframeBlank(path);
}

function openDevice() {
  isShow.value = true;
}

onMounted(() => {
  getMenu();
  getDevice();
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
  background-image: url("./static/img/loginBox.png");
  background-size: 100% 100%;
  width: 800px;
  height: 600px;
  padding-bottom: 60px;
  position: absolute;
  left: 50%;
  top: 200px;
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

.page-body {
  background-image: url("./static/img/bg.png");
  background-size: 100% 100%;
  position: relative;
  // height: 100vh;
  height: 1080px;
}

.head-row {
  width: 100%;
  height: 80px;
  padding: 0;
}

.foot-row {
  width: 100%;
  height: 130px;
  position: absolute;
  bottom: 0;
}

.content {
  width: 100%;
  .lt,
  .rt {
    width: 460px;
    // width: 24vw;
    margin-top: 20px;
  }
  .lt {
    margin-left: 50px;
  }
  .rt {
    margin-right: 50px;
  }

  .rt::-webkit-scrollbar {
    display: none;
  }

  .lt::-webkit-scrollbar {
    display: none;
  }
}

.count-box {
}
</style>
