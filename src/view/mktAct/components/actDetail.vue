<template>
  <div style="padding: 0 20px">
    <cu-form
      :form-items="fieldData"
      ref="editForm"
      :span="24"
      labelWidth="150px"
      btnHidden
    >
      <template #actMemo>
        <div style="display: flex; align-items: flex-start; margin-left: -74px">
          <div style="width: 86px">活动说明</div>
          <rich-Editor v-model="rtext" :height="400"></rich-Editor>
        </div>
      </template>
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
          <el-button
            type="primary"
            @click="handleOk"
            :disabled="actType == 'turntable' && tableData.length == 8"
            >添加</el-button
          >
        </div>
      </template>
      <template #rightsSlot>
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
          <template #actId="{ scope }">
            <cu-tag
              :options="actTableItems.actId.options"
              :value="scope.actId"
            ></cu-tag>
          </template>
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
      <!-- 立减 -->
      <template #reduceSlot v-if="rightsType == 'reduce'">
        <cu-table
          style="margin-left: -150px; overflow: auto"
          :columns="reduceCols"
          actionWidth="120px"
          :dataList="reduceData"
          :pagination="reducePageOptions"
          :loading="reduceLoading"
          :defaultExpandAll="true"
          @pagechange="getReduceData"
        >
          <template #actId="{ scope }">
            <cu-tag
              :options="reduceItems.actId.options"
              :value="scope.actId"
            ></cu-tag>
          </template>
          <template #action="{ scope }">
            <button-grp>
              <cu-button
                @click="delRedu(scope)"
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
import richEditor from "@/components/editorTiny.vue";
import { ref, defineComponent, watch, nextTick, onMounted } from "vue";
import { message, Modal } from "@/utils/ui";
import jsonTool from "@/utils/jsonTool";
import { refdata } from "@/hooks/refdata";
import {
  getMktActInfo,
  mktActDetail,
  addMktActDetail,
  delMktActDetail,
  uploadImage,
  getActInfo,
  getReduceInfo,
  addReduce,
  delReduce,
} from "@/api/mktAct/mktAct";
import {
  MktActInfoFace,
  DetailDataFace,
  InfoFace,
  ActInfoFace,
  calcTypeFace,
  ReduceFace,
} from "@/interface/mktAct";
import {
  rightsTypes,
  actStatus,
  calcTypes,
  useSubFlagType,
  useMultiFlagType,
  giveTypes,
  subFlag,
  multiFlag,
  usePoint,
  calcParams,
} from "@/api/cfg";

