<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import {
  getVipTownList,
  delVipTown,
  getVipTown,
  addVipTown,
  editVipTown,
  getHouseholder,
  checkType,
  checkStatus,
  getDecrypt,
} from "@/api/townVip/vipTownInfo"; //接口
import {
  vipTownDataFace,
  vipTownCardFace,
  vipTownQueryParamsFace,
} from "@/interface/vipTown";
import { PaginationFace, FormItemFace } from "@/components/types/uiFace";
import { message, Modal } from "@/utils/ui";
import { sexStr, typeStr, statusType } from "@/api/cfg";
import { useRouter } from "vue-router";
import { refdata } from "@/hooks/refdata";
import jsonTool from "@/utils/jsonTool";
import { file } from "@/api/fileApi";

const loading = ref(false);
const dlgVisible = ref(false);
const filedVisible = ref(false);
const isShow = ref(false);
const isShowInto = ref(false);
const flag = ref("");
const info = ref("");
const operData = ref()
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "地区",
    propName: "provinceName",
    propShow: ["cityName", "districtName"],
    width: "250px",
  },
  {
    label: "机构",
    propName: "townName",
    propCode: "townCode",
    width: "250px",
  },
  // {
  //   label: '市',
  //   propName: 'cityCode',
  //   key: 'cityCode',
  //   width: '160px'
  // },
  // {
  //   label: '区',
  //   propName: 'districtCode',
  //   key: 'districtCode',
  //   width: '200px'
  // },
  // {
  //   label: '乡镇',
  //   propName: 'townCode',
  //   key: 'townCode',
  //   width: '220px'
  // },
  {
    label: "姓名",
    propName: "realName",
    width: "320px",
  },
  {
    label: "电话",
    propName: "phone",
    slot: "phone",
    copy: true,
    width: "140px",
  },
  {
    label: "身份证号",
    propName: "idCard",
    copy: true,
    slot: "idCard",
    width: "200px",
  },
  {
    label: "性别",
    propName: "sex",
    options: sexStr,
    width: "60px",
  },
  {
    label: "成员类型",
    propName: "type",
    options: typeStr,
    width: "80px",
  },
  {
    label: "状态",
    propName: "status",
    options: statusType,
    width: "80px",
  },
  // {
  //   label: "组号",
  //   propName: "groupCode",
  // },
  {
    label: "户号",
    propName: "householdCode",
    width: "60px",
  },
  {
    label: "更新时间",
    propName: "updTime",
    width: "220px",
  },
  {
    label: "更新人",
    propName: "updName",
  },
]);
const fieldData = refdata.itemsRef([
  {
    radioBtn: {},
    label: "类型",
    propName: "type",
    options: typeStr,
    defaultValue: "1",
    span: 24,
    onChange: showHouseInfo,
  },
  {
    label: "乡镇名称",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择乡镇名称",
    span: 24,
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
  },
  // {
  //   inputProps: {},
  //   label: "组号",
  //   propName: "groupCode",
  //   placeholder: "请输入组号",
  //   rules: [
  //     {
  //       required: true,
  //       message: "请输入组号",
  //     },
  //   ],
  //   span: 24,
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
    span: 24,
  },
  {
    inputProps: {},
    label: "姓名",
    propName: "realName",
    placeholder: "请输入姓名",
    rules: [
      {
        required: true,
        message: "请输入姓名",
      },
    ],
    span: 24,
  },
  {
    radioBtn: {},
    label: "性别",
    propName: "sex",
    options: sexStr,
    defaultValue: "1",
    span: 24,
  },
  {
    inputProps: {},
    label: "身份证号",
    propName: "idCard",
    placeholder: "请输入身份证号",
    rules: [
      {
        required: true,
        message: "请输入身份证号",
      },
      {
        max: 18,
        message: "最多为18位",
      },
      {
        min: 18,
        message: "最少为18位",
      },
    ],
    span: 24,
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
      {
        max: 11,
        message: "最多为11位",
      },
      {
        min: 11,
        message: "最少为11位",
      },
    ],
    span: 24,
  },
  {
    slot: "action",
    label: "插槽",
    span: 24,
  },
]);
const holderFieldData = refdata.itemsRef([
  {
    inputProps: {},
    label: "户主身份证号",
    propName: "idCardHolder",
    placeholder: "请输入户主身份证号",
    rules: [
      {
        required: true,
        message: "请输入户主身份证号",
      },
      {
        max: 18,
        message: "最多为18位",
      },
      {
        min: 18,
        message: "最少为18位",
      },
    ],
    span: 24,
  },
]);

const searchFiled = refdata.itemsRef([
  {
    label: "乡镇名称",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择乡镇",
    replaceFields: {
      children: "children",
      label: "orgName",
      key: "id",
      value: "orgCode",
    },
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
    placeholder: "身份证号",
  },
  {
    inputProps: {},
    label: "电话",
    propName: "phone",
    placeholder: "请输入电话号码",
  },
  {
    selectProps: {},
    label: "性别",
    propName: "sex",
    placeholder: "性别",
    options: sexStr,
  },
  {
    selectProps: {},
    label: "类型",
    propName: "type",
    placeholder: "成员类型",
    options: typeStr,
  },
  // {
  //   inputProps: {},
  //   label: "组号",
  //   propName: "groupCode",
  //   placeholder: "请输入组号",
  // },
  {
    inputProps: {},
    label: "户号",
    propName: "householdCode",
    placeholder: "请输入户号",
  },
]);

const intoFieldData = refdata.itemsRef([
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
    onChange: onOrgSelect,
  },
  {
    label: "上传文件",
    uploadProps: {
      uploadMethod: denizenUpload,
      fileType: "xls",
      listType: "text",
      query: {},
    },
    propName: "import",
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

const router = useRouter();
const tableData = ref([] as vipTownDataFace[]);
let seach = ref({} as { [key: string]: any });
const form = refdata.formOper();
const fieldItems = jsonTool.arrayToProps(fieldData.value);
const formlist = ref<null | HTMLFormElement>(null);
const intoFormlist = ref<null | HTMLFormElement>(null);
const cardForm = ref<null | HTMLFormElement>(null);
const idCardHolderInfo = ref({} as vipTownDataFace);
const idCardHolder = ref<string>();

/**
 * 获取数据相关
 * start
 */
async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await getVipTownList<vipTownDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function handleSearch(pagination: PaginationFace) {
  let { pageSize, current } = pagination;
  pageOptions.pageSize = pageSize;
  pageOptions.current = current;
  getTableData();
}
function searchChange(searchParams: object) {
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
/**
 * 获取数据相关
 * end
 */
/**
 * 数据处理
 * start
 */
// 添加
function add() {
  typeChecked(false);
  if (formlist.value) {
    formlist.value.resetForm();
  }
  form.value.addType = true;
  filedVisible.value = true;
  operData.value = ''
  form.value.type = '1';
}

//修改
async function edit(row: vipTownDataFace) {
  let {
    id,
    type,
    orgCode,
    sex,
    // groupCode,
    householdCode,
    idCard,
    realName,
    phone,
    idCardHolder,
  } = row;
  form.value.addType = false;
  filedVisible.value = true;
  typeChecked(true);
  nextTick(() => {
    if (formlist.value) {
      formlist.value.setFormVal({
        id,
        orgCode,
        type,
        sex,
        // groupCode,
        householdCode,
        idCard,
        realName,
        phone,
        idCardHolder,
      });
    }
  });
}
//删除操作
function del(row: vipTownDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delVipTown(row.id).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

// 切换户主
function changeUse(row: vipTownDataFace) {
  Modal.confirm({
    title: "确定切换？",
    onOk() {
      checkType(row).then(() => {
        message.success("切换成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

// 注销用户
function cancell(row: vipTownDataFace) {
  Modal.confirm({
    title: "确定注销？",
    onOk() {
      checkStatus(row).then(() => {
        message.success("注销成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}
/**
 * 数据处理
 * end
 */

/**
 * 第一层数据填写提交
 * start
 */
//input disabled切换
function typeChecked(ifShow: boolean) {
  let typeItem = fieldItems.type;
  let orgCodeItem = fieldItems.orgCode;
  // let groupCodeItem = fieldItems.groupCode;
  let householdCodeItem = fieldItems.householdCode;
  if (ifShow) {
    typeItem.disabled = true;
    orgCodeItem.disabled = true;
    // groupCodeItem.disabled = true;
    householdCodeItem.disabled = true;
  } else {
    typeItem.disabled = false;
    orgCodeItem.disabled = false;
    // groupCodeItem.disabled = false;
    householdCodeItem.disabled = false;
  }
}

//点击选择户主或者成员
function showHouseInfo(typeValue: any) {
  // let typeValue = (e.target as HTMLInputElement).value
  form.value.type = typeValue;
  if (typeValue == "2") {
    dlgVisible.value = true;
  } else {
    dlgVisible.value = false;
    typeChecked(false)
  }
}

function handleOk(e: HTMLElement) {
  //启动from表单里的提交onFormListChange回调处理方法
  if (formlist.value) {
    formlist.value.submitForm(onFormListChange);
  }
}

function cancel() {
  if (formlist.value) {
    formlist.value.resetForm();
  }
  filedVisible.value = false;
}

// 提交信息
function onFormListChange(queryParams: vipTownQueryParamsFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.addType) {
    delete params.id;
    if (idCardHolder.value) {
      params.idCardHolder = idCardHolder.value;
    } else {
      params.idCardHolder = params.idCard;
    }
    addVipTown(params).then((res) => {
      dlgVisible.value = false;
      filedVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editVipTown(params).then((res) => {
      dlgVisible.value = false;
      filedVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

/**
 * 第一层数据填写提交
 * end
 */

/**
 * 第二层数据填写提交
 * start
 */

// 提交身份证号
function cardHandleOk(e: HTMLElement) {
  //启动from表单里的提交onFormListChange回调处理方法
  if (cardForm.value) {
    cardForm.value.submitForm(onFormChange);
  }
}

// 取消
function handleCancel() {
  dlgVisible.value = false;
  if (cardForm.value) {
    cardForm.value.resetForm();
  }
  if (formlist.value) {
    formlist.value.resetForm();
  }
  if(operData.value){
    form.value.type = "2";
  }else{
    form.value.type = "1";
  }
}

// 获取户主号后填入相关信息
async function onFormChange(queryParams: vipTownCardFace) {
  if (!queryParams) {
    return;
  }
  let fatherIdCard = queryParams.idCardHolder;
  let data = await getVipTownList<vipTownDataFace>(
    { idCardHolder: fatherIdCard },
    { page: 1, pageSize: 99 }
  );
  operData.value = data
  if (data) {
    dlgVisible.value = false;
    idCardHolderInfo.value = data.rows[0];
    let orgCode = idCardHolderInfo.value.orgCode;
    let groupCode = idCardHolderInfo.value.groupCode;
    let householdCode = idCardHolderInfo.value.householdCode;
    idCardHolder.value = fatherIdCard;
    nextTick(() => {
      if (formlist.value) {
        formlist.value.setFormVal({ orgCode, groupCode, householdCode });
      }
    });
    form.value.type = "2";
    typeChecked(true);
  }
}

// 获取手机号
function getPhone(row: vipTownDataFace) {
  getDecrypt({
    id: row.id,
    decryptType: 1,
  }).then((res: any) => {
    isShow.value = true;
    flag.value = "1";
    info.value = res;
  });
}

// 获取身份证
function getCardId(row: vipTownDataFace) {
  getDecrypt({
    id: row.id,
    decryptType: 2,
  }).then((res: any) => {
    isShow.value = true;
    flag.value = "2";
    info.value = res;
  });
}

function denizenDownTmpXls() {
  let tidUrl = "/xls/downloadTemp?fileName=vipTownInfoTemplate.xlsx";
  file.download(tidUrl, "乡镇居民信息模板");
}

function getInto() {
  if (intoFormlist.value) {
    intoFormlist.value.resetForm();
  }
  isShowInto.value = true;
}

function onOrgSelect(code: String) {
  let uploadItem = intoFieldData.value[1];
  uploadItem.disabled = !code;
  uploadItem.uploadProps.query = {
    orgCode: code,
  };
}

async function denizenUpload(data: FormData, params: any) {
  let uploadItem = intoFieldData.value[1];
  params = uploadItem.uploadProps.query;
  let url = "/vipTownInfo/batch";
  const res = await file.upload(data, params, url);
  if (res == true) isShowInto.value = false;
  setTimeout(() => {
    getTableData();
  }, 1000);
}

/**
 * 第二层数据填写提交
 * end
 */

onMounted(() => {});

const buttons = [
  { label: "编 辑", onClick: edit, name: "townInfo:edit",iconName:"edit" },
  // { label: "删 除", onClick: del, color: "orange", name: "townInfo:del" },
  {
    label: "切换户主",
    onClick: changeUse,
    name: "townInfo:changeUse",
    iconName:"switch"
  },
  {
    label: "注销用户",
    onClick: cancell,
    name: "townInfo:cancell",
    iconName:"userDel"
  },
  {
    label: "手机号",
    onClick: getPhone,
    name: "townInfo:phone",
    iconName:"eye"
  },
  {
    label: "身份证",
    onClick: getCardId,
    name: "townInfo:cardId",
    iconName:"eye"
  },
];
</script>

<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange">
      <cu-button name="townInfo:add" type="primary" icon="plus" @click="add"
        >新 增</cu-button
      >
      <cu-button
        name="townInfo:downLoad"
        style="margin-left: 10px"
        @click="denizenDownTmpXls"
        color="#409eff"
      >
        下载模板
      </cu-button>
      <cu-button
        name="townInfo:getInto"
        type="primary"
        style="margin-left: 10px"
        @click="getInto"
        >导 入</cu-button
      >
    </cu-action>

    <cu-table
      :columns="tableCols"
      :data-list="tableData"
      :pagination="pageOptions"
      :loading="loading"
      :row-actions="buttons"
      @pagechange="getTableData"
    >
      <template #phone="{ scope }">{{
        scope.phone.substring(0, 3) + "****" + scope.phone.substring(27)
      }}</template>
      <template #idCard="{ scope }">{{
        scope.idCard.substring(0, 8) + "**********"
      }}</template>
    </cu-table>
    <cu-dialog
      :title="form.addType ? '新增' : '修改'"
      :visible="filedVisible"
      width="600px"
      @ok="handleOk"
      @cancel="cancel"
    >
      <cu-form :form-items="fieldData" ref="formlist"></cu-form>
    </cu-dialog>
    <cu-dialog
      title="户主身份证号"
      :visible="dlgVisible"
      width="600px"
      @ok="cardHandleOk"
      @cancel="handleCancel"
    >
      <cu-form
        :form-items="holderFieldData"
        ref="cardForm"
        label-width="120px"
      ></cu-form>
    </cu-dialog>

    <cu-dialog
      title="乡镇居民信息导入"
      :visible="isShowInto"
      width="600px"
      okText=""
      @cancel="isShowInto = false"
    >
      <cu-form bordered :form-items="intoFieldData" ref="intoFormlist">
      </cu-form>
    </cu-dialog>

    <cu-dialog
      title="信息展示"
      :visible="isShow"
      width="600px"
      cancelText=""
      @ok="isShow = false"
    >
      <div v-if="flag == '1'">手机号码：{{ info }}</div>
      <div v-else-if="flag == '2'">身份证号：{{ info }}</div>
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