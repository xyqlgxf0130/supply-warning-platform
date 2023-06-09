<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { orderList, orderDetailList } from "@/api/shopGoods/order";
import { OrderDataFace, OrderDetailDataFace } from "@/interface/shopGoods";
import { shopList } from "@/api/merchant/shop";
import { ShopDataFace } from "@/interface/merchant";
import { goodOrdersOpts, transstatus, receiverOpts, payTypes } from "@/api/cfg";
import jsonTool from "@/utils/jsonTool";

const dlgVisible = ref(false);
const loading = ref(false);
const detailDoading = ref(false);
const pageOptions = refdata.pageOptions();
const detailPageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgCode",
    propCode: "orgName",
    width: "200px",
  },
  {
    label: "门店",
    propName: "shopNo",
    propCode: "shopName",
    width: "240px",
  },
  {
    label: "联系人",
    propName: "linkMan",
  },
  {
    label: "联系人手机号码",
    propName: "linkTel",
  },
  {
    label: "门店地址",
    propName: "maddress",
    width: "300px",
  },
  {
    label: "订单号",
    propName: "orderId",
    width: "200px",
  },
  {
    label: "会员编号",
    propName: "userId",
    width: "200px",
  },
  {
    label: "应付金额",
    propName: "payAmt",
  },
  {
    label: "订单总金额",
    propName: "totalAmt",
  },
  {
    label: "订单状态",
    propName: "status",
    options: goodOrdersOpts,
  },
  {
    label: "支付方式",
    propName: "payType",
    options: payTypes,
  },
  {
    label: "支付订单号",
    propName: "payTransId",
    width: "200px",
  },
  {
    label: "支付平台订单号",
    propName: "platOrderNo",
    width: "200px",
  },
  {
    label: "支付状态",
    propName: "payStatus",
    options: transstatus,
  },
  {
    label: "支付时间",
    propName: "payTime",
    width: "200px",
  },
  {
    label: "收取方式",
    propName: "receiverFlag",
    options: receiverOpts,
  },
  {
    label: "收货人姓名",
    propName: "receiverName",
  },
  {
    label: "收货人电话",
    propName: "receiverPhone",
  },
  {
    label: "收货人地址",
    propName: "receiverAddress",
  },
  {
    label: "物流单号",
    propName: "logisticOrderNo",
  },
  {
    label: "退款时间",
    propName: "refundPayTime",
    width: "200px",
  },
  {
    label: "退款累计金额",
    propName: "refundTotalAmt",
  },
  {
    label: "退款订单号",
    propName: "refundOrderNo",
  },
  {
    label: "退款支付平台订单号",
    propName: "refundPlatOrderNo",
  },
  {
    label: "退款支付状态",
    propName: "refundPayState",
    options: transstatus,
  },
  {
    label: "创建时间",
    propName: "crtTime",
    width: "200px",
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "机构",
  },
  {
    inputProps: {},
    label: "会员编号",
    propName: "vipNo",
    placeholder: "请填写会员编号",
  },
  {
    selectProps: {},
    label: "门店",
    propName: "shopNo",
    placeholder: "请选择门店",
  },
  {
    selectProps: {},
    label: "订单状态",
    propName: "status",
    placeholder: "请选择订单状态",
    options: goodOrdersOpts,
  },
  {
    selectProps: {},
    label: "支付状态",
    propName: "payStatus",
    placeholder: "请选择支付状态",
    options: transstatus,
  },
  {
    selectProps: {},
    label: "收取方式",
    propName: "receiverFlag",
    placeholder: "请选择收取方式",
    options: receiverOpts,
  },
  {
    inputProps: {},
    label: "订单号",
    propName: "orderId",
    placeholder: "请填写订单号",
  },
]);
const detailTableCols = refdata.columnsRef([
//   {
//     label: "门店",
//     propName: "shopNo",
//     propCode: "shopName",
//     width: "240px",
//   },
//   {
//     label: "订单号",
//     propName: "orderId",
//     width: "200px",
//   },
  //   {
  //     label: "会员编号",
  //     propName: "userId",
  //     width: "200px",
  //   },
  {
    label: "商品名称",
    propName: "productName",
  },
  {
    label: "商品二维码",
    propName: "productNo",
    width: "200px",
  },
  {
    label: "商品简介",
    propName: "productDesc",
    width: "200px",
  },
  {
    label: "类型名称",
    propName: "typeName",
    width: "200px",
  },
  {
    label: "规格名称",
    propName: "specsName",
  },
  {
    label: "进货价",
    propName: "purchasPrice",
  },
  {
    label: "销售价",
    propName: "salePrice",
  },
  {
    label: "购买数量",
    propName: "saleNums",
  },
  {
    label: "订单总金额",
    propName: "totalAmt",
  },
  //   {
  //     label: "退货数量",
  //     propName: "refundNums",
  //     width: "200px",
  //   },
  //   {
  //     label: "退款金额",
  //     propName: "refundAmt",
  //   },
  //   {
  //     label: "退款订单号",
  //     propName: "refundOrderNo",
  //   },
  //   {
  //     label: "退款支付平台订单号",
  //     propName: "refundPlatOrderNo",
  //   },
  //   {
  //     label: "退款支付状态",
  //     propName: "refundPayState",
  //     options: transstatus,
  //   },
  //   {
  //     label: "退款时间",
  //     propName: "refundPayTime",
  //     width: "200px",
  //   },
]);

const actFormItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const tableData = ref([] as OrderDataFace[]);
const detailTableData = ref([] as OrderDetailDataFace[]);
let seach = ref({} as { [key: string]: any });

async function getshopData() {
  const mchPayOptions = await shopList<ShopDataFace>(
    {},
    { page: 1, pageSize: 99 }
  );
  actFormItems.shopNo.options = mchPayOptions.rows.map((item) => {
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
  let data = await orderList<OrderDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: OrderDataFace) {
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

async function seeDetail(row: OrderDataFace) {
  dlgVisible.value = true;
  detailDoading.value = true;
  let { pageSize, current } = detailPageOptions;
  let params = { pageSize, page: current };
  let data = await orderDetailList<OrderDetailDataFace>(
    { orderId: row.orderId },
    params
  );
  detailTableData.value = data.rows;
  detailPageOptions.total = data.total;
  detailDoading.value = false;
}

function handleOk() {
  dlgVisible.value = false;
}

function handleCancel() {
  dlgVisible.value = false;
}

onMounted(() => {
  getshopData();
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
      <template #action="{ scope }">
        <button-grp>
          <cu-button
            @click="seeDetail(scope)"
            size="small"
            shape="round"
            color="blue"
            >详情</cu-button
          >
        </button-grp>
      </template>
    </cu-table>
    <cu-dialog
      title="订单详情"
      :visible="dlgVisible"
      @ok="handleOk"
      @cancel="handleCancel"
      cancelText=""
      width="1000px"
    >
      <cu-table
        :columns="detailTableCols"
        actionWidth="120px"
        :dataList="detailTableData"
        :pagination="detailPageOptions"
        :loading="detailDoading"
        :defaultExpandAll="true"
        @pagechange="seeDetail"
      >
      </cu-table>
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
