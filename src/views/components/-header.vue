<template>
  <div class="header-box">
    <div class="useParty">
      <el-dropdown>
        <img src="../static/img/userIcon.png" alt="" class="userIcon" />
        <template #dropdown>
          <el-dropdown-menu style="background-color: #0d1931">
            <el-dropdown-item :icon="Key" @click="editPwd">
              修改密码
            </el-dropdown-item>
          </el-dropdown-menu>
          <el-dropdown-menu style="background-color: #0d1931">
            <el-dropdown-item :icon="SwitchButton" @click="userOut">
              退出登录
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
      <span class="user-name">用户名</span>
    </div>
    <div class="left">
      <div
        v-for="item in systemList"
        :key="item.value"
        :class="path == item.path ? 'left1 pic' : 'left1'"
        @click="btnClick(item.value)"
      >
        {{ item.label }}
      </div>
    </div>
    <div class="right">
      <div>{{ currentDate }}</div>
      <div>{{ currentTime }}</div>
      <div>{{ currentWeek }}</div>
    </div>
    <div class="header-title">沃银平安交通AI感知与防控平台</div>

    <div class="loginContain" v-if="isShow">
      <div class="userTitle">修改密码</div>
      <el-form
        :model="initform"
        :rules="pwdRules"
        ref="initFormRef"
        class="formBox"
      >
        <el-form-item prop="oldPassword">
          <el-input
            placeholder="请输入原密码"
            v-model="initform.oldPassword"
            class="inputClass"
            :prefix-icon="Lock"
          >
          </el-input>
        </el-form-item>
        <el-form-item prop="newPassword">
          <el-input
            placeholder="请输入新密码"
            v-model="initform.newPassword"
            class="inputClass"
            :prefix-icon="Lock"
          >
          </el-input>
        </el-form-item>
        <el-form-item prop="newPassword1">
          <el-input
            placeholder="请重新输入新密码"
            v-model="initform.newPassword1"
            class="inputClass"
            :prefix-icon="Lock"
          >
          </el-input>
        </el-form-item>
        <el-form-item>
          <div class="btns">
            <el-button class="cancel-btn" @click="handleCancel">
              取消
            </el-button>
            <el-button class="sub-btn" @click="handleOk(initFormRef)">
              确定
            </el-button>
          </div>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, reactive, watch } from "vue";
import type { FormRules, FormInstance } from "element-plus";
import { Avatar, Key, SwitchButton, Lock } from "@element-plus/icons-vue";
import router from "@/router";
import { Md5 } from "ts-md5";
import jsSha256 from "js-sha256";
import statisticsApi from "../../api/statistics";
import { Message } from "@/utils/message";
import { useRoute } from "vue-router";

const route = useRoute();
const currentDate = ref("");
const currentTime = ref("");
const currentWeek = ref("");
let intervalId: any = null;
const initFormRef = ref();
const initform = reactive({
  oldPassword: "",
  newPassword: "",
  newPassword1: "",
});
let validPwd = async (rule: any, value: string) => {
  if (value === "") {
    return Promise.reject("请输入登录密码");
  } else {
    return Promise.resolve();
  }
};
const pwdRules = reactive({
  oldPassword: [{ required: true, validator: validPwd, trigger: "blur" }],
  newPassword: [{ required: true, validator: validPwd, trigger: "blur" }],
  newPassword1: [{ required: true, validator: validPwd, trigger: "blur" }],
});
const systemList = ref([
  {
    label: "系统管理",
    value: "system",
    path: "/home",
  },
  {
    label: "事件列表",
    value: "event",
    path: "/event",
  },
]);

onMounted(() => {
  // 获取当前日期和时间
  const updateDateTime = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = (now.getMonth() + 1).toString().padStart(2, "0");
    const day = now.getDate().toString().padStart(2, "0");
    const hours = now.getHours().toString().padStart(2, "0");
    const minutes = now.getMinutes().toString().padStart(2, "0");
    const seconds = now.getSeconds().toString().padStart(2, "0");
    const dayOfWeek = now.getDay();
    const weekdays = [
      "星期日",
      "星期一",
      "星期二",
      "星期三",
      "星期四",
      "星期五",
      "星期六",
    ];
    currentDate.value = `${year}-${month}-${day}`;
    currentTime.value = `${hours}:${minutes}:${seconds}`;
    currentWeek.value = weekdays[dayOfWeek];
  };

  updateDateTime();

  // 每秒更新一次当前日期和时间
  intervalId = setInterval(() => {
    updateDateTime();
  }, 1000);

  // 页面失活后定时器会变慢，时间会不准确，所以切换回来后重启定时
  window.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      clearInterval(intervalId);
      updateDateTime();
    }
  });
});

const userOut = () => {
  sessionStorage.clear();
  router.replace("/login");
};

const isShow = ref(false);
function editPwd() {
  isShow.value = true;
}

