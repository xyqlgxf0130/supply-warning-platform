<template>
  <div class="contain">
    <div class="searchBox" @click.stop>
      <el-input class="custom-input" v-model="searchValue" :style="{ '--border-color': '#0d58ec' }"></el-input>
      <img src="../static/img/search.png" alt="" srcset="" class="pic" />
    </div>
    <view-title title="交通事件" />
    <div class="body">
      <div class="dailyBox">
        <div class="dailyItem" v-for="(item, index) in list" :key="index" @click="see(item)">
          <img :src="item.pic" alt="" srcset="" />
          <div class="dailyItemRight">
            <div style="display: flex; align-items: center">
              <div class="left">事件类型</div>
              <div class="right">{{ item.alarmName }}</div>
            </div>
            <div style="display: flex; align-items: center; margin: 10px 0">
              <div class="left">时间</div>
              <div class="right">{{ item.startTime }}</div>
            </div>
            <div style="display: flex; align-items: center">
              <div class="left">相机名称</div>
              <div class="right">{{ item.cameraName }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import viewTitle from "./-title.vue";
import statisticsApi from "@/api/statistics";

const searchValue = ref("");
const list = ref([])

const emit = defineEmits(["see"]);
function see(val) {
  emit("see", val);
}

function getInfo() {
  statisticsApi.alarmList({}).then(res => {
    list.value = res.map(item => {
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
  })
}

onMounted(() => {
  getInfo()
})

defineExpose({
  getInfo,
  pushSetData: (row) => {
    let processedRow = { ...row };
    if (row.imgAddress) {
      try {
        const data = JSON.parse(row.imgAddress);
        processedRow.pic = Array.isArray(data) ? data[0] : data;
      } catch (e) {
        processedRow.pic = null;
      }
    } else {
      processedRow.pic = null;
    }
    list.value = [processedRow, ...list.value];
  }
});
</script>


<style scoped>
::v-deep .el-input__inner {
  color: #fff;
}

.custom-input :deep(.el-input__wrapper) {
  box-shadow: 0 0 0 1px var(--border-color) inset;
  background-color: #0b1a30;
}

.custom-input :deep(.el-input__wrapper) {
  box-shadow: 0 0 0 1px var(--border-color) inset;
  color: #fff;
}
</style>

<style scoped lang="less">
.contain {
  .searchBox {
    display: flex;
    align-items: center;
    margin-bottom: 30px;

    .custom {
      width: 100%;
      height: 32px;
    }

    .pic {
      width: 70px;
      height: 30px;
      margin-left: 7px;
    }
  }

  .body {
    padding: 30px;
    height: 740px;
    background: rgba(23, 39, 66, 0.5);
    border: 1px solid;
    border-image: linear-gradient(180deg,
        rgba(255, 255, 255, 0),
        rgba(73, 123, 207, 1)) 1 1;

    .dailyBox {
      height: 100%;
      overflow: auto;
    }

    .dailyBox::-webkit-scrollbar {
      display: none;
    }

    .dailyItem {
      padding: 0 16px;
      height: 114px;
      display: flex;
      align-items: center;
      background-image: url("../static/img/dangerBg.png");
      background-size: 100% 100%;
      margin-top: 30px;

      img {
        width: 100px;
        height: 90px;
        border-radius: 10px;
      }

      .dailyItemRight {
        margin-left: 15px;

        .left {
          width: 56px;
          font-family: MicrosoftYaHei;
          font-size: 14px;
          color: #a9c6ff;
          text-align-last: justify;
        }

        .right {
          margin-left: 17px;
          font-family: MicrosoftYaHei;
          font-weight: bold;
          font-size: 14px;
          color: #ffffff;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
          display: block;
          width: 140px;
        }
      }
    }

    .dailyItem:first-child {
      margin: 0;
    }
  }
}
</style>