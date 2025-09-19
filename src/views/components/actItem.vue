<template>
  <div class="contain">
    <div class="containBody">
      <div class="header">
        <div></div>
        <div class="title">
          XXX摄像头 2025-08-23 12:20:45
          <el-text style="margin-left: 18px; font-size: 18px" type="warning"
            >拥堵</el-text
          >
        </div>
        <img
          src="../static/img/close.png"
          alt=""
          srcset=""
          class="close"
          @click="close"
        />
      </div>
      <div class="body">
        <div
          class="bItem"
          v-for="(item, index) in 3"
          :key="index"
          style="background: burlywood"
        ></div>
        <div class="bItem">
          <div class="line light">
            <div class="line-label">事件级别：</div>
            <span>重大事件</span>
          </div>
          <div class="line">
            <div class="line-label">事件ID：</div>
            <span>8726372</span>
          </div>
          <div class="line light">
            <div class="line-label">事件类型：</div>
            <span>拥堵</span>
          </div>
          <div class="line">
            <div class="line-label">事件来源：</div>
            <span>视频</span>
          </div>
          <div class="line light">
            <div class="line-label">路段名称：</div>
            <span>东北段道路</span>
          </div>
          <div class="line">
            <div class="line-label">相机名称：</div>
            <span>K17+800SH摄像机</span>
          </div>
          <div class="line light">
            <div class="line-label">检测设备：</div>
            <span>K17+800SH摄像机</span>
          </div>
        </div>
      </div>
      <div class="footer">
        <div class="fl">
          备注
          <el-input
            class="custom-input"
            :style="{ '--border-color': '#7F7F7F' }"
            style="width: 190px; height: 40px; margin-left: 10px"
          ></el-input>
          <div class="btn save">保存</div>
          <div class="btn edit">修改</div>
        </div>
        <div class="fr">
          <div class="btn save">确认</div>
          <div class="btn err">误报</div>
          <div class="btn see">待观察</div>
          <div class="btn again">重复</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits(["close"]);
function close() {
  emit("close");
}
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

<style lang="less" scoped >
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
        font-family: MicrosoftYaHei;
        font-weight: bold;
        font-size: 16px;
        color: #ffffff;
      }

      .fr {
        display: flex;
        align-items: center;
      }

      .btn {
        width: 80px;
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