async function handleOk(formEl: FormInstance | undefined) {
  if (typeof formEl == "undefined") return;
  await formEl.validate((valid) => {
    if (valid) {
      let values = initform;
      let loginName = sessionStorage.getItem("loginName");
      let oldPassword = passwdEnc(values.oldPassword, loginName);
      let newPassword = passwdEnc(values.newPassword, loginName);
      statisticsApi.editPwd({ oldPassword, newPassword }).then((res) => {
        Message.success("修改成功");
        router.replace("/login");
      });
    }
  });
}

function handleCancel() {
  initFormRef.value.resetFields();
  isShow.value = false;
}

function passwdEnc(pwd: string, loginName: string) {
  let sha256 = jsSha256.sha256; //引入sha256库
  let MD5PWD = Md5.hashStr(pwd) + loginName;
  let pwdEnc = sha256(MD5PWD);
  return pwdEnc;
}

function btnClick(val) {
  if (val == "system") {
    router.push("/home");
  } else {
    router.push("/event");
  }
}

const path = ref("/home");
watch(
  () => route.path,
  (newPath, oldPath) => {
    path.value = newPath;
  },
  { immediate: true }
);

// 在组件卸载时清除计时器
onUnmounted(() => {
  clearInterval(intervalId);
});
</script>

<style>
.el-dropdown__popper.el-popper {
  background-color: #0d1931;
  border: 1px solid #0d1931;
}

.el-popper.is-light .el-popper__arrow:before {
  background-color: #0d1931;
  border: 1px solid #0d1931;
  right: 0;
}

.el-dropdown-menu__item {
  color: #fff;
}
</style>

<style lang="less" scoped>
.header-box {
  position: relative;
  text-align: center;
  width: 100%;
  height: 100%;
  background-image: url(../static/img/header-top.png);
  background-size: cover;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  padding: 0;

  .useParty {
    display: flex;
    align-items: center;
    position: absolute;
    right: 50px;
    top: 34px;

    .userIcon {
      width: 26px;
      height: 26px;
    }

    .user-name {
      font-family: SourceHanSansCN, SourceHanSansCN;
      font-weight: 400;
      font-size: 14px;
      color: #ffffff;
      margin-left: 8px;
    }
  }

  .header-title {
    font-family: AlimamaShuHeiTi, AlimamaShuHeiTi;
    font-weight: bold;
    font-size: 42px;
    color: #ffffff;
    text-align: center;
    font-style: normal;
    padding-top: 10px;
  }

  .left {
    position: absolute;
    left: 206px;
    top: 58px;
    display: flex;
    align-items: center;
    font-family: PingFangSC, PingFang SC;
    font-weight: 400;
    font-size: 18px;
    color: #ffffff;
    line-height: 24px;

    .left1 {
      text-align: center;
      background-image: url("../static/img/left1.png");
      background-size: 100% 100%;
      width: 142px;
      height: 30px;
      cursor: pointer;
    }

    .pic {
      background-image: url("../static/img/left2.png");
      background-size: 100% 100%;
    }

    // .left2 {
    //   text-align: center;
    //   margin-left: 25px;
    //   background-image: url("../static/img/left2.png");
    //   background-size: 100% 100%;
    //   width: 142px;
    //   height: 30px;
    //   cursor: pointer;
    // }
  }

  .right {
    width: 348px;
    position: absolute;
    right: 184px;
    top: 50px;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    font-weight: 400;
    font-size: 24px;
    color: #19beef;
  }

  .loginContain {
    background-image: url("../static/img/loginBox.png");
    background-size: 100% 100%;
    margin-top: 100px;
    width: 590px;
    height: 360px;
    padding-bottom: 60px;
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    z-index: 9;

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

    .formBox {
      position: absolute;
      top: 100px;
      left: 60px;
      right: 60px;
    }

    .inputClass {
      font-size: 16px;
      height: 44px;
      border: 3px solid #1a63c7;
      border-radius: 0;
      background-color: transparent;

      :deep(.el-input__wrapper) {
        background: transparent !important;
        box-shadow: none !important; /* 移除默认阴影 */
      }

      :deep(.el-input__inner) {
        background: rgba(0, 0, 0, 0) !important;
        color: #fff; /* 自定义文字颜色 */
      }
    }

    .btns {
      margin-top: -20px;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      .cancel-btn {
        width: 40%;
        text-align: center;
        background: #fff;
        color: #1f608e;
        border: none;
        height: 44px;
        line-height: 44px;
        font-weight: bold;
        font-size: 22px;
        letter-spacing: 8px;
        margin-top: 26px;
      }

      .sub-btn {
        width: 40%;
        text-align: center;
        background: #63bbf8;
        color: #1f608e;
        border: none;
        height: 44px;
        line-height: 44px;
        font-weight: bold;
        font-size: 22px;
        letter-spacing: 8px;
        margin-top: 26px;
      }
    }
  }
}
</style>
