<template>
  <el-divider
    :style="{
      color: fontColor,
      'border-color': color,
      'font-weight': fontWeight,
    }"
    v-show="dynamicShow"
    :type="type"
    :direction="direction"
    :content-position="position"
  >
    <slot></slot>
  </el-divider>
</template>
<script lang="ts">
import { computed, defineComponent, PropType, ref } from "vue";
export default defineComponent({
  name: "cuDivider",
});
</script>

<script lang="ts" setup>
import { canteenLogData } from "@/view/dashHooks/eCharts";
import { log } from "console";
const props = defineProps({
  direction: {
    type: String, //"vertical
  },
  type: {
    type: String,
  },
  position: {
    type: String,
    default: "center",
  },
  /** 颜色 */
  color: {
    type: String,
  },
  fontColor: {
    type: String,
    default: "blue",
  },
  fontWeight: {
    type: String,
    default: "560",
  },
  formItem: {
    type: Object,
    default: {},
  },
  formVal: {
    type: Object,
    default: {},
  },
});


const dynamicShow = computed(() => {
  let { visible } = props.formItem;
  if (visible === undefined) return true;
  else if (typeof visible === 'function') {
    return visible(props.formVal);
  }
  return visible;
});
</script>

<style scoped lang="less">
.container {
  width: 100%;
  height: 100%;
  position: relative;
  background: #e9eef3;
}
/** 工具栏样式 */
.toolbar {
  display: flex;
  align-items: center;

  border-bottom: 1px solid #e6ebf5;
  background-color: #fff;
  padding: 15px 0;
}
.inner-toolbar {
  display: flex;
  width: 100%;
  justify-content: space-between;
  padding: 0;
  height: 44px;
  margin-top: 20px;
}
</style>