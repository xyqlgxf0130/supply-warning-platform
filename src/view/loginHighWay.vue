<script setup lang="ts">
import {
  ref,
  reactive,
  onMounted,
  onUpdated,
  onUnmounted,
  UnwrapRef,
  nextTick,
  unref,
} from "vue";
import { useUserStore } from "@/store/user";
import { useRouter, useRoute } from "vue-router";
import { Md5 } from "ts-md5";
import jsSha256 from "js-sha256";
import type { FormInstance, FormRules } from "element-plus";
import { expertPwd } from "@/utils/ui/RegExp";
import { initUserPwd, sendSms, checkVerCode } from "@/api/base";
import { sysName } from "@/router/index";
import { message, Modal } from "@/utils/ui";
import { ElLoading, ElMessage, ElMessageBox } from "element-plus";
// import { editUserPwd } from "@/api/base/user";
const BASE_SMSCODE = <string>import.meta.env.VITE_APP_BASE_SMSCODE;

interface formstate {
  loginName: string;
  inputpassword: string;
  vcode: string;
  verCode: string;
  weChatCode: string;
}
const buttonRef = ref();
const popoverRef = ref();
const weChatDialog = ref<boolean>(false);
const formRef = ref<FormInstance>();
const store = useUserStore();
const router = useRouter();
const route = useRoute();
const initPwdShow = ref<boolean>(false);
const initFormRef = ref();
const form: UnwrapRef<formstate> = reactive({
  loginName: "",
  inputpassword: "",
  vcode: "",
  verCode: "",
  weChatCode: "",
});
const initform = reactive({
  loginName: "",
  oldPassword: "",
  newPassword: "",
  newPassword1: "",
});
let isFirstValidation = true;

let validPwd = async (rule: object, value: string) => {
  if (value === "") {
    return Promise.reject("请输入登录密码");
  } else if (!expertPwd.test(value)) {
    return Promise.reject("登录密码必须8位包含【数字、字母和字符】");
  } else {
    return Promise.resolve();
  }
};
let validateValidCode = async (rule: object, value: string) => {
  if (value !== chkCode.value) {
    if (isFirstValidation) {
      makeCode(4);
      isFirstValidation = false; // 将标志位设为false
    }
    return Promise.reject("验证码错误！");
  }
  return Promise.resolve();
};

const rules = reactive({
  inputpassword: [
    { required: true, trigger: "blur", message: "请输入登录密码" },
  ],
  loginName: [{ required: true, trigger: "blur", message: "请输入登录账号" }],
  vcode: [
    { required: true, trigger: "blur", message: "请输入验证码" },
    { required: true, trigger: "blur", validator: validateValidCode },
  ],
  verCode: [{ required: true, trigger: "blur", message: "请输入短信验证码" }],
});

const initRules = reactive({
  oldPassword: [{ required: true, validator: validPwd, trigger: "blur" }],
  newPassword: [{ required: true, validator: validPwd, trigger: "blur" }],
  newPassword1: [{ required: true, validator: validPwd, trigger: "blur" }],
});

async function wxChat(formEl: FormInstance | undefined) {
  if (typeof formEl == "undefined") return;
  await formEl.validate((valid, fields) => {
    if (!form.weChatCode) {
      ElMessage.error("请扫描二维码");
      return false;
    } else if (valid) {
      // let params = {
      //   loginName: form.loginName,
      //   verCode: form.verCode,
      // };
      // checkVerCode(params).then((res) => {
      //   editFormChange(formEl);
      // });
    }
  });
}

async function checkCode(formEl: FormInstance | undefined) {
  if (typeof formEl == "undefined") return;
  await formEl.validate((valid, fields) => {
    if (valid) {
      let params = {
        loginName: form.loginName,
        verCode: form.verCode,
      };
      checkVerCode(params).then((res) => {
        editFormChange(formEl);
      });
    }
  });
}

async function editFormChange(formEl: FormInstance | undefined) {
  isFirstValidation = true;
  if (typeof formEl == "undefined") return;
  await formEl.validate((valid, fields) => {
    if (valid) {
      let values: formstate = form;
      let password = passwdEnc(values.inputpassword, values.loginName);
      store
        .loginAction({
          password: password,
          loginName: values.loginName,
        })
        .then(() => {
          setTimeout(() => {
            router.push("/");
          }, 1000);
        })
        .catch((err) => {
          if (err.code == "21001") {
            initform.loginName = form.loginName;
            // console.log("=====init pwd=====>", initPwdShow)
            initPwdShow.value = true;
          }
        });
    }
  });
}