export default defineComponent({
  name: "actDetail",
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
  actType: {
    type: String,
    default: "",
  },
});
const reduceCols = refdata.columnsRef([
  {
    label: "活动名称",
    propName: "actId",
    slot: "actId",
    width: "200px",
  },
  {
    label: "概率值",
    propName: "probability",
    width: "200px",
  },
  {
    label: "最小立减金额",
    propName: "minReduAmt",
    width: "200px",
  },
  {
    label: "最大立减金额",
    propName: "maxReduAmt",
    width: "200px",
  },
]);
const tableCols = refdata.columnsRef([
  {
    label: "权益名称",
    propName: "rightsName",
    width: "150px",
  },
  {
    label: "活动名称",
    propName: "actId",
    slot: "actId",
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
    span: 8,
    rules: [
      {
        required: true,
        message: "请选择活动名称",
      },
    ],
    disabled: true,
    // onChange: getActType,
  },
  {
    selectProps: {},
    label: "权益类型",
    propName: "rightsType",
    options: rightsTypes,
    placeholder: "请选择权益类型",
    span: 8,
    rules: [
      {
        required: true,
        message: "请选择权益类型",
      },
    ],
    onChange: showSomeInfo,
  },
  {
    inputProps: {},
    label: "权益名称",
    propName: "rightsName",
    placeholder: "请输入权益名称",
    rules: [
      {
        required: true,
        message: "请输入权益名称",
      },
    ],
    span: 8,
  },
  {
    selectProps: {},
    label: "权益状态",
    propName: "status",
    options: actStatus,
    placeholder: "请选择权益状态",
    span: 8,
    defaultValue: "S",
    disabled: true,
    rules: [
      {
        required: true,
        message: "请选择权益状态",
      },
    ],
  },
  {
    radioBtn: {},
    label: "是否白名单",
    propName: "whiteList",
    options: usePoint,
    span: 8,
    defaultValue: "1",
    rules: [
      {
        required: true,
        message: "请选择是否白名单",
      },
    ],
  },
  {
    inputProps: {},
    label: "权益第三方活动id",
    propName: "otherActId",
    placeholder: "请输入权益第三方活动id",
    span: 8,
  },
  {
    datePicker: {
      isRange: true,
      showTime: true,
    },
    label: "权益活动时间范围",
    propName: "txntimeRange1",
    propNames: {
      start: "startString",
      end: "expString",
    },
    placeholder: "权益活动时间范围",
    span: 16,
    rules: [
      {
        required: true,
        message: "请选择权益活动时间范围",
      },
    ],
  },
  {
    selectProps: {},
    label: "算法",
    propName: "calcType",
    options: calcTypes,
    placeholder: "请选择算法名称",
    span: 8,
    rules: [
      {
        required: true,
        message: "请选择算法名称",
      },
    ],
    visible: (scope: any) => {
      return scope.rightsType != "none";
    },
  },
  {
    numberProps: {
      min: 0,
    },
    label: "起始金额",
    propName: "startAmt",
    placeholder: "起始金额",
    rules: [
      {
        required: true,
        message: "请输入起始金额",
      },
    ],
    span: 8,
    visible: (scope: any) => {
      return (
        scope.rightsType == "discount" ||
        scope.rightsType == "check" ||
        scope.rightsType == "reduce"
      );
    },
  },
  {
    uploadProps: {
      uploadMethod: uploadImage,
      maxCount: 1,
      listType: "banner",
      showFileList: false,
      multiple: true,
    },
    label: "权益图片",
    propName: "rightsImg",
    placeholder: "请上传权益图片",
    span: 24,
  },
  {
    propName: "memo",
    slot: "actMemo",
  },
  {
    dividerProps: {},
    label: "转盘活动信息",
    propName: "turntableDivider",
    span: 24,
    visible: false,
  },
  {
    numberProps: {
      min: 0,
    },
    label: "排序",
    propName: "sort",
    placeholder: "排序",
    rules: [
      {
        required: true,
        message: "请输入排序",
      },
    ],
    span: 8,
    visible: false,
  },
  {
    numberProps: {
      min: 0,
    },
    label: "库存",
    propName: "stock",
    placeholder: "库存",
    rules: [
      {
        required: true,
        message: "请输入库存",
      },
    ],
    span: 8,
    visible: false,
  },
  {
    numberProps: {
      min: 0,
      max: 100,
    },
    label: "中奖率",
    propName: "actChance",
    placeholder: "中奖率",
    rules: [
      {
        required: true,
        message: "请输入中奖率",
      },
    ],
    span: 8,
    visible: false,
  },
  {
    dividerProps: {},
    label: "立减信息",
    propName: "reduceDivider",
    span: 24,
    visible: (scope: any) => {
      return scope.rightsType == "reduce";
    },
  },
  // {
  //   numberProps: {
  //     min: 0,
  //   },
  //   label: "最大优惠金额",
  //   propName: "giveMaxLj",
  //   placeholder: "最大优惠金额",
  //   rules: [
  //     {
  //       required: true,
  //       message: "请输入最大优惠金额",
  //     },
  //   ],
  //   span: 8,
  //   visible: (scope: any) => {
  //     return scope.rightsType == "reduce";
  //   },
  // },
  {
    numberProps: {
      min: 0,
    },
    label: "最小立减金额",
    propName: "minReduAmt",
    placeholder: "最小立减金额",
    rules: [
      {
        required: true,
        message: "请输入最小立减金额",
      },
    ],
    span: 8,
    visible: (scope: any) => {
      return scope.rightsType == "reduce";
    },
  },
  {
    numberProps: {
      min: 0,
    },
    label: "最大立减金额",
    propName: "maxReduAmt",
    placeholder: "最大立减金额",
    rules: [
      {
        required: true,
        message: "请输入最大立减金额",
      },
    ],
    span: 8,
    visible: (scope: any) => {
      return scope.rightsType == "reduce";
    },
  },
  {
    numberProps: {
      max: 1,
      min: 0.0001,
      step: 0.0001,
      precision: 4,
    },
    label: "概率",
    propName: "probability",
    placeholder: "请输入概率",
    rules: [
      {
        required: true,
        message: "请输入概率",
      },
    ],
    span: 8,
    visible: (scope: any) => {
      return scope.rightsType == "reduce";
    },
  },
  {
    dividerProps: {},
    label: "打折信息",
    propName: "disDivider",
    span: 24,
    visible: (scope: any) => {
      return scope.rightsType == "discount";
    },
  },
  {
    numberProps: {
      max: 9.99,
      min: 1,
      step: 0.01,
      precision: 2,
    },
    label: "折扣",
    propName: "discount",
    placeholder: "请输入折扣",
    rules: [
      {
        required: true,
        message: "请输入折扣",
      },
    ],
    span: 8,
    visible: (scope: any) => {
      return scope.rightsType == "discount";
    },
  },
  {
    numberProps: {
      min: 0,
    },
    label: "最大优惠金额",
    propName: "giveMax",
    placeholder: "最大优惠金额",
    span: 8,
    visible: (scope: any) => {
      return scope.rightsType == "discount";
    },
  },
  {
    dividerProps: {},
    label: "积分信息",
    propName: "pointDivider",
    span: 24,
    visible: (scope: any) => {
      return scope.rightsType == "point" || scope.rightsType == "pointSign";
    },
  },
  {
    numberProps: {
      min: 0,
    },
    label: "初始分值",
    propName: "initPoint",
    placeholder: "初始分值",
    rules: [
      {
        required: true,
        message: "请输入初始分值",
      },
    ],
    span: 8,
    visible: (scope: any) => {
      return scope.rightsType == "pointSign";
    },
  },
  {
    numberProps: {
      min: 0,
    },
    label: "连续分值",
    propName: "stepPoint",
    placeholder: "连续分值",
    rules: [
      {
        required: true,
        message: "请输入连续分值",
      },
    ],
    span: 8,
    visible: (scope: any) => {
      return scope.rightsType == "pointSign";
    },
  },
  {
    numberProps: {
      min: 0,
    },
    label: "最大分值",
    propName: "maxPoint",
    placeholder: "最大分值",
    rules: [
      {
        required: true,
        message: "请输入最大分值",
      },
    ],
    span: 8,
    visible: (scope: any) => {
      return scope.rightsType == "pointSign";
    },
  },
  {
    numberProps: {
      min: 0,
    },
    label: "积分数值",
    propName: "point",
    placeholder: "积分数值",
    rules: [
      {
        required: true,
        message: "请输入积分数值",
      },
    ],
    span: 8,
    visible: (scope: any) => {
      return scope.rightsType == "point";
    },
  },
  {
    dividerProps: {},
    label: "赠券信息",
    propName: "couponDivider",
    span: 24,
    visible: (scope: any) => {
      return (
        scope.rightsType == "gift" ||
        scope.rightsType == "coupon" ||
        scope.rightsType == "preCoupon" ||
        scope.rightsType == "preGift"
      );
    },
  },
  {
    numberProps: {
      min: 0,
    },
    label: "金额",
    propName: "amtValue",
    placeholder: "金额",
    rules: [
      {
        required: true,
        message: "请输入金额",
      },
    ],
    span: 8,
    visible: (scope: any) => {
      return (
        scope.rightsType == "gift" ||
        scope.rightsType == "coupon" ||
        scope.rightsType == "preCoupon" ||
        scope.rightsType == "preGift"
      );
    },
  },
  {
    selectProps: {},
    label: "券使用范围",
    propName: "useSubFlag",
    options: subFlag,
    placeholder: "请选择券使用范围",
    span: 8,
    defaultValue: "Y",
    rules: [
      {
        required: true,
        message: "请选择券使用范围",
      },
    ],
    visible: (scope: any) => {
      return (
        scope.rightsType == "gift" ||
        scope.rightsType == "coupon" ||
        scope.rightsType == "preCoupon" ||
        scope.rightsType == "preGift"
      );
    },
  },
  {
    radioBtn: {},
    label: "券使用叠加",
    propName: "useMultiFlag",
    options: multiFlag,
    defaultValue: "Y",
    span: 8,
    visible: (scope: any) => {
      return (
        scope.rightsType == "gift" ||
        scope.rightsType == "coupon" ||
        scope.rightsType == "preCoupon" ||
        scope.rightsType == "preGift"
      );
    },
  },
  {
    numberProps: {
      min: 1,
    },
    label: "优先级",
    propName: "usePriority",
    placeholder: "请填写优先级",
    span: 8,
    rules: [
      {
        required: true,
        message: "请填写优先级",
      },
    ],
    visible: (scope: any) => {
      return (
        scope.rightsType == "gift" ||
        scope.rightsType == "coupon" ||
        scope.rightsType == "preCoupon" ||
        scope.rightsType == "preGift"
      );
    },
  },
  // {
  //   selectProps: {},
  //   label: "换算条件",
  //   propName: "calcParam",
  //   options: calcParams,
  //   placeholder: "请选择换算条件",
  //   span: 8,
  //   defaultValue: "txnAmt",
  //   rules: [
  //     {
  //       required: true,
  //       message: "请选择换算条件",
  //     },
  //   ],
  //   visible: (scope: any) => {
  //     return (
  //       scope.rightsType == "gift" ||
  //       scope.rightsType == "coupon" ||
  //       scope.rightsType == "preCoupon" ||
  //       scope.rightsType == "preGift"
  //     );
  //   },
  // },
  {
    numberProps: {
      min: 1,
    },
    label: "有效期时间",
    propName: "giveDay",
    span: 8,
    placeholder: "赠送有效期时间",
    visible: (scope: any) => {
      return (
        scope.rightsType == "gift" ||
        scope.rightsType == "coupon" ||
        scope.rightsType == "preCoupon" ||
        scope.rightsType == "preGift"
      );
    },
  },
  {
    selectProps: {},
    label: "有效期标识",
    propName: "giveType",
    options: giveTypes,
    placeholder: "赠送有效期标识",
    span: 8,
    visible: (scope: any) => {
      return (
        scope.rightsType == "gift" ||
        scope.rightsType == "coupon" ||
        scope.rightsType == "preCoupon" ||
        scope.rightsType == "preGift"
      );
    },
  },
  {
    datePicker: {
      isRange: true,
      showTime: true,
    },
    label: "活动时间范围",
    propName: "txntimeRange2",
    propNames: {
      start: "startTime",
      end: "expTime",
    },
    placeholder: "时间范围",
    span: 16,
    visible: (scope: any) => {
      return (
        scope.rightsType == "gift" ||
        scope.rightsType == "coupon" ||
        scope.rightsType == "preCoupon" ||
        scope.rightsType == "preGift"
      );
    },
  },
  {
    numberProps: {
      min: 0,
    },
    label: "起始金额",
    propName: "startAmt",
    placeholder: "起始金额",
    rules: [
      {
        required: true,
        message: "请输入起始金额",
      },
    ],
    span: 8,
    visible: (scope: any) => {
      return (
        scope.rightsType == "gift" ||
        scope.rightsType == "coupon" ||
        scope.rightsType == "preCoupon" ||
        scope.rightsType == "preGift"
      );
    },
  },
  {
    numberProps: {
      min: 0,
    },
    label: "使用起始金额",
    propName: "useStartAmt",
    placeholder: "使用起始金额",
    rules: [
      {
        required: true,
        message: "请输入使用起始金额",
      },
    ],
    span: 8,
    visible: (scope: any) => {
      return (
        scope.rightsType == "gift" ||
        scope.rightsType == "coupon" ||
        scope.rightsType == "preCoupon" ||
        scope.rightsType == "preGift"
      );
    },
  },
  {
    slot: "subBtn",
  },
  {
    dividerProps: {},
    label: "权益列表",
    propName: "rightsList",
    span: 24,
  },
  {
    slot: "rightsSlot",
  },
  {
    dividerProps: {},
    label: "立减列表",
    propName: "reduceList",
    span: 24,
    visible: (scope: any) => {
      return scope.rightsType == "reduce";
    },
  },
  {
    slot: "reduceSlot",
  },
]);
const editForm = ref<null | HTMLFormElement>(null);
const actFormItems = jsonTool.arrayToJson(fieldData.value, "propName");
const actTableItems = jsonTool.arrayToJson(tableCols.value, "propName");
const reduceItems = jsonTool.arrayToJson(reduceCols.value, "propName");
const loading = ref(false);
const reduceLoading = ref(false);
const pageOptions = refdata.pageOptions();
const reducePageOptions = refdata.pageOptions();
const tableData = ref([] as DetailDataFace[]);
const reduceData = ref([] as ReduceFace[]);
const actId = ref("");
const actType = ref("");
const rtext = ref("");

