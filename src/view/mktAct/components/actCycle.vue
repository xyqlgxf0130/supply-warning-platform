<template>
  <div style="padding: 0 20px">
    <cu-form
      :form-items="fieldData"
      ref="editForm"
      :span="24"
      labelWidth="150px"
      btnHidden
    >
      <template #subBtn>
        <div
          style="
            margin-top: 10px;
            display: flex;
            justify-content: space-between;
            width: 100%;
          "
        >
          <div></div>
          <el-button type="primary" @click="handleOk">添加</el-button>
        </div>
      </template>
      <template #cycleSlot>
        <cu-table
          style="margin-left: -150px; overflow: auto"
          :columns="tableCols"
          actionWidth="120px"
          :dataList="tableData"
          :pagination="pageOptions"
          :loading="loading"
          :defaultExpandAll="true"
          @pagechange="getTableData"
        >
          <template #action="{ scope }">
            <button-grp>
              <cu-button
                @click="del(scope)"
                size="small"
                shape="round"
                iconName="del"
                color="blue"
              >
              </cu-button>
            </button-grp>
          </template>
        </cu-table>
      </template>
    </cu-form>
  </div>
</template>

<script lang="ts">
import { ref, defineComponent, watch, nextTick, onMounted } from "vue";
import { message, Modal } from "@/utils/ui";
import jsonTool from "@/utils/jsonTool";
import { refdata } from "@/hooks/refdata";
import {
  getMktActInfo,
  getActCycleList,
  addMktActCycle,
  delActCycle,
} from "@/api/mktAct/mktAct"; //接口
import { MktActInfoFace, CycleDataFace } from "@/interface/mktAct";
import { actStatus, cycleTypes, actCycles } from "@/api/cfg";

export default defineComponent({
  name: "actCycle",
});
</script>

<script lang="ts" setup>
const props = defineProps({
  isAddFlow: {
    type: Number,
    default: -1,
  },
  actId: {
    type: String,
    default: "",
  },
});
const tableCols = refdata.columnsRef([
  {
    label: "活动名称",
    propName: "actName",
    width: "150px",
  },
  {
    label: "周期类型",
    propName: "cycleType",
    options: cycleTypes,
    width: "150px",
  },
  {
    label: "活动周期",
    propName: "actCycle",
    options: actCycles,
    width: "150px",
  },
  {
    label: "周期数",
    propName: "cycleNum",
    width: "150px",
  },
  {
    label: "总额控制",
    propName: "cycleJson",
    width: "150px",
  },
  {
    label: "活动状态",
    propName: "status",
    options: actStatus,
    width: "100px",
  },
  {
    label: "更新人",
    propName: "updName",
  },
  {
    label: "更新时间",
    propName: "updTime",
    width: "180px",
  },
]);
const fieldData = refdata.itemsRef([
  {
    dividerProps: {},
    label: "基础信息",
    propName: "divider",
    span: 24,
  },
  {
    selectProps: {},
    label: "活动名称",
    propName: "actId",
    placeholder: "请选择活动名称",
    span: 12,
    rules: [
      {
        required: true,
        message: "请选择活动名称",
      },
    ],
    disabled: true,
  },
  {
    selectProps: {},
    label: "周期类型",
    propName: "cycleType",
    options: cycleTypes,
    placeholder: "请选择周期类型",
    span: 12,
    rules: [
      {
        required: true,
        message: "请选择周期类型",
      },
    ],
  },
  {
    selectProps: {},
    label: "活动周期",
    propName: "actCycle",
    options: actCycles,
    placeholder: "请选择活动周期",
    span: 12,
    rules: [
      {
        required: true,
        message: "请选择活动周期",
      },
    ],
  },
  {
    numberProps: {},
    label: "周期数",
    propName: "cycleNum",
    placeholder: "请输入周期数",
    rules: [
      {
        required: true,
        message: "请输入周期数",
      },
    ],
    span: 12,
  },
  {
    numberProps: {},
    label: "金额",
    propName: "amt",
    placeholder: "请输入金额",
    span: 12,
  },

  {
    numberProps: {},
    label: "次数",
    propName: "cnt",
    placeholder: "请输入次数",
    span: 12,
  },
  {
    numberProps: {},
    label: "数量",
    propName: "num",
    placeholder: "请输入数量",
    span: 12,
  },
  {
    selectProps: {},
    label: "活动状态",
    propName: "status",
    options: actStatus,
    placeholder: "请选择活动状态",
    defaultValue: "S",
    disabled: true,
    span: 12,
    rules: [
      {
        required: true,
        message: "请选择活动状态",
      },
    ],
  },
  {
    slot: "subBtn",
  },
  {
    dividerProps: {},
    label: "周期列表",
    propName: "cycleList",
    span: 24,
  },
  {
    slot: "cycleSlot",
  },
]);
const editForm = ref<null | HTMLFormElement>(null);
const cycleFormItems = jsonTool.arrayToJson(fieldData.value, "propName");
const actId = ref("");
const tableData = ref([] as CycleDataFace[]);
const loading = ref(false);
const pageOptions = refdata.pageOptions();

async function getOptions() {
  //获取活动表
  const options = await getMktActInfo<MktActInfoFace>(
    {},
    { page: 1, pageSize: 99 }
  );
  //获取权益列表
  let ActIdItem = cycleFormItems.actId;
  ActIdItem.options = options.rows.map((item) => {
    return {
      label: item.actName,
      value: item.actId,
    };
  });
}

function handleOk(e: HTMLElement) {
  //启动from表单里的提交onFormListChange回调处理方法
  if (editForm.value) {
    editForm.value.submitForm(onFormListChange);
  }
}

function onFormListChange(queryParams: CycleDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams);

  let cycle = {
    amt: params.amt ? params.amt.toString() : "",
    cnt: params.cnt ? params.cnt.toString() : "",
    num: params.num ? params.num.toString() : "",
  };
  params.cycleJson = JSON.stringify(jsonTool.trim(cycle));
  delete params.id;
  addMktActCycle(params).then((res) => {
    message.success("新增成功");
    if (editForm.value) {
      editForm.value.resetForm();
      editForm.value.setFormVal({
        actId: actId.value,
      });
    }
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await getActCycleList<CycleDataFace>(
    { actId: actId.value },
    params
  );
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function del(row: CycleDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delActCycle(row.id).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

watch(
  () => props.isAddFlow,
  (newValue) => {
    if (newValue) {
      fieldData.value.forEach((item) => {
        if (item.propName == "actId") {
          item.disabled = true;
        }
      });
    }
  },
  { immediate: true }
);

watch(
  () => props.actId,
  (newValue) => {
    nextTick(() => {
      actId.value = newValue;
      if (editForm.value) {
        editForm.value.setFormVal({
          actId: newValue,
        });
      }
      getTableData();
    });
  },
  { immediate: true }
);

onMounted(() => {
  getOptions();
});
</script>

<style scoped>
</style>