<template>
  <el-popover
    popper-class="icon"
    placement="right"
    width="400"
    height="200"
    trigger="click"
  >
    <ul class="ul-icon">
      <li
        v-for="icon in incondata"
        :key="icon"
        class="li-icon"
        @click="geticon(icon)"
      >
        <i class="i-icon-choose" :class="icon" />
        <svg-icon :name="icon" style="height: 30px; width: 16px" />
      </li>
    </ul>
    <template #reference>
      <el-input
        v-model="chkValue"
        clearable
        class="inputsize"
        @focus="iconChoose"
        :placeholder="placeholder"
      >
      </el-input>
    </template>
  </el-popover>
</template>
<script lang="ts">
import { defineComponent, ref, computed } from "vue";
import icons from "@/components/requireIcon";
export default defineComponent({
  name: "iconPopup",
});
</script>
<script lang="ts" setup>
const props = defineProps({
  placeholder: {
    type: String,
    default: "请选择图标",
  },
  modelValue: {
    type: String,
    default: "",
  },
});

const incondata = ref([] as any);
var chkValue = computed({
  get: () => {
    return props.modelValue;
  },
  set: (code) => {
    emits("update:modelValue", code);
  },
});

const emits = defineEmits(["update:modelValue"]);
function iconChoose() {
  incondata.value = [...icons];
}

function geticon(icon: string) {
  chkValue.value = icon;
}
</script>
  
<style scoped lang="less">
li {
  list-style: none;
}
.ul-icon {
  display: flex;
  flex-wrap: wrap;
  padding: 5px 0;
  margin: 0;
  justify-content: center;
}
.ul-icon {
  .li-icon {
    width: 44px;
    height: 44px;
    text-align: center;
    line-height: 44px;
    i {
      font-size: 18px;
    }
  }
  .li-icon:hover {
    background-color: #f1f3f4;
  }
}
</style>