<script lang="ts" setup>
import { onMounted, ref, nextTick, reactive,onBeforeMount } from "vue";
import {
  getTownReimburse,
  addTownReimburse,
  editTownReimburse,
  delTownReimburse,
  toVoidReimburse,
  auditReimburse,
  auditBatchReimburse,
  queryAcc,
  corpTrans,
  corpTransBatch,
} from "@/api/townVip/townReimburse"; //接口
// import { vipTownPayDataFace, vipTownPayFormFace, vipTownPayQueryParamsFace } from "@/interface/vipTown"
import {
  TownReimburseDataFace,
  TownReimburseFormFace,
  TownReimburseQueryParamsFace,
  FormState,
} from "@/interface/vipTown";
import { getVipTownList } from "@/api/townVip/vipTownInfo"; //接口
import { vipTownDataFace } from "@/interface/vipTown";
import { PaginationFace, FormItemFace } from "@/components/types/uiFace";
import { exportReimburse, exportOrder } from "@/api/export/xls";
import { message, Modal } from "@/utils/ui";
import jsonTool from "@/utils/jsonTool";
import { refdata } from "@/hooks/refdata";
import { file } from "@/api/fileApi";
import { sendWebSocket,closeWebSocket,creatWebSocket }  from "@/utils/websocket";
import dayjs from "dayjs";
import { voidFlags, accTypes, accStss } from "@/api/cfg";
const loading = ref(false);
const dlgVisible = ref(false);
const isShowCheck = ref(false);
const isShowTrans = ref(false);
const pageOptions = refdata.pageOptions();
const isShowInto = ref(false);
const isShowLoan = ref(false);
const loanFlag = ref(false);
const burseId = ref("");

const tableCols = refdata.columnsRef([
  {
    label: "乡镇",
    propName: "orgCode",
    propCode: "townName",
    width: "220px",
  },
  {
    label: "姓名",
    propName: "name",
    // precision: 2,
    width: "250px",
  },
  {
    label: "户号",
    propName: "householdCode",
    width: "200px",
  },
  {
    label: "身份证号",
    propName: "idCard",
    width: "220px",
  },
  {
    label: "电话",
    propName: "phone",
    width: "150px",
  },
  {
    label: "应报金额",
    propName: "shouldAmount",
    width: "100px",
  },
  {
    label: "实报金额",
    propName: "actualAmount",
    width: "100px",
  },
  // {
  //   label: '组号',
  //   propName: 'groupCode',
  // },
  {
    label: "状态",
    propName: "status",
    options: voidFlags,
    width: "100px",
  },
  {
    label: "病种代码",
    propName: "diseaseCode",
    width: "200px",
  },
  {
    label: "病种名称",
    propName: "diseaseName",
    width: "200px",
  },
  {
    label: "病种认定日期",
    propName: "diseaseDate",
    width: "150px",
  },
  {
    label: "更新时间",
    propName: "crtTime",
    width: "180px",
  },
  {
    label: "更新人",
    propName: "crtName",
    width: "120px",
  },
]);

