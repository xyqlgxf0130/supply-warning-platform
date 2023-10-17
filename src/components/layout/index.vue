<!--  -->
<script lang="ts" setup>
import { usePermissionStore } from "@/store/permission";
import { sysName } from "@/router";
import { ref,onMounted } from "vue";
import asideVue from "./aside.vue";
import rightTools from "./rightTools.vue";
import breadcrumb from "@/components-ele/breadcrumb.vue";
import screenfull from "screenfull";

const store = usePermissionStore();
const siderWidth = ref("209px");
const collapsed = ref(false);
function collapseSider() {
  collapsed.value = !collapsed.value;
  siderWidth.value = collapsed.value ? "auto" : "209px";
}
// if (store.asyncRouters.length === 0) {
//     store.GenerateRoutes()
// }
const setModuleId = (index: string) => {
  store.setModuleIndex(index);
};

const isShowScreen = ref(true);
function screenAll() {
  screenfull.toggle();
}

onMounted(() => {
  screenFull();
});

function screenFull() {
  //监听f11事件
  window.addEventListener('keydown', KeyDown, true);
  //这些监听,可以监听到esc按键按下导致的全屏变化,但是监听不到F11的打开全屏的变化,isScreenFull
  document.addEventListener('fullscreenchange', () => {
    isShowScreen.value = !isShowScreen.value;
  });
}
function KeyDown(event: any) {
  if (event.keyCode === 122) {
    event.returnValue = false;
    screenAll(); //触发全屏的方法
  }
}
</script>

<template>
  <div>
    <div class="header-div" v-show="isShowScreen">
      <div class="sysTitle">
        <span style="margin: 0 10px 0 20px">
          {{ sysName }}
        </span>
        <svg-icon name="arrowRight"></svg-icon>
        <!-- <cu-divider direction="vertical" /> -->
      </div>
      <!-- 顶部菜单 -->
      <div class="menu-div">
        <el-menu
          mode="horizontal"
          :default-active="store.MouduleIndex"
          :ellipsis="false"
          @select="setModuleId"
          active-text-color="#ffd04b"
          background-color="#545c64"
          text-color="#fff"
        >
          <el-menu-item
            :index="item.moduleId"
            v-for="item in store.myModules"
            :key="item.moduleId"
            >{{ item.moduleName }}
          </el-menu-item>
        </el-menu>
      </div>

      <!-- 全屏 -->
      <el-button round icon="FullScreen" @click="screenAll">全屏</el-button>
      <!-- 右侧快捷下拉菜单 -->
      <right-tools style="margin: 0 20px" />
      <!-- <user-tools style="margin:0 20px" /> -->
    </div>
    <el-container>
      <!-- 侧边菜单 -->
      <el-aside :width="siderWidth" v-show="isShowScreen">
        <aside-vue :collapsed="collapsed" />
      </el-aside>
      <el-main :style="{ background: '#fff', margin: '0 0px' }">
        <div class="bread-div" @click="collapseSider" v-show="isShowScreen">
          <!-- <span style="color:blue;margin: 0 8px;">
                <svg-icon v-if="collapsed" name="logout" ></svg-icon>
                <svg-icon v-else name="login" ></svg-icon>
            </span> -->
          <breadcrumb style="flex: 1"></breadcrumb>
        </div>
        <router-view></router-view>
      </el-main>
    </el-container>
  </div>
</template>

<style>
:root {
  --siderWidth: 208px;
  --headerHeight: 57px;
}

.sysLog {
  width: var(--siderWidth);
  position: absolute;
  /* background: rgba(255, 255, 255, 0.603); */
  left: 0px;
  text-align: center;
  /* height: var(--headerHeight); */
  /* margin: 16px 10px 16px 24px; */
}

.header-div {
  margin: 0px 1px;
  /* border: 1px solid rgb(38, 38, 145); */
  /* background:  rgb(61, 75, 95); */
  display: flex;
  flex-direction: row;
  align-items: center;
  background-color: #545c64;
  height: var(--headerHeight);
}

.sysTitle {
  width: var(--siderWidth);
  /* background-color:#545c64; */
  font-weight: 600;
  font-size: 11pt;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.menu-div {
  flex: 1;
  /* border: 2px solid rgb(241, 241, 247);  */
  display: flex;
  align-items: center;
}

.bread-div {
  height: 32px;
  display: flex;
  margin: -16px 0 1px 0;
  flex-direction: row;
  background: rgba(216, 223, 232, 0.829);
  padding: 0px 6px;
  align-items: center;
}
</style>