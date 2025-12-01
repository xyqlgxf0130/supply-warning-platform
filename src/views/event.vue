<template>
  <el-scrollbar height="100vh">
    <el-container class="page-body">
      <el-header class="head-row">
        <myHeader />
      </el-header>
      <el-container class="content">
        <el-main class="body">
          <div class="searchBox">
            <el-select v-model="params.roadIdStr" style="width: 140px; margin-left: 10px;color: #fff;" clearable
              :style="{ '--border-color': '#0d58ec' }" filterable remote :remote-method="remoteRoad"
              popper-class="select-popper" :popper-append-to-body="false" placeholder="路段">
              <el-option v-for="item in roadList" :key="item.roadIdStr" :label="item.roadName"
                :value="item.roadIdStr" />
            </el-select>

            <el-select v-model="params.alarmCode" style="width: 140px; margin-left: 10px" clearable
              :style="{ '--border-color': '#0d58ec' }" popper-class="select-popper" :popper-append-to-body="false"
              placeholder="事件类型">
              <el-option v-for="item in alarmList" :key="item.alarmCode" :label="item.alarmName"
                :value="item.alarmCode" />
            </el-select>

            <el-select v-model="params.confirmStatus" style="width: 140px; margin-left: 10px" clearable
              :style="{ '--border-color': '#0d58ec' }" popper-class="select-popper" :popper-append-to-body="false"
              placeholder="处理状态">
              <el-option v-for="item in confirmStatusList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>

            <el-select v-model="params.alarmLevel" style="width: 140px; margin-left: 10px" clearable
              :style="{ '--border-color': '#0d58ec' }" popper-class="select-popper" :popper-append-to-body="false"
              placeholder="告警级别">
              <el-option v-for="item in alarmLevelList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>

            <el-select v-model="params.cameraIdStr" style="width: 140px; margin-left: 10px"
              :style="{ '--border-color': '#0d58ec' }" filterable remote :remote-method="remoteCamera"
              popper-class="select-popper" :popper-append-to-body="false" placeholder="相机">
              <el-option v-for="item in cameraList" :key="item.cameraIdStr" :label="item.cameraName"
                :value="item.cameraIdStr" />
            </el-select>

            <div style="margin-left: 10px; width: 260px">
              <el-date-picker v-model="params.timeRange" type="daterange" range-separator="~" start-placeholder="开始时间"
                end-placeholder="结束时间" :style="{ '--border-color': '#0d58ec' }" style="width: 100%"
                value-format="YYYY-MM-DD" />
            </div>
            <img src="./static/img/search.png" alt="" srcset="" class="pic" @click="search" />
          </div>

          <el-row :gutter="10" v-if="list.length">
            <el-col :span="12">
              <div class="title">
                <img src="./static/img/titleBg.png" alt="" class="img-line" />
                <span>{{ leftItem?.cameraName || 'XXX摄像头' }}</span>
              </div>
              <div class="lBody" v-if="leftItem">
                <div class="lbtop">
                  <img src="./static/img/tip1.png" alt="" srcset="" class="tip" v-if="leftItem?.confirmMethod == 1" />
                  <img src="./static/img/tip2.png" alt="" srcset="" class="tip"
                    v-else-if="leftItem?.confirmMethod == 2" />
                  <img src="./static/img/tip3.png" alt="" srcset="" class="tip"
                    v-else-if="leftItem?.confirmMethod == 3" />
                  <img src="./static/img/tip4.png" alt="" srcset="" class="tip"
                    v-else-if="leftItem?.confirmMethod == 4" />
                  <img :src="leftItem.pic" alt="" srcset="" class="lbtopPic" />
                  <div class="lbtopacts">
                    <img src="./static/img/up.png" alt="" srcset="" />
                    <img src="./static/img/start.png" alt="" srcset="" style="margin: 0 10px" />
                    <img src="./static/img/next.png" alt="" srcset="" />
                  </div>
                  <div class="lbtopBtns">
                    <div class="lbtopBtn1" @click="submit(leftItem?.alarmId, '1')">确认</div>
                    <div class="lbtopBtn2" @click="submit(leftItem?.alarmId, '2')">误报</div>
                    <div class="lbtopBtn3" @click="submit(leftItem?.alarmId, '3')">待观察</div>
                    <div class="lbtopBtn4" @click="submit(leftItem?.alarmId, '4')">重复</div>
                  </div>
                </div>
                <div class="lbBottom">
                  <div>
                    路段名称：
                    <span>{{ leftItem.roadName || '--' }}</span>
                  </div>
                  <div style="margin: 4px 0">
                    事件类型：
                    <span>{{ leftItem.alarmName || '--' }}</span>
                  </div>
                  <div>
                    事件时间：
                    <span>{{ leftItem.startTime || '--' }}</span>
                  </div>
                </div>
              </div>
            </el-col>
            <el-col :span="12">
              <div class="rBox">
                <div v-for="(item, index) in rightItems" :key="index">
                  <view-title :title="item?.cameraName || 'XXX摄像头'" />
                  <div class="rBody">
                    <div class="rbtop">
                      <img src="./static/img/tip1.png" alt="" srcset="" class="tip" v-if="item?.confirmMethod == 1" />
                      <img src="./static/img/tip2.png" alt="" srcset="" class="tip"
                        v-else-if="item?.confirmMethod == 2" />
                      <img src="./static/img/tip3.png" alt="" srcset="" class="tip"
                        v-else-if="item?.confirmMethod == 3" />
                      <img src="./static/img/tip4.png" alt="" srcset="" class="tip"
                        v-else-if="item?.confirmMethod == 4" />
                      <img :src="item?.pic" alt="" srcset="" class="rbtopPic" />
                      <div class="rbBottoms">
                        <div class="rbtopacts">
                          <img src="./static/img/up.png" alt="" srcset="" />
                          <img src="./static/img/start.png" alt="" srcset="" style="margin: 0 10px" />
                          <img src="./static/img/next.png" alt="" srcset="" />
                        </div>
                        <div class="rbtopBtns">
                          <div class="rbtopBtn1" @click="submit(item.alarmId, '1')">确认</div>
                          <div class="rbtopBtn2" @click="submit(item.alarmId, '2')">误报</div>
                          <div class="rbtopBtn3" @click="submit(item.alarmId, '3')">待观察</div>
                          <div class="rbtopBtn4" @click="submit(item.alarmId, '4')">重复</div>
                        </div>
                      </div>
                    </div>
                    <div class="rbBottom">
                      <div>
                        路段名称：
                        <span>{{ item?.roadName || '--' }}</span>
                      </div>
                      <div style="margin: 4px 0">
                        事件类型：
                        <span>{{ item?.alarmName || '--' }}</span>
                      </div>
                      <div>
                        事件时间：
                        <span>{{ item?.startTime || '--' }}</span>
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
import statisticsApi from "@/api/statistics";
import { onMounted, ref, computed, onUnmounted, reactive } from "vue";
import { ElLoading, ElMessage, ElMessageBox } from 'element-plus'

