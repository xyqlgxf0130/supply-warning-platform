<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import {
  showFlags,
  actTypes,
  useSubFlagType,
  useMultiFlagType,
  merFlags,
  sumTypes,
  actStatus,
  vehicleTypes,
  martekTypes,
  hdCycleFlags,
  otherType,
  usePoint,
  subFlag,
  multiFlag,
  auditStatusFlags,
} from "@/api/cfg";
import { refdata } from "@/hooks/refdata";
import datetool from "@/utils/dateTool";
import jsonTool from "@/utils/jsonTool";
import { mchPayList } from "@/api/merchant/mchPay"; //商户号接口
import { useRouter, useRoute } from "vue-router";
// import { getMchGroupList } from '@/api/merchant/mchGroup'; //商户组接口
import {
  getMktActInfo,
  addMktAct,
  editMktAct,
  getMartekType,
  mktActType,
  uploadImage,
  getActInfo,
  auditActInfo,
  mktActDown,
  actPre,
} from "@/api/mktAct/mktAct"; //接口
import {
  MktActInfoFace,
  MartekType,
  MktActTypeFace,
  ActInfoFace,
} from "@/interface/mktAct";
import { MchPayDataFace } from "@/interface/merchant";
import { message, Modal } from "@/utils/ui";
import richEditor from "@/components/editorTiny.vue";
import cuSteps from "./components/index.vue";
import auditDetail from "./components/auditDetail.vue";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "发放机构",
    propName: "orgName",
    propCode: "orgCode",
    width: "200px",
  },
  {
    label: "受理机构",
    propName: "acqOrgName",
    propCode: "acqOrgCode",
    width: "200px",
  },
  {
    label: "活动名称",
    propName: "actName",
    width: "200px",
  },
  // {
  //   label: '活动别称',
  //   propName: 'actShowName',
  //   width: '200px',
  // },
  {
    label: "活动展示",
    propName: "showFlag",
    options: showFlags,
    width: "90px",
  },
  // {
  //   label: '活动编号',
  //   propName: 'actId',
  //   width: '200px',
  // },
  {
    label: "活动类型",
    propName: "actType",
    // options: actTypes,
    slot: "actType",
    width: "100px",
  },
  {
    label: "活动范围",
    propName: "subFlag",
    options: useSubFlagType,
    width: "130px",
  },
  {
    label: "开始时间",
    propName: "start",
    width: "180px",
  },
  {
    label: "截止时间",
    propName: "exp",
    width: "180px",
  },
  {
    label: "支持活动叠加",
    propName: "multiFlag",
    options: useMultiFlagType,
    width: "120px",
  },
  {
    label: "活动优先级",
    propName: "priority",
    width: "110px",
  },

  {
    label: "商户控制类型",
    propName: "merFlag",
    options: merFlags,
    width: "110px",
  },
  // {
  //   label: '数量类型',
  //   propName: 'sumType',
  //   options: sumTypes,
  //   width: '100px',
  // },
  // {
  //   label: '活动总数',
  //   propName: 'sumNum',
  //   precision: 2,
  //   width: '120px',
  // },
  // {
  //   label: '已用数量',
  //   propName: 'useNum',
  //   width: '150px',
  // },
  {
    label: "活动状态",
    propName: "status",
    options: actStatus,
    width: "100px",
  },
  // {
  //   label: '预测配置id',
  //   propName: 'promiseId',
  // },
  {
    label: "营销模式",
    propName: "martekType",
    options: martekTypes,
  },

  {
    label: "活动图片",
    propName: "actImg",
    overflow: true,
    width: "150px",
  },
  // {
  //   label: '分享标题',
  //   propName: 'shareTitle',
  //   width: '100px',
  // },
  {
    label: "支付渠道",
    propName: "vehicleType",
    options: vehicleTypes,
  },
  {
    label: "周期控制",
    propName: "cycleFlag",
    options: hdCycleFlags,
  },
  // {
  //   label: '日控制次数',
  //   propName: 'dayLimitCnt',
  // },
  // {
  //   label: '活动是否消耗积分',
  //   propName: 'usePoint',
  //   options: usePoint,
  // },

  {
    label: "活动说明",
    propName: "memo",
    overflow: true,
    width: "200px",
  },
  {
    label: "审核时间",
    propName: "auditTime",
    width: "180px",
  },
  {
    label: "审核人",
    propName: "auditName",
  },
  {
    label: "审核内容",
    propName: "auditMemo",
  },

  // {
  //   label: "更新人",
  //   propName: "updName",
  // },
  {
    label: "更新时间",
    propName: "updTime",
    width: "180px",
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: "发行机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择发行机构",
    replaceFields: {
      children: "children",
      label: "orgName",
      key: "id",
      value: "orgCode",
    },
  },
  {
    label: "受理机构",
    orgSelect: {},
    propName: "acqOrgCode",
    placeholder: "请选择受理机构",
    replaceFields: {
      children: "children",
      label: "orgName",
      key: "id",
      value: "orgCode",
    },
  },
  {
    inputProps: {},
    label: "活动名称",
    propName: "actName",
    placeholder: "请填写活动名称",
  },
  {
    inputProps: {},
    label: "活动编号",
    propName: "actId",
    placeholder: "请填写活动编号",
  },
  {
    selectProps: {},
    label: "活动状态",
    propName: "status",
    options: actStatus,
    placeholder: "请选择活动状态",
  },
  {
    selectProps: {},
    label: "活动类型",
    propName: "actType",
    options: actTypes,
    placeholder: "请选择活动类型",
  },
]);
const otherData = refdata.itemsRef([
  {
    inputProps: {},
    label: "活动Id",
    propName: "actId",
    placeholder: "请输入活动Id",
    span: 24,
    rules: [
      {
        required: true,
        message: "请输入活动Id",
      },
    ],
    disabled: true,
  },
  {
    inputProps: {},
    label: "发放数量",
    propName: "cntNum",
    placeholder: "请输入发放数量",
    span: 24,
    rules: [
      {
        required: true,
        message: "请输入发放数量",
      },
    ],
  },
]);
const fieldData = refdata.itemsRef([
  {
    dividerProps: {},
    label: "基础信息",
    propName: "basicDivider",
    span: 24,
  },
  {
    label: "运营机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择运营机构",
    rules: [
      {
        required: true,
        message: "请选择运营机构",
      },
    ],
    replaceFields: {
      children: "children",
      label: "orgName",
      key: "id",
      value: "orgCode",
    },
    span: 8,
  },
  {
    label: "受理机构",
    orgSelect: {},
    propName: "acqOrgCode",
    placeholder: "请选择受理机构",
    rules: [
      {
        required: true,
        message: "请选择受理机构",
      },
    ],
    replaceFields: {
      children: "children",
      label: "orgName",
      key: "id",
      value: "orgCode",
    },
    span: 8,
    onSelect: getOrgCode,
  },
  {
    selectProps: {},
    label: "营销模式",
    propName: "martekType",
    options: martekTypes,
    placeholder: "请选择营销模式",
    span: 8,
    rules: [
      {
        required: true,
        message: "请选择营销模式",
      },
    ],
    onChange: changeMartekType,
  },
  {
    selectProps: {},
    label: "活动类型",
    propName: "actType",
    placeholder: "请选择活动类型",
    span: 8,
    rules: [
      {
        required: true,
        message: "请填写活动类型",
      },
    ],
    onChange: changeActType,
  },

  {
    inputProps: {},
    label: "活动名称",
    propName: "actName",
    placeholder: "请选择活动名称",
    span: 8,
    rules: [
      {
        required: true,
        message: "请选择活动名称",
      },
    ],
  },
  {
    radioBtn: {},
    label: "活动展示",
    propName: "showFlag",
    options: showFlags,
    defaultValue: "Y",
    span: 8,
    onChange: showOtherName,
  },
  // {
  //   inputProps: {},
  //   label: '活动别称',
  //   propName: 'actShowName',
  //   placeholder: '请填写活动别称',
  //   rules: [
  //     {
  //       required: true,
  //       message: '请填写活动别称',
  //     },
  //   ],
  //   span: 8,
  // },
  {
    selectProps: {},
    label: "活动范围",
    propName: "subFlag",
    options: subFlag,
    placeholder: "请选择活动范围",
    span: 8,
    rules: [
      {
        required: true,
        message: "请选择活动范围",
      },
    ],
  },
  {
    numberProps: {
      min: 0,
    },
    label: "优先级",
    propName: "priority",
    placeholder: "请填写优先级",
    span: 8,
    rules: [
      {
        required: true,
        message: "请填写优先级",
      },
    ],
  },
  {
    datePicker: {
      isRange: true,
      showTime: true,
    },
    label: "活动时间范围",
    propName: "txntimeRange",
    propNames: {
      start: "startString",
      end: "expString",
    },
    placeholder: "活动时间范围",
    span: 16,
    rules: [
      {
        required: true,
        message: "请选择活动时间范围",
      },
    ],
  },

  {
    radioBtn: {},
    label: "活动叠加",
    propName: "multiFlag",
    options: multiFlag,
    defaultValue: "N",
    span: 8,
  },

  {
    selectProps: {},
    label: "商户控制类型",
    propName: "merFlag",
    options: merFlags,
    placeholder: "请选择商户控制类型",
    span: 8,
    defaultValue: "-1",
    rules: [
      {
        required: true,
        message: "请选择商户控制类型",
      },
    ],
    onChange: getMerIdOptions,
  },
  {
    selectProps: {},
    label: "商户",
    propName: "merId",
    placeholder: "请选择商户",
    span: 8,
    defaultValue: "-1",
    disabled: true,
    // rules: [
    //   {
    //     required: true,
    //     message: '请选择商户',
    //   },
    // ],
  },
  // {
  //   selectProps: {},
  //   label: '数量类型',
  //   propName: 'sumType',
  //   options: sumTypes,
  //   placeholder: '请选择数量类型',
  //   span: 8,
  //   rules: [
  //     {
  //       required: true,
  //       message: '请选择数量类型',
  //     },
  //   ],
  //   onChange: showSumNum,
  // },
  // {
  //   numberProps: {
  //     min: 0,
  //   },
  //   label: '活动总数',
  //   propName: 'sumNum',
  //   placeholder: '活动总数',
  //   span: 8,
  //   rules: [
  //     {
  //       required: true,
  //       message: '活动总数',
  //     },
  //   ],
  // },
  {
    selectProps: {},
    label: "活动状态",
    propName: "status",
    options: actStatus,
    placeholder: "请选择活动状态",
    span: 8,
    defaultValue: "O",
    rules: [
      {
        required: true,
        message: "请选择活动状态",
      },
    ],
  },
  {
    selectProps: {},
    label: "周期控制",
    propName: "cycleFlag",
    options: hdCycleFlags,
    placeholder: "请选择周期控制",
    defaultValue: "N",
    span: 8,
    rules: [
      {
        required: true,
        message: "请选择周期控制",
      },
    ],
  },
  {
    inputProps: {},
    label: "第三方活动id",
    propName: "otherActId",
    placeholder: "请输入第三方活动id",
    span: 8,
    rules: [
      {
        required: true,
        message: "请输入第三方活动id",
      },
    ],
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
    label: "活动图片",
    propName: "actImg",
    placeholder: "请上传活动图片",
    rules: [
      {
        required: true,
        message: "请上传活动图片",
      },
    ],
    span: 8,
  },
  {
    propName: "memo",
    slot: "actMemo",
  },
  {
    dividerProps: {},
    label: "第三方营销信息",
    propName: "otherDivider",
    visible: false,
    span: 24,
  },
  {
    numberProps: {
      min: 0,
    },
    label: "售价",
    propName: "salePrice",
    placeholder: "售价",
    span: 8,
    visible: false,
  },
  {
    selectProps: {},
    label: "类型",
    propName: "type",
    options: otherType,
    placeholder: "请选择类型",
    span: 8,
    onChange: showAppId,
    visible: false,
  },
  {
    inputProps: {},
    label: "appId",
    propName: "appId",
    placeholder: "请填写appId",
    span: 8,
    visible: false,
  },
  {
    inputProps: {},
    label: "跳转地址",
    propName: "turnUrl",
    placeholder: "请填写跳转地址",
    span: 16,
    visible: false,
  },
  {
    uploadProps: {
      uploadMethod: uploadImage,
      maxCount: 3,
      listType: "banner",
      showFileList: false,
      multiple: true,
      // imgWidth: 375,
      // imgHeight: 200,
    },
    label: "显示图片",
    propName: "titleImg",
    placeholder: "请上传显示图片",
    rules: [
      {
        required: true,
        message: "请上传显示图片",
      },
    ],
    visible: false,
    span: 16,
  },
  {
    dividerProps: {},
    label: "转盘活动类型信息",
    propName: "turntableDivider",
    visible: false,
    span: 24,
  },
  {
    numberProps: {
      min: 0,
    },
    label: "日控制次数",
    propName: "dayLimitCnt",
    defaultValue: 0,
    span: 8,
    visible: false,
  },
  {
    numberProps: {
      min: 0,
    },
    label: "消耗积分",
    propName: "usePoint",
    defaultValue: 0,
    span: 16,
    visible: false,
  },
  {
    dividerProps: {},
    label: "邀请助力活动类型信息",
    propName: "invitationDivider",
    visible: false,
    span: 24,
  },
  {
    numberProps: {
      min: 0,
    },
    label: "助力人数",
    propName: "invNum",
    placeholder: "助力人数",
    span: 8,
    visible: false,
  },
  {
    numberProps: {
      min: 0,
    },
    label: "助力时效(h)",
    propName: "expNum",
    placeholder: "助力时效(h)",
    span: 16,
    visible: false,
  },
]);
const descCols = refdata.columnsRef([
  { label: "运营机构", propName: "orgName", propCode: "orgCode" },
  { label: "受理机构", propName: "acqOrgName", propCode: "acqOrgCode" },
  { label: "营销模式", propName: "martekType", options: martekTypes },
  { label: "活动类型", propName: "actType" },
  { label: "活动名称", propName: "actName" },
  { label: "活动别称", propName: "actShowName" },
  { label: "活动展示", propName: "showFlag", options: showFlags },
  { label: "活动范围", propName: "subFlag", options: subFlag },
  { label: "优先级", propName: "priority" },
  { label: "活动开始时间", propName: "start" },
  { label: "活动结束时间", propName: "exp" },
  { label: "活动叠加", propName: "multiFlag", options: multiFlag },
  { label: "商户控制类型", propName: "merFlag", options: merFlags },
  { label: "商户", propName: "merId" },
  { label: "数量类型", propName: "sumType", options: sumTypes },
  { label: "活动总数", propName: "sumNum" },
  { label: "活动状态", propName: "status", options: actStatus },
  { label: "周期控制", propName: "cycleFlag", options: hdCycleFlags },
  { label: "活动图片", propName: "actImg", imageProps: true, span: 3 },
  { label: "活动说明", propName: "memo", span: 2 },
  { label: "使用次数", propName: "useNum" },
  { label: "日控制次数", propName: "dayLimitCnt" },
  { label: "消耗积分", propName: "usePoint" },
  { label: "活动次数", propName: "invNum" },
  { label: "活动数量", propName: "expNum" },
  { label: "售价", propName: "salePrice" },
  { label: "类型", propName: "type", options: otherType },
  { label: "appId", propName: "appId" },
  { label: "跳转地址", propName: "turnUrl", span: 2 },
  { label: "显示图片", propName: "titleImg", imageProps: true, span: 3 },
]);
const actFormItems = jsonTool.arrayToJson(fieldData.value, "propName");
const actDescItems = jsonTool.arrayToJson(descCols.value, "propName");
const actTableItems = jsonTool.arrayToJson(tableCols.value, "propName");
const tableData = ref([] as MktActInfoFace[]);
let search = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);
const otherForm = ref<null | HTMLFormElement>(null);
const form = refdata.formOper();
// const form = ref({} as MktActInfoFormFace);
const route = useRoute();
const router = useRouter();
const auditMemo = ref("");
const rtext = ref("");
// let actId = route.query.actId;
// const actPic = ref('');
// const actSharePic = ref('');
/**
 * 表格数据 start
 */