function handleOk() {
  // if(initform.newPassword !== initform.newPassword1){
  //     message.warning("新密码两次输入不一致！")
  //     return
  // }
  initFormRef.value.validate().then(() => {
    let params = JSON.parse(JSON.stringify(initform));
    params.oldPassword = passwdEnc(params.oldPassword, params.loginName);
    params.newPassword = passwdEnc(params.newPassword, params.loginName);
    console.log("首次改密码===========");
    // 首次改密码
    initUserPwd(params).then((res) => {
      initFormRef.value.resetFields();
      initPwdShow.value = false;
      form.inputpassword = "";
    });
  });
}

function handleCancel() {
  initform.loginName = "";
  initPwdShow.value = false;
}
function passwdEnc(pwd: string, loginName: string) {
  let sha256 = jsSha256.sha256; //引入sha256库
  let MD5PWD = Md5.hashStr(pwd) + loginName;
  let pwdEnc = sha256(MD5PWD);
  return pwdEnc;
}

const identifyCodes = "1234567890";
let chkCode = ref("");
function randomNum(min: number, max: number) {
  return Math.floor(Math.random() * (max - min) + min);
}

function makeCode(len: number) {
  let identifyCode = "";
  for (let i = 0; i < len; i++) {
    identifyCode += identifyCodes[randomNum(0, identifyCodes.length)];
  }
  chkCode.value = identifyCode;
  console.log("chkCode.value====>", chkCode.value);
  return identifyCode;
}
makeCode(4);

const isSmsSend = ref(false);
const sendBtnText = ref("获取验证码");
const counter = ref(60);
// // 计时器对象
let timer: any = null;

function smsSubCode() {
  if (!form.loginName) {
    ElMessage.error("请先输入登录账号");
    return false;
  }
  sendSms({ loginName: form.loginName }).then((res) => {
    ElMessage.success("验证码发送成功,请注意查收");
  });
  isSmsSend.value = true;
  countDown();
}

function countDown() {
  // 将setInterval()方法赋值给前面定义的timer计时器对象，等用clearInterval()方法时方便清空这个计时器对象
  timer = setInterval(() => {
    //  替换文本，用es6里面的``这个来创建字符串模板，让秒实时改变
    sendBtnText.value = `${counter.value}s`;
    counter.value--;
    if (counter.value < 0) {
      // 当计时小于零时，取消该计时器
      isSmsSend.value = false;
      reset();
    }
  }, 1000);
}

function reset() {
  // 重置按钮可用
  isSmsSend.value = false;
  // 重置文本内容
  sendBtnText.value = "获取验证码";
  if (timer) {
    // 存在计时器对象，则清除
    clearInterval(timer);
    // 重置秒数，防止下次混乱
    counter.value = 60;
    // 计时器对象重置为空
    timer = null;
  }
}

const timestamp = new Date().getTime();
const { hostname } = window.location;
const WeChatSign = Md5.hashStr(hostname + "wxf0055aa41c30ef70" + timestamp);
const weChatQrCode = () => {
  if (!form.loginName && !form.inputpassword) {
    ElMessage.error("请先输入账号密码");
    return false;
  }
  // weChatDialog.value = true;
  unref(popoverRef).popperRef?.delayHide?.();
  nextTick(() => {
    //@ts-ignore
    window.WxLogin({
      id: "loginCode",
      appid: "wxf0055aa41c30ef70",
      scope: "snsapi_login",
      redirect_uri: encodeURIComponent(
        "https://meilin.cinlet.cn/estate-admin/#/login?loginName=" +
          form.loginName +
          "&inputpassword=" +
          form.inputpassword
      ),
      state: WeChatSign,
      href: "data:text/css;base64,LmltcG93ZXJCb3ggLnRpdGxlIHsKIGRpc3BsYXk6IG5vbmU7Cn0KLmltcG93ZXJCb3ggLnN0YXR1cy5zdGF0dXNfYnJvd3NlciB7CiBkaXNwbGF5OiBub25lOwp9Ci5pbXBvd2VyQm94IC5xcmNvZGUgewogYm9yZGVyOiBub25lOwogd2lkdGg6IDIwMHB4OwogaGVpZ2h0OiAyMDBweDsKIG1hcmdpbi10b3A6IDBweDsKfQoKLmltcG93ZXJCb3ggLmluZm97CiBkaXNwbGF5OiBub25lCn0=",
    });
  });
};

