<template>
  <el-scrollbar height="100vh">
    <el-container class="page-body">
      <el-header class="head-row"> <myHeader /> </el-header>
      <el-container class="content">
        <el-main class="body">
          <div class="searchBox">
            <el-input
              class="custom-input"
              :style="{ '--border-color': '#0d58ec' }"
            ></el-input>

            <el-select
              style="width: 140px; margin-left: 10px"
              :style="{ '--border-color': '#0d58ec' }"
              popper-class="select-popper"
              :popper-append-to-body="false"
            >
              <el-option
                v-for="item in options"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>

            <el-select
              style="width: 140px; margin-left: 10px"
              :style="{ '--border-color': '#0d58ec' }"
              popper-class="select-popper"
              :popper-append-to-body="false"
            >
              <el-option
                v-for="item in options"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>

            <el-select
              style="width: 140px; margin-left: 10px"
              :style="{ '--border-color': '#0d58ec' }"
              popper-class="select-popper"
              :popper-append-to-body="false"
            >
              <el-option
                v-for="item in options"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>

            <el-select
              style="width: 140px; margin-left: 10px"
              :style="{ '--border-color': '#0d58ec' }"
              popper-class="select-popper"
              :popper-append-to-body="false"
            >
              <el-option
                v-for="item in options"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>

            <div style="margin-left: 10px; width: 260px">
              <el-date-picker
                type="daterange"
                range-separator="~"
                start-placeholder="Start date"
                end-placeholder="End date"
                :style="{ '--border-color': '#0d58ec' }"
                style="width: 100%"
              />
            </div>
            <img src="./static/img/search.png" alt="" srcset="" class="pic" />
          </div>

          <el-row :gutter="10">
            <el-col :span="12">
              <div class="title">
                <img src="./static/img/bodybg.png" alt="" class="img-line" />
                <span>XXX摄像头</span>
              </div>
              <div class="lBody">
                <div class="lbtop">
                  <img
                    src="./static/img/tip1.png"
                    alt=""
                    srcset=""
                    class="tip"
                  />
                  <img
                    src="./static/img/bg.png"
                    alt=""
                    srcset=""
                    class="lbtopPic"
                  />
                  <div class="lbtopacts">
                    <img src="./static/img/up.png" alt="" srcset="" />
                    <img
                      src="./static/img/start.png"
                      alt=""
                      srcset=""
                      style="margin: 0 10px"
                    />
                    <img src="./static/img/next.png" alt="" srcset="" />
                  </div>
                  <div class="lbtopBtns">
                    <div class="lbtopBtn1">确认</div>
                    <div class="lbtopBtn2">误报</div>
                    <div class="lbtopBtn3">待观察</div>
                    <div class="lbtopBtn4">重复</div>
                  </div>
                </div>
                <div class="lbBottom">
                  <div>
                    路段名称：
                    <span>东北段道路</span>
                  </div>
                  <div style="margin: 4px 0">
                    事件类型：
                    <span>拥堵</span>
                  </div>
                  <div>
                    事件时间：
                    <span>2025年-08-23 12:20:45</span>
                  </div>
                </div>
              </div>
            </el-col>
            <el-col :span="12">
              <div class="rBox">
                <div v-for="(item, index) in 4" :key="index">
                  <view-title title="XXX摄像头" />
                  <div class="rBody">
                    <div class="rbtop">
                      <img
                        src="./static/img/tip1.png"
                        alt=""
                        srcset=""
                        class="tip"
                      />
                      <img
                        src="./static/img/bg.png"
                        alt=""
                        srcset=""
                        class="rbtopPic"
                      />
                      <div class="rbBottoms">
                        <div class="rbtopacts">
                          <img src="./static/img/up.png" alt="" srcset="" />
                          <img
                            src="./static/img/start.png"
                            alt=""
                            srcset=""
                            style="margin: 0 10px"
                          />
                          <img src="./static/img/next.png" alt="" srcset="" />
                        </div>
                        <div class="rbtopBtns">
                          <div class="rbtopBtn1">确认</div>
                          <div class="rbtopBtn2">误报</div>
                          <div class="rbtopBtn3">待观察</div>
                          <div class="rbtopBtn4">重复</div>
                        </div>
                      </div>
                    </div>
                    <div class="rbBottom">
                      <div>
                        路段名称：
                        <span>东北段道路</span>
                      </div>
                      <div style="margin: 4px 0">
                        事件类型：
                        <span>拥堵</span>
                      </div>
                      <div>
                        事件时间：
                        <span>2025年-08-23 12:20:45</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </el-col>
          </el-row>
        </el-main>
      </el-container>
    </el-container>
  </el-scrollbar>
</template>

<script lang="ts" setup>
import viewTitle from "./components/-title.vue";
import myHeader from "./components/-header.vue";
import { onMounted } from "vue";

const options = [
  {
    value: "Option1",
    label: "Option1",
  },
  {
    value: "Option2",
    label: "Option2",
  },
  {
    value: "Option3",
    label: "Option3",
  },
  {
    value: "Option4",
    label: "Option4",
  },
  {
    value: "Option5",
    label: "Option5",
  },
];

onMounted(() => {});
</script>

<style>
/* 全局样式 */
.select-popper {
  border: none !important;
}

.select-popper .el-select-dropdown,
.select-popper .el-select-dropdown__list,
.select-popper .el-select-dropdown__wrap {
  padding-top: 0;
  padding-bottom: 0;
  background: #0d1931 !important;
}

.select-popper .el-select-dropdown__item {
  color: #fff;
  background: #34495e !important;
}

.select-popper .el-select-dropdown__item:hover {
  background: #ecf5ff !important;
  color: #50a1ff;
}
</style>

<style lang="less" scoped>
::v-deep .el-input__inner {
  color: #fff;
}

