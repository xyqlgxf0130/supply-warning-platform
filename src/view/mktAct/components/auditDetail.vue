<template>
  <div>
    <cu-descriptions
      :value="actInfo"
      :items="descCols"
      title="营销活动"
      :column="3"
    />
    <div
      style="
        color: #303133;
        font-size: 16px;
        font-weight: 700;
        margin-top: 10px;
      "
    >
      权益列表
    </div>
    <cu-table
      :columns="rightsCols"
      actionWidth="120px"
      :dataList="rightsData"
      :pagination="rightsOptions"
      :defaultExpandAll="true"
      @pagechange="getRightsData"
    >
    </cu-table>
    <div
      style="
        color: #303133;
        font-size: 16px;
        font-weight: 700;
        margin-top: 10px;
      "
    >
      立减列表
    </div>
    <cu-table
      :columns="reducesCols"
      actionWidth="120px"
      :dataList="reducesData"
      :pagination="reducesOptions"
      :defaultExpandAll="true"
      @pagechange="getReducesData"
    >
    </cu-table>
    <div
      style="
        color: #303133;
        font-size: 16px;
        font-weight: 700;
        margin-top: 10px;
      "
    >
      周期列表
    </div>
    <cu-table
      :columns="cyclesCols"
      actionWidth="120px"
      :dataList="cyclesData"
      :pagination="cyclesOptions"
      :defaultExpandAll="true"
      @pagechange="getCyclesData"
    >
    </cu-table>
  </div>
</template>
  
  <script lang="ts">
import { ref, defineComponent, watch, defineEmits, onMounted } from "vue";
import { refdata } from "@/hooks/refdata";
import {
  showFlags,
  useSubFlagType,
  useMultiFlagType,
  merFlags,
  actStatus,
  martekTypes,
  hdCycleFlags,
  otherType,
  subFlag,
  multiFlag,
  rightsTypes,
  calcTypes,
  giveTypes,
  cycleTypes,
  actCycles,
} from "@/api/cfg";
import {
  mktActDetail,
  getMktActInfo,
  getReduceInfo,
  getActCycleList,
} from "@/api/mktAct/mktAct";
import {
  DetailDataFace,
  MktActInfoFace,
  ReduceFace,
  CycleDataFace,
} from "@/interface/mktAct";
import jsonTool from "@/utils/jsonTool";
export default defineComponent({
  name: "auditDetail",
});
</script>
  
  <script lang="ts" setup>