function handleOk(e: HTMLElement) {
  //启动from表单里的提交editFormChange回调处理方法
  if (editForm.value) {
    editForm.value.submitForm(onFormListChange);
  }
}

function onFormListChange(queryParams: DetailDataFace) {
  console.log("queryParams", queryParams);
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams);
  params.memo = rtext.value;
  const { startAmt, rightsType } = params;
  let info: InfoFace = {};
  let coupon: any = {};
  if (startAmt) {
    info.startAmt = startAmt;
  }
  switch (rightsType) {
    case "discount":
      info["discount"] = params.discount;
      info["giveMax"] = params.giveMax;
      break;
    case "point":
      info["point"] = params.point;
      break;
    case "pointSign":
      info["initPoint"] = params.initPoint;
      info["stepPoint"] = params.stepPoint;
      info["maxPoint"] = params.maxPoint;
      break;
    case "gift":
    case "coupon":
    case "preCoupon":
    case "preGift":
      info["amtValue"] = params.amtValue;
      coupon["startAmt"] = params.useStartAmt;
      // params.useCondition = JSON.stringify(params.startAmt);
      break;
    case "reduce":
      // info["giveMax"] = params.giveMaxLj;
      break;
  }
  info["whiteList"] = params.whiteList;
  params.calcCondition = JSON.stringify(info);
  params.useCondition = JSON.stringify(coupon);
  let val = {
    actId: params.actId,
    maxReduAmt: params.maxReduAmt,
    minReduAmt: params.minReduAmt,
    probability: params.probability,
  };
  addMktActDetail(params).then((res: any) => {
    if (params.rightsType == "reduce") {
      addRedu(val);
    } else {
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
    }
  });
}

