<script lang="ts" setup>
import { onMounted, ref } from "vue";
import { refdata } from "@/hooks/refdata";
import { accHisTransList } from "@/api/accountManage/accountManage"; //接口
import { accHisTransFace } from "@/interface/accountManage";
import { userWalletInfoList } from "@/api/merchant/userWallet"; //钱包
import { userWalletInfoDataFace } from "@/interface/merchant";
import { sysTransList } from "@/api/merchant/transType"; //交易类型
import { transDataFace } from "@/interface/merchant";
import { accProperty,transStatus } from "@/api/cfg";
import jsonTool from "@/utils/jsonTool";

const loading = ref(false);
const pageOptions = refdata.pageOptions();

const tableCols = refdata.columnsRef([
  {
    label: "机构名称",
    propName: "orgName",
    propCode: "orgCode",
    width: "150px",
  },
  {
    label: "订单号",
    propName: "orderNo",
    width: "180px",
  },
  {
    label: "单据号",
    propName: "transOrderId",
    width: "180px",
  },
  {
    label: "交易类型",
    propName: "txnType",
    width: "180px",
  },
  {
    label: "钱包编码",
    propName: "walletId",
    width: "180px",
  },
  {
    label: "银行编码",
    propName: "bankId",
    width: "180px",
  },
  {
    label: "会员号",
    propName: "vipNo",
    width: "180px",
  },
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
    width:'100px'
  },
  {
    label: "返利金额",
    propName: "disctAmt",
    precision: 2,
    width:'100px'
  },
  {
    label: "账单金额",
    propName: "orderAmt",
    precision: 2,
    width:'100px'
  },
  {
    label: "商户优惠金额",
    propName: "merYhAmt",
    precision: 2,
    width:'100px'
  },
  {
    label: "营销优惠金额",
    propName: "marketingYhAmt",
    precision: 2,
    width:'100px'
  },
  {
    label: "余额",
    propName: "balAmt",
    precision: 2,
    width:'100px'
  },
  {
    label: "手续费",
    propName: "fee",
    precision: 2,
    width:'100px'
  },
  {
    label: "商户信息",
    propName: "mch",
    width: "180px",
  },
  {
    label: "退款原消费单号",
    propName: "srcId",
    width: "180px",
  },
  {
    label: "状态",
    propName: "status",
    options:transStatus,
    width: "180px",
  },
  {
    label: "清算日期",
    propName: "clearDate",
    width: "180px",
  },
  {
    label: "结算日期",
    propName: "settleDate",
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
    width: "200px",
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
    label: "单据号",
    propName: "transOrderId",
    placeholder: "请填写单据号",
  },
  {
    inputProps: {},
    label: "订单号",
    propName: "orderNo",
    placeholder: "请填写订单号",
  },
  {
    selectProps: {},
    label: "钱包编码",
    propName: "walletId",
    placeholder: "请选择钱包编码",
  },
  {
    selectProps: {},
    label: "交易类型",
    propName: "txnType",
    placeholder: "请选择交易类型",
  },
  {
    inputProps: {},
    label: "银行编码",
    propName: "bankId",
    placeholder: "请填写银行编码",
  },
  {
    inputProps: {},
    label: "会员号",
    propName: "vipNo",
    placeholder: "请填写会员号",
  },
  {
    inputProps: {},
    label: "退款原消费单号",
    propName: "srcId",
    placeholder: "请填写退款原消费单号",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    options:transStatus,
    placeholder: "请选择状态",
  },
]);
const tableData = ref([] as accHisTransFace[]);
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
  let data = await accHisTransList<accHisTransFace>(search.value, params);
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
/**
 * 获取数据相关
 * end
 */
async function getWalletInfo() {
  const walletInfo = await userWalletInfoList<userWalletInfoDataFace>(
    {},
    {
      page: 1,
      pageSize: 99,
    }
  );
  searchFormItems.walletId.options = tableColsItems.walletId.options =
    walletInfo.rows.map((item) => {
      return {
        label: item.name,
        value: item.id,
      };
    });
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
  getWalletInfo();
  getTransType();
});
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