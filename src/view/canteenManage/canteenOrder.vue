<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue';
import { getCanteenOrder, CanteenDownload, getCanteenList } from '@/api/canteenManage/canteenOrder';
// import { upload } from '@/api/order/tOrder';
import { canteenOrderFace, canteenListFace } from '@/interface/canteen';
import { transTypes, payPlatforms, mealTypes } from '@/api/cfg';
import { refdata } from '@/hooks/refdata';
import jsonTool from '@/utils/jsonTool';
import datetool from '@/utils/dateTool';
import { message, Modal } from '@/utils/ui';
import { useRoute } from 'vue-router';
import { el } from 'element-plus/es/locale';

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const txnSearchDate = datetool.dayRange(0, 'day');
const tableCols = refdata.columnsRef([
  {
    label: '食堂',
    propName: 'shopName',
    propCode: 'shopId',
    width: '300px',
  },
  {
    label: '交易日期',
    propName: 'transDate',
    width: '150px',
  },
  {
    label: '交易类型',
    propName: 'payPlatform',
    options: payPlatforms,
  },
  {
    label: '交易分类',
    propName: 'transType',
    options: transTypes,
  },
  {
    label: '是否套餐',
    propName: 'type',
    options: mealTypes,
  },
  {
    label: '交易笔数',
    propName: 'transCnt',
  },
  {
    label: '收款金额',
    propName: 'transAmt',
    precision: 2,
  },
  // {
  //   label: '原价',
  //   propName: 'originalPrice',
  // },
  {
    label: '零点金额',
    propName: 'temporaryAmt',
    precision: 2,
  },
  {
    label: '补贴金额',
    propName: 'subsidyAmt',
    precision: 2,
  },
  // {
  //   label: '总价',
  //   propName: 'totalPrice',
  // },
  // {
  //   label: '备注',
  //   propName: 'memo',
  // },
  // {
  //   label: '商品',
  //   propName: 'goodsName',
  //   propCode: 'goodsId',
  //   width: '300px',
  // },
  // {
  //   label: '创建日期',
  //   propName: 'crtTime',
  //   width: '180px',
  // },
  // {
  //   label: '修改日期',
  //   propName: 'updTime',
  //   width: '180px',
  // },
]);

// const payTypeCols = refdata.columnsRef([
//   {
//     label: '早餐小计',
//     propName: 'breakFastAmt',
//     precision: 2,
//   },
//   {
//     label: '午餐零点',
//     propName: 'lunchTemporaryAmt',
//     precision: 2,
//   },
//   {
//     label: '午餐小计',
//     propName: 'lunchAmt',
//     precision: 2,
//   },
//   {
//     label: '晚餐小计',
//     propName: 'dinnerAmt',
//     precision: 2,
//   },
//   {
//     label: '晚餐零点',
//     propName: 'dinTemporaryAmt',
//     precision: 2,
//   },
//   {
//     label: '午餐套餐总金额',
//     propName: 'lunchOriginalPrice',
//     precision: 2,
//   },
//   {
//     label: '午餐人数',
//     propName: 'lunchCnt',
//     precision: 0,
//   },
//   {
//     label: '晚餐套餐总金额',
//     propName: 'dinnerOriginalPrice',
//     precision: 2,
//   },
//   {
//     label: '晚餐人数',
//     propName: 'dinnerCnt',
//     precision: 0,
//   },
//   {
//     label: '无条码小计',
//     propName: 'noneCodeAmt',
//     precision: 2,
//   },
//   {
//     label: '超市小计',
//     propName: 'superMarketAmt',
//     precision: 2,
//   },
//   {
//     label: '总额',
//     propName: 'totalPrice',
//     precision: 2,
//   },
// ]);

const searchFiled = refdata.itemsRef([
  {
    datePicker: {
      isRange: true,
      showTime: false,
    },
    label: '交易日期',
    propName: 'txntimeRange',
    propNames: {
      start: 'startTime',
      end: 'endTime',
    },
    defaultValue: txnSearchDate,
    placeholder: '交易日期',
  },
  {
    selectProps: {},
    label: '食堂名称',
    propName: 'shopId',
    placeholder: '请选择食堂名称',
    width: '200px',
  },
]);

const tableData = ref([] as canteenOrderFace[]);
let search = ref({} as { [key: string]: any });
let mapData = ref({});
type Key = string | number;
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, 'propName');
const seachForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await getCanteenOrder<canteenOrderFace>(search.value, params);
  tableData.value = data.rows;
  // mapData.value = data.other;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: canteenOrderFace) {
  if (searchParams) {
    // 执行查询
    search.value = searchParams;
    // console.log('search.value', search.value);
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

// 获取食堂
async function getCanteenOptions() {
  const CanteenOptions = await getCanteenList<canteenListFace[]>();
  // console.log('data', CanteenOptions);
  searchFormItems.shopId.options = CanteenOptions.map(item => {
    return {
      label: item.canteenName,
      value: item.canteenNo,
    };
  });
}

function putOut() {
  let form = {
    exportPage: 'xls/exportShopOrderSum',
  };

  let params = Object.assign(search.value, form);
  CanteenDownload('xls/exportShopOrderSum', search.value, '食堂交易汇总').then(() => {
    message.success('导出成功');
  });
}

onMounted(() => {
  // getTableData();
  getCanteenOptions();
});
</script>

<template>
  <div>
    <cu-action :form-items="searchFiled" ref="seachForm" @search="searchChange" :isMount="false">
      <cu-button type="primary" @click="putOut" style="margin-right: 10px" name="canteenOrder:export"> 导 出 </cu-button>
    </cu-action>
    <!-- <cu-card :items="payTypeCols" :data-list="mapData"></cu-card> -->
    <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading" @pagechange="getTableData"> </cu-table>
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
