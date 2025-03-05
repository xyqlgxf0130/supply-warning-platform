<template>
  <div class="title">
    <img src="../static/img/title-bg.png" alt="" class="img-line" />

    <span>{{ title }}</span>
  </div>
</template>
<script lang="ts" setup>
import { defineProps } from "vue";

const props = defineProps({
  title: {
    type: String,
    default: "标题",
  },
});
</script>
<style lang="less" scoped>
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
</style>