.custom-input :deep(.el-input__wrapper) {
  box-shadow: 0 0 0 1px var(--border-color) inset;
  background-color: #0b1a30;
  color: #fff;
}

::v-deep .el-select__wrapper {
  box-shadow: 0 0 0 1px var(--border-color) inset;
  background-color: #0b1a30;
  color: #fff;
}

::v-deep .el-date-editor {
  box-shadow: 0 0 0 1px var(--border-color) inset;
  background-color: #0b1a30;
  color: #fff;
}

.pic {
  width: 70px;
  height: 30px;
  margin-left: 30px;
  cursor: pointer;
}

.page-body {
  background-image: url("./static/img/bg.png");
  background-size: 100% 100%;
  position: relative;
  height: 1080px;
}

.head-row {
  width: 100%;
  height: 80px;
  padding: 0;
}

.content {
  width: 100%;
  position: relative;
  margin-top: 15px;

  .body {
    z-index: 5;
    left: 30px;
    right: 30px;
    position: absolute;

    .searchBox {
      display: flex;
      align-items: center;

      .custom-input {
        width: 160px;
      }
    }

    .title {
      width: 100%;
      height: 40px;
      flex-basis: 0.427083rem;
      position: relative;
      display: -webkit-box;
      display: -ms-flexbox;
      display: flex;
      -webkit-box-pack: start;
      -ms-flex-pack: start;
      justify-content: flex-start;
      -webkit-box-align: center;
      -ms-flex-align: center;
      align-items: center;
    }
    .title .img-line {
      position: absolute;
      bottom: -8px;
      width: 100%;
    }
    .title span {
      position: absolute;
      left: 30px;
      top: 15px;
      font-family: MicrosoftYaHei;
      font-size: 18px;
      font-style: normal;
      background: linear-gradient(to bottom, #eeeeee 0%, #a6e1fe 100%);
      -webkit-background-clip: text; /* 仅对文本应用背景 */
      -webkit-text-fill-color: transparent; /* 使文本颜色透明 */
    }

    .lBody {
      height: calc(1080px - 215px);
      background: rgba(23, 39, 66, 0.5);
      border: 1px solid;
      border-image: linear-gradient(
          180deg,
          rgba(255, 255, 255, 0),
          rgba(73, 123, 207, 1)
        )
        1 1;

      .lbtop {
        height: calc(100% - 178px);
        border-bottom: 1px solid #497acf;
        padding: 10px 10px 78px 10px;
        position: relative;

        .tip {
          position: absolute;
          width: 60px;
          height: 60px;
        }

        .lbtopPic {
          width: 100%;
          height: 100%;
        }

        .lbtopacts {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          bottom: 20px;

          img {
            width: 30px;
            height: 30px;
            cursor: pointer;
          }
        }

        .lbtopBtns {
          position: absolute;
          right: 10px;
          bottom: 20px;
          display: flex;
          align-items: center;

          div {
            width: 60px;
            height: 30px;
            border-radius: 4px;
            margin-left: 10px;
            font-family: MicrosoftYaHei;
            font-size: 14px;
            color: #ffffff;
            line-height: 30px;
            text-align: center;
          }

          .lbtopBtn1 {
            background: #0d58ec;
            cursor: pointer;
          }

          .lbtopBtn2 {
            background: #f53f3f;
            cursor: pointer;
          }

          .lbtopBtn3 {
            background: #06b32b;
            cursor: pointer;
          }

          .lbtopBtn4 {
            background: #fff;
            color: #0d58ec;
            cursor: pointer;
          }
        }
      }

      .lbBottom {
        height: 90px;
        padding-left: 12px;
        font-family: MicrosoftYaHei;
        font-size: 16px;
        color: #ffffff;
        display: flex;
        flex-direction: column;
        justify-content: center;
      }
    }

    .rBox {
      margin-top: 10px;
      display: grid;
      grid-template-columns: repeat(2, 2fr);
      gap: 10px;
      height: calc(1080px - 183px);

      .rBody {
        height: calc(100% - 42px);
        background: rgba(23, 39, 66, 0.5);
        border: 1px solid;
        border-image: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0),
            rgba(73, 123, 207, 1)
          )
          1 1;

        .rbtop {
          height: calc(100% - 145px);
          border-bottom: 1px solid #497acf;
          padding: 10px 10px 46px 10px;
          position: relative;

          .tip {
            position: absolute;
            width: 60px;
            height: 60px;
          }

          .rbtopPic {
            width: 100%;
            height: 100%;
          }

          .rbBottoms {
            position: absolute;
            bottom: 10px;
            left: 10px;
            right: 10px;
            display: flex;
            align-items: center;
            justify-content: space-between;

            .rbtopacts {
              display: flex;
              align-items: center;

              img {
                width: 28px;
                height: 28px;
                cursor: pointer;
              }
            }

            .rbtopBtns {
              display: flex;
              align-items: center;

              div {
                width: 50px;
                height: 28px;
                border-radius: 4px;
                margin-left: 10px;
                font-family: MicrosoftYaHei;
                font-size: 14px;
                color: #ffffff;
                line-height: 28px;
                text-align: center;
              }

              .rbtopBtn1 {
                background: #0d58ec;
                cursor: pointer;
              }

              .rbtopBtn2 {
                background: #f53f3f;
                cursor: pointer;
              }

              .rbtopBtn3 {
                background: #06b32b;
                cursor: pointer;
              }

              .rbtopBtn4 {
                background: #fff;
                color: #0d58ec;
                cursor: pointer;
              }
            }
          }
        }

        .rbBottom {
          height: 90px;
          padding-left: 12px;
          font-family: MicrosoftYaHei;
          font-size: 16px;
          color: #ffffff;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
      }
    }
  }
}
</style>
