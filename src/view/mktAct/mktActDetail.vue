<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import {
  getMktActInfo,
  mktActDetail,
  addMktActDetail,
  editMktActDetail,
  uploadImage,
  getActInfo,
} from "@/api/mktAct/mktAct";
import {
  MktActInfoFace,
  DetailDataFace,
  InfoFace,
  ActInfoFace,
  calcTypeFace,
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
  hdCycleFlags,
  calcParams,
} from "@/api/cfg";
import { refdata } from "@/hooks/refdata";
import { useRouter, useRoute } from "vue-router";
import jsonTool from "@/utils/jsonTool";
import { message, Modal } from "@/utils/ui";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
// const txnSearchDate = datetool.dayRange(-7);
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
const searchFiled = refdata.itemsRef([
  {
    selectProps: {},
    label: "活动名称",
    propName: "actId",
    placeholder: "活动名称",
    width: "300px",
    // defaultValue: useRoute().query.actId,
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
    onChange: getActType,
    // defaultValue: useRoute().query.actId,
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
    // onChange: showCouponInput,
  },
  {
    numberProps: {
      min: 0,
    },
    label: "起始金额",
    propName: "startAmt",
    placeholder: "起始金额",
    // defaultValue: 0,
    rules: [
      {
        required: true,
        message: "请输入起始金额",
      },
    ],
    span: 8,
  },
  {
    uploadProps: {
      uploadMethod: uploadImage,
      maxCount: 1,
      listType: "banner",
      showFileList: false,
      multiple: true,
      // imgWidth: 375,
      // imgHeight: 200,
    },
    label: "权益图片",
    propName: "rightsImg",
    placeholder: "请上传权益图片",
    rules: [
      {
        required: true,
        message: "请上传权益图片",
      },
    ],
    span: 24,
  },

  {
    inputProps: {
      type: "textarea",
    },
    label: "活动说明",
    propName: "memo",
    placeholder: "请填写活动说明",
    span: 24,
  },
  {
    dividerProps: {},
    label: "转盘活动信息",
    propName: "turntableDivider",
    visible: false,
    span: 24,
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
    visible: false,
    span: 24,
  },
  {
    numberProps: {
      min: 0,
    },
    label: "最大优惠金额",
    propName: "giveMaxLj",
    placeholder: "最大优惠金额",
    rules: [
      {
        required: true,
        message: "请输入最大优惠金额",
      },
    ],
    span: 8,
    visible: false,
  },
  {
    dividerProps: {},
    label: "打折信息",
    propName: "disDivider",
    visible: false,
    span: 24,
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
    visible: false,
    // defaultValue: 1,
  },
  {
    numberProps: {
      min: 0,
    },
    label: "最大优惠金额",
    propName: "giveMax",
    placeholder: "最大优惠金额",
    span: 8,
    visible: false,
  },
  {
    dividerProps: {},
    label: "积分信息",
    propName: "pointDivider",
    visible: false,
    span: 24,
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
    visible: false,
  },

  {
    dividerProps: {},
    label: "赠券信息",
    propName: "couponDivider",
    visible: false,
    span: 24,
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
    visible: false,
    span: 8,
  },
  {
    datePicker: {
      isRange: true,
      showTime: true,
    },
    label: "活动时间范围",
    propName: "txntimeRange",
    propNames: {
      start: "startTime",
      end: "expTime",
    },
    placeholder: "时间范围",
    span: 16,
    visible: false,
  },
  {
    selectProps: {},
    label: "券使用范围",
    propName: "useSubFlag",
    options: subFlag,
    placeholder: "请选择券使用范围",
    span: 8,
    defaultValue: "Y",
    visible: false,
    rules: [
      {
        required: true,
        message: "请选择券使用范围",
      },
    ],
  },
  {
    radioBtn: {},
    label: "券使用叠加",
    propName: "useMultiFlag",
    options: multiFlag,
    defaultValue: "Y",
    visible: false,
    span: 8,
  },
  {
    numberProps: {
      min: 1,
    },
    label: "优先级",
    propName: "usePriority",
    placeholder: "请填写优先级",
    visible: false,
    span: 8,
    rules: [
      {
        required: true,
        message: "请填写优先级",
      },
    ],
  },
  {
    selectProps: {},
    label: "换算条件",
    propName: "calcParam",
    options: calcParams,
    placeholder: "请选择换算条件",
    span: 8,
    defaultValue: "txnAmt",
    rules: [
      {
        required: true,
        message: "请选择换算条件",
      },
    ],
    visible: false,
  },
  {
    numberProps: {
      min: 1,
    },
    label: "有效期时间",
    propName: "giveDay",
    span: 8,
    placeholder: "赠送有效期时间",
    rules: [
      {
        required: true,
        message: "请输入赠送有效期时间",
      },
    ],
    visible: false,
  },
  {
    selectProps: {},
    label: "有效期标识",
    propName: "giveType",
    options: giveTypes,
    placeholder: "赠送有效期标识",
    span: 8,
    rules: [
      {
        required: true,
        message: "请选择赠送有效期标识",
      },
    ],
    visible: false,
  },
  // {
  //   dividerProps: {},
  //   label: '储值信息',
  //   propName: 'storeDivider',
  //   visible: false,
  //   span: 24,
  // },
  // {
  //   numberProps: {
  //   min: 0,
  // },
  //   label: '起始积分',
  //   propName: 'initPoint',
  //   placeholder: '起始积分',
  //   rules: [
  //     {
  //       required: true,
  //       message: '请输入起始积分',
  //     },
  //   ],
  //   visible: false,
  //
  //   span: 8,
  // },
  // {
  //   numberProps: {
  //   min: 0,
  //   },
  //   label: '增加积分',
  //   propName: 'stepPoint',
  //   placeholder: '增加积分',
  //   rules: [
  //     {
  //       required: true,
  //       message: '请输入增加积分',
  //     },
  //   ],
  //   visible: false,
  //   span: 8,
  // },
  // {
  //   numberProps: {
  //     min: 0,
  //   },
  //   label: '最大积分',
  //   propName: 'maxPoint',
  //   placeholder: '最大积分',
  //   rules: [
  //     {
  //       required: true,
  //       message: '请输入最大积分',
  //     },
  //   ],
  //   visible: false,

  //   span: 8,
  // },
]);

