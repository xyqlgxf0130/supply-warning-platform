<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import {
  getInvoiceCompany,
  addInvoiceCompany,
  editInvoiceCompany,
  delInvoiceCompany,
} from "@/api/invoice/invoice";
import { mchPayList } from "@/api/merchant/mchPay"; //接口
import { invoiceCompanyFace } from "@/interface/invoice";
import { MchPayDataFace } from "@/interface/merchant";
import { actStatus, cycleTypes, actCycles, shopStatus } from "@/api/cfg";
import { refdata } from "@/hooks/refdata";
import jsonTool from "@/utils/jsonTool";
import { useRouter, useRoute } from "vue-router";
import { message, Modal } from "@/utils/ui";
const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构号",
    propName: "orgName",
    propCode: "orgCode",
    width: "150px",
  },
  {
    label: "企业编号",
    propName: "companyNo",
    width: "120px",
  },
  {
    label: "企业名称",
    propName: "companyName",
    width: "120px",
  },
  {
    label: "状态",
    propName: "status",
    switchProps: {
      name: "invoiceCompany:status",
      onChange: statusChg,
    },
    options: shopStatus,
    width: "100px",
  },
  {
    label: "支付商户",
    propName: "merName",
    propCode: "merNo",
    width: "300px",
  },
  {
    label: "航信appKey",
    propName: "appKey",
    width: "150px",
  },
  {
    label: "航信密钥",
    propName: "appSecret",
    width: "180px",
  },
  {
    label: "航信税号",
    propName: "taxNum",
    width: "150px",
  },
  {
    label: "联系方式",
    propName: "mobilePhone",
    width: "120px",
  },
  {
    label: "联系地址",
    propName: "companyAddr",
    width: "300px",
  },
  {
    label: "分机号",
    propName: "extensionNumber",
    // width: '150px',
  },
  {
    label: "费率",
    propName: "taxRate",
    // width: '150px',
  },

  {
    label: "登陆人信息",
    propName: "clerk",
    // width: '150px',
  },
  {
    label: "调用地址",
    propName: "urlPath",
    width: "350px",
    overflow: true,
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
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构",
    rules: [
      {
        required: true,
        message: "请选择机构",
      },
    ],
    replaceFields: {
      children: "children",
      label: "orgName",
      key: "id",
      value: "orgCode",
    },
    span: 12,
    onSelect: getMchPayList,
  },
  {
    selectProps: {},
    label: "支付商户号",
    propName: "merNo",
    placeholder: "请填写支付商户号",
    span: 12,
    rules: [
      {
        required: true,
        message: "请填写支付商户号",
      },
    ],
  },
  {
    inputProps: {},
    label: "企业名称",
    propName: "companyName",
    placeholder: "请填写企业名称",
    span: 12,
    rules: [
      {
        required: true,
        message: "请填写企业名称",
      },
    ],
  },
  {
    inputProps: {},
    label: "企业编号",
    propName: "companyNo",
    placeholder: "请填写企业名称",
    span: 12,
    rules: [
      {
        required: true,
        message: "请填写企业名称",
      },
    ],
  },
  {
    inputProps: {},
    label: "航信appKey",
    propName: "appKey",
    placeholder: "请填写航信appKey",
    span: 12,
    rules: [
      {
        required: true,
        message: "请填写航信appKey",
      },
    ],
  },
  {
    inputProps: {},
    label: "航信密钥",
    propName: "appSecret",
    placeholder: "请填写航信密钥",
    span: 12,
    rules: [
      {
        required: true,
        message: "请填写航信密钥",
      },
    ],
  },
  {
    inputProps: {},
    label: "航信税号",
    propName: "taxNum",
    placeholder: "请填写航信税号",
    span: 12,
    rules: [
      {
        required: true,
        message: "请填写航信税号",
      },
    ],
  },
  {
    inputProps: {},
    label: "联系方式",
    propName: "mobilePhone",
    placeholder: "请填写联系方式",
    span: 12,
    // rules: [
    //   {
    //     required: true,
    //     message: '请填写联系方式',
    //   },
    // ],
  },
  {
    inputProps: {},
    label: "联系地址",
    propName: "companyAddr",
    placeholder: "请填写联系地址",
    span: 24,
    rules: [
      {
        required: true,
        message: "请填写联系地址",
      },
    ],
  },
  {
    inputProps: {},
    label: "分机号",
    propName: "extensionNumber",
    placeholder: "请填写分机号",
    span: 12,
    rules: [
      {
        required: true,
        message: "请填写分机号",
      },
    ],
  },

  {
    numberProps: {
      step: 0.01,
      precision: 2,
    },
    label: "费率",
    propName: "taxRate",
    placeholder: "请填写费率",
    span: 12,
    rules: [
      {
        required: true,
        message: "请填写费率",
      },
    ],
  },
  {
    inputProps: {},
    label: "登陆人信息",
    propName: "clerk",
    placeholder: "请填写登陆人信息",
    span: 12,
    rules: [
      {
        required: true,
        message: "请填写登陆人信息",
      },
    ],
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    options: shopStatus,
    placeholder: "请选择状态",
    defaultValue: "1",
    disabled: true,
    span: 12,
    rules: [
      {
        required: true,
        message: "请选择状态",
      },
    ],
  },
  {
    inputProps: {},
    label: "调用地址",
    propName: "urlPath",
    placeholder: "请填写调用地址",
    span: 24,
    rules: [
      {
        required: true,
        message: "请填写调用地址",
      },
    ],
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构",
    replaceFields: {
      children: "children",
      label: "orgName",
      key: "id",
      value: "orgCode",
    },
  },
  {
    inputProps: {},
    label: "企业名称",
    propName: "companyName",
    placeholder: "请填写活动名称",
  },
  {
    inputProps: {},
    label: "企业编号",
    propName: "companyNo",
    placeholder: "请填写活动名称",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    placeholder: "请选择权益名称",
    options: shopStatus,
  },
]);

