<template>
  <div>
    <video-box v-if="current == 'event'"></video-box>
    <main-map v-else-if="current == 'map'"></main-map>

    <div class="btns">
      <div
        :class="current == item.value ? 'choosed' : 'unChoosed'"
        v-for="item in list"
        :key="item.value"
        @click="choose(item.value)"
      >
        {{ item.label }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import videoBox from "./-videoBox.vue";
import mainMap from "./-mainMap.vue";

const current = ref("map");
const list = ref([
  {
    label: "事件",
    value: "event",
  },
  {
    label: "地图",
    value: "map",
  },
]);

function choose(val) {
  current.value = val;
}
</script>

<style scoped lang="less">
.btns {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 40px;

  .choosed {
    background-image: url("../static/img/bluePic.png");
    background-size: 100% 100%;
    width: 178px;
    height: 53px;
    cursor: pointer;
    font-family: MicrosoftYaHei;
    font-size: 20px;
    color: #ffffff;
    line-height: 53px;
    text-align: center;
  }

  .unChoosed {
    background-image: url("../static/img/grayPic.png");
    background-size: 100% 100%;
    width: 178px;
    height: 53px;
    cursor: pointer;
    font-family: MicrosoftYaHei;
    font-size: 20px;
    color: #ffffff;
    line-height: 53px;
    text-align: center;
  }
}

.btns :first-child {
  margin-right: 30px;
}
</style>