const fieldData = refdata.itemsRef([
  {
    inputProps: {},
    label: "姓名",
    propName: "name",
    placeholder: "请输入姓名",
    rules: [
      {
        required: true,
        message: "请输入姓名",
      },
    ],
    span: 12,
  },
  {
    inputProps: {},
    label: "电话",
    propName: "phone",
    placeholder: "请输入电话",
    rules: [
      {
        required: true,
        message: "请输入电话",
      },
    ],
    span: 12,
  },
  {
    label: "乡镇名称",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择乡镇名称",
    rules: [
      {
        required: true,
        message: "请选择乡镇名称",
      },
    ],
    replaceFields: {
      children: "children",
      label: "orgName",
      key: "id",
      value: "orgCode",
    },
    span: 12,
  },
  // {
  //   inputProps: {},
  //   label: '组号',
  //   propName: 'groupCode',
  //   placeholder: '请输入组号',
  //   rules: [
  //     {
  //       required: true,
  //       message: '请输入组号'
  //     }
  //   ],
  //   span: 12,
  // },
  {
    inputProps: {},
    label: "户号",
    propName: "householdCode",
    placeholder: "请输入户号",
    rules: [
      {
        required: true,
        message: "请输入户号",
      },
    ],
    span: 12,
  },
  {
    inputProps: {},
    label: "病种代码",
    propName: "diseaseCode",
    placeholder: "请输入病种代码",
    rules: [
      {
        required: true,
        message: "请输入病种代码",
      },
    ],
    span: 12,
  },
  {
    inputProps: {},
    label: "病种名称",
    propName: "diseaseName",
    placeholder: "请输入病种名称",
    rules: [
      {
        required: true,
        message: "请输入病种名称",
      },
    ],
    span: 12,
  },
  {
    datePicker: {},
    label: "病种认定时间",
    propName: "diseaseDate",
    placeholder: "请输入病种认定时间",
    rules: [
      {
        required: true,
        message: "请输入病种认定时间",
      },
    ],
    span: 12,
  },
  {
    numberProps: {},
    label: "应报金额",
    propName: "shouldAmount",
    placeholder: "应报金额",
    precision: 2,
    rules: [
      {
        required: true,
        message: "请输入应报金额",
      },
    ],
    span: 12,
  },
  {
    numberProps: {},
    label: "实报金额",
    propName: "actualAmount",
    placeholder: "实报金额",
    precision: 2,
    rules: [
      {
        required: true,
        message: "请输入实报金额",
      },
    ],
    span: 12,
  },
]);

const searchFiled = refdata.itemsRef([
  {
    label: "乡镇名称",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择乡镇名称",
    replaceFields: {
      children: "children",
      label: "orgName",
      key: "id",
      value: "orgCode",
    },
  },
  // {
  //   inputProps: {},
  //   label: '组号',
  //   propName: 'groupCode',
  //   placeholder: '请输入组号',
  // },
  {
    inputProps: {},
    label: "户号",
    propName: "householdCode",
    placeholder: "请输入户号",
  },
  {
    inputProps: {},
    label: "姓名",
    propName: "realName",
    placeholder: "请输入姓名",
  },
  {
    inputProps: {},
    label: "身份证号",
    propName: "idCard",
    placeholder: "请输入身份证号",
  },
  {
    inputProps: {},
    label: "电话",
    propName: "phone",
    placeholder: "请输入电话",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    placeholder: "报销状态",
    options: voidFlags,
  },
]);

const reimburseFieldData = refdata.itemsRef([
  {
    label: "乡镇名称",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择乡镇",
    rules: [
      {
        required: true,
        message: "请选择乡镇",
      },
    ],
    onChange: reimburseOrgSelect,
  },
  {
    label: "上传文件",
    uploadProps: {
      uploadMethod: reimburseUpload,
      fileType: "xls",
      listType: "text",
      query: {},
    },
    propName: "exlInfo",
    rules: [
      {
        required: true,
        message: "请上传文件",
      },
    ],
    disabled: true,
    span: 24,
  },
]);

const loanData = refdata.itemsRef([
  {
    inputProps: {},
    label: "备注",
    propName: "postscript",
    placeholder: "请输入备注",
    rules: [
      {
        required: true,
        message: "请输入备注",
      },
    ],
    span: 18,
  },
]);

const transData = refdata.itemsRef([
  {
    inputProps: {},
    label: "借方户名",
    propName: "dbAccName",
    span: 12,
  },
  {
    numberProps: {},
    label: "账户余额",
    propName: "bal",
    precision: 2,
    span: 12,
  },
  {
    numberProps: {},
    label: "账户可用余额",
    propName: "availBal",
    precision: 2,
    span: 12,
  },
  {
    numberProps: {},
    label: "冻结金额",
    propName: "frzAmt",
    precision: 2,
    span: 12,
  },
  {
    numberProps: {},
    label: "冻结余额",
    propName: "frzBal",
    precision: 2,
    span: 12,
  },

  {
    numberProps: {},
    label: "不定期可用限额",
    propName: "valUDLmt",
    precision: 2,
    span: 12,
  },
  {
    numberProps: {},
    label: "月可用限额",
    propName: "valMonthLmt",
    precision: 2,
    span: 12,
  },
  {
    numberProps: {},
    label: "日可用限额",
    propName: "valDayLmt",
    precision: 2,
    span: 12,
  },
  {
    numberProps: {},
    label: "昨日可用余额",
    propName: "lastAvailBal",
    precision: 2,
    span: 12,
  },
  {
    numberProps: {},
    label: "昨日余额",
    propName: "lastBal",
    precision: 2,
    span: 12,
  },
  {
    selectProps: {},
    label: "账户类型",
    propName: "accType",
    options: accTypes,
    span: 12,
  },
  {
    selectProps: {},
    label: "账户状态",
    propName: "accSts",
    options: accStss,
    span: 12,
  },
]);

