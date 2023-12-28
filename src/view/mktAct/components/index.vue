<template>
  <div>
    <el-steps :active="active" finish-status="success">
      <el-step title="营销活动" />
      <el-step title="活动详情" />
      <el-step title="营销周期" v-if="info.cycleFlag == 'Y'" />
    </el-steps>
    <act-info
      v-if="active == 0"
      :isAddFlow="props.isAddFlow"
      :act_id="act_id"
      ref="actInfoRef"
      v-model:value="infoStr"
    ></act-info>
    <act-detail
      v-else-if="active == 1"
      :isAddFlow="props.isAddFlow"
      :actId="info.actId"
      :actType="info.actType"
      ref="actDetailRef"
    ></act-detail>
    <act-cycle
      v-else-if="active == 2"
      :isAddFlow="props.isAddFlow"
      :actId="info.actId"
      ref="actCycyleRef"
    ></act-cycle>
    <div style="float: right">
      <el-button
        style="margin-top: 10px"
        type="primary"
        @click="up"
        v-if="active != 0"
        >上一步</el-button
      >
      <el-button style="margin-top: 10px" type="primary" @click="next">{{
        (info.cycleFlag == "N" && active == 1) || active == 2
          ? "确定"
          : "下一步"
      }}</el-button>
    </div>
  </div>
</template>

<script lang="ts">
import { ref, defineComponent, watch, defineEmits } from "vue";
import actInfo from "./actInfo.vue";
import actDetail from "./actDetail.vue";
import actCycle from "./actCycle.vue";
export default defineComponent({
  name: "cuSteps",
});
</script>

<script lang="ts" setup>
const props = defineProps({
  act_id: {
    type: String,
    default: "",
  },
  isAddFlow: {
    type: Number,
    default: -1,
  },
  isActive: {
    type: Number,
    default: 0,
  },
});
const actInfoRef = ref<null | HTMLFormElement>(null);
const active = ref();
const infoStr = ref("");
const info = ref({} as any);
const act_id = ref("");

const emit = defineEmits(["close"]);
const next = () => {
  if (active.value == 0) {
    if (actInfoRef.value) {
      actInfoRef.value.handleOk();
    }
  } else if (active.value == 1) {
    if (info.value.cycleFlag == "Y") {
      active.value++;
    } else {
      emit("close");
    }
  } else {
    emit("close");
  }
};

const up = () => {
  active.value--;
};

watch(infoStr, (newValue: any) => {
  console.log("newValue", newValue);
  info.value = newValue;
  if (newValue.actId) {
    active.value++;
  }
});

watch(
  () => props.isActive,
  (newValue) => {
    active.value = newValue;
  },
  { immediate: true }
);

watch(
  () => props.act_id,
  (newValue) => {
    if (newValue) {
      act_id.value = newValue;
    }
  },
  { immediate: true }
);
</script>

<style scoped>
</style>