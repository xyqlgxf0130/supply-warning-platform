<style lang="less" scoped>
.my-flow {
  margin: 10px;
  height: 800px;

  :deep(.node-light) {
    background: none;
  }
  :deep(.node-dark) {
    background: #eeeeee;
  }
}
</style>
<template>
  <div class="container">
    <VueFlow
      fit-view-on-init
      class="my-flow"
      v-model="elements"
      @nodeClick="nodeClickHandler"
    >
      <Background />
    </VueFlow>
  </div>
</template>
 
 
<script lang="ts" setup name="DemoBpmn">
import "@vue-flow/core/dist/style.css";
import "@vue-flow/core/dist/theme-default.css";

import {
  Background,
} from "@vue-flow/additional-components";
import { VueFlow, useVueFlow } from "@vue-flow/core";
import { ref } from "vue";
import { useRouter } from "vue-router";
const router = useRouter();

const data = [
  { id: "1", label: "商户应用", position: { x: 250, y: -50 }, path: "/mch-app",},
  { id: "2", label: "收单商户", position: { x: 250, y: 25 }, path: "/mch-pay", },
  { id: "3", label: "门店管理", position: { x: 250, y: 100 }, path: "/shop", },
  { id: "4", label: "终端管理", position: { x: 100, y: 175 }, path: "/posInfo", },
  { id: "6", label: "终端操作员", position: { x: 100, y: 250 }, path: "/posTeller", },
  { id: "5", label: "二维码参数", position: { x: 400, y: 175 }, path: "/qrcode-params", },
  { id: "7", label: "二维码类型", position: { x: 400, y: 250 }, path: "/qrcode-url", },
  { id: "8", label: "二维码信息", position: { x: 400, y: 325 }, path: "/qrcode-info", },
  { id: "9", label: "语音播报设备", position: { x: 250, y: 400 }, path: "/print-device", },
  { id: "e1-2", source: "1", target: "2" },
  { id: "e2-3", source: "2", target: "3" },
  { id: "e3-4", source: "3", target: "4" },
  { id: "e3-5", source: "3", target: "5" },
  { id: "e4-6", source: "4", target: "6" },
  { id: "e5-7", source: "5", target: "7" },
  { id: "e7-8", source: "7", target: "8" },
  { id: "e8-9", source: "8", target: "9" },
  { id: "e6-9", source: "6", target: "9" },
];
let elements = ref(data);

const nodeClickHandler = (props: any) => {
  const node = props.node;
  router.push({
    path: node.path,
  });
};
</script>