const tableData = ref([] as TownReimburseDataFace[]);
const form = ref({} as TownReimburseFormFace);
let seach = ref({} as { [key: string]: any });
const params = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);
const loanForm = ref<null | HTMLFormElement>(null);
const intoFormlist = ref<null | HTMLFormElement>(null);
const fieldItems = jsonTool.arrayToProps(fieldData.value);
const checkForm = ref<null | HTMLFormElement>(null);
const transForm = ref<null | HTMLFormElement>(null);

const ifDisabled = ref(false);
const idCardHolderInfo = ref({} as vipTownDataFace);
const formState = reactive<FormState>({
  idCard: "",
});
type Key = string | number;
const selectedRowKeys = ref([] as Key[]);

function onSelectChange(selectedKeys: Key[]) {
  selectedRowKeys.value = selectedKeys;
}

function sendMsg() {
  sendWebSocket({
    model: "1", // 主模块 （manage - 管理中心、conduct - 应急指挥、monitor - 监测预警）
    subModel: "2", // 子模块
    type: "3", // 基础操作类型
    params: {
      type: "4",
    },
  });
}
function closeWs() {
  closeWebSocket();
}

function checks() {
  if (selectedRowKeys.value.length > 0) {
    params.value = {};
    selectedRowKeys.value.forEach((item) => {
      if (params.value.idList) {
        params.value.idList += "," + item;
      } else {
        params.value.idList = item;
      }
    });
    Modal.confirm({
      title: "确定批量审核操作？",
      onOk() {
        auditBatchReimburse(params.value).then(() => {
          message.success("审核成功");
          selectedRowKeys.value = [];
          setTimeout(() => {
            getTableData();
          }, 1000);
        });
      },
    });
  } else {
    message.warning("请选择需要审核的记录");
    return;
  }
}

function loans() {
  if (selectedRowKeys.value.length > 0) {
    if (loanForm.value) {
      loanForm.value.resetForm();
    }
    loanFlag.value = true;
    isShowLoan.value = true;
  } else {
    loanFlag.value = false;
    message.warning("请选择需要放款的记录");
    return;
  }
}

/**
 * 获取数据相关
 * start
 */
async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await getTownReimburse<TownReimburseDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function handleSearch(pagination?: PaginationFace) {
  if (pagination) {
    let { pageSize, current } = pagination;
    pageOptions.pageSize = pageSize;
    pageOptions.current = current;
    getTableData();
  } else {
    pageOptions.current = 1;
    sFormRef.value.submitForm(searchChange);
  }
}
let sAction = "";
const sFormRef = ref();
function exportXls(e: any) {
  sAction = "exp";
  sFormRef.value.submitForm();
}

function searchChange(searchParams: object) {
  if (sAction === "exp") {
    sAction = "";
    exportOrder(searchParams);
    return;
  }
  if (searchParams) {
    // 执行查询
    seach.value = searchParams;
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    seach.value = {};
  }
  pageOptions.current = 1;
  getTableData();
}
//显示切换
function typeChecked(ifShow: boolean) {
  let nameItem = fieldItems.name;
  let phoneItem = fieldItems.phone;
  let orgCodeItem = fieldItems.orgCode;
  // let groupCodeItem = fieldItems.groupCode
  let householdCodeItem = fieldItems.householdCode;
  if (ifShow) {
    nameItem.disabled = true;
    phoneItem.disabled = true;
    orgCodeItem.disabled = true;
    // groupCodeItem.disabled = true
    householdCodeItem.disabled = true;
  } else {
    nameItem.disabled = false;
    phoneItem.disabled = false;
    orgCodeItem.disabled = false;
    // groupCodeItem.disabled = false
    householdCodeItem.disabled = false;
  }
}