const params = reactive({
  roadIdStr: '',
  alarmCode: '',
  confirmStatus: '',
  alarmLevel: '',
  cameraIdStr: '',
  timeRange: ['', ''],
  addTimeStart: '',
  addTimeEnd: ''
})
const list = ref([])
const roadList = ref([] as any)
const alarmList = ref([] as any)
const alarmLevelList = ref([] as any)
const confirmStatusList = ref([] as any)
const cameraList = ref([] as any)

const currentPageIndex = ref(0) // 当前显示第几组数据（每组5条）
let timer: NodeJS.Timeout | null = null

// 计算当前应该显示的左边数据（第1条、第6条、第11条...）
const leftItem = computed(() => {
  const index = currentPageIndex.value * 5
  return list.value[index] || null
})

// 计算当前应该显示的右边4条数据（第2-5条、第7-10条...）
const rightItems = computed(() => {
  const startIndex = currentPageIndex.value * 5 + 1
  const items = []
  for (let i = 0; i < 4; i++) {
    const index = startIndex + i
    if (index < list.value.length) {
      items.push(list.value[index])
    }
  }
  return items
})

// 切换到下一组数据
function nextPage() {
  if (!list.value || list.value.length === 0) return
  const totalPages = Math.ceil(list.value.length / 5)
  if (totalPages <= 1) return // 如果只有一页或没有数据，不需要切换
  currentPageIndex.value = (currentPageIndex.value + 1) % totalPages
}