onUpdated(() => {
  const { state, code, loginName, inputpassword } = route.query;
  if (code && loginName && inputpassword) {
    form.loginName = loginName as string;
    form.inputpassword = inputpassword as string;
  }
});
</script>

<template>
  <div class="login-body">
    <!-- <div class="bg-1"></div>
    <div class="bg-2"></div> -->
    <el-row class="content">
      <el-col :span="12" class="content-lt">
        <div class="lt-bg"></div>
      </el-col>
      <el-col :span="12" class="content-rt">
        <div class="login-box">
          <div class="title">{{ sysName }}</div>
          <el-form :model="form" :rules="rules" ref="formRef">
            <el-form-item prop="loginName">
              <el-input
                placeholder="请输入登录账号"
                prefix-icon="User"
                size="large"
                v-model="form.loginName"
              >
              </el-input>
            </el-form-item>
            <el-form-item prop="inputpassword">
              <el-input
                placeholder="请输入登录密码"
                prefix-icon="Lock"
                size="large"
                show-password
                v-model="form.inputpassword"
                @keyup.enter="editFormChange(formRef)"
                type="password"
              />
            </el-form-item>
            <el-form-item prop="vcode" v-if="BASE_SMSCODE == '1'">
              <div style="display: flex">
                <div>
                  <el-input
                    placeholder="请输入验证码"
                    size="large"
                    v-model="form.vcode"
                    @keyup.enter="editFormChange(formRef)"
                  />
                </div>
                <code-image :code="chkCode" @click="makeCode(4)"></code-image>
              </div>
            </el-form-item>
            <el-form-item prop="verCode" v-else-if="BASE_SMSCODE == '2'">
              <div style="display: flex; align-items: center; width: 100%">
                <el-input
                  placeholder="请输入短信验证码"
                  size="large"
                  v-model="form.verCode"
                  @keyup.enter="checkCode(formRef)"
                  maxlength="6"
                >
                  <template #suffix>
                    <el-button
                      link
                      style="margin-left: 10px"
                      type="primary"
                      :disabled="isSmsSend"
                      @click="smsSubCode"
                      >{{ sendBtnText }}</el-button
                    >
                  </template>
                </el-input>
              </div>
            </el-form-item>
            <el-form-item>
              <el-button
                type="primary"
                class="sub-btn"
                @click="editFormChange(formRef)"
                v-if="BASE_SMSCODE == '1'"
              >
                登录
              </el-button>
              <el-button
                type="primary"
                class="sub-btn"
                @click="checkCode(formRef)"
                v-else-if="BASE_SMSCODE == '2'"
              >
                登录
              </el-button>
              <div v-else style="width: 100%">
                <el-button
                  type="primary"
                  class="sub-btn"
                  @click="wxChat(formRef)"
                >
                  登录
                </el-button>
                <div class="other-box1" style="margin-top: 30px">
                  <div class="other-title">第三方登录</div>
                  <el-button
                    class="wechat"
                    @click="weChatQrCode"
                    ref="buttonRef"
                  ></el-button>
                </div>
              </div>
            </el-form-item>
          </el-form>
        </div>
      </el-col>
    </el-row>
    <el-popover
      ref="popoverRef"
      placement="right"
      :virtual-ref="buttonRef"
      trigger="click"
      virtual-triggering
      :width="325"
    >
      <div class="weChat-qrCode" id="loginCode"></div>
    </el-popover>
    <el-dialog
      title="初始化密码"
      v-model="initPwdShow"
      :before-close="handleCancel"
    >
      <el-form :model="initform" :rules="initRules" ref="initFormRef">
        <el-form-item prop="oldPassword" label="原密码">
          <el-input
            type="password"
            placeholder="请输入原密码"
            prefix-icon="Lock"
            v-model="initform.oldPassword"
          />
        </el-form-item>
        <el-form-item prop="newPassword" label="新密码">
          <el-input
            type="password"
            placeholder="请输入新密码"
            prefix-icon="Lock"
            show-password
            v-model="initform.newPassword"
          />
        </el-form-item>
        <el-form-item prop="newPassword1" label="新密码">
          <el-input
            type="password"
            placeholder="再次输入新密码"
            prefix-icon="Lock"
            v-model="initform.newPassword1"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="handleCancel">取消</el-button>
          <el-button type="primary" @click="handleOk">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="less" scoped>
