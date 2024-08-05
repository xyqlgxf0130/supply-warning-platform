<script lang="ts" setup>
import { onMounted, ref } from "vue";
import { refdata } from "@/hooks/refdata";
import { accMerOrderList } from "@/api/accountManage/accountManage"; //接口
import { accMerOrderFace } from "@/interface/accountManage";
import { transstatus } from "@/api/cfg";
import { sysTransList } from "@/api/merchant/transType"; //交易类型
import { transDataFace } from "@/interface/merchant";
import jsonTool from "@/utils/jsonTool";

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
    label: "订单号",
    propName: "orderNo",
    width: "180px",
  },
  {
    label: "银行订单号",
    propName: "bankOrderNo",
    width: "260px",
  },
  {
    label: "交易类型",
    propName: "txnType",
    width: "180px",
  },
  {
    label: "商户号",
    propName: "mch",
    width: "180px",
  },
  {
    label: "会员号",
    propName: "vipNo",
    width: "150px",
  },
  {
    label: "银行编码",
    propName: "bankId",
    width: "150px",
  },
  {
    label: "交易金额",
    propName: "txnAmt",
    precision: 2,
    width: "150px",
  },
  {
    label: "订单状态",
    propName: "status",
    options: transstatus,
    width: "150px",
  },
  {
    label: "原商户号",
    propName: "sourceMch",
    width: "150px",
  },
  {
    label: "原订单号",
    propName: "srcId",
    width: "150px",
  },
  {
    label: "通知地址",
    propName: "notifyUrl",
    width: "150px",
  },
  {
    label: "帐户系统订单号",
    propName: "accSysId",
    width: "150px",
  },
  {
    label: "帐户系统状态",
    propName: "accSysStatus",
    width: "180px",
  },
  {
    label: "银行端业务日期",
    propName: "bankTxnDate",
    width: "180px",
  },
  {
    label: "清算日期",
    propName: "clearDate",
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
    label: "订单号",
    propName: "orderNo",
    placeholder: "请填写订单号",
  },
  {
    inputProps: {},
    label: "银行订单号",
    propName: "bankOrderNo",
    placeholder: "请填写银行订单号",
  },
  {
    selectProps: {},
    label: "交易类型",
    propName: "txnType",
    placeholder: "请选择交易类型",
  },
  {
    inputProps: {},
    label: "商户号",
    propName: "mch",
    placeholder: "请填写商户号",
  },
  {
    selectProps: {},
    label: "订单状态",
    propName: "status",
    options: transstatus,
    placeholder: "请选择订单状态",
  },
  {
    inputProps: {},
    label: "原商户号",
    propName: "sourceMch",
    placeholder: "请填写原商户号",
  },
  {
    inputProps: {},
    label: "原订单号",
    propName: "srcId",
    placeholder: "请填写原订单号",
  },
  {
    inputProps: {},
    label: "帐户系统订单号",
    propName: "accSysId",
    placeholder: "请填写帐户系统订单号",
  },
  {
    inputProps: {},
    label: "帐户系统状态",
    propName: "accSysStatus",
    placeholder: "请填写帐户系统状态",
  },
]);
const tableData = ref([] as accMerOrderFace[]);
let search = ref({} as { [key: string]: any });
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const tableColsItems = jsonTool.arrayToJson(tableCols.value, "propName");

/**
 * 获取数据相关
 * start
 */
async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await accMerOrderList<accMerOrderFace>(search.value, params);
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

async function getTransType() {
  const txnType = await sysTransList<transDataFace>(
    {},
    {
      page: 1,
      pageSize: 99,
    }
  );
  searchFormItems.txnType.options = tableColsItems.txnType.options =
    txnType.rows.map((item) => {
      return {
        label: item.name,
        value: item.id,
      };
    });
}

onMounted(() => {
  getTransType();
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      :showCount="15"
      name="accMerOrder:query"
    >
    </cu-action>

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
