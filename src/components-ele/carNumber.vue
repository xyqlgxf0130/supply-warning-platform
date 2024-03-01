<template>
  <div>
    <el-popover
      ref="popover"
      width="470"
      popper-class="car_no_popover"
      v-model:visible="visible"
      trigger="click"
    >
      <template #reference>
        <el-input
          v-popover:popover
          clearable
          v-model="carNo"
          readonly
          placeholder="车牌号"
        />
      </template>

      <div class="row_div">
        <div class="every_div" v-for="item in area">
          <el-button type="info" plain @click="selectCarNo(item)">{{
            item
          }}</el-button>
        </div>
      </div>
      <div class="row_div">
        <div class="every_div" v-for="item in areaLetter">
          <el-button type="info" plain @click="selectCarNo(item)">{{
            item
          }}</el-button>
        </div>
      </div>
      <!-- <div class="row_div">
        <div class="every_div" v-for="item in areaDigit">
          <el-button type="info" plain @click="selectCarNo(item)">{{
            item
          }}</el-button>
        </div>
      </div> -->
      <div class="btn_div" style="margin-top: 10px">
        <el-button type="primary" @click="backBtnHandle">
          <el-icon><Back /></el-icon>
        </el-button>
        <el-button type="primary" size="mini" @click="visible = false"
          >确认</el-button
        >
        <el-button type="primary" size="mini" @click="clearBtnHandle"
          >清除</el-button
        >
      </div>
    </el-popover>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, watch, computed, nextTick } from "vue";
import { usePermissionStore } from "@/store/permission";
import { message } from "@/utils/ui";
export default defineComponent({
  name: "carNumber",
});
</script>

<script lang="ts" setup>
const props = defineProps({
  value: {
    type: Boolean,
  },
  modelValue: {
    type: String,
  },
});
const visible = ref(false);
const carNo: any = ref("");
const area = ref([
  "粤",
  "京",
  "冀",
  "沪",
  "津",
  "晋",
  "蒙",
  "辽",
  "吉",
  "黑",
  "苏",
  "浙",
  "皖",
  "闽",
  "赣",
  "鲁",
  "豫",
  "鄂",
  "湘",
  "桂",
  "琼",
  "渝",
  "川",
  "贵",
  "云",
  "藏",
  "陕",
  "甘",
  "青",
  "宁",
  "新",
  "挂",
  "港",
  "学",
  "领",
  "警",
  "澳",
]);
const areaLetter = ref([
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "J",
  "K",
  "L",
  "M",
  "N",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "0",
]);
let emits = defineEmits(["update:modelValue"]);

function selectCarNo(item: any) {
  if (carNo.value.length < 8) {
    carNo.value = carNo.value + item;
    emits("update:modelValue", carNo.value);
  }
}

function backBtnHandle() {
  if (carNo.value && carNo.value.length > 0) {
    carNo.value = carNo.value.substring(0, carNo.value.length - 1);
    emits("update:modelValue", carNo.value);
  }
}

function clearBtnHandle() {
  carNo.value = "";
  emits("update:modelValue", carNo.value);
}

watch(
  () => props.modelValue,
  (newValue) => {
    nextTick(() => {
      carNo.value = newValue;
    });
  },
  { immediate: true }
);
</script>


<style lang="less" scoped>
.car_no_popover {
  margin-top: 18px !important;
  .row_div {
    display: flex;
    flex-wrap: wrap;

    .btn_div {
      position: absolute;
      right: 13px;
      bottom: 11px;
      button {
        height: 22px;
        padding: 4px 13px;
      }
    }
  }

  .every_div {
    margin-left: 4px;
    margin-top: 4px;

    button {
      width: 30px;
      cursor: pointer;
    }
  }
}
</style>