.weChat-qrCode {
  height: 200px;
}

.other-box1 {
  width: 100%;
  height: 100px;
  margin-top: 20px;
  .other-title {
    text-align: center;
    font-weight: 400;
    position: relative;
    height: 40px;
    line-height: 40px;
    font-size: 18px;
    font-weight: 600;

    &::after {
      width: 100px;
      height: 1px;
      background-color: #497bf4;
      content: "";
      position: absolute;
      left: 0;
      top: 20px;
    }

    &::before {
      width: 100px;
      height: 1px;
      background-color: #497bf4;
      content: "";
      position: absolute;
      right: 0;
      top: 20px;
    }
  }
  .wechat {
    display: block;
    margin: auto;
    margin-top: 10px;
    background: url("@/assets/images/login-wechat1.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
    width: 52px;
    height: 52px;
    border-radius: 50%;
    position: relative;
    z-index: 999;
  }
}

.sub-btn {
  width: 100%;
  height: 50px;
  // background-color: #319c8b;
  background: linear-gradient(90deg, #0068fc 0%, #37c1ff 100%);
  box-shadow: -1px 6px 11px -4px rgba(0, 0, 0, 0.5);
  border-radius: 8px;
  font-size: 22px;
  font-family: PingFangSC-Medium, PingFang SC;
  border: none;
}

.login-body {
  width: 100vw;
  height: 100vh;
  background: linear-gradient(180deg, #e7f3fe 0%, #45b8fc 100%);

  .content {
    width: 1080px;
    height: 100vh-20;
    background: #ffffff;
    box-shadow: -5px 9px 21px 3px rgba(0, 0, 0, 0.27);
    border-radius: 18px;
    //position: absolute;
    // left: 50%;
    // top: 50%;
    // margin-top: -385px;
    // margin-left: -540px;
    position: relative;
    margin: 0px auto;
    top: 60px;
    // background: linear-gradient(180deg, #8dd0f7 0%, #e7f3fe 100%);

    .content-lt {
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 18px 0 0 18px;
      // background: linear-gradient(180deg, #8dd0f7 0%, #e7f3fe 100%);
      background-image: linear-gradient(90deg, #78cbfc 0%, #ffffff 100%);

      .lt-bg {
        background: url("../assets/images/loginbox1-bg.png");
        background-repeat: no-repeat;
        background-size: 100% 100%;
        width: 400px;
        height: 545px;
      }
    }

    .content-rt {
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;

      .login-box {
        width: 350px;
        height: 300px;

        .title {
          height: 40px;
          font-size: 28px;
          font-weight: 600;
          color: #333333;
          line-height: 40px;
          text-align: center;
          margin-bottom: 32px;
        }

        .smsCodeBtn {
          width: 90px;
        }

        :deep(.ant-input) {
          border-color: #319c8b;
          border-radius: 18px;
          height: 36px;
        }

        .other-box {
          height: 200px;
          margin-top: 20px;

          .other-title {
            text-align: center;
            font-weight: 400;
            position: relative;
            height: 40px;
            line-height: 40px;
            font-size: 18px;
            font-weight: 600;

            &::after {
              width: 100px;
              height: 1px;
              background-color: #319c8b;
              content: "";
              position: absolute;
              left: 0;
              top: 20px;
            }

            &::before {
              width: 100px;
              height: 1px;
              background-color: #319c8b;
              content: "";
              position: absolute;
              right: 0;
              top: 20px;
            }
          }

          .other-loginbtn {
            width: 100%;
            margin-top: 30px;
            display: flex;
            align-items: center;
            justify-content: center;

            .wechat {
              background-repeat: no-repeat;
              background-size: 100% 100%;
              background: url("../assets/images/login-wechat.png");
              width: 52px;
              height: 52px;
              border-radius: 50%;
            }
          }
        }
      }
    }
  }
}
</style>