async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await getMktActInfo<MktActInfoFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: MktActInfoFace) {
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
 * 表格数据 end
 */

/**
 * 弹框内部点击事件处理 start
 */
/**
 * 切换营销模式 martekType
 * 1. 切换martekType，获取不同的活动类型列表
 * 2. 当martekType为 第三方(other) 时，出现 售价(salePrice)、类型(type)、跳转地址(turnUrl)、appId、显示图片(titleImg)等输入框
 *  2.1. type 有两种类型 1 => h5  2 => 小程序
 *  2.2. appId 只有type为2 小程序时 为必填
 *  2.3. 显示图片(titleImg)为多选，图片链接以逗号相连一起传给后端
 */
// 获取活动类型列表
// let actTypeDescList = ref([])
async function changeMartekType(
  value: string,
  actType?: string,
  type?: string
) {
  // 1. 切换martekType，获取不同的活动类型列表
  const ActTypeOptions = await mktActType<MktActTypeFace>(
    { martekType: value },
    { pageSize: 999, page: 1 }
  );
  if (type === "desc") {
    // console.log('jinr')
    let ActTypeDescItem = actDescItems.actType;
    if (ActTypeDescItem) {
      ActTypeDescItem.options = ActTypeOptions.rows.map((item) => {
        return {
          label: item.actTypeName,
          value: item.actTypeCode,
        };
      });
    }
  } else if (type === "table") {
    let ActTypetableItem = actTableItems.actType;
    if (ActTypetableItem) {
      ActTypetableItem.options = ActTypeOptions.rows.map((item) => {
        return {
          label: item.actTypeName,
          value: item.actTypeCode,
        };
      });
    }
  } else {
    let ActTypeItem = actFormItems.actType;
    if (ActTypeItem) {
      ActTypeItem.options = ActTypeOptions.rows.map((item) => {
        return {
          label: item.actTypeName,
          value: item.actTypeCode,
        };
      });
    }
    if (editForm.value) {
      if (actType) {
        editForm.value.setFormVal({ actType: actType });
      } else {
        editForm.value.setFormVal({ actType: "" });
      }
    }
    let otherItem = actFormItems.otherDivider;
    let salePriceItem = actFormItems.salePrice;
    let typeItem = actFormItems.type;
    let turnUrlItem = actFormItems.turnUrl;
    let appIdItem = actFormItems.appId;
    let titleImgItem = actFormItems.titleImg;
    if (value === "other") {
      salePriceItem.visible = true;
      typeItem.visible = true;
      turnUrlItem.visible = true;
      appIdItem.visible = true;
      titleImgItem.visible = true;
      otherItem.visible = true;
      nextTick(() => {
        salePriceItem.rules = [{ required: true, message: "请填写售价" }];
        typeItem.rules = [{ required: true, message: "请选择类型" }];
        turnUrlItem.rules = [{ required: true, message: "请填写跳转地址" }];
        // appIdItem.rules = [{ required: true, message: '请填写appId' }];
        titleImgItem.rules = [{ required: true, message: "请上传图片" }];
      });
    } else {
      otherItem.visible = false;
      salePriceItem.visible = false;
      typeItem.visible = false;
      turnUrlItem.visible = false;
      appIdItem.visible = false;
      titleImgItem.visible = false;
      nextTick(() => {
        salePriceItem.rules = [];
        typeItem.rules = [];
        turnUrlItem.rules = [];
        appIdItem.rules = [];
        titleImgItem.rules = [];
      });
    }
  }
}

// 切换type类型
function showAppId(value: string) {
  let appIdItem = actFormItems.appId;
  if (value === "2") {
    appIdItem.rules = [{ required: true, message: "请填写appId" }];
  } else {
    appIdItem.rules = [];
  }
}

//获取营销模式--搜索条件：受理机构号getOrgCode
const orgCodeData = ref("");
async function getOrgCode(value: string) {
  orgCodeData.value = value;
  console.log("受理机构号", orgCodeData.value);
  return false;
  // getMartekType 接口还未出来 写死的
  // const MartekTypeOptions = await getMartekType<MartekType> ({ orgCode: value });
  // let MartekTypeItem = actFormItems.martekType;
  // if (MartekTypeItem) {
  //   MartekTypeItem.options = MartekTypeOptions.rows.map(item => {
  //     return {
  //       label: item.actPartnerCode,
  //       value: item.actPartnerCode,
  //     };
  //   });
  // }
}

/* 活动展示showFlag:
 *     是 Y：活动别名actShowName为必填
 *     否 N：活动别名actShowName为非必填
 */
function showOtherName(e: string) {
  let actShowNameItem = actFormItems.actShowName;
  if (actShowNameItem) {
    if (e === "Y") {
      nextTick(() => {
        actShowNameItem.rules = [
          {
            required: true,
            message: "请填写活动别称",
          },
        ];
      });
    } else {
      nextTick(() => {
        actShowNameItem.rules = [];
      });
    }
  }
}

/* 改变营销活动类型 actType:
 *   活动类型 - 转盘(turntable) 则显示 日控制次数 dayLimitCnt + 消耗积分usePoint 否则不显示
 *   活动类型 - 邀请助力(invitation) 则显示 活动次数 invNum + 活动数量expNum 否则不显示
 */
function changeActType(value: string) {
  let turntableItem = actFormItems.turntableDivider;
  let invitationItem = actFormItems.invitationDivider;
  let dayLimitCntItem = actFormItems.dayLimitCnt;
  let usePointItem = actFormItems.usePoint;
  let invNumItem = actFormItems.invNum;
  let expNumItem = actFormItems.expNum;
  // 转盘(turntable)
  if (value === "turntable") {
    dayLimitCntItem.visible = true;
    usePointItem.visible = true;
    turntableItem.visible = true;
    nextTick(() => {
      dayLimitCntItem.rules = [{ required: true, message: "请填写日控制次数" }];
      usePointItem.rules = [{ required: true, message: "请填写消耗积分" }];
    });
  } else {
    dayLimitCntItem.visible = false;
    usePointItem.visible = false;
    turntableItem.visible = false;
    dayLimitCntItem.rules = [];
    usePointItem.rules = [];
  }
  // 邀请助力(invitation)
  if (value === "invitation") {
    console.log("zheli");
    invNumItem.visible = true;
    expNumItem.visible = true;
    invitationItem.visible = true;
    nextTick(() => {
      invNumItem.rules = [{ required: true, message: "请填写活动次数" }];
      expNumItem.rules = [{ required: true, message: "请填写活动数量" }];
    });
  } else {
    invNumItem.visible = false;
    expNumItem.visible = false;
    invitationItem.visible = false;
    nextTick(() => {
      invNumItem.rules = [];
      expNumItem.rules = [];
    });
  }
}

/* 数量类型actType:
 *     不限 -1：活动总数sumNum 默认值为-1 为不可填
 *     其他值：活动总数sumNum 为输入数值
 *    当sumType == 3 | -1 sumNum填 -1
 */
function showSumNum(value: string) {
  // console.log('数量类型:', value)
  let sumNumItem = actFormItems.sumNum;
  if (sumNumItem) {
    if (value == "-1" || value == "3") {
      sumNumItem.disabled = true;
      sumNumItem.defaultValue = "-1";
      nextTick(() => {
        sumNumItem.rules = [];
      });
    } else {
      sumNumItem.disabled = false;
      nextTick(() => {
        sumNumItem.rules = [
          {
            required: true,
            message: "请填写活动总数",
          },
        ];
      });
    }
  }
}

/* 商户控制类型merFlag:
 *     商户组 1：活动商户merId就显示 ：商户组下拉
 *     商户号 2：活动商户merId就显示 ：商户号下拉
 *     不限 -1：  活动商户merId就不能填，值为-1
 */
async function getMerIdOptions(value: string, merId?: string) {
  console.log("商户号：", value);
  // return false;
  let mchPayItem = actFormItems.merId;
  if (mchPayItem) {
    mchPayItem.disabled = false;
    mchPayItem.defaultValue = "";
    mchPayItem.options = [];
  }
  if (value == "1") {
    //商户组
    // const mchGroupOptions = await getMchGroupList<MchGroupDataFace>({ orgCode: orgCodeData.value }, { page: 1, pageSize: 99 });
    // console.log("mchGroupOptions", mchGroupOptions)
    // if (mchPayItem) {
    //   mchPayItem.options = mchGroupOptions.rows.map(item => {
    //     return {
    //       label: item.groupName,
    //       value: item.merGroupId,
    //     };
    //   });
    // }
    // if (merId) {
    //   mchPayItem.defaultValue = merId;
    // }
  } else if (value == "2") {
    //商户号
    const mchPayOptions = await mchPayList<MchPayDataFace>(
      { orgCode: orgCodeData.value },
      { page: 1, pageSize: 99 }
    );
    // console.log('mchPayOptions', mchPayOptions);
    if (mchPayItem) {
      mchPayItem.options = mchPayOptions.rows.map((item) => {
        return {
          label: item.merName,
          value: item.merNo,
        };
      });
    }
    if (merId) {
      mchPayItem.defaultValue = merId;
    }
  } else {
    if (mchPayItem) {
      mchPayItem.disabled = true;
      mchPayItem.defaultValue = "-1";
    }
  }
}
/**
 * 弹框内部点击事件处理 end
 */

/**
 * 浮窗提交和取消操作
 * start
 */
function onFormListChange(queryParams: MktActInfoFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (params.titleImg) {
    params.titleImg = JSON.parse(params.titleImg).toString();
  }
  params.memo = rtext.value;
  if (form.value.operType) {
    params.useNum = 0;
    addMktAct(params).then((res: any) => {
      message.success("新增成功");
      dlgVisible.value = false;
      setTimeout(() => {
        getTableData();
        router.push({
          path: "/mktActDetail",
          query: {
            isAdd: "1",
          },
        });
      }, 1000);
    });
  } else {
    console.log("修改");
    editMktAct(params.actId, params).then((res) => {
      message.success("修改成功");
      dlgVisible.value = false;
      setTimeout(() => {
        getTableData();
        // router.push({
        //   path: '/mkt-act-detail',
        //   query: {
        //     actId: actId,
        //     visible: 1,
        //   },
        // });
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
  rtext.value = "";
}

/**
 * 浮窗提交和取消操作
 * end
 */

// 新增
function add() {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = false;
    }
  });
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  dlgVisible.value = true;
}

//修改
function edit(row: MktActInfoFace) {
  console.log("row:", row);
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = true;
    }
  });
  let {
    actId,
    orgCode,
    acqOrgCode,
    actImg,
    actName,
    actParam,
    actShowName,
    actType,
    martekType,
    memo,
    merFlag,
    merId,
    multiFlag,
    priority,
    showFlag,
    status,
    subFlag,
    sumNum,
    sumType,
    useNum,
    otherActId,
    start,
    exp,
  } = row;
  console.log("actType", actType);
  form.value.operType = false;
  rtext.value = row.memo;
  dlgVisible.value = true;
  // 营销模式 相关显示
  let salePrice = 0;
  let type = "";
  let appId = "";
  let turnUrl = "";
  let titleImg = "";
  changeMartekType(martekType, actType);
  let actParamInfo = JSON.parse(actParam);
  if (martekType === "other") {
    salePrice = parseInt(actParamInfo.salePrice);
    type = actParamInfo.type;
    appId = actParamInfo.appId;
    turnUrl = actParamInfo.turnUrl;
    titleImg = JSON.stringify(actParamInfo.titleImg.split(","));
  }

  // 邀请助力 相关显示
  let invNum = 0;
  let expNum = 0;
  if (actType == "invitation") {
    invNum = parseInt(actParamInfo.invNum);
    expNum = parseInt(actParamInfo.expNum);
    console.log("invNum", invNum);
    console.log("expNum", expNum);
  }
  // 时间格式转换
  let txntimeRange = [start, exp];
  // 活动商户的下拉
  orgCodeData.value = orgCode;
  getMerIdOptions(merFlag, merId);
  //当活动类型为邀请时，邀请信息部分解封
  changeActType(actType);
  nextTick(() => {
    if (editForm.value) {
      if (martekType === "other") {
        editForm.value.setFormVal({
          salePrice,
          type,
          appId,
          turnUrl,
          titleImg,
        });
      }
      if (actType == "invitation") {
        editForm.value.setFormVal({
          invNum,
          expNum,
        });
      } else if (actType == "turntable") {
        editForm.value.setFormVal({
          dayLimitCnt: parseInt(actParamInfo.dayLimitCnt),
          usePoint: parseInt(actParamInfo.usePoint),
        });
      }
      editForm.value.setFormVal({
        actId,
        orgCode,
        acqOrgCode,
        actImg,
        actName,
        actShowName,
        actType,
        martekType,
        memo,
        merFlag,
        merId,
        multiFlag,
        priority,
        showFlag,
        status,
        subFlag,
        sumNum,
        sumType,
        useNum,
        startString: start,
        expString: exp,
        txntimeRange,
        otherActId,
      });
    }
  });
}
/**
 * 查看单条活动详细信息
 */
