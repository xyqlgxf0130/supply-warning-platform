<template>
  <el-scrollbar height="100vh">
    <el-container class="page-body">
      <div class="contain">
        <div class="title">供应链全链路数据监控与预警平台</div>
        <div class="loginContain">
          <div class="userTitle">用户登录</div>
          <el-form :model="form" :rules="rules" ref="formRef" class="formBox">
            <el-form-item prop="loginName">
              <el-input placeholder="请输入用户名" v-model="form.loginName" class="inputClass">
                <template #prefix>
                  <img src="./static/img/user.png" width="26" height="26" alt="" />
                </template>
              </el-input>
            </el-form-item>
            <el-form-item prop="password">
              <el-input placeholder="请输入登录密码" v-model="form.password" class="inputClass" type="password" show-password>
                <template #prefix>
                  <img src="./static/img/pwd.png" width="26" height="26" alt="" />
                </template>
              </el-input>
            </el-form-item>
            <el-form-item prop="code">
              <el-input placeholder="请输入验证码" v-model="form.code" class="inputClass">
                <template #suffix>
                  <div v-if="codeImg === undefined" class="code-img" style="
                      background-color: #ededed;
                      line-height: 40px;
                      border-radius: 4px;
                    ">
                    加载失败
                  </div>
                  <el-image v-else :src="codeImg" class="code-img" @click="getCode"></el-image>
                </template>
              </el-input>
            </el-form-item>
            <el-form-item>
              <el-button class="sub-btn" @click="subLogin(formRef)">
                登录
              </el-button>
            </el-form-item>
          </el-form>
        </div>
      </div>
    </el-container>
  </el-scrollbar>
</template>

<script lang="ts" setup>
import { reactive, ref, onMounted } from "vue";
import type { FormRules, FormInstance } from "element-plus";
import statisticsApi from "../api/statistics";
import { Md5 } from "ts-md5";
import jsSha256 from "js-sha256";
import { Message } from "@/utils/message";
import { useRouter } from "vue-router";

// const screenTitle = ref("");
// const getScreenName = () => {
//   statisticsApi.getBaseList({ keys: "dataScreenTitle" }).then((res) => {
//     screenTitle.value = res.dataScreenTitle;
//   });
// };

interface formstate {
  loginName: string;
  password: string;
  code: string;
  uuid: string
}
const form = reactive({
  loginName: "",
  password: "",
  code: '',
  uuid: "",
} as formstate);

const rules = reactive<FormRules>({
  loginName: [{ required: true, message: "请输入登录账号" }],
  password: [{ required: true, message: "请输入登录密码" }],
  code: [{ required: true, message: "请输入验证码" }],
});
const formRef = ref<FormInstance>();
const router = useRouter();

async function subLogin(formEl: FormInstance | undefined) {
  if (typeof formEl == "undefined") return;
  await formEl.validate((valid) => {
    if (valid) {
      let values: formstate = form;
      let password = passwdEnc(values.password, values.loginName);
      statisticsApi
        .doLogin({
          loginName: values.loginName, password: password, code: values.code,
          uuid: values.uuid,
        })
        .then((res) => {
          sessionStorage.setItem("token", res.Authorization);
          sessionStorage.setItem("loginName", res.name);
          Message.success("登录成功");
          router.replace("/home");
          // router.push("/home");
        }).catch((err: any) => {
          form.password = "";
          form.code = "";
          getCode();
        });
    }
  });
}

function passwdEnc(pwd: string, loginName: string) {
  let sha256 = jsSha256.sha256; //引入sha256库
  let MD5PWD = Md5.hashStr(pwd) + loginName;
  let pwdEnc = sha256(MD5PWD);
  return pwdEnc;
}

onMounted(() => {
  getCode();
});

const codeImg = ref<string | undefined>(undefined);
const getCode = () => {
  statisticsApi.getLoginCode({}).then((res: any) => {
    form.uuid = res.uuid;
    codeImg.value = res.img;
  });
};
</script>

<style lang="less" scoped>
.page-body {
  background-image: url("./static/img/bg.png");
  background-size: 100% 100%;
  position: relative;
  height: 1080px;
  // height: 100vh;

  .contain {
    background-image: url("./static/img/bgFigure.png");
    background-size: 100% 100%;
    height: 100%;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    .title {
      font-family: Helvetica;
      font-size: 50px;
      color: #ffffff;
      background: linear-gradient(to bottom, #eeeeee 0%, #a6e1fe 100%);
      -webkit-background-clip: text;
      /* 仅对文本应用背景 */
      -webkit-text-fill-color: transparent;
      /* 使文本颜色透明 */
    }

    .loginContain {
      background-image: url("./static/img/loginBox.png");
      background-size: 100% 100%;
      margin-top: 60px;
      width: 590px;
      height: 340px;
      padding-bottom: 60px;
      position: relative;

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
          box-shadow: none !important;
          /* 移除默认阴影 */
        }

        :deep(.el-input__inner) {
          background: rgba(0, 0, 0, 0) !important;
          color: #fff;
          /* 自定义文字颜色 */
        }
      }

      .sub-btn {
        width: 100%;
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

.code-img {
  width: 120px;
  height: 36px;
  margin-right: -10px;
  cursor: pointer;
}
</style>