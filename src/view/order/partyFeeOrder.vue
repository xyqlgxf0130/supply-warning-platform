<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import {
  orderPartyList,
  upload,
  addOrderParty,
  editOrderParty,
  delOrderParty,
  addBatchOrder,
  feetypeList,
} from "@/api/order/partyFeeOrder";
import { OrderPartyFace } from "@/interface/order";
import { payTypes, txnStatus } from "@/api/cfg";
import { message, Modal } from "@/utils/ui";
import { downloadTemp } from "@/api/export/xls";
import jsonTool from "@/utils/jsonTool";
import { vipInfoList } from "@/api/vip/vipManage";
import { vipInfoFace } from "@/interface/vip";
import { useRoute } from "vue-router";
import { partyFeeList } from "@/api/vip/partyFeeManage";
import { PartyFeeDataFace } from "@/interface/vip";

const loading = ref(false);
const route = useRoute();
const pageOptions = refdata.pageOptions();
const dlgVisible = ref(false);
const isShow = ref(false);
const tableCols = refdata.columnsRef([
  {
    label: "党支部",
    propName: "departName",
    propCode: "departNo",
    width: "250px",
  },
  {
    label: "会员",
    propName: "vipName",
    propCode: "vipNo",
    width: "250px",
  },
  {
    label: "手机号",
    propName: "mobilePhone",
    width: "160px",
  },
  {
    label: "月支付金额",
    propName: "payAmt",
    precision: 2,
  },
  {
    label: "收费月份",
    propName: "payDate",
    width: "120px",
  },
  {
    label: "状态",
    propName: "status",
    options: txnStatus,
    width: "120px",
  },
  {
    tagProps: {},
    label: "缴费类型",
    propName: "feeTypeName",
    width: "120px",
  },
  {
    label: "支付订单号",
    propName: "merOrderNoPay",
    width: "250px",
  },
  {
    label: "支付方式",
    propName: "payType",
    options: payTypes,
    width: "160px",
  },
  {
    label: "支付状态",
    propName: "payStatus",
    options: txnStatus,
    width: "160px",
  },
  {
    label: "支付时间",
    propName: "payTime",
    width: "200px",
  },
  {
    label: "备注",
    propName: "remark",
    width: "300px",
  },
  // {
  //   label: "更新人",
  //   propName: "updName",
  // },
  // {
  //   label: "更新时间",
  //   propName: "updTime",
  //   width: "180px",
  // },
]);
const fieldData = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构名称",
    rules: [
      {
        required: true,
        message: "请选择机构名称",
      },
    ],
    span: 12,
    onSelect: getFeeTypeForm,
  },
  {
    selectProps: {},
    label: "缴费类型",
    propName: "feeTypeId",
    placeholder: "请选择缴费类型",
    rules: [
      {
        required: true,
        message: "请选择缴费类型",
      },
    ],
    span: 12,
  },
  {
    label: "支部名称",
    propName: "departNo",
    placeholder: "请选择支部名称",
    departmentSelect: {},
    rules: [
      {
        required: true,
        message: "请选择支部名称",
      },
    ],
    span: 12,
    onChange: selectDepForm,
  },
  {
    selectProps: {},
    label: "会员",
    propName: "vipNo",
    placeholder: "请选择会员",
    rules: [
      {
        required: true,
        message: "请选择会员",
      },
    ],
    remoteMethod: getFormVipData,
    onChange: getVip,
    span: 12,
  },

  {
    inputProps: {},
    label: "手机号",
    propName: "mobilePhone",
    placeholder: "请输入手机号",
    rules: [
      {
        required: true,
        message: "请输入手机号",
      },
    ],
    span: 12,
    disabled: true,
  },
  {
    inputProps: {},
    label: "月支付金额",
    propName: "payAmt",
    placeholder: "请输入月支付金额",
    rules: [
      {
        required: true,
        message: "请输入月支付金额",
      },
    ],
    span: 12,
    disabled: true,
  },
  {
    monthPicker: {
      isRange: false,
    },
    label: "收费月份",
    propName: "payDate",
    placeholder: "收费月份",
    span: 12,
  },
  // {
  //   selectProps: {},
  //   label: "状态",
  //   propName: "status",
  //   options: txnStatus,
  //   placeholder: "请选择状态",
  //   rules: [
  //     {
  //       required: true,
  //       message: "请选择状态",
  //     },
  //   ],
  //   span: 12,
  // },
  {
    inputProps: {},
    label: "备注",
    propName: "remark",
    placeholder: "请输入备注",
    span: 24,
  },
]);

const batchData = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构名称",
    rules: [
      {
        required: true,
        message: "请选择机构名称",
      },
    ],
    span: 12,
    onSelect: getFeeTypeBatch,
  },
  {
    label: "支部名称",
    propName: "departNo",
    placeholder: "请选择支部名称",
    departmentSelect: {},
    rules: [
      {
        required: true,
        message: "请选择支部名称",
      },
    ],
    span: 12,
  },
  {
    selectProps: {},
    label: "缴费类型",
    propName: "feeTypeId",
    placeholder: "请选择缴费类型",
    rules: [
      {
        required: true,
        message: "请选择缴费类型",
      },
    ],
    span: 12,
  },
  {
    monthPicker: {
      isRange: false,
    },
    label: "收费月份",
    propName: "payDate",
    placeholder: "收费月份",
    span: 12,
  },
]);