const route = useRoute();
const router = useRouter();
const tableData = ref([] as DetailDataFace[]);
let search = ref({} as { [key: string]: any });
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const actFormItems = jsonTool.arrayToJson(fieldData.value, "propName");
const actTableItems = jsonTool.arrayToJson(tableCols.value, "propName");
const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);

/**
 * 获取数据相关
 * start
 */
async function getOptions(actId?: any) {
  //获取活动表
  const options = await getMktActInfo<MktActInfoFace>(
    {},
    { page: 1, pageSize: 99 }
  );
  console.log("options", options);
  let searchActIdItem = searchFormItems.actId;
  let ActIdItem = actFormItems.actId;
  let tableActIdItem = actTableItems.actId;
  searchActIdItem.options =
    ActIdItem.options =
    tableActIdItem.options =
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
  let data = await mktActDetail<DetailDataFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: DetailDataFace) {
  if (searchParams) {
    // 执行查询
    search.value = searchParams;
    if (!search.value.orgCode) {
      delete search.value.orgCode;
    }
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    search.value = {};
  }
  pageOptions.current = 1;
  getTableData();
}

/**
 * 获取数据相关
 * end
 */

/**
 * 弹框内部点击事件处理 start
 */
/**
 * 获取活动类型
 * 1. 若活动类型属于转盘的 话 则显示 排序(sort)+库存总量(stock)+中奖率(actChance)等的input框
 *  */
async function getActType(value: string) {
  // 查询所属类型
  let actInfo = await getActInfo<ActInfoFace>({ actId: value });
  let actType = actInfo.mktActInfo.actType;
  if (actType === "turntable") {
    showturntable(true);
  } else {
    showturntable(false);
  }
}

// 转盘类型的显示
function showturntable(value: boolean) {
  let turntableDividerItem = actFormItems.turntableDivider;
  let sortItem = actFormItems.sort;
  let stockItem = actFormItems.stock;
  let actChanceItem = actFormItems.actChance;
  if (value) {
    nextTick(() => {
      turntableDividerItem.visible = true;
      sortItem.visible = true;
      stockItem.visible = true;
      actChanceItem.visible = true;
      sortItem.rules = [{ required: true, message: "请输入排序" }];
      stockItem.rules = [{ required: true, message: "请输入库存" }];
      actChanceItem.rules = [{ required: true, message: "请输入中奖率" }];
    });
  } else {
    nextTick(() => {
      turntableDividerItem.visible = false;
      sortItem.visible = false;
      stockItem.visible = false;
      actChanceItem.visible = false;
      sortItem.rules = [];
      stockItem.rules = [];
      actChanceItem.rules = [];
    });
  }
}