// 查询身份证号码
async function handleFinish() {
  form.value.idCard = formState.idCard;
  // console.log('formState.idCard', formState.idCard)
  let data = await getVipTownList<vipTownDataFace>(
    { idCardHolder: formState.idCard },
    { page: 1, pageSize: 99 }
  );

  idCardHolderInfo.value = data.rows[0];
  if (idCardHolderInfo.value) {
    let name = idCardHolderInfo.value.realName;
    let phone = idCardHolderInfo.value.phone;
    let orgCode = idCardHolderInfo.value.orgCode;
    // let groupCode = idCardHolderInfo.value.groupCode
    let householdCode = idCardHolderInfo.value.householdCode;
    if (editForm.value) {
      editForm.value.setFormVal({ name, phone, orgCode, householdCode });
    }
    typeChecked(true);
  } else {
    message.error("未查到该身份证数据");
  }
}
/**
 * 获取数据相关
 * end
 * 浮窗提交和取消操作
 * start
 */
// 提交信息
function editFormChange(queryParams: TownReimburseQueryParamsFace) {
  if (!queryParams) {
    return;
  }
  // if (queryParams.diseaseDate) {
  //   queryParams.diseaseDate = queryParams.diseaseDate.format("YYYY-MM-DD")
  // }
  let params = Object.assign(queryParams, form.value);
  if (form.value.addType) {
    // delete params.id;
    addTownReimburse(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editTownReimburse(params.id, params).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

function handleOk(e: HTMLElement) {
  //启动from表单里的提交editFormChange回调处理方法
  if (editForm.value) {
    editForm.value.submitForm(editFormChange);
  }
}
function handleCancel() {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  formState.idCard = "";
  form.value.idCard = formState.idCard;
  dlgVisible.value = false;
}

/**
 * 浮窗提交和取消操作
 * end
 * 浮窗相关操作
 * start
 */
function add() {
  typeChecked(false);
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.addType = true;
  dlgVisible.value = true;
  ifDisabled.value = false;
}

//修改
async function edit(row: TownReimburseDataFace) {
  // console.log('进来', row)
  typeChecked(true);
  let {
    id,
    name,
    idCard,
    phone,
    orgCode,
    householdCode,
    diseaseCode,
    diseaseName,
    diseaseDate,
    shouldAmount,
    actualAmount,
  } = row;
  // if (diseaseDate) {
  //   diseaseDate = dayjs(diseaseDate, 'YYYY-MM-DD')
  // }
  form.value.addType = false;
  dlgVisible.value = true;
  formState.idCard = idCard;
  ifDisabled.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        id,
        name,
        idCard,
        phone,
        orgCode,
        householdCode,
        diseaseCode,
        diseaseName,
        diseaseDate,
        shouldAmount,
        actualAmount,
      });
    }
  });
}
//删除操作
function del(row: TownReimburseDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delTownReimburse(row.id).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
  });
}

