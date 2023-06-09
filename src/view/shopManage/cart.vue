<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { cartList } from "@/api/shopGoods/cart";
import { CartDataFace } from "@/interface/shopGoods";
import { shopList } from "@/api/merchant/shop";
import { ShopDataFace } from "@/interface/merchant";
import jsonTool from "@/utils/jsonTool";

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "门店",
    propName: "shopNo",
    propCode: "shopName",
    width: "240px",
  },
  {
    label: "会员编号",
    propName: "userId",
  },
  {
    label: "商品名称",
    propName: "productName",
  },
  {
    label: "规格名称",
    propName: "specsName",
  },
  {
    label: "商品简介",
    propName: "productDesc",
  },
  {
    label: "购买数量",
    propName: "prodNums",
  },
  {
    label: "售卖价格",
    propName: "salePrice",
  },
  {
    label: "购买上限",
    propName: "buyLimitMax",
  },
  {
    label: "购买下限",
    propName: "buyLimitMin",
  },
  {
    label: "库存",
    propName: "realStock",
  },
]);
const searchFiled = refdata.itemsRef([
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
]);

const actFormItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const tableData = ref([] as CartDataFace[]);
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
  let data = await cartList<CartDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: CartDataFace) {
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
