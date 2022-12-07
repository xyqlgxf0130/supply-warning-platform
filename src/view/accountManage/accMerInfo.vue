<script lang="ts" setup>
import { onMounted, ref } from "vue";
import { refdata } from "@/hooks/refdata";
import { accMerInfoList } from "@/api/accountManage/accountManage"; //接口
import { accMerInfoFace } from "@/interface/accountManage";
import {
  openSign,
  openTypes,
  certTypes,
  shopIsDefault,
  merstatus,
} from "@/api/cfg";

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构名称",
    propName: "orgCode",
    propCode: "orgName",
    width: "250px",
  },
  {
    label: "银行id",
    propName: "bankId",
    width: "180px",
  },
  {
    label: "企业编号",
    propName: "userId",
    width: "260px",
  },
  {
    label: "二级商户号",
    propName: "userNo",
    width: "180px",
  },
  {
    label: "银行内部帐户",
    propName: "acctNo",
    width: "180px",
  },
  {
    label: "开户标记",
    propName: "openSign",
    options: openSign,
    width: "150px",
  },
  {
    label: "开户方性质",
    propName: "openType",
    options: openTypes,
    width: "150px",
  },
  {
    label: "证件类型",
    propName: "certType",
    options: certTypes,
    width: "150px",
  },
  {
    label: "是否结算",
    propName: "settleFlag",
    options: shopIsDefault,
    width: "150px",
  },
  {
    label: "是否给云化",
    propName: "yunhuaSettleFlag",
    options: shopIsDefault,
    width: "150px",
  },
  {
    label: "是否是服务费账户",
    propName: "serviceChargeFlag",
    options: shopIsDefault,
    width: "150px",
  },
  {
    label: "是否是垫资户",
    propName: "refundFlag",
    options: shopIsDefault,
    width: "150px",
  },
  {
    label: "商户状态",
    propName: "status",
    options: merstatus,
    width: "150px",
  },
  {
    label: "用户名称",
    propName: "userName",
    width: "180px",
  },
  {
    label: "证件号码",
    propName: "certNo",
    width: "180px",
  },
  {
    label: "营业执照有效期",
    propName: "certValidDate",
    width: "180px",
  },
  {
    label: "预留手机号",
    propName: "preMobile",
    width: "180px",
  },
  {
    label: "银行账号",
    propName: "bankCardNo",
    width: "180px",
  },
  {
    label: "法人姓名",
    propName: "legalName",
    width: "180px",
  },
  {
    label: "法人证件号",
    propName: "legalCertNo",
    width: "180px",
  },
  {
    label: "工商检查标志",
    propName: "icCheck",
    width: "180px",
  },
  {
    label: "备注",
    propName: "memo",
    width: "180px",
  },
  {
    label: "更新人",
    propName: "updName",
    width: "180px",
  },
  {
    label: "更新时间",
    propName: "updTime",
    width: "180px",
  },
]);

const searchFiled = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择发放机构",
  },
  {
    inputProps: {},
    label: "银行id",
    propName: "bankId",
    placeholder: "请填写银行id",
  },
  {
    inputProps: {},
    label: "企业编号",
    propName: "userId",
    placeholder: "请填写企业编号",
  },
  {
    selectProps: {},
    label: "开户方性质",
    propName: "openType",
    options: openTypes,
    placeholder: "请选择开户方性质",
  },
  {
    selectProps: {},
    label: "证件类型",
    propName: "certType",
    options: certTypes,
    placeholder: "请选择证件类型",
  },
  {
    selectProps: {},
    label: "商户状态",
    propName: "status",
    options: merstatus,
    placeholder: "请选择商户状态",
  },
  {
    inputProps: {},
    label: "用户名称",
    propName: "userName",
    placeholder: "请填写用户名称",
  },
  {
    inputProps: {},
    label: "证件号码",
    propName: "certNo",
    placeholder: "请填写证件号码",
  },
  {
    inputProps: {},
    label: "预留手机号",
    propName: "preMobile",
    placeholder: "请填写预留手机号",
  },
  {
    inputProps: {},
    label: "银行账号",
    propName: "bankCardNo",
    placeholder: "请填写银行账号",
  },
]);
const tableData = ref([] as accMerInfoFace[]);
let search = ref({} as { [key: string]: any });

/**
 * 获取数据相关
 * start
 */
async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await accMerInfoList<accMerInfoFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: object) {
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

onMounted(() => {});
</script>


<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange"> </cu-action>

    <cu-table
      :columns="tableCols"
      :data-list="tableData"
      :pagination="pageOptions"
      :loading="loading"
      @pagechange="getTableData"
    >
    </cu-table>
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