// 作废操作
function toVoid(row: TownReimburseDataFace) {
  Modal.confirm({
    title: "确定作废操作？",
    onOk() {
      toVoidReimburse({ id: row.id }).then(() => {
        message.success("作废成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
  });
}

function getInto() {
  if (intoFormlist.value) {
    intoFormlist.value.resetForm();
  }
  isShowInto.value = true;
}

function intoHandleOk() {
  isShowInto.value = false;
}

function intoHandleCancel() {
  isShowInto.value = false;
}

function reimburseOrgSelect(code: String) {
  let uploadItem = reimburseFieldData.value[1];
  uploadItem.disabled = !code;
  uploadItem.uploadProps.query = { orgCode: code };
}

function reimburseDownTmpXls() {
  let tidUrl = "/xls/downloadTemp?fileName=vipDetail.xlsx";
  file.download(tidUrl, "居民报销信息模板");
}
async function reimburseUpload(data: FormData, params: any) {
  let uploadItem = reimburseFieldData.value[1];
  params = uploadItem.uploadProps.query;
  let url = "/VipInfoReimbursement/importVip";
  const res = await file.upload(data, params, url);
  if (res == true) isShowInto.value = false;
  setTimeout(() => {
    getTableData();
  }, 1000);
}

async function check(row: TownReimburseDataFace) {
  isShowCheck.value = true;
  fieldData.value.forEach((item) => {
    item.disabled = true;
  });
  let {
    id,
    name,
    idCard,
    phone,
    orgCode,
    householdCode,
    diseaseCode,
    diseaseName,
    diseaseDate,
    shouldAmount,
    actualAmount,
  } = row;
  burseId.value = id;
  nextTick(() => {
    if (checkForm.value) {
      checkForm.value.setFormVal({
        id,
        name,
        idCard,
        phone,
        orgCode,
        householdCode,
        diseaseCode,
        diseaseName,
        diseaseDate,
        shouldAmount,
        actualAmount,
      });
    }
  });
}

function handleCheckOk() {
  Modal.confirm({
    title: "确定审核操作？",
    onOk() {
      auditReimburse({ id: burseId.value }).then(() => {
        message.success("审核成功");
        isShowCheck.value = false;
        burseId.value = "";
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
  });
}

function handleCheckCancel() {
  if (checkForm.value) {
    checkForm.value.resetForm();
  }
  isShowCheck.value = false;
}

function isVisible(row: TownReimburseDataFace) {
  if (row.status == "0") {
    return true;
  } else {
    return false;
  }
}

function isloanVisible(row: TownReimburseDataFace) {
  if (row.status == "1" || row.status == "5") {
    return true;
  } else {
    return false;
  }
}

function handleTransOk() {
  if (transForm.value) {
    transForm.value.resetForm();
  }
  isShowTrans.value = false;
}

function searchUser() {
  // let admin_user = sessionStorage.getItem("admin_user");
  // let orgCode;
  // if (admin_user) {
  //   orgCode = JSON.parse(admin_user).orgCode;
  // }
  queryAcc({ orgCode: "0100401010128" }).then((res: any) => {
    isShowTrans.value = true;
    transData.value.forEach((item) => {
      item.disabled = true;
    });
    let {
      dbAccName,
      bal,
      availBal,
      frzAmt,
      frzBal,
      valUDLmt,
      valMonthLmt,
      valDayLmt,
      lastAvailBal,
      lastBal,
      accType,
      accSts,
    } = res;
    nextTick(() => {
      if (transForm.value) {
        transForm.value.setFormVal({
          dbAccName,
          bal,
          availBal,
          frzAmt,
          frzBal,
          valUDLmt,
          valMonthLmt,
          valDayLmt,
          lastAvailBal,
          lastBal,
          accType,
          accSts,
        });
      }
    });
  });
}

function loan(row: TownReimburseDataFace) {
  burseId.value = row.id;
  if (loanForm.value) {
    loanForm.value.resetForm();
  }
  isShowLoan.value = true;
}

function loanFormChange(queryParams: any) {
  if (!queryParams) {
    return;
  }
  if (loanFlag.value) {
    params.value = {};
    selectedRowKeys.value.forEach((item) => {
      if (params.value.id) {
        params.value.id += "," + item;
      } else {
        params.value.id = item;
      }
    });
    (params.value.orgCode = "0100401010128"),
      (params.value.postscript = queryParams.postscript),
      corpTransBatch(params.value).then(() => {
        message.success("放款成功");
        selectedRowKeys.value = [];
        loanFlag.value = false;
        isShowLoan.value = false;
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
  } else {
    let params = {
      orgCode: "0100401010128",
      postscript: queryParams.postscript,
      id: burseId.value,
    };
    corpTrans(params).then(() => {
      burseId.value = "";
      isShowLoan.value = false;
      message.success("放款成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

function handleLoanOk(e: HTMLElement) {
  //启动from表单里的提交editFormChange回调处理方法
  if (loanForm.value) {
    loanForm.value.submitForm(loanFormChange);
  }
}
function handleLoanCancel() {
  if (loanForm.value) {
    loanForm.value.resetForm();
  }
  burseId.value = "";
  loanFlag.value = false;
  isShowLoan.value = false;
}

onBeforeMount(() => {
  creatWebSocket()
})

onMounted(() => {
  getTableData();
});

const buttons = [
  { label: "审 核", onClick: check, name: "burse:check", visible: isVisible },
  {
    label: "作 废",
    onClick: toVoid,
    color: "orange",
    name: "burse:toVoid",
    visible: isVisible,
  },
  { label: "放 款", name: "burse:loan", visible: isloanVisible, onClick: loan },
];
</script>


<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange">
      <cu-button
        name="burse:add"
        type="primary"
        icon="plus"
        @click="add"
        style="margin-right: 10px"
        >新增</cu-button
      >
      <!-- <cu-button
        name="burse:getOut"
        type="primary"
        iconName="xls"
        @click="exportXls"
        >导 出</cu-button
      > -->
      <cu-button
        name="burse:downLoad"
        style="margin-left: 10px"
        @click="reimburseDownTmpXls"
        color="#409eff"
      >
        下载模板
      </cu-button>
      <cu-button
        name="burse:getInto"
        type="primary"
        style="margin-left: 10px"
        @click="getInto"
        >导 入</cu-button
      >
      <cu-button
        name="burse:checks"
        type="primary"
        style="margin-left: 10px"
        @click="checks"
        >审 核</cu-button
      >
      <cu-button
        @click="searchUser"
        name="burse:searchUser"
        type="primary"
        style="margin-left: 10px"
        >查询账户</cu-button
      >
      <cu-button
        name="burse:loans"
        type="primary"
        style="margin-left: 10px"
        @click="loans"
        >放 款</cu-button
      >
      <cu-button type="primary" style="margin-left: 10px" @click="sendMsg"
        >发送</cu-button
      >
      <cu-button type="primary" style="margin-left: 10px" @click="closeWs"
        >关闭</cu-button
      >
    </cu-action>

    <cu-table
      :columns="tableCols"
      :data-list="tableData"
      :pagination="pageOptions"
      :loading="loading"
      @pagechange="getTableData"
      :showCheckbox="true"
      @selectChange="onSelectChange"
      :row-actions="buttons"
    >
    </cu-table>
    <cu-dialog
      :title="form.addType ? '新增' : '修改'"
      :visible="dlgVisible"
      width="800px"
      @ok="handleOk"
      @cancel="handleCancel"
    >
      <el-form :inline="true" :model="formState" class="demo-form-inline">
        <el-form-item label="身份证号" class="idCard-box">
          <el-input
            v-model="formState.idCard"
            placeholder="请输入身份证号"
            class="idCard-input"
            :disabled="ifDisabled"
          >
          </el-input>
        </el-form-item>
        <el-form-item>
          <el-button
            type="primary"
            @click="handleFinish"
            :disabled="formState.idCard === '' || ifDisabled"
            >查询
          </el-button>
        </el-form-item>
      </el-form>
      <cu-form
        :form-items="fieldData"
        label-width="110px"
        ref="editForm"
      ></cu-form>
    </cu-dialog>

    <cu-dialog
      title="居民报销信息导入"
      :visible="isShowInto"
      width="600px"
      okText=""
      @cancel="isShowInto = false"
    >
      <cu-form bordered :form-items="reimburseFieldData" ref="intoFormlist">
      </cu-form>
    </cu-dialog>

    <cu-dialog
      title="审核"
      :visible="isShowCheck"
      width="800px"
      okText="审核"
      @ok="handleCheckOk"
      @cancel="handleCheckCancel"
    >
      <cu-form
        :form-items="fieldData"
        label-width="110px"
        ref="checkForm"
      ></cu-form>
    </cu-dialog>

    <cu-dialog
      title="个人账户"
      :visible="isShowTrans"
      width="800px"
      okText="确定"
      @ok="handleTransOk"
      cancelText=""
    >
      <cu-form
        :form-items="transData"
        label-width="110px"
        ref="transForm"
      ></cu-form>
    </cu-dialog>

    <cu-dialog
      title="放款"
      :visible="isShowLoan"
      width="500px"
      @ok="handleLoanOk"
      @cancel="handleLoanCancel"
    >
      <cu-form
        :form-items="loanData"
        label-width="110px"
        ref="loanForm"
      ></cu-form>
    </cu-dialog>
  </div>
</template>



<style lang="less" scoped>
.idCard-box {
  margin-left: 42px;
  margin-bottom: 12px;

  .idCard-input {
    width: 400px;
  }
}

.action-btn {
  margin-right: 10px;

  &:last-child {
    margin-right: 0px;
  }
}
</style>