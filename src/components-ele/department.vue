<template>
  <span>
    <el-tree-select
      style="min-width: 160px"
      :size="size ? size : 'small'"
      v-model="chkValue"
      :data="departmentTree"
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
        <span @click="onSelect(data.departNo, data)">
          {{ data.departName }}
          <span style="color: var(--el-text-color-secondary); font-size: 13px">
            【{{ data.departNo }}】
          </span>
        </span>
      </template>
    </el-tree-select>
  </span>
</template>
<script lang="ts">
import { defineComponent } from "vue";
export default defineComponent({
  name: "departmentSelect",
});
</script>
<script lang="ts" setup>
import { departTreeList } from "@/api/base/vipDepart";
import { vipDepartFace } from "@/interface/baseuserFace";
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
  departFlag: {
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
        label: "departName",
        key: "id",
        value: "departNo",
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
    departmentTree.value = newValue;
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
const departmentTree = ref();
async function getOptions() {
  let query: String = "";
  if (props.departFlag) query = props.departFlag;
  departmentTree.value = await departTreeList<vipDepartFace>({ query });
  //console.log("departmentTree.value", departmentTree.value)
  if (!props.allowClear && departmentTree.value.length > 0) {
    let node = departmentTree.value[0];
    //console.log("departmentTree on select ", node)
    chkValue.value = node.departNo;
    onChange(node.departNo, node);
  }
  //$emit('update:data',departmentTree.value)
  return departmentTree;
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