const searchFiled = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构",
    onSelect: getFeeTypeList,
  },
  {
    label: "党支部",
    departmentSelect: {},
    propName: "departNo",
    placeholder: "请选择党支部",
    onChange: selectDepSearch,
  },
  {
    selectProps: {},
    label: "会员",
    propName: "vipNo",
    placeholder: "请选择会员",
    remoteMethod: searchVipData,
  },
  {
    inputProps: {},
    label: "支付订单号",
    propName: "merOrderNoPay",
    placeholder: "请填写支付订单号",
  },
  {
    inputProps: {},
    label: "手机号",
    propName: "mobilePhone",
    placeholder: "请填写手机号",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    options: txnStatus,
    placeholder: "请选择状态",
  },
  {
    selectProps: {},
    label: "支付方式",
    propName: "payType",
    options: payTypes,
    placeholder: "请选择支付方式",
  },
  {
    selectProps: {},
    label: "支付状态",
    propName: "payStatus",
    options: txnStatus,
    placeholder: "请选择支付状态",
  },
  {
    selectProps: {},
    label: "缴费类型",
    propName: "feeTypeId",
    placeholder: "请选择缴费类型",
  },
  {
    monthPicker: {
      isRange: false,
    },
    label: "收费月份",
    propName: "payDate",
    placeholder: "收费月份",
    span: 12,
  },
]);

const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);
const batchForm = ref<null | HTMLFormElement>(null);
const tableData = ref([] as OrderPartyFace[]);
let search = ref({} as { [key: string]: any });
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const fieldFormItems = jsonTool.arrayToJson(fieldData.value, "propName");
const batchItems = jsonTool.arrayToJson(batchData.value, "propName");
const departNoForm = ref("");
const departNoSearch = ref("");

// 获取缴费类型
async function getFeeTypeList(value: string) {
  const feetypeOptions: any = await feetypeList(
    { orgCode: value },
    { page: 1, pageSize: 99 }
  );
  searchFormItems.feeTypeId.options = feetypeOptions.rows.map((item: any) => {
    return {
      label: item.feeTypeName,
      value: item.id,
    };
  });
}

async function getFeeTypeForm(value: string) {
  const feetypeOptions: any = await feetypeList(
    { orgCode: value },
    { page: 1, pageSize: 99 }
  );
  fieldFormItems.feeTypeId.options = feetypeOptions.rows.map((item: any) => {
    return {
      label: item.feeTypeName,
      value: item.id,
    };
  });
}

async function getFeeTypeBatch(value: string) {
  const feetypeOptions: any = await feetypeList(
    { orgCode: value },
    { page: 1, pageSize: 99 }
  );
  batchItems.feeTypeId.options = feetypeOptions.rows.map((item: any) => {
    return {
      label: item.feeTypeName,
      value: item.id,
    };
  });
}

function selectDepForm(val: string) {
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        vipNo: "",
        mobilePhone: "",
        payAmt: "",
      });
    }

    const isVipNoDisabled = !val;
    fieldData.value.forEach((item) => {
      if (item.propName === "vipNo") {
        item.disabled = isVipNoDisabled;
      }
    });

    if (val) {
      departNoForm.value = val;
    }
  });
}

function selectDepSearch(val: string) {
  departNoSearch.value = val;
}

async function getVip(e: string) {
  if (!e) {
    nextTick(() => {
      if (editForm.value) {
        editForm.value.setFormVal({
          mobilePhone: "",
          payAmt: "",
        });
      }
    });
  } else {
    let foundObject = fieldFormItems.vipNo.options.find(
      (item: any) => item.value == e
    );
    let data = await partyFeeList<PartyFeeDataFace>(
      { vipName: foundObject.label },
      { page: 1, pageSize: 20 }
    );
    nextTick(() => {
      if (editForm.value) {
        editForm.value.setFormVal({
          mobilePhone: data.rows[0].mobilePhone,
          payAmt: data.rows[0].payAmt,
        });
      }
    });
  }
}

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await orderPartyList<OrderPartyFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: OrderPartyFace) {
  if (searchParams) {
    // 执行查询
    search.value = searchParams;
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    search.value = {};
  }
  pageOptions.current = 1;
  getTableData();
}

