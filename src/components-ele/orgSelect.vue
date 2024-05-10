<template>
  <span>
    <!-- <div class="tips-info" v-if="tips">
        <slot name="tips"></slot>
       </div> -->
    <el-tree-select
      style="min-width: 160px"
      :size="size ? size : 'small'"
      v-model="chkValue"
      :data="orgTree"
      :placeholder="placeholder"
      default-expand-all
      treeLine
      :disabled="disabled"
      :clearable="allowClear"
      filterable
      :props="fieldNames"
      check-strictly
      @change="onChange"
      @clear="onChange"
    >
      <template #default="{ node, data }">
        <span @click="onSelect(data.orgCode, data)">
          {{ node.label }}
          <span style="color: var(--el-text-color-secondary); font-size: 13px">
            【{{ data.orgCode }}】
          </span>
        </span>
      </template>
    </el-tree-select>
  </span>
</template>
<script lang="ts">
import { defineComponent } from "vue";
export default defineComponent({
  name: "orgSelect",
});
</script>
<script lang="ts" setup>
import { getOrgTree } from "@/api/base/org";
import { orgTableFace } from "@/interface/orgFace";
import { onMounted, ref, watch, computed, nextTick } from "vue";

const props = defineProps({
  /** 表格加载 */
  loading: {
    type: Boolean,
    default: false,
  },
  allowClear: {
    type: Boolean,
    default: true,
  },
  modelValue: {
    type: String,
    default: "",
  },
  size: {
    type: String,
    default: "small",
  },
  placeholder: {
    type: String,
    default: "请选择机构",
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  //tree数据
  data: {
    type: Array,
    default: [],
  },
  fieldNames: {
    type: Object,
    default: function () {
      return {
        children: "children",
        label: "orgName",
        key: "id",
        value: "orgCode",
      };
    },
  },
  /** 是否显示工具栏 */
  toolbar: {
    type: Boolean,
    default: true,
  },
  /** 是否显示操作提示 */
  tips: {
    type: Boolean,
    default: false,
  },
});
onMounted(() => {
  getOptions();
});
watch(
  () => props.data,
  (newValue: any) => {
    orgTree.value = newValue;
  }
);
var chkValue = computed({
  get: () => {
    return props.modelValue;
  },
  set: (code) => {
    // console.log("orgSelect.modelValue", code)
    emits("update:modelValue", code);
  },
});

const emits = defineEmits(["select", "change", "update:modelValue"]);
//const selectVal=ref()
const orgTree = ref();
async function getOptions() {
  orgTree.value = await getOrgTree<orgTableFace>({});
  //console.log("orgTree.value", orgTree.value)
  if (!props.allowClear && orgTree.value.length > 0) {
    let node = orgTree.value[0];
    //console.log("orgTree on select ", node)
    chkValue.value = node.orgCode;
    onChange(node.orgCode, node);
  }
  //$emit('update:data',orgTree.value)
  return orgTree;
}

function onChange(code: string, node: any) {
  // console.log("change==>", code, node);
  nextTick(() => {
    emits("change", code, node);
  });
}
function onSelect(code: string, node: any) {
  // console.log("onSelect==>", code, node);
  nextTick(() => {
    emits("select", code, node);
  });
}
const filterNode = (value: string, data: any) => {
  if (!value) return true;
  return data.label.includes(value);
};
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

.toolbar-search {
  margin-right: 10px;
}

:deep(.el-table td:not(.is-left)) {
  text-align: center;
}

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
</style>