function addRedu(val: any) {
  addReduce(val).then((res: any) => {
    message.success("新增成功");
    if (editForm.value) {
      editForm.value.resetForm();
      editForm.value.setFormVal({
        actId: actId.value,
      });
    }
    setTimeout(() => {
      getTableData();
      getReduceData();
    }, 1000);
  });
}

// async function getActType(value: string) {
//   // 查询所属类型
//   let actInfo = await getActInfo<ActInfoFace>({ actId: value });
//   let actType = actInfo.mktActInfo.actType;
//   if (actType === "turntable") {
//     showturntable(true);
//   } else {
//     showturntable(false);
//   }
// }

// function showturntable(value: boolean) {
//   const { turntableDivider, sort, stock, actChance } = actFormItems;
//   const visible = value ? true : false;
//   nextTick(() => {
//     turntableDivider.visible = visible;
//     sort.visible = visible;
//     stock.visible = visible;
//     actChance.visible = visible;
//   });
// }

// 几种rightsType的input显示总体控制
const rightsType = ref("");
function showSomeInfo(value: string) {
  rightsType.value = value;
  // 关于 算法部分(calcType)的显示
  showCalcType(value);
  if (value == "reduce") {
    getReduceData();
  }
}

/**
 * 逻辑梳理
 * 1. 权益型(rightsType) == 打折(discount) 时  算法部分(calcType) 只能显示打折(discount)
 * 2. 权益型(rightsType) == 积分(point) 时  算法部分(calcType) 只能显示固定积分(fixPoint)+阶梯积(stepPoint)
 * 3. 权益型(rightsType) == 赠券(coupon) 时  算法部分(calcType) 只能显示固定值(fixValue)
 * 4. 权益型(rightsType) == 立减(reduce) 时  算法部分(calcType) 只能显示随机立减(randomReduce)
 */
