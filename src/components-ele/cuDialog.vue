<template>
  <!-- :append-to-body="true" destroy-on-close :close-on-click-modal="false" -->
  <el-dialog
    :title="title"
    append-to-body
    @close="onCancel"
    v-model="props.visible"
    :close-on-click-modal="props.modal"
    :close-on-press-escape="props.escape"
    :width="width"
  >
    <slot></slot>
    <template #footer>
      <!-- @cancel="onCancel"   @ok="onOk"  -->
      <slot name="footer">
        <div :class="props.center ? 'footer-center' : ''">
          <!-- <button-grp v-bind="props" ></button-grp> -->
          <cu-button
            @click="onOk"
            type="primary"
            size="default"
            v-if="props.okText"
            :name="props.okName"
            >{{ okText }}</cu-button
          >
          <cu-button
            @click="onCancel"
            size="default"
            v-if="props.cancelText && props.ifShowCancel"
            >{{ cancelText }}</cu-button
          >
          <cu-button
            @click="onSlotFun"
            size="default"
            v-if="props.slotFunText"
            :name="props.slotName"
            >{{ slotFunText }}</cu-button
          >
          <cu-button
            v-print="props.printObj"
            size="primary"
            v-if="props.isprint"
            :name="props.printName"
            >打印</cu-button
          >
        </div>
      </slot>
    </template>
  </el-dialog>
</template>
<script lang="ts">
import { computed, defineComponent, ref, PropType } from "vue";
import { BtnFace } from "@/components/types/uiFace";

export default defineComponent({
  name: "cuDialog",
});
</script>

<script lang="ts" setup>
const props = defineProps({
  modal: {
    type: Boolean,
    default: true,
  },
  escape: {
    type: Boolean,
    default: true,
  },
  okName: {
    type: String,
  },
  slotName: {
    type: String,
  },
  printName: {
    type: String,
  },
  title: {
    type: String,
    default: "弹出操作",
  },
  /** 是否显示 */
  visible: {
    type: Boolean,
    default: false,
  },
  /** 是否居中 */
  center: {
    type: Boolean,
    default: false,
  },
  width: {
    type: String,
    default: "800px",
  },
  okText: {
    type: String,
    default: "确 定",
  },
  ifShowCancel: {
    type: Boolean,
    default: true,
  },
  cancelText: {
    type: String,
    default: "取 消",
  },
  slotFunText: {
    type: String,
  },
  isprint: {
    type: Boolean,
    default: false,
  },
  footer: {
    type: Array as PropType<BtnFace[]>,
  },
  fieldNames: {
    type: Object,
    default: () => {
      return {
        name: "name",
        label: "label",
      };
    },
  },
  printObj: {
    type: Object,
    default: () => {
      return {};
    },
  },
});

let btnOptions = new Map();
function getOption(key: any) {
  return btnOptions.get(key);
}
props.footer?.forEach((item: any) => {
  btnOptions.set(item[props.fieldNames.name], item);
  //console.log("=======tagOptions===========>", item)
});
const emits = defineEmits(["ok", "cancel", "slotFun"]);
function onOk(evt: any) {
  emits("ok", evt);
}
function onCancel(evt: any) {
  emits("cancel", evt);
}
function onSlotFun(evt: any) {
  emits("slotFun", evt);
}
</script>

<style scoped lang="less">
/** 操作提示样式 */
.tips-info {
  background: #fff;
  color: #31708f;
  padding: 1px 10px;
  margin-bottom: 10px;
  border-radius: 4px;
  h4 {
    font-weight: 500;
    line-height: 5px;
  }
  li {
    font-size: 12px;
  }
}
.footer-center {
  display: flex;
  justify-content: center;
}
</style>