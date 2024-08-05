<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { orderTypes, txnStatus } from "@/api/cfg";
import { orderMixQuery } from "@/api/order/order";
import { OrderMixFace } from "@/interface/order";
import { queryShopList } from "@/api/merchant/shop";
import jsonTool from "@/utils/jsonTool";
import datetool from "@/utils/dateTool";
import { useRouter } from "vue-router";

const loading = ref(false);
const router = useRouter();
const txnSearchDate = datetool.dayRange(-7);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构号",
    propName: "orgName",
    propCode: "orgCode",
    width: "200px",
  },
  {
    label: "订单类型",
    propName: "orderType",
    options: orderTypes,
    width: "100px",
  },
  {
    label: "商户订单编号",
    propName: "merOrderNo",
    width: "200px",
  },
  {
    label: "门店",
    propName: "shopName",
    propCode: "shopNo",
    width: "200px",
  },
  {
    label: "pos号",
    propName: "posName",
    propCode: "posNo",
    width: "120px",
  },
  {
    label: "交易金额",
    propName: "txnAmt",
    width: "100px",
    align: "right",
    precision: 2,
  },
  {
    label: "交易时间",
    propName: "reqTime",
    width: "180px",
  },
  {
    label: "支付状态",
    propName: "status",
    options: txnStatus,
    width: "100px",
  },
  {
    label: "备注",
    propName: "memo",
    width: "150px",
  },
  {
    label: "印象会订单号",
    propName: "qrId",
    width: "200px",
  },
  {
    label: "印象会外部订单号",
    propName: "orderCode",
    width: "200px",
  },
  {
    label: "操作员",
    propName: "posTeller",
    width: "150px",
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

const searchFiled = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构",
  },
  {
    selectProps: {},
    label: "门店编号",
    propName: "shopNo",
    placeholder: "请选择",
  },
  {
    selectProps: {},
    propName: "orderType",
    options: orderTypes,
    placeholder: "请选择订单类型",
  },
  {
    inputProps: {},
    label: "订单号",
    propName: "orderCode",
    placeholder: "请填写订单号",
  },
  {
    datePicker: {
      isRange: true,
      showTime: true,
    },
    label: "交易时间",
    propName: "reqTime",
    propNames: {
      start: "startTime",
      end: "endTime",
    },
    defaultValue: txnSearchDate,
    placeholder: "交易时间",
  },
]);

const tableData = ref([] as OrderMixFace[]);
let seach = ref({} as { [key: string]: any });
const searchItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const searchForm = ref<null | HTMLFormElement>(null);

async function searchShop() {
  const shopOptions: any = await queryShopList();
  searchItems.shopNo.options = shopOptions.map((item: any) => {
    return {
      label: item.shopName,
      value: item.shopNo,
    };
  });
}

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  tableData.value = [];
  let data = await orderMixQuery<OrderMixFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: OrderMixFace) {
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

function goDetail(row: OrderMixFace) {
  router.push({
    path: "/orders",
    query: {
      merOrderNo: row.merOrderNo,
    },
  });
}

onMounted(() => {
  searchShop();
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      :showCount="15"
      name="tOrderMix:query"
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
      <template #action="{ scope }">
        <button-grp>
          <cu-button
            @click="goDetail(scope)"
            label="订单详细"
            size="small"
            shape="round"
            color="blue"
          >
          </cu-button>
        </button-grp>
      </template>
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
