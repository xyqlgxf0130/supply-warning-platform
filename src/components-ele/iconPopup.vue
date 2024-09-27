<template>
  <el-popover
    popper-class="icon"
    placement="bottom"
    width="480"
    trigger="click"
    style="height: 200px"
    ref="popoverRef"
  >
    <ul class="ul-icon">
      <li
        v-for="icon in displayedIcons"
        :key="icon"
        class="li-icon"
        @click="geticon(icon)"
      >
        <i class="i-icon-choose" :class="icon" />
        <svg-icon :name="icon" style="height: 30px; width: 16px" />
      </li>
    </ul>
    <el-pagination
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      :current-page="currentPage"
      :page-size="pageSize"
      layout="total, prev, pager, next"
      :total="incondata.length"
    />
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
const currentPage = ref(1);
const pageSize = ref(50);
const popoverRef = ref(null);
const incondata = ref([] as any);
var chkValue = computed({
  get: () => {
    return props.modelValue;
  },
  set: (code) => {
    emits("update:modelValue", code);
  },
});

const displayedIcons = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return incondata.value.slice(start, end);
});

const emits = defineEmits(["update:modelValue"]);
function iconChoose() {
  incondata.value = [...icons];
}

function geticon(icon: string) {
  chkValue.value = icon;
  popoverRef.value?.hide();
}

function handleSizeChange(val: number) {
  pageSize.value = val;
}
function handleCurrentChange(val: number) {
  currentPage.value = val;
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