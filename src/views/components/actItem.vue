<template>
  <div class="contain">
    <div class="containBody">
      <div class="header">
        <div></div>
        <div class="title">
          {{ eventInfo.cameraName }} {{ eventInfo.startTime }}
          <el-text v-if="eventInfo.alarmName"
            :type="eventInfo.alarmLevel == 1 ? 'danger' : eventInfo.alarmLevel == 2 ? 'warning' : ''"
            style="margin-left: 18px; font-size: 18px">
            {{ eventInfo.alarmName }}
          </el-text>
        </div>
        <img src="../static/img/close.png" alt="" srcset="" class="close" @click="close" />
      </div>
      <div class="body">
        <div class="bItem" v-for="(item, index) in 3" :key="index" style="background: burlywood"></div>
        <div class="bItem">
          <div class="line light">
            <div class="line-label">事件级别：</div>
            <span>{{ eventInfo.alarmLevelFmt }}</span>
          </div>
          <div class="line">
            <div class="line-label">事件ID：</div>
            <span>{{ eventInfo.alarmId }}</span>
          </div>
          <div class="line light">
            <div class="line-label">事件类型：</div>
            <span>{{ eventInfo.alarmName }}</span>
          </div>
          <div class="line">
            <div class="line-label">事件来源：</div>
            <span>{{ eventInfo.sourceName }}</span>
          </div>
          <div class="line light">
            <div class="line-label">路段名称：</div>
            <span>{{ eventInfo.roadName }}</span>
          </div>
          <div class="line">
            <div class="line-label">相机名称：</div>
            <span>{{ eventInfo.cameraName }}</span>
          </div>
          <div class="line light">
            <div class="line-label">检测设备：</div>
            <span>{{ eventInfo.cameraName }}</span>
          </div>
        </div>
      </div>

      <el-row :gutter="10" class="footer">
        <el-col :span="12" class="fl">
          <div style="display: flex;align-items: center;">
            <div style="min-width: 30px;">备注</div>
            <div v-if="isShow" style="margin-left: 20px;">{{ eventInfo.confirmNote }}</div>
            <el-input v-else class="custom-input" v-model="memo" :style="{ '--border-color': '#7F7F7F' }"
              style="width: 250px; height: 40px; margin-left: 10px" placeholder="请输入备注"></el-input>
          </div>
          <div class="btn edit" @click="edit" v-if="isShow">修改</div>
          <div class="btn save" @click="save" v-else>保存</div>
        </el-col>
        <el-col :span="12" class="fr">
          <div></div>
          <div style="display: flex;align-items: center;">
            <div class="btn save" @click="submit(eventInfo.alarmId, '1')">确认</div>
            <div class="btn err" @click="submit(eventInfo.alarmId, '2')">误报</div>
            <div class="btn see" @click="submit(eventInfo.alarmId, '3')">待观察</div>
            <div class="btn again" @click="submit(eventInfo.alarmId, '4')">重复</div>
          </div>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup lang="ts">
import { watch, ref } from 'vue'
import statisticsApi from "@/api/statistics";
import { throttle } from '@/utils/index'
import { ElLoading, ElMessage, ElMessageBox } from 'element-plus'

const props = defineProps({
  eventInfo: {
    type: Object,
    default: {},
  },
});
const memo = ref('')
const isShow = ref(false)
const eventInfo = ref({} as any)
const emit = defineEmits(["close", "closePost"]);


const edit = throttle(function () {
  isShow.value = false
  memo.value = eventInfo.value.confirmNote
}, 2000)

// 无需刷新接口关闭
function close() {
  memo.value = ''
  emit("close");
}

const save = throttle(function () {
  statisticsApi.updateConfirmNote({ alarmId: eventInfo.value.alarmId, confirmNote: memo.value }).then(res => {
    ElMessage.success("保存成功")
    memo.value = ''
    emit("closePost");
  })
}, 2000)

const submit = throttle(function (val, status) {
  statisticsApi.confirmStatus({ alarmId: val, confirmMethod: status }).then(res => {
    ElMessage.success("处理成功")
    memo.value = ''
    emit("closePost");
  })
}, 2000)

watch(
  () => props.eventInfo,
  (newValue) => {
    if (newValue) {
      eventInfo.value = newValue
      if (eventInfo.value.confirmNote) {
        isShow.value = true
      } else {
        isShow.value = false
      }
      console.log('eventInfo.value', eventInfo.value);

    }
  },
  { deep: true, immediate: true }
);

</script>

<style scoped>
::v-deep .el-input__inner {
  color: #fff;
}

.custom-input :deep(.el-input__wrapper) {
  box-shadow: 0 0 0 1px var(--border-color) inset;
  background-color: #0b1a30;
  color: #fff;
}
</style>

<style lang="less" scoped>
.contain {
  z-index: 10;
  background: rgba(13, 13, 13, 0.58);
  width: 100vw;
  height: 1080px;
  position: absolute;

  .containBody {
    background: #0b1a30;
    box-shadow: inset 0px 0px 81px 14px rgba(99, 141, 255, 0.25);
    border-radius: 8px;
    position: absolute;
    top: 190px;
    bottom: 190px;
    left: 470px;
    right: 470px;

    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 18px;
      position: absolute;
      top: 36px;
      left: 40px;
      right: 40px;
      border-bottom: 1px solid #63fffc;
      font-family: MicrosoftYaHei;
      font-weight: bold;
      font-size: 18px;
      color: #ffffff;

      img {
        width: 14px;
        height: 14px;
        cursor: pointer;
      }
    }

    .body {
      position: absolute;
      top: 100px;
      bottom: 120px;
      left: 40px;
      right: 40px;
      display: grid;
      grid-template-columns: repeat(2, 2fr);
      grid-template-rows: 1fr 1fr;
      gap: 20px;

      .bItem {
        display: flex;
        flex-direction: column;

        .line {
          display: flex;
          align-items: center;
          flex: 1;

          .line-label {
            font-family: MicrosoftYaHei;
            font-size: 16px;
            color: #ffffff;
            margin-left: 30px;
            width: 80px;
            text-align-last: justify;
          }

          span {
            font-family: MicrosoftYaHei;
            font-weight: bold;
            font-size: 16px;
            color: #ffffff;
            margin-left: 26px;
          }
        }

        .light {
          background: #2f6282;
        }
      }
    }

    .footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: absolute;
      bottom: 40px;
      left: 40px;
      right: 40px;

      .fl {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-family: MicrosoftYaHei;
        font-weight: bold;
        font-size: 16px;
        color: #ffffff;
      }

      .fr {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      .btn {
        min-width: 80px;
        height: 40px;
        border-radius: 4px;
        text-align: center;
        line-height: 40px;
        font-family: MicrosoftYaHei;
        font-weight: bold;
        font-size: 14px;
        color: #ffffff;
        cursor: pointer;
        margin-left: 18px;
      }

      .save {
        background: #0d58ec;
      }

      .edit {
        height: 36px;
        line-height: 36px;
        background: #0b1a30;
        border: 2px solid #ffffff;
      }

      .err {
        background: #f53f3f;
      }

      .see {
        background: #06b32b;
      }

      .again {
        background: #c9cdd4;
        color: #0d58ec;
      }
    }
  }
}
</style>