const props = defineProps({
  actInfo: {
    type: Object,
    default: {},
  },
});
const rightsOptions = refdata.pageOptions();
const reducesOptions = refdata.pageOptions();
const cyclesOptions = refdata.pageOptions();
const rightsData = ref([] as DetailDataFace[]);
const reducesData = ref([] as ReduceFace[]);
const cyclesData = ref([] as CycleDataFace[]);
const descCols = refdata.columnsRef([
  { label: "运营机构", propName: "orgName", propCode: "orgCode" },
  { label: "受理机构", propName: "acqOrgName", propCode: "acqOrgCode" },
  { label: "营销模式", propName: "martekType", options: martekTypes },
  { label: "活动类型", propName: "actType" },
  { label: "活动名称", propName: "actName" },
  { label: "活动展示", propName: "showFlag", options: showFlags },
  { label: "活动范围", propName: "subFlag", options: subFlag },
  { label: "优先级", propName: "priority" },
  { label: "活动开始时间", propName: "start" },
  { label: "活动结束时间", propName: "exp" },
  { label: "活动叠加", propName: "multiFlag", options: multiFlag },
  { label: "商户控制类型", propName: "merFlag", options: merFlags },
  { label: "商户", propName: "merId" },
  { label: "活动状态", propName: "status", options: actStatus },
  { label: "周期控制", propName: "cycleFlag", options: hdCycleFlags },
  { label: "活动图片", propName: "actImg", imageProps: true, span: 3 },
  { label: "活动说明", propName: "memo", span: 3 },
  {
    label: "售价",
    propName: "salePrice",
    visible: (scope: any) => {
      return scope.martekType == "other";
    },
  },
  {
    label: "类型",
    propName: "type",
    options: otherType,
    visible: (scope: any) => {
      return scope.martekType == "other";
    },
  },
  {
    label: "appId",
    propName: "appId",
    visible: (scope: any) => {
      return scope.martekType == "other";
    },
  },
  {
    label: "跳转地址",
    propName: "turnUrl",
    span: 3,
    visible: (scope: any) => {
      return scope.martekType == "other";
    },
  },
  {
    label: "显示图片",
    propName: "titleImg",
    imageProps: true,
    span: 3,
    visible: (scope: any) => {
      return scope.martekType == "other";
    },
  },
]);
const rightsCols = refdata.columnsRef([
  {
    label: "权益名称",
    propName: "rightsName",
    width: "150px",
  },
  {
    label: "活动名称",
    propName: "actId",
    width: "200px",
  },
  {
    label: "权益类型",
    propName: "rightsType",
    options: rightsTypes,
    align: "center",
    width: "100px",
  },
  {
    label: "权益状态",
    propName: "status",
    align: "center",
    options: actStatus,
    width: "100px",
  },
  {
    label: "算法",
    propName: "calcType",
    align: "center",
    options: calcTypes,
    width: "100px",
  },
  {
    label: "券使用范围",
    propName: "useSubFlag",
    align: "center",
    options: useSubFlagType,
    width: "120px",
  },
  {
    label: "券使用条件",
    propName: "useCondition",
    width: "200px",
  },
  {
    label: "前置条件处理",
    propName: "calcCondition",
    width: "200px",
    overflow: true,
  },
  {
    label: "开始时间",
    propName: "useStart",
    width: "180px",
  },
  {
    label: "截止时间",
    propName: "useExp",
    width: "180px",
  },
  {
    label: "支持使用叠加",
    propName: "useMultiFlag",
    options: useMultiFlagType,
    align: "center",
    width: "120px",
  },
  {
    label: "活动优先级",
    propName: "usePriority",
    width: "110px",
  },
  {
    label: "赠送有效期标识",
    propName: "giveType",
    align: "center",
    options: giveTypes,
    width: "150px",
  },
  {
    label: "优惠有效期天数",
    propName: "giveDay",
    width: "150px",
  },
  {
    label: "更新时间",
    propName: "updTime",
    width: "180px",
  },
  {
    label: "更新人",
    propName: "updName",
  },
]);
const reducesCols = refdata.columnsRef([
  {
    label: "活动名称",
    propName: "actId",
  },
  {
    label: "概率值",
    propName: "probability",
  },
  {
    label: "最小立减金额",
    propName: "minReduAmt",
  },
  {
    label: "最大立减金额",
    propName: "maxReduAmt",
  },
]);
const cyclesCols = refdata.columnsRef([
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
const actInfo = ref({});
const rightsTableItems = jsonTool.arrayToJson(rightsCols.value, "propName");
const reducesTableItems = jsonTool.arrayToJson(reducesCols.value, "propName");

async function getOptions(val: any) {
  //获取活动表
  const options = await getMktActInfo<MktActInfoFace>(
    {},
    { page: 1, pageSize: 99 }
  );
  rightsTableItems.actId.options = reducesTableItems.actId.options =
    options.rows.map((item) => {
      return {
        label: item.actName,
        value: item.actId,
      };
    });
  getRightsData(val);
  getReducesData(val);
  getCyclesData(val);
}

async function getRightsData(val: string) {
  let { pageSize, current } = rightsOptions;
  let params = { pageSize, page: current };
  let data = await mktActDetail<DetailDataFace>({ actId: val }, params);
  rightsData.value = data.rows;
  rightsOptions.total = data.total;
}

async function getReducesData(val: string) {
  let { pageSize, current } = reducesOptions;
  let params = { pageSize, page: current };
  let data = await getReduceInfo<ReduceFace>({ actId: val }, params);
  reducesData.value = data.rows;
  reducesOptions.total = data.total;
}

async function getCyclesData(val: string) {
  let { pageSize, current } = cyclesOptions;
  let params = { pageSize, page: current };
  let data = await getActCycleList<CycleDataFace>({ actId: val }, params);
  cyclesData.value = data.rows;
  cyclesOptions.total = data.total;
}

watch(
  () => props.actInfo,
  (newValue) => {
    if (newValue.actId) {
      actInfo.value = newValue;
      getOptions(newValue.actId);
    }
  },
  { immediate: true }
);
</script>
  
  <style scoped>
</style>