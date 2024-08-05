<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import {
  mchPayList,
  addMchPay,
  editMchPay,
  delMchPay,
} from "@/api/merchant/mchPay"; //接口
import { MchPayDataFace } from "@/interface/merchant";
import { PaginationFace, FormItemFace } from "@/components/types/uiFace";
import { message, Modal } from "@/utils/ui";
import { URL } from "@/utils/ui/RegExp";
import { statusSwitch, bankDefault } from "@/api/cfg";
import { refdata } from "@/hooks/refdata";
import shopOrderDetail from "@/view/merchant/shopOrderDetail.vue";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgName",
    propCode: "orgCode",
    width: "200px",
  },
  {
    label: "商户",
    propName: "merName",
    propCode: "merNo",
    width: "300px",
  },
  {
    label: "状态",
    propName: "status",
    switchProps: {
      name: "mchPay:status",
      onChange: statusChg,
    },
    options: statusSwitch,
    width: "100px",
  },
  {
    label: "密钥",
    propName: "posMd5Key",
    width: "180px",
    copy: true,
  },
  {
    label: "支付Url",
    propName: "payUrl",
    overflow: true,
  },
  {
    label: "招商默认终端编号",
    propName: "posNo",
  },
  {
    label: "是否是新平台",
    propName: "isNew",
    options: bankDefault,
  },
  {
    label: "渠道编码",
    propName: "channelCode",
  },
  {
    label: "交易码",
    propName: "transCode",
  },
  {
    label: "证书名称",
    propName: "certName",
    width: "200px",
  },
  {
    label: "银行操作员",
    propName: "merTeller",
    width: "120px",
  },
  {
    label: "更新时间",
    propName: "updTime",
    width: "160px",
  },
  {
    label: "更新人",
    propName: "updName",
    width: "100px",
  },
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
  },
  {
    inputProps: {},
    label: "商户编码",
    propName: "merNo",
    placeholder: "请输入商户编码",
    rules: [
      {
        required: true,
        message: "请输入商户编码",
      },
    ],
    span: 12,
  },
  {
    inputProps: {},
    label: "商户名称",
    propName: "merName",
    placeholder: "请输入支付商户名称",
    rules: [
      {
        required: true,
        message: "请输入商户名称",
      },
    ],
    span: 12,
  },
  {
    inputProps: {},
    label: "密钥",
    propName: "posMd5Key",
    placeholder: "请输入MD5签名加密密钥",
    rules: [
      {
        required: true,
        message: "请输入参数MD5签名加密密钥",
      },
    ],
    span: 12,
  },
  {
    inputProps: {},
    label: "支付URL",
    propName: "payUrl",
    placeholder: "请输入支付Url",
    span: 24,
    rules: [
      {
        pattern: URL,
        message: "请输入正确的url地址",
      },
    ],
  },
  {
    inputProps: {},
    label: "回调Url",
    propName: "notifyUrl",
    placeholder: "请输入回调Url",
    span: 24,
    rules: [
      {
        pattern: URL,
        message: "请输入正确的url地址",
      },
    ],
  },
  {
    selectProps: {},
    label: "是否是新平台",
    propName: "isNew",
    options: bankDefault,
    placeholder: "请选择是否是新平台",
    span: 12,
    rules: [
      {
        required: true,
        message: "请选择是否是新平台",
      },
    ],
  },
  {
    inputProps: {},
    label: "渠道编码",
    propName: "channelCode",
    placeholder: "请输入渠道编码",
    span: 12,
  },
  {
    inputProps: {},
    label: "交易码",
    propName: "transCode",
    placeholder: "请输入交易码",
    span: 12,
  },
  {
    inputProps: {},
    label: "证书名称",
    propName: "certName",
    placeholder: "请输入证书名称",
    span: 12,
  },
  {
    inputProps: {},
    label: "证书密钥",
    propName: "certPasswd",
    placeholder: "请输入证书密钥",
    span: 12,
  },
  {
    inputProps: {},
    label: "银行操作员",
    propName: "merTeller",
    placeholder: "请输入招商银行操作员",
    span: 12,
  },
  {
    inputProps: {},
    label: "银行终端号",
    propName: "merPosNo",
    placeholder: "请输入银行终端号",
    span: 12,
  },
  {
    inputProps: {},
    label: "招商默认终端编号",
    propName: "posNo",
    placeholder: "请输入招商默认终端编号",
    span: 12,
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构名称",
  },
  {
    label: "商户状态",
    selectProps: {},
    propName: "status",
    placeholder: "商户状态",
    options: statusSwitch,
  },
  {
    label: "商户编码",
    inputProps: {},
    propName: "merNo",
    placeholder: "请填写商户编码",
  },
  {
    label: "商户名称",
    inputProps: {},
    propName: "merName",
    placeholder: "请填写支付商户名称",
  },
]);