// 关于算法部分的显示
function showCalcType(value: string) {
  let calcTypeItem = actFormItems.calcType;
  const calcTypesList = ref([] as calcTypeFace[]);
  switch (value) {
    case "discount":
      calcTypesList.value = calcTypes.filter((item) => {
        return item.value === "discount";
      });
      break;
    case "point":
      calcTypesList.value = calcTypes.filter((item) => {
        return item.value === "fixPoint";
      });
      break;
    case "pointSign":
      calcTypesList.value = calcTypes.filter((item) => {
        return item.value === "stepPoint";
      });
      break;
    case "gift":
    case "coupon":
    case "preCoupon":
    case "preGift":
      calcTypesList.value = calcTypes.filter((item) => {
        return item.value === "fixValue";
      });
      break;
    case "reduce":
      calcTypesList.value = calcTypes.filter((item) => {
        return item.value === "randomReduce";
      });
      break;
  }
  calcTypeItem.options = calcTypesList.value;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        calcType: "",
      });
    }
  });
}

async function getOptions() {
  //获取活动表
  const options = await getMktActInfo<MktActInfoFace>(
    {},
    { page: 1, pageSize: 99 }
  );
  let ActIdItem = actFormItems.actId;
  let tableActIdItem = actTableItems.actId;
  let reduces = reduceItems.actId;
  ActIdItem.options =
    tableActIdItem.options =
    reduces.options =
      options.rows.map((item) => {
        return {
          label: item.actName,
          value: item.actId,
        };
      });
  getTableData();
}

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await mktActDetail<DetailDataFace>({ actId: actId.value }, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

async function getReduceData() {
  reduceLoading.value = true;
  let { pageSize, current } = reducePageOptions;
  let params = { pageSize, page: current };
  let data = await getReduceInfo<ReduceFace>({ actId: actId.value }, params);
  reduceData.value = data.rows;
  reducePageOptions.total = data.total;
  reduceLoading.value = false;
}

function del(row: DetailDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delMktActDetail(row.id).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

function delRedu(row: ReduceFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delReduce(row.id).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getReduceData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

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
      rtext.value = "";
    });
  },
  { immediate: true }
);

watch(
  () => props.actType,
  (newValue) => {
    nextTick(() => {
      actType.value = newValue;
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