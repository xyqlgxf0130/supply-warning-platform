<template>
  <el-scrollbar height="100vh">
    <el-container class="page-body">
      <el-header class="head-row">
        <myHeader />
      </el-header>
      <el-container class="content">
        <el-aside class="lt">
          <div class="count-box" style="height: 233px">
            <view-title title="警情统计" />
            <connector-pie />
          </div>
          <div class="count-box" style="margin-top: 60px; height: 70%">
            <view-title title="警情信息统计" />
            <danger-sum ref="dangerSumRef" />
          </div>
        </el-aside>
        <el-main>
          <main-map
            ref="mainMapRef"
            @zuocang="jump(menuData.virtual)"
            @shibie="jump(menuData.virtual)"
          />
        </el-main>
        <el-aside class="rt">
          <div class="count-box" style="height: 375px">
            <device-manage />
          </div>
          <div class="count-box" style="margin-top: 20px; height: 60%">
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

const tableData = ref([] as any);
const menuData = ref({} as any);

const getMenu = () => {
  statisticsApi.menuList({}).then((res) => {
    menuData.value = res;
  });
};

function jump(path: string) {
  iframeBlank(path);
}

const getAsyncData = () => {
  statisticsApi.getWarningList({}, { page: 1, pageSize: 20 }).then((res) => {
    tableData.value = res.rows;
  });
};

onMounted(() => {
  getMenu();
  getAsyncData();
});
</script>

<style lang="less" scoped>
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