const tableData = ref([] as MchPayDataFace[]);
let seach = ref({} as { [key: string]: any });
const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await mchPayList<MchPayDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: MchPayDataFace) {
  if (searchParams) {
    // 执行查询
    seach.value = searchParams;
    if (!seach.value.orgCode) {
      delete seach.value.orgCode;
    }
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    seach.value = {};
  }
  pageOptions.current = 1;
  getTableData();
}

function edit(row: MchPayDataFace) {
  fieldData.value.forEach((item) => {
    if (
      item.propName == "orgCode" ||
      item.propName == "merNo" ||
      item.propName == "posMd5Key"
    ) {
      item.disabled = true;
    }
  });
  let {
    id,
    orgCode,
    merTeller,
    status,
    merNo,
    merName,
    posMd5Key,
    payUrl,
    notifyUrl,
    certName,
    merPosNo,
    certPasswd,
    isNew,
    channelCode,
    transCode,
    posNo,
  } = row;
  form.value = {
    operType: false,
    id,
  };
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        orgCode,
        merTeller,
        status,
        merNo,
        merName,
        posMd5Key,
        payUrl,
        notifyUrl,
        certName,
        merPosNo,
        certPasswd,
        isNew,
        channelCode,
        transCode,
        posNo,
      });
    }
  });
}

function add() {
  fieldData.value.forEach((item) => {
    if (
      item.propName == "orgCode" ||
      item.propName == "merNo" ||
      item.propName == "posMd5Key"
    ) {
      item.disabled = false;
    }
  });
  if (editForm.value) {
    editForm.value.resetForm();
  }
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({ status: 1 });
    }
  });
  form.value.operType = true;
  form.value.status = "1";
  dlgVisible.value = true;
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

function editFormChange(queryParams: MchPayDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    delete params.id;
    addMchPay(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editMchPay(params.id, params).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

//删除操作
function del(row: MchPayDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delMchPay(row.id).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

function statusChg(checked: Boolean, row: MchPayDataFace) {
  row.status = checked ? 2 : 3;
  editMchPay(row.id, row).then(() => {
    getTableData();
    message.success("修改成功");
  });
}

const shopRef = ref();
function orderDetail(row: MchPayDataFace) {
  shopRef.value?.handleDetail(row);
}
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      name="tMchPay:query"
    >
      <cu-button name="mchPay:add" type="primary" @click="add">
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
          <!-- <cu-button @click="orderDetail(scope)" label="明细" size="small" shape="round" name="mchPay:shopDetail"  color="blue"> </cu-button> -->
          <cu-button
            @click="edit(scope)"
            size="small"
            shape="round"
            name="mchPay:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="mchPay:del"
            iconName="del"
            color="red"
          >
          </cu-button>
        </button-grp>
      </template>
    </cu-table>
    <cu-dialog
      width="800px"
      :title="form.operType ? '新增' : '修改'"
      :visible="dlgVisible"
      @ok="handleOk"
      @cancel="handleCancel"
    >
      <cu-form
        :form-items="fieldData"
        ref="editForm"
        :span="24"
        labelWidth="140px"
      >
      </cu-form>
    </cu-dialog>

    <shopOrderDetail ref="shopRef"></shopOrderDetail>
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