// 数据提交
function editFormChange(queryParams: OrderPartyFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    addOrderParty(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editOrderParty(params).then((res: any) => {
      message.success("修改成功");
      dlgVisible.value = false;
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

// 新增显示
function add() {
  fieldData.value.forEach((item) => {
    if (item.propName == "departNo") {
      item.disabled = false;
    }
    if (item.propName == "vipNo") {
      item.disabled = true;
    }
  });
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  dlgVisible.value = true;
}
function addBatch() {
  if (batchForm.value) {
    batchForm.value.resetForm();
  }
  isShow.value = true;
}
// 修改显示
function edit(row: OrderPartyFace) {
  // fieldData.value.forEach((item) => {
  //   if (item.propName == "vipNo") {
  //     item.disabled = true;
  //   }
  //   if (item.propName == "mobilePhone") {
  //     item.disabled = false;
  //   }
  // });
  let {
    id,
    vipNo,
    vipName,
    mobilePhone,
    departNo,
    departName,
    payAmt,
    status,
    remark,
    payDate,
    merOrderNoPay,
    payType,
    payStatus,
  } = row;
  getFormVipData(vipName);
  form.value.operType = false;
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        id,
        vipNo,
        vipName,
        mobilePhone,
        departNo,
        departName,
        payAmt,
        status,
        remark,
        payDate,
        merOrderNoPay,
        payType,
        payStatus,
      });
    }
  });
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
  dlgVisible.value = false;
}

function handleOkBatch(e: HTMLElement) {
  //启动from表单里的提交editFormChange回调处理方法
  if (batchForm.value) {
    batchForm.value.submitForm(batchFormChange);
  }
}
function handleCancelBatch() {
  if (batchForm.value) {
    batchForm.value.resetForm();
  }
  isShow.value = false;
}

function batchFormChange(queryParams: OrderPartyFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  addBatchOrder(params).then((res) => {
    isShow.value = false;
    message.success("新增成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

function downTmpXls() {
  downloadTemp("OrderParty", "党费订单批量导入模版");
}

function preQuestion(uploadInfo: any) {
  const file = uploadInfo.file;
  const formData = new FormData();
  formData.append("file", file); // uploadFileNames
  let params = {};
  upload(formData, params).then((res) => {
    message.success("上传成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

//删除操作
function del(row: OrderPartyFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delOrderParty(row.id).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

async function getFormVipData(query?: string) {
  if (query) {
    const vipList: any = await vipInfoList<vipInfoFace>(
      { departNo: departNoForm.value, vipName: query },
      { page: 1, pageSize: 20 }
    );
    fieldFormItems.vipNo.options = vipList.rows.map((item: any) => {
      return {
        label: item.vipName,
        value: item.vipNo,
      };
    });
  }
}

async function searchVipData(query?: string) {
  if (query) {
    const vipList: any = await vipInfoList<vipInfoFace>(
      { departNo: departNoSearch.value, vipName: query },
      { page: 1, pageSize: 20 }
    );
    searchFormItems.vipNo.options = vipList.rows.map((item: any) => {
      return {
        label: item.vipName,
        value: item.vipNo,
      };
    });
  }
}

onMounted(() => {
  if (route.query.feeInfo) {
    let data = JSON.parse(route.query.feeInfo as any);
    fieldData.value.forEach((item) => {
      if (item.propName == "vipNo" || item.propName == "departNo") {
        item.disabled = true;
      }
    });
    let { vipNo, vipName, mobilePhone, departNo, payAmt } = data;
    getFormVipData(vipName);
    form.value.operType = true;
    dlgVisible.value = true;
    nextTick(() => {
      if (editForm.value) {
        editForm.value.setFormVal({
          vipNo,
          vipName,
          mobilePhone,
          departNo,
          payAmt,
        });
      }
    });
  }
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      name="orderParty:query"
    >
      <cu-button name="partyFeeOrder:add" type="primary" @click="add">
        新 增
      </cu-button>
      <cu-button name="partyFeeOrder:download" @click="downTmpXls">
        下载模板
      </cu-button>
      <el-upload
        class="upload-demo"
        action=""
        :http-request="preQuestion"
        :show-file-list="false"
        style="float: left"
      >
        <cu-button size="small" type="primary" name="orderParty:batch"
          >批量新增</cu-button
        >
      </el-upload>
      <cu-button name="partyFeeOrder:addBatch" type="primary" @click="addBatch">
        党支部订单
      </cu-button>
    </cu-action>
    <cu-table
      :columns="tableCols"
      actionWidth="100px"
      :dataList="tableData"
      :pagination="pageOptions"
      :loading="loading"
      :defaultExpandAll="true"
      @pagechange="getTableData"
    >
      <template #action="{ scope }">
        <button-grp>
          <!-- <cu-button
            @click="edit(scope)"
            size="small"
            shape="round"
            name="partyFeeOrder:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button> -->
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="partyFeeOrder:del"
            iconName="del"
            color="red"
          >
          </cu-button>
        </button-grp>
      </template>
    </cu-table>
    <cu-dialog
      width="700px"
      :title="form.operType ? '新增' : '修改'"
      :visible="dlgVisible"
      :okName="form.operType ? 'orderParty:add' : ''"
      @ok="handleOk"
      @cancel="handleCancel"
    >
      <cu-form :form-items="fieldData" ref="editForm" :span="24"> </cu-form>
    </cu-dialog>

    <cu-dialog
      width="700px"
      title="新增"
      :visible="isShow"
      okName="orderParty:addBatch"
      @ok="handleOkBatch"
      @cancel="handleCancelBatch"
    >
      <cu-form :form-items="batchData" ref="batchForm" :span="24"> </cu-form>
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