// 启动定时器
function startTimer() {
  if (timer) {
    clearInterval(timer)
  }
  timer = setInterval(() => {
    nextPage()
  }, 20000) // 每20秒切换一次
}

function search() {
  getInfo()
}

function getInfo() {
  params.addTimeStart = params.timeRange ? params.timeRange[0] : ''
  params.addTimeEnd = params.timeRange ? params.timeRange[1] : ''
  statisticsApi.alarmList({ ...params }).then(res => {
    list.value = res.map((item: any) => {
      if (item.imgAddress) {
        try {
          const data = JSON.parse(item.imgAddress);
          return { ...item, pic: Array.isArray(data) ? data[0] : data };
        } catch (e) {
          return { ...item, pic: null };
        }
      }
      return { ...item, pic: null };
    });
    // 数据加载后重置到第一组并启动定时器
    currentPageIndex.value = 0
    startTimer()
  })
}

// 处理状态
function submit(val, status) {
  statisticsApi.confirmStatus({ alarmId: val, confirmMethod: status }).then(res => {
    ElMessage.success("处理成功")
    getInfo()
  })
}

// 搜索路段
async function remoteRoad(e) {
  let data = await statisticsApi.getRoadList({ roadName: e }, { page: 1, pageSize: 50 });
  roadList.value = data.rows
}

// 搜索事件
async function remoteAlarm() {
  let data = await statisticsApi.getAlarmList({}, { page: 1, pageSize: 50 });
  alarmList.value = data.rows
}

// 枚举
async function getOptions() {
  let data = await statisticsApi.baseOptionsInfo({ keys: 'alarmLevelList||confirmStatusList' })
  alarmLevelList.value = data.alarmLevelList
  confirmStatusList.value = data.confirmStatusList
}

// 搜索相机
async function remoteCamera(e) {
  let data = await statisticsApi.getCameraList({ cameraName: e, roadIdStr: params.roadIdStr }, { page: 1, pageSize: 50 });
  cameraList.value = data.rows
}

onMounted(() => {
  remoteAlarm()
  getOptions()
  getInfo()
});

onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
});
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

.el-select__placeholder {
  color: #fff;
}

.el-date-editor .el-range-input {
  color: #fff;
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
      background-clip: text;
      -webkit-background-clip: text;
      /* 仅对文本应用背景 */
      -webkit-text-fill-color: transparent;
      /* 使文本颜色透明 */
    }

    .lBody {
      height: calc(1080px - 215px);
      background: rgba(23, 39, 66, 0.5);
      border: 1px solid;
      border-image: linear-gradient(180deg,
          rgba(255, 255, 255, 0),
          rgba(73, 123, 207, 1)) 1 1;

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
      grid-template-columns: repeat(2, 1fr);
      grid-template-rows: repeat(2, minmax(0, 1fr));
      gap: 10px;
      height: calc(1080px - 183px);

      .rBody {
        height: calc(100% - 42px);
        background: rgba(23, 39, 66, 0.5);
        border: 1px solid;
        border-image: linear-gradient(180deg,
            rgba(255, 255, 255, 0),
            rgba(73, 123, 207, 1)) 1 1;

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