// 几种rightsType的input显示总体控制
const rightsType = ref("");
function showSomeInfo(value: string) {
  // console.log('rightsType', value)
  rightsType.value = value;
  // 关于 算法部分(calcType)的显示
  showCalcType(value);
  switch (value) {
    case "discount":
      showDiscount(true); // 打折
      showScore(false); //积分
      showCoupon(false); // 优惠券
      showRedece(false); // 立减
      // showStore(false); // 储值
      break;
    case "score":
      showDiscount(false);
      showScore(true);
      showCoupon(false);
      showRedece(false);
      // showStore(false);
      break;
    case "coupon":
      showDiscount(false);
      showScore(false);
      showCoupon(true);
      showRedece(false);
      // showStore(false);
      break;
    case "reduce":
      showDiscount(false);
      showScore(false);
      showCoupon(false);
      showRedece(true);
      // showStore(false);
      break;
  }
}
/**
 * 逻辑梳理
 * 1. 权益型(rightsType) == 打折(discount) 时  算法部分(calcType) 只能显示打折(discount)
 * 2. 权益型(rightsType) == 积分(score) 时  算法部分(calcType) 只能显示固定积分(fixPoint)+阶梯积(stepPoint)
 * 3. 权益型(rightsType) == 赠券(coupon) 时  算法部分(calcType) 只能显示固定值(fixValue)
 * 4. 权益型(rightsType) == 立减(reduce) 时  算法部分(calcType) 只能显示随机立减(randomReduce)
 */
