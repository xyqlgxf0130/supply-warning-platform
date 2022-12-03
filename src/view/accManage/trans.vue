<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { accTxnType, transStatus, carProperty } from "@/api/cfg";
import { transList } from "@/api/order/trans";
import { transFace } from "@/interface/order";
import { sysTransList } from "@/api/merchant/transType";
import { transDataFace } from "@/interface/merchant";
import jsonTool from "@/utils/jsonTool";


const loading = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgCode",
    propCode: "orgName",
    width:'200px'
  },
  {
    label: "交易时间",
    propName: "updTime",
    width:'180px'
  },
  {
    label: "订单号",
    propName: "orderNo",
    width:'200px'
  },
  // {
  //   label: "单据号",
  //   propName: "transOrderId",
  //   width:'200px'
  // },
  {
    label: "交易类型",
    propName: "txnType",
  },
  {
    label: "会员号",
    propName: "vipNo",
    width:'180px'
  },
  // {
  //   label: "车辆类型",
  //   propName: "carProperty",
  //   options: carProperty,
  // },
  {
    label: "交易金额",
    propName: "txnAmt",
    precision: 2,
    width:'100px'
  },
  {
    label: "实付金额",
    propName: "payAmt",
    precision: 2,
    width:'120px'
  },
  {
    label: "返利金额",
    propName: "disctAmt",
    precision: 2,
    width:'100px'
  },
  // {
  //   label: "账单金额",
  //   propName: "orderAmt",
  //   precision: 2,
  //   width:'100px'
  // },
  // {
  //   label: "商户优惠金额",
  //   propName: "merYhAmt",
  //   precision: 2,
  //   width:'120px'
  // },
  // {
  //   label: "营销优惠金额",
  //   propName: "marketingYhAmt",
  //   precision: 2,
  //   width:'120px'
  // },
  {
    label: "余额",
    propName: "balAmt",
    precision: 2,
    width:'100px'
  },  
  {
    label: "订单状态",
    propName: "status",
    options: transStatus,
  },
  {
    label: "钱包编号",
    propName: "walletId",
    width:'200px'
  },
  {
    label: "银行编号",
    propName: "bankId",
  },
  {
    label: "商户信息",
    propName: "mch",
  },
  {
    label: "原消费单号",
    propName: "srcId",
    width:'200px'
  },
  {
    label: "已处理金额",
    propName: "checkedAmt",
    precision: 2,
  },
  // {
  //   label: "交易种类",
  //   propName: "category",
  // },
  {
    label: "清算日期",
    propName: "clearDate",
  },
  {
    label: "手续费",
    propName: "fee",
    precision: 2,
  },
  {
    label: "结算日期",
    propName: "settleDate",
  },
  // {
  //   label: "平台订单号",
  //   propName: "platformTransId1",
  // },
  // {
  //   label: "平台状态",
  //   propName: "platformStatus1",
  // },
  // {
  //   label: "平台信息",
  //   propName: "platformMsg1",
  // },
  // {
  //   label: "更新人",
  //   propName: "updName",
  // },
]);
const searchFiled = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构",
  },
  {
    inputProps: {},
    label: "单据号",
    propName: "transOrderId",
    placeholder: "请填写单据号",
  },
  {
    inputProps: {},
    label: "平台订单号",
    propName: "platformTransId1",
    placeholder: "请填写平台订单号",
  },
  {
    selectProps: {},
    label: "交易类型",
    propName: "txnType",
    placeholder: "请选择交易类型",
  },
  {
    selectProps: {},
    label: "订单状态",
    propName: "status",
    options: transStatus,
    placeholder: "请选择订单状态",
  },
]);

const tableData = ref([] as transFace[]);
let seach = ref({} as { [key: string]: any });
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const tableColsItems = jsonTool.arrayToJson(tableCols.value, "propName");

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await transList<transFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: transFace) {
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

async function getTxnType() {
  const txnType = await sysTransList<transDataFace>(
    {},
    {
      page: 1,
      pageSize: 99,
    }
  );
  searchFormItems.txnType.options = tableColsItems.txnType.options = txnType.rows.map((item) => {
    return {
      label: item.name,
      value: item.id,
    };
  });
}


onMounted(() => {
  getTxnType();
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
    >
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