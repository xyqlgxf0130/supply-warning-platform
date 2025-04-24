<template>
  <div class="contain">
    <div class="user-row">
      <div class="top">
        <div class="top-item" v-for="item in tableData" :key="item">
          <!-- <img src="../static/img/dangerIcon.png" alt="" srcset="" class="tl" /> -->
          <img
            :src="`data:image/png;base64,` + item.warningImage"
            alt=""
            class="tl"
            @click.stop="openViewer(item)"
          />
          <div class="tr">
            <div class="line">
              <div class="title">事件类型</div>
              <div class="memo">{{ item.appName }}</div>
            </div>
            <div class="line" style="margin-top: 10px">
              <div class="title">巡检状态</div>
              <div class="memo">
                {{ item.ruleName }}
              </div>
            </div>
            <div class="line" style="margin-top: 10px">
              <div class="title">告警时间</div>
              <div class="memo">{{ item.alarmTime }}</div>
            </div>
          </div>
        </div>
      </div>
      <div class="bottom">
        <div class="bttom-item" @click.stop="order('0')">
          <div class="btitle">待处理工单</div>
          <div class="nums">
            <div>{{ jobOrder.todoJobCnt }}</div>
            <!-- <div class="nr">
            <img src="../static/img/down.png" alt="" srcset="" /> 12%
          </div> -->
          </div>
        </div>
        <div
          class="bttom-item"
          @click.stop="order('1')"
          style="margin-left: 20px"
        >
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
        <!-- <el-form-item label="手机号" prop="handleUser">
          <el-input
            placeholder="请输入手机号"
            v-model="initform.handleUser"
            class="inputClass"
          >
          </el-input>
        </el-form-item> -->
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

    <div v-if="showPreview" class="dangerBox">
      <el-image-viewer
        :url-list="srcList"
        show-progress
        :initial-index="0"
        @close="closeViewer"
      />
      <div class="dangerBottom">
        <div>
          实现类型:{{ dangerInfo.appName }} 巡检状态:{{
            dangerInfo.ruleName
          }}
          警告时间:{{ dangerInfo.alarmTime }}
        </div>
        <div>
          经度:{{ dangerInfo.frameLongitude }} 纬度:{{
            dangerInfo.frameLatitude
          }}
        </div>
      </div>
    </div>

    <!-- <addOrder v-if="isShowOrder" @cancel="cancel" :data="orderList"></addOrder> -->
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, reactive, onUnmounted } from "vue";
import type { FormInstance } from "element-plus";
import statisticsApi from "../../api/statistics";
import { Message } from "@/utils/message";
import addOrder from "../components/addOrder.vue";
import { emit } from "process";

let timeInterval: any = null;
const isShowOrder = ref(false);
const showPreview = ref(false);
const srcList = ref([]);
const dangerInfo = ref({} as any);
const orderList = ref([]);

function openViewer(val: any) {
  showPreview.value = true;
  let pic = `data:image/png;base64,` + val.warningImage;
  srcList.value.push(pic);
  dangerInfo.value = val;
}

function closeViewer() {
  showPreview.value = false;
  srcList.value = [];
}

onMounted(() => {
  getAsyncData();

  timeInterval = setInterval(() => {
    getAsyncData();
  }, 3000);
});

const jobOrder = ref({} as any);
const tableData = ref([] as any);
const initFormRef = ref();
const initform = reactive({
  // handleUser: "",
  priority: "1",
  jobDesc: "",
});

const pwdRules = reactive({
  // handleUser: [{ required: true, message: "请输入手机号", trigger: "blur" }],
  priority: [{ required: true, message: "请选择优先级", trigger: "blur" }],
  jobDesc: [{ required: true, message: "请输入情况说明", trigger: "blur" }],
});

const getAsyncData = () => {
  statisticsApi.jobOrderInfo({}).then((res) => {
    jobOrder.value = res;
  });
  statisticsApi.getWarningList({}, { page: 1, pageSize: 20 }).then((res) => {
    tableData.value = res.rows;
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
        // handleUser: values.handleUser,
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

const emits = defineEmits(["order"]);
function order(val) {
  emits("order", val);

  // statisticsApi
  //   .getOrderList({ jobStatus: val }, { page: 1, pageSize: 50 })
  //   .then((res) => {
  //     isShowOrder.value = true;
  //     orderList.value = res.rows;
  //   });
}

// function cancel() {
//   isShowOrder.value = false;
// }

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

.el-image-viewer__img {
  width: 800px;
  height: 500px;
  position: absolute;
  top: 300px;
}
</style>

<style lang="less" scoped>
.contain {
  .dangerBox {
    z-index: 999;
    // position: relative;

    .dangerBottom {
      position: fixed;
      left: calc(50% - 130px);
      z-index: 9999;
      bottom: 120px;
      // position: absolute;
      // left: 90%;
      // top: 800px;
      font-size: 16px;
      transform: translateX(-50%);
      color: #fff;
    }
  }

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
    padding: 0 15px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: absolute;
    bottom: 20px;

    .bttom-item {
      padding: 14px 10px;
      width: 180px;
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