// 关于算法部分的显示
function showCalcType(value: string) {
  let calcTypeItem = actFormItems.calcType;
  // console.log('calcTypes', calcTypes)
  const calcTypesList = ref([] as calcTypeFace[]);
  switch (value) {
    case "discount":
      calcTypesList.value = calcTypes.filter((item) => {
        return item.value === "discount";
      });

      break;
    case "score":
      calcTypesList.value = calcTypes.filter((item) => {
        return item.value === "fixPoint" || item.value === "stepPoint";
      });
      break;
    case "coupon":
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

//reduce立减  input的显示控制
function showRedece(value: boolean) {
  let reduceDividerItem = actFormItems.reduceDivider;
  let giveMaxLjItem = actFormItems.giveMaxLj;
  if (value) {
    nextTick(() => {
      reduceDividerItem.visible = true;
      giveMaxLjItem.visible = true;
      giveMaxLjItem.rules = [{ required: true, message: "请输入最大金额" }];
    });
  } else {
    nextTick(() => {
      reduceDividerItem.visible = false;
      giveMaxLjItem.visible = false;
      giveMaxLjItem.rules = [];
    });
  }
}
// 折扣的显示
function showDiscount(value: boolean) {
  let disDividerItem = actFormItems.disDivider;
  let discountItem = actFormItems.discount;
  let giveMaxItem = actFormItems.giveMax;
  if (value) {
    nextTick(() => {
      discountItem.visible = true;
      giveMaxItem.visible = true;
      disDividerItem.visible = true;
      discountItem.rules = [{ required: true, message: "请输入折扣" }];
    });
  } else {
    nextTick(() => {
      discountItem.visible = false;
      giveMaxItem.visible = false;
      disDividerItem.visible = false;
      discountItem.rules = [];
    });
  }
}
// score 积分相关input的显示控制
function showScore(value: boolean) {
  let pointDividerItem = actFormItems.pointDivider;
  let pointItem = actFormItems.point;
  if (value) {
    nextTick(() => {
      pointDividerItem.visible = true;
      pointItem.visible = true;
      pointItem.rules = [{ required: true, message: "请填写积分数值" }];
    });
  } else {
    nextTick(() => {
      pointDividerItem.visible = false;
      pointItem.visible = false;
      pointItem.rules = [];
    });
  }
}

// coupon 优惠券相关input的显示控制
function showCoupon(value: boolean) {
  let couponDividerItem = actFormItems.couponDivider;
  let amtValueItem = actFormItems.amtValue;
  let txntimeRangeItem = actFormItems.txntimeRange;
  let useSubFlagItem = actFormItems.useSubFlag;
  let useMultiFlagItem = actFormItems.useMultiFlag;
  let usePriorityItem = actFormItems.usePriority;
  let calcParamItem = actFormItems.calcParam;
  let giveDayItem = actFormItems.giveDay;
  let giveTypeItem = actFormItems.giveType;
  if (value) {
    nextTick(() => {
      couponDividerItem.visible = true;
      useSubFlagItem.visible = true;
      useMultiFlagItem.visible = true;
      usePriorityItem.visible = true;
      amtValueItem.visible = true;
      txntimeRangeItem.visible = true;
      giveDayItem.visible = true;
      giveTypeItem.visible = true;
      calcParamItem.visible = true;
      useSubFlagItem.rules = [{ required: true, message: "请选择券使用范围" }];
      useMultiFlagItem.rules = [
        { required: true, message: "请选择券使用叠加" },
      ];
      usePriorityItem.rules = [{ required: true, message: "请填写优先级" }];
      amtValueItem.rules = [{ required: true, message: "请填写优惠券金额" }];
      txntimeRangeItem.rules = [
        { required: true, message: "请填写活动时间范围" },
      ];
      giveDayItem.rules = [{ required: true, message: "请填写有效期时间" }];
      giveTypeItem.rules = [{ required: true, message: "请填写有效期标识" }];
      calcParamItem.rules = [{ required: true, message: "请选择换算条件" }];
    });
  } else {
    nextTick(() => {
      couponDividerItem.visible = false;
      amtValueItem.visible = false;
      txntimeRangeItem.visible = false;
      useSubFlagItem.visible = false;
      useMultiFlagItem.visible = false;
      usePriorityItem.visible = false;
      giveDayItem.visible = false;
      giveTypeItem.visible = false;
      calcParamItem.visible = false;
      amtValueItem.rules = [];
      txntimeRangeItem.rules = [];
      useSubFlagItem.rules = [];
      useMultiFlagItem.rules = [];
      usePriorityItem.rules = [];
      giveDayItem.rules = [];
      giveTypeItem.rules = [];
      calcParamItem.rules = [];
    });
  }
}

// // 储值相关input的显示控制
// function showStore(value: boolean) {
//   let initPointItem = actFormItems.initPoint;
//   let stepPointItem = actFormItems.stepPoint;
//   let maxPointItem = actFormItems.maxPoint;
//   let storeDividerItem = actFormItems.storeDivider;
//   if (value) {
//     nextTick(() => {
//       storeDividerItem.visible = true
//       initPointItem.visible = true;
//       stepPointItem.visible = true;
//       maxPointItem.visible = true;
//       initPointItem.rules = [{ required: true, message: '请填写起始积分' }];
//       stepPointItem.rules = [{ required: true, message: '请填写增加积分' }];
//       maxPointItem.rules = [{ required: true, message: '请填写最大积分' }];
//     });
//   } else {
//     nextTick(() => {
//       storeDividerItem.visible = false
//       initPointItem.visible = false;
//       stepPointItem.visible = false;
//       maxPointItem.visible = false;
//       initPointItem.rules = [];
//       stepPointItem.rules = [];
//       maxPointItem.rules = [];
//     });
//   }
// }

// 选择算法来控制input显示
// function showCouponInput(value?: string) {
//   if (rightsType.value == 'coupon' && value == 'stairAmt') {
//     showCoupon('all', false);
//     showCoupon('coupon', true, 'stairAmt');
//   }
//   if (rightsType.value == 'coupon' && value == 'fixValue') {
//     showCoupon('all', false);
//     showCoupon('coupon', true, 'fixValue');
//   }
// }
/**
 * 弹框内部点击事件处理 end
 */

/**
 * 浮窗提交和取消操作
 * start
 */

/**
 * 添加或者修改提交
 */
function onFormListChange(queryParams: DetailDataFace) {
  console.log("queryParams", queryParams);
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  const { startAmt, rightsType } = params;
  let info: InfoFace = {
    startAmt: startAmt ? startAmt : null,
  };
  switch (rightsType) {
    case "discount":
      info["discount"] = params.discount;
      info["giveMax"] = params.giveMax;
      break;
    case "score":
      info["point"] = params.point;
      break;
    case "coupon":
      info["amtValue"] = params.amtValue;
      params.useCondition = JSON.stringify(params.startAmt);
      break;
    case "reduce":
      info["giveMax"] = params.giveMaxLj;
      break;
  }
  params.calcCondition = JSON.stringify(info);
  if (form.value.operType) {
    delete params.id;
    addMktActDetail(params).then((res: any) => {
      message.success("新增成功");
      dlgVisible.value = false;
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editMktActDetail(params).then((res) => {
      message.success("修改成功");
      dlgVisible.value = false;
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

function handleOk(e: HTMLElement) {
  //启动from表单里的提交editFormChange回调处理方法
  if (editForm.value) {
    editForm.value.submitForm(onFormListChange);
  }
}

function handleCancel() {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  dlgVisible.value = false;
}
/**
 * 浮窗提交和取消操作
 * end
 */

// 新增
function add() {
  fieldData.value.forEach((item) => {
    if (item.propName == "actId") {
      item.disabled = false;
    }
  });
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  dlgVisible.value = true;
}

/**
 * 修改时内容回填
 */
//修改前面一页的

function edit(row: DetailDataFace) {
  console.log("row", row);
  // form.value.editType = true;
  fieldData.value.forEach((item) => {
    if (item.propName == "actId") {
      item.disabled = true;
    }
  });
  form.value.operType = false;
  dlgVisible.value = true;
  let {
    id,
    actId,
    calcCondition,
    calcType,
    giveDay,
    giveType,
    memo,
    rightsImg,
    rightsName,
    rightsType,
    status,
    useCondition,
    useMultiFlag,
    usePriority,
    useSubFlag,
    startTime,
    expTime,
    actChance,
    sort,
    stock,
    useStart,
    useExp,
  } = row;

  // 时间格式转换
  let txntimeRange = [useStart, useExp];
  getActType(actId);
  showSomeInfo(rightsType);
  // showCouponInput(calcType);
  let startAmt = 0,
    point = 0,
    initPoint = 0,
    stepPoint = 0,
    maxPoint = 0,
    hdCycleFlag = "",
    giveMax = 0,
    discount = 1,
    calcParam = "",
    amtValue = 0;
  if (calcCondition) {
    let actParamInfo = JSON.parse(calcCondition);
    console.log("actParamInfo", actParamInfo);
    startAmt = parseInt(actParamInfo.startAmt);
    // hdCycleFlag = actParamInfo.hdCycleFlag;
    switch (rightsType) {
      case "discount":
        giveMax = +actParamInfo.giveMax;
        discount = +actParamInfo.discount;
        break;
      case "score":
        point = parseInt(actParamInfo.point);
        break;
      case "coupon":
        if (useCondition) {
          // let useConditionInfo = JSON.parse(useCondition)
          // startAmt
        }
        amtValue = parseInt(actParamInfo.amtValue);
        break;
      case "reduce":
        giveMax = +actParamInfo.giveMax;
        nextTick(() => {
          if (editForm.value) {
            editForm.value.setFormVal({
              giveMaxLj: giveMax,
            });
          }
        });
        break;
    }
  }

  form.value = {
    operType: false,
    id,
  };
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        actId,
        startAmt,
        point,
        initPoint,
        stepPoint,
        maxPoint,
        giveMax,
        discount,
        calcType,
        giveDay,
        giveType,
        memo,
        rightsImg,
        rightsName,
        rightsType,
        status,
        useCondition,
        startTime: useStart,
        expTime: useExp,
        useMultiFlag,
        usePriority,
        useSubFlag,
        hdCycleFlag,
        amtValue,
        txntimeRange,
        actChance,
        sort,
        stock,
      });
    }
  });
}

onMounted(() => {
  getOptions();
  if (route.query.isAdd && route.query.isAdd == "1") {
    add();
  }
  // getTableData();
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      :isMount="false"
      name="mktActDetail:query"
    >
      <cu-button name="mktActDetail:add" type="primary" @click="add">
        新 增
      </cu-button>
    </cu-action>
    <cu-table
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
            @click="edit(scope)"
            size="small"
            shape="round"
            name="mktActDetail:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
        </button-grp>
      </template>
    </cu-table>
    <cu-dialog
      :title="form.operType ? '新增' : '修改'"
      :visible="dlgVisible"
      @ok="handleOk"
      @cancel="handleCancel"
      :okName="
        form.operType
          ? 'mktActDetail:addMktActDetail'
          : 'mktActDetail:editMktActDetail'
      "
      width="1000px"
    >
      <cu-form
        :form-items="fieldData"
        ref="editForm"
        :span="24"
        labelWidth="150px"
        btnHidden
      >
      </cu-form>
    </cu-dialog>
  </div>
</template>

<style lang="less" scoped>
.action-btn {
  margin-right: 10px;

  &:last-child {
    margin-right: 0px;
  }
}
</style>
