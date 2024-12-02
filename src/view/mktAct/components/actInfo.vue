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
        <div style="display: flex; align-items: flex-start">
          <p style="color: #f56c6c; margin-top: 0px; margin-left: -74px">*</p>
          <div style="width: 86px">活动说明</div>
          <rich-Editor v-model="rtext" :height="400"></rich-Editor>
        </div>
      </template>
    </cu-form>
  </div>
</template>

<script lang="ts">
import richEditor from "@/components/editorTiny.vue";
import {
  ref,
  defineComponent,
  nextTick,
  watch,
  defineExpose,
  defineEmits,
} from "vue";
import { refdata } from "@/hooks/refdata";
import {
  showFlags,
  merFlags,
  actStatus,
  martekTypes,
  hdCycleFlags,
  otherType,
  subFlag,
  multiFlag,
} from "@/api/cfg";
import {
  addMktAct,
  mktActType,
  uploadImage,
  getMktActInfo,
  editMktAct,
} from "@/api/mktAct/mktAct"; //接口
import { MktActInfoFace, MktActTypeFace } from "@/interface/mktAct";
import jsonTool from "@/utils/jsonTool";
import { mchPayList } from "@/api/merchant/mchPay"; //商户号接口
import { MchPayDataFace } from "@/interface/merchant";
import { message, Modal } from "@/utils/ui";

export default defineComponent({
  name: "actInfo",
});
</script>

<script lang="ts" setup>
const props = defineProps({
  act_id: {
    type: String,
    default: "",
  },
  isAddFlow: {
    type: Number,
    default: -1,
  },
});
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
  },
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
  },
  {
    inputProps: {},
    label: "微信红包appId",
    propName: "wxAppId",
    placeholder: "请输入微信红包appId",
    span: 8,
  },
  {
    uploadProps: {
      uploadMethod: uploadImage,
      maxCount: 1,
      listType: "banner",
      showFileList: false,
      multiple: true,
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
    },
    label: "显示图片",
    propName: "titleImg",
    placeholder: "请上传显示图片",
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
const actFormItems = jsonTool.arrayToJson(fieldData.value, "propName");
const editForm = ref<null | HTMLFormElement>(null);
const orgCodeData = ref("");
const rtext = ref("");

async function getOrgCode(value: string) {
  orgCodeData.value = value;
  return false;
}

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
    // nextTick(() => {
    //   salePriceItem.rules = [{ required: true, message: "请填写售价" }];
    //   typeItem.rules = [{ required: true, message: "请选择类型" }];
    //   turnUrlItem.rules = [{ required: true, message: "请填写跳转地址" }];
    //   titleImgItem.rules = [{ required: true, message: "请上传图片" }];
    // });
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
  if (value === "invitation") {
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

async function getMerIdOptions(value: string, merId?: string) {
  let mchPayItem = actFormItems.merId;
  if (mchPayItem) {
    mchPayItem.disabled = false;
    mchPayItem.defaultValue = "";
    mchPayItem.options = [];
  }
  if (value == "1") {
    //商户组
  } else if (value == "2") {
    //商户号
    const mchPayOptions = await mchPayList<MchPayDataFace>(
      { orgCode: orgCodeData.value },
      { page: 1, pageSize: 99 }
    );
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

function showAppId(value: string) {
  let appIdItem = actFormItems.appId;
  if (value === "2") {
    appIdItem.rules = [{ required: true, message: "请填写appId" }];
  } else {
    appIdItem.rules = [];
  }
}

function handleOk(e: HTMLElement) {
  //启动from表单里的提交editFormChange回调处理方法
  if (editForm.value) {
    editForm.value.submitForm(onFormListChange);
  }
  // let params = {
  //   actId: "1739484687717990402",
  //   cycleFlag: "Y",
  //   // actId: "1739543476630519809",
  //   // actType:"turntable"
  // };
  // message.success("新增成功");
  // emit("update:value", params);
}

const emit = defineEmits(["update:value"]);
function onFormListChange(queryParams: MktActInfoFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams);
  if (params.titleImg) {
    params.titleImg = JSON.parse(params.titleImg).toString();
  }
  params.memo = rtext.value;
  if (props.isAddFlow == 1) {
    params.useNum = 0;
    addMktAct(params).then((res: any) => {
      let params = {
        actId: res.actId,
        cycleFlag: res.cycleFlag,
        actType: res.actType,
      };
      message.success("新增成功");
      emit("update:value", params);
    });
  } else {
    console.log("修改");
    editMktAct(params.actId, params).then((res: any) => {
      let params = {
        actId: res.actId,
        cycleFlag: res.cycleFlag,
        actType: res.actType,
      };
      message.success("修改成功");
      emit("update:value", params);
    });
  }
}

async function getTableData(val: string) {
  let params = { pageSize: 20, page: 1 };
  let data = await getMktActInfo<MktActInfoFace>({ actId: val }, params);
  let row = data.rows[0];
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = true;
    }
  });
  console.log("row", row);

  let {
    cycleFlag,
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
    start,
    exp,
    otherActId,
    wxAppId,
  } = row;
  rtext.value = row.memo;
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
        cycleFlag,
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
        wxAppId,
      });
    }
  });
  let info = {
    cycleFlag: cycleFlag,
  };
  emit("update:value", info);
}

watch(
  () => props.isAddFlow,
  (newValue) => {
    if (newValue) {
      fieldData.value.forEach((item) => {
        if (item.propName == "orgCode") {
          item.disabled = false;
        }
      });
      if (editForm.value) {
        editForm.value.resetForm();
      }
      rtext.value = "";
    }
  },
  { immediate: true }
);

watch(
  () => props.act_id,
  (newValue) => {
    if (newValue && props.isAddFlow == 0) {
      getTableData(newValue);
    }
  },
  { immediate: true }
);

defineExpose({
  handleOk,
});
</script>
<style scoped>
</style>