const tableData = ref([] as invoiceCompanyFace[]);
let search = ref({} as { [key: string]: any });
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const fieldFormItems = jsonTool.arrayToJson(fieldData.value, "propName");
const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);

/**
 * 获取支付商户数据相关
 * start
 */
async function getMchPayList(value: string, mchPay?: string) {
  // console.log('value', value)
  // 获取商户列表
  const options = await mchPayList<MchPayDataFace>(
    { orgCode: value },
    { page: 1, pageSize: 99 }
  );
  let merNoItem = fieldFormItems.merNo;
  merNoItem.options = options.rows.map((item) => {
    return {
      label: item.merName,
      value: item.merNo,
    };
  });
  if (mchPay) {
    merNoItem.defaultValue = mchPay;
  }
}

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await getInvoiceCompany<invoiceCompanyFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: invoiceCompanyFace) {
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
 * 浮窗提交和取消操作
 * start
 */

function onFormListChange(queryParams: invoiceCompanyFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  console.log("params", params);
  if (form.value.operType) {
    // delete params.id;
    addInvoiceCompany(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editInvoiceCompany(params.id, params).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
    // delete params.id;
  }
}
function handleOk(e: HTMLElement) {
  //启动from表单里的提交onFormListChange回调处理方法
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
 * 浮窗相关操作
 * start
 */
function add() {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = false;
    }
    if (item.propName == "status") {
      item.disabled = true;
    }
  });
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  dlgVisible.value = true;
}
//修改
async function edit(row: invoiceCompanyFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = true;
    }
    if (item.propName == "status") {
      item.disabled = false;
    }
  });

  let {
    id,
    orgCode,
    companyNo,
    companyName,
    appKey,
    appSecret,
    status,
    taxNum,
    mobilePhone,
    companyAddr,
    extensionNumber,
    taxRate,
    clerk,
    urlPath,
    merNo,
  } = row;
  getMchPayList(orgCode, merNo);
  form.value = {
    operType: false,
    id,
  };
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        orgCode,
        companyNo,
        companyName,
        appKey,
        appSecret,
        status,
        taxNum,
        mobilePhone,
        companyAddr,
        extensionNumber,
        taxRate,
        clerk,
        urlPath,
        merNo,
      });
    }
  });
}

function statusChg(checked: Boolean, row: invoiceCompanyFace) {
  row.status = checked ? "2" : "3";
  editInvoiceCompany(row.id, row).then(() => {
    getTableData();
    message.success("修改成功");
  });
}
onMounted(() => {
  // getTableData();
  // getOptions();
});
// 删除操作
function del(row: invoiceCompanyFace) {
  let id = row.id;
  console.log("row", row.id);
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delInvoiceCompany(id).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      name="invoiceCompany:query"
    >
      <cu-button name="invoiceCompany:add" type="primary" @click="add">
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
      <template #action="{ scope }">
        <button-grp>
          <cu-button
            @click="edit(scope)"
            size="small"
            shape="round"
            name="invoiceCompany:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="invoiceCompany:del"
            iconName="del"
            color="red"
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
      width="800px"
    >
      <cu-form
        :form-items="fieldData"
        ref="editForm"
        :span="24"
        labelWidth="130px"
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
