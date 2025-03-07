<template>
  <div class="contain">
    <div class="user-row">
      <div class="top">
        <div
          class="top-item"
          v-for="item in tableData"
          :key="item"
          @click="addWork(item)"
        >
          <img src="../static/img/dangerIcon.png" alt="" srcset="" class="tl" />
          <!-- <img
      src="data:image/png;base64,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"
      alt=""
      class="header-r"
    /> -->
          <div class="tr">
            <div class="line">
              <div class="title">事件类型</div>
              <div class="memo">交通事故</div>
            </div>
            <div class="line" style="margin-top: 10px">
              <div class="title">巡检状态</div>
              <div class="memo">
                xxxx路发生连续车祸，案件还在处理案件还在处理
              </div>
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
    <div class="loginContain" v-if="isShow">
      <div class="userTitle">新增工单</div>
      <el-form
        :model="initform"
        :rules="pwdRules"
        ref="initFormRef"
        class="formBox"
        label-width="120px"
      >
        <el-form-item label="处理人" prop="handleUser">
          <el-input
            placeholder="请输入处理人姓名"
            v-model="initform.handleUser"
            class="inputClass"
          >
          </el-input>
        </el-form-item>
        <el-form-item label="优先级" prop="priority">
          <el-radio-group v-model="initform.priority">
            <el-radio value="1">低</el-radio>
            <el-radio value="2">中</el-radio>
            <el-radio value="3">高</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="情况说明" prop="jobDesc">
          <el-input
            placeholder="请输入情况说明"
            v-model="initform.jobDesc"
            class="inputClass"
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

<script lang="ts" setup>
import { ref, onMounted, reactive, onUnmounted } from "vue";
import type { FormInstance } from "element-plus";
import statisticsApi from "../../api/statistics";
import { Message } from "@/utils/message";
let timeInterval: any = null;

onMounted(() => {
  getAsyncData();

  timeInterval = setInterval(() => {
    getAsyncData();
  }, 600000);
});

const jobOrder = ref({} as any);
const tableData = ref([] as any);
const initFormRef = ref();
const initform = reactive({
  handleUser: "",
  priority: "",
  jobDesc: "",
});

const pwdRules = reactive({
  handleUser: [
    { required: true, message: "请输入处理人姓名", trigger: "blur" },
  ],
  priority: [{ required: true, message: "请选择优先级", trigger: "blur" }],
  jobDesc: [{ required: true, message: "请输入情况说明", trigger: "blur" }],
});

const getAsyncData = () => {
  statisticsApi.jobOrderInfo({}).then((res) => {
    jobOrder.value = res;
  });
  statisticsApi.getWarningList({}, { page: 1, pageSize: 20 }).then((res) => {
    tableData.value = res.rows;
    console.log("tableData.value", tableData.value);
  });
};

const isShow = ref(false);
const workInfo = ref({} as any);
function addWork(val: any) {
  workInfo.value = val;
  isShow.value = true;
}

async function handleOk(formEl: FormInstance | undefined) {
  if (typeof formEl == "undefined") return;
  await formEl.validate((valid) => {
    if (valid) {
      let values = initform;
      let params = {
        warningId: workInfo.value.id,
        taskId: workInfo.value.taskId,
        handleUser: values.handleUser,
        priority: values.priority,
        jobDesc: values.jobDesc,
      };
      statisticsApi.insertJobOrder(params).then((res) => {
        Message.success("新增成功");
        isShow.value = false;
        workInfo.value = {};
        // setTimeout(() => {
        //   getAsyncData();
        // }, 1000);
      });
    }
  });
}

function handleCancel() {
  initFormRef.value.resetFields();
  isShow.value = false;
  workInfo.value = {};
}

onUnmounted(() => {
  clearInterval(timeInterval);
});
</script>

<style>
.el-form-item__label {
  color: #fff;
}

.el-radio {
  color: #fff;
}
</style>

<style lang="less" scoped>
.contain {
  .loginContain {
    background-image: url("../static/img/loginBox.png");
    background-size: 100% 100%;
    width: 590px;
    height: 360px;
    padding-bottom: 60px;
    position: absolute;
    left: 50%;
    top: 200px;
    transform: translateX(-50%);
    z-index: 9999;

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
      margin-top: 10px;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-left: -50px;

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
  width: 100%;
  height: 570px;

  .top {
    padding: 0 32px;
    height: 460px;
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
            width: 190px;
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
      width: 190px;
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
