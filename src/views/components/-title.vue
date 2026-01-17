<template>
  <div class="title">
    <img :src="pic" alt="" class="img-line" />
  </div>
</template>
<script lang="ts" setup>
import { defineProps } from "vue";

const props = defineProps({
  pic: {
    type: String,
    default: "",
  },
});
</script>
<style lang="less" scoped>
.title {
  width: 450rpx;
  height: 50rpx;
}

.title .img-line {
  width: 100%;
  height: 100%;
}
</style>