const isShow = ref(false);
const actInfo = ref({} as any);

let actId = ref("");
async function look(row: MktActInfoFace) {
  isShow.value = true;
  actInfo.value = row;
  actId.value = row.actId;
}

function auditHandleOk() {
  if (actInfo.value.status != "O" && actInfo.value.status != "E") {
    detailHandleCancel();
  } else {
    let params = {
      actId: actId.value,
      auditStatus: "S",
      auditMemo: auditMemo.value,
    };
    auditActInfo(params).then((res) => {
      isShow.value = false;
      message.success("审核成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

function auditHandleNo() {
  let params = {
    actId: actId.value,
    auditStatus: "E",
    auditMemo: auditMemo.value,
  };
  auditActInfo(params).then((res) => {
    isShow.value = false;
    message.success("审核成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

function downFLow(scope: any) {
  Modal.confirm({
    title: "确定下架？",
    ext: {
      showConfirmButton: "mktActInfo:mktActDown",
    },
    onOk() {
      let params = {
        actId: scope.actId,
        auditStatus: "F",
      };
      mktActDown(params).then(() => {
        message.success("下架成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

function detailHandleCancel() {
  actInfo.value = {};
  isShow.value = false;
}

const isShowFlow = ref(false);
// 初始-1，新增1，修改0
const isAddFlow = ref(-1);
const isActive = ref(-1);
const act_id = ref("");
function addFLow() {
  act_id.value = "";
  isShowFlow.value = true;
  isAddFlow.value = 1;
  isActive.value = 0;
}
function editFLow(row: MktActInfoFace) {
  act_id.value = row.actId;
  isShowFlow.value = true;
  isAddFlow.value = 0;
  isActive.value = 0;
}

function closeFlow() {
  isShowFlow.value = false;
  isAddFlow.value = -1;
  isActive.value = -1;
  act_id.value = "";
  getTableData();
}

const isShowOther = ref(false);
function sendOther(row: MktActInfoFace) {
  let { actId } = row;
  isShowOther.value = true;
  nextTick(() => {
    if (otherForm.value) {
      otherForm.value.setFormVal({
        actId,
      });
    }
  });
}

function handleOkOther(e: HTMLElement) {
  //启动from表单里的提交editFormChange回调处理方法
  if (otherForm.value) {
    otherForm.value.submitForm(onFormOtherChange);
  }
}
function handleCancelOther() {
  if (otherForm.value) {
    otherForm.value.resetForm();
  }
  isShowOther.value = false;
}

function onFormOtherChange(queryParams: MktActInfoFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  actPre(params).then((res: any) => {
    message.success("发放成功");
    isShowOther.value = false;
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

onMounted(() => {
  changeMartekType("", "", "table");
});

const buttons = [
  {
    name: "mktActInfo:edit",
    label: "修改活动",
    onClick: edit,
    iconName: "edit",
    visible: (scope: any) => {
      return scope.status != "S" && scope.status != "F";
    },
  },
  {
    name: "mktActInfo:look",
    label: "查看详情",
    onClick: look,
    iconName: "eye",
  },
  {
    name: "mktActInfo:down",
    label: "下架活动",
    onClick: downFLow,
    iconName: "down",
    visible: (scope: any) => {
      return scope.status == "S";
    },
  },
  {
    name: "mktActInfo:editFlow",
    label: "编辑流程",
    onClick: editFLow,
    iconName: "editFlow",
  },
  {
    name: "mktActInfo:sendOther",
    label: "发放优惠券",
    onClick: sendOther,
    iconName: "send",
  },
];
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      name="mktActInfo:query"
    >
      <cu-button name="mktActInfo:add" type="primary" @click="add">
        新 增
      </cu-button>
      <cu-button name="mktActInfo:addFlow" type="primary" @click="addFLow">
        新增流程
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
      <template #actType="{ scope }">
        <cu-tag
          :options="actTableItems.actType.options"
          :value="scope.actType"
        ></cu-tag>
      </template>
      <template #action="{ scope }">
        <cu-popup :actions="buttons" :scope="scope"></cu-popup>
      </template>
    </cu-table>
    <cu-dialog
      :title="form.operType ? '新增' : '修改'"
      :visible="dlgVisible"
      :okText="form.operType ? '下一步' : '确定'"
      @ok="handleOk"
      @cancel="handleCancel"
      :okName="
        form.operType ? 'mktActInfo:addMktActInfo' : 'mktActInfo:editMktActInfo'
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
        <template #actMemo>
          <div style="display: flex; align-items: flex-start">
            <p style="color: #f56c6c; margin-top: 0px; margin-left: -74px">*</p>
            <div style="width: 86px">活动说明</div>
            <rich-Editor
              v-model="rtext"
              v-if="dlgVisible"
              :height="800"
            ></rich-Editor>
          </div>
        </template>
      </cu-form>
    </cu-dialog>
    <!-- 新增流程 -->
    <cu-dialog
      :title="isAddFlow == 0 ? '修改' : '新增'"
      :visible="isShowFlow"
      width="1000px"
      cancelText=""
      okText=""
      @cancel="closeFlow"
    >
      <cu-steps
        :act_id="act_id"
        :isAddFlow="isAddFlow"
        :isActive="isActive"
        @close="closeFlow"
      ></cu-steps>
    </cu-dialog>
    <cu-dialog
      title="活动详情"
      :visible="isShow"
      width="1030px"
      :center="true"
      :okText="
        actInfo.status == 'O' || actInfo.status == 'E' ? '审核通过' : '确定'
      "
      cancelText=""
      :slotFunText="
        actInfo.status == 'O' || actInfo.status == 'E' ? '审核不通过' : ''
      "
      @ok="auditHandleOk"
      @cancel="detailHandleCancel"
      @slotFun="auditHandleNo"
      okName="mktActInfo:auditMktActInfo"
      slotName="mktActInfo:auditMktActInfo"
    >
      <audit-detail :actInfo="actInfo"></audit-detail>
      <div class="audit-box">
        <div class="audit-label">审核备注</div>
        <el-input
          v-model="auditMemo"
          placeholder="请填写审核备注"
          clearable
          :disabled="actInfo.status == 'S' || actInfo.status == 'F'"
        />
      </div>
    </cu-dialog>

    <!-- 发放优惠券 -->
    <cu-dialog
      title="发放优惠券"
      :visible="isShowOther"
      @ok="handleOkOther"
      @cancel="handleCancelOther"
      okName="mktActInfo:actPre"
      width="500px"
    >
      <cu-form :form-items="otherData" ref="otherForm" :span="24"> </cu-form>
    </cu-dialog>
  </div>
</template>

<style lang="less" scoped>
/* .action-btn {
    margin-right: 10px;

    &:last-child {
      margin-right: 0px;
    }
  } */
.audit-box {
  width: 100%;
  display: flex;
  justify-content: start;
  margin-top: 20px;
  .audit-label {
    width: 100px;
    line-height: 30px;
    text-align: center;
  }
}
</style>