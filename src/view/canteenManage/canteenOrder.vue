<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import {
  getCanteenOrder,
  CanteenDownload,
  getCanteenList,
  delCanteenList,
  gatherCanteen,
  getDepartList,
} from "@/api/canteenManage/canteenOrder";
// import { upload } from '@/api/order/tOrder';
import {
  canteenOrderFace,
  canteenListFace,
  departListFace,
} from "@/interface/canteen";
import { transTypes, payPlatforms, mealTypes } from "@/api/cfg";
import { refdata } from "@/hooks/refdata";
import jsonTool from "@/utils/jsonTool";
import datetool from "@/utils/dateTool";
import { message, Modal } from "@/utils/ui";
import { useRoute } from "vue-router";
// import { el, fa } from 'element-plus/es/locale';

const loading = ref(false);
const dlgVisible = ref(false);
const gatherVisible = ref(false);
const pageOptions = refdata.pageOptions();
const txnSearchDate = datetool.dayRange(0, "day");
const tableCols = refdata.columnsRef([
  {
    label: "食堂",
    propName: "shopName",
    propCode: "shopId",
    width: "260px",
  },
  {
    label: "交易时间",
    propName: "transDate",
    width: "200px",
  },
  {
    label: "交易类型",
    propName: "payPlatform",
    options: payPlatforms,
  },
  {
    label: "交易分类",
    propName: "transName",
    propCode: "transType",
    width: "260px",
  },
  {
    label: "商品",
    propName: "goodsName",
    propCode: "goodsId",
    width: "220px",
  },
  {
    label: "是否套餐",
    propName: "type",
    options: mealTypes,
    width: "90px",
  },
  {
    label: "笔数",
    propName: "transCnt",
    width: "60px",
  },
  {
    label: "单价",
    propName: "originalPrice",
    precision: 2,
    width: "80px",
  },
  {
    label: "交易金额",
    propName: "temporaryAmt",
    precision: 2,
    width: "120px",
  },
  {
    label: "实收金额",
    propName: "subsidyAmt",
    precision: 2,
    width: "120px",
  },
  {
    label: "补贴金额",
    propName: "transAmt",
    precision: 2,
    width: "120px",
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
const fieldData = refdata.itemsRef([
  {
    datePicker: {
      isRange: true,
      showTime: false,
    },
    label: "交易日期",
    propName: "txntimeRange",
    propNames: {
      start: "startTime",
      end: "endTime",
    },
    defaultValue: txnSearchDate,
    placeholder: "交易日期",
    rules: [
      {
        required: true,
        message: "请选择交易日期",
      },
    ],
  },
  {
    selectProps: {},
    label: "食堂名称",
    propName: "shopId",
    placeholder: "请选择食堂名称",
    width: "200px",
    rules: [
      {
        required: true,
        message: "请选择食堂名称",
      },
    ],
  },
  {
    selectProps: {},
    label: "部门",
    propName: "departNo",
    placeholder: "请选择部门",
    width: "200px",
  },
  {
    selectProps: {},
    label: "支付方式",
    propName: "payPlatform",
    options: payPlatforms,
    placeholder: "请选择支付方式",
    width: "200px",
  },
]);
const gatherFieldData = refdata.itemsRef([
  {
    datePicker: {},
    label: "交易日期",
    propName: "txnDate",
    placeholder: "交易日期",
    rules: [
      {
        required: true,
        message: "请选择交易日期",
      },
    ],
  },
  {
    selectProps: {},
    label: "食堂名称",
    propName: "shopId",
    placeholder: "请选择食堂名称",
    width: "200px",
    rules: [
      {
        required: true,
        message: "请选择食堂名称",
      },
    ],
  },
  // {
  //   selectProps: {},
  //   label: '部门',
  //   propName: 'departNo',
  //   placeholder: '请选择部门',
  //   width: '200px',
  // },
  // {
  //   selectProps: {},
  //   label: '支付方式',
  //   propName: 'payPlatform',
  //   options: payPlatforms,
  //   placeholder: '请选择食堂名称',
  //   width: '200px',
  // },
]);
const searchFiled = refdata.itemsRef([
  {
    datePicker: {
      isRange: true,
      showTime: false,
    },
    label: "交易日期",
    propName: "txntimeRange",
    propNames: {
      start: "startTime",
      end: "endTime",
    },
    defaultValue: txnSearchDate,
    placeholder: "交易日期",
  },
  {
    selectProps: {},
    label: "食堂名称",
    propName: "shopId",
    placeholder: "请选择食堂名称",
    width: "200px",
    onChange: getCanteenInfo,
  },
  {
    selectProps: {},
    label: "部门",
    propName: "departNo",
    placeholder: "请选择部门",
    width: "200px",
    onChange: getDepartInfo,
  },
  {
    selectProps: {},
    label: "支付方式",
    propName: "payPlatform",
    options: payPlatforms,
    placeholder: "请选择支付方式",
    width: "200px",
  },
  {
    selectProps: {},
    label: "类别",
    propName: "transType",
    options: transTypes,
    placeholder: "请选择食堂名称",
    width: "200px",
  },
]);

const tableData = ref([] as canteenOrderFace[]);
let search = ref({} as { [key: string]: any });
const delForm = ref<null | HTMLFormElement>(null);
const gatherForm = ref<null | HTMLFormElement>(null);
const form = refdata.formOper();
let mapData = ref({});
type Key = string | number;
const gatherFormItems = jsonTool.arrayToJson(gatherFieldData.value, "propName");
const filedFormItems = jsonTool.arrayToJson(fieldData.value, "propName");
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const seachForm = ref<null | HTMLFormElement>(null);
const ifClick = ref(false);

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
    console.log("search.value", search.value);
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
  searchFormItems.shopId.options =
    filedFormItems.shopId.options =
    gatherFormItems.shopId.options =
      CanteenOptions.map((item) => {
        return {
          label: item.canteenName,
          value: item.canteenNo,
        };
      });
}

// 获取部门
async function getDepartOptions() {
  const departOptions = await getDepartList<departListFace[]>();
  // console.log(departOptions);
  // console.log('data', CanteenOptions);
  searchFormItems.departNo.options = filedFormItems.departNo.options =
    // gatherFormItems.departNo.options =
    departOptions.map((item) => {
      return {
        label: item.departName,
        value: item.id,
      };
    });
}
// function getDatetime(value: any) {
//   console.log('shi', seachForm.value.getFormVal());
// }

// 选择食堂
function getCanteenInfo(value: string) {
  search.value.shopId = value;
  if (search.value.shopId) {
    ifClick.value = true;
  }
  // console.log('shitang', value);
}
// 选择部门
function getDepartInfo(value: string) {
  search.value.departNo = value;
  if (search.value.shopId && search.value.departNo) {
    ifClick.value = true;
  }
}
//搜索重置
function searchReset() {
  search.value.departNo = "";
  search.value.shopId = "";
  ifClick.value = false;
}

function delFormChange(queryParams: canteenOrderFace) {
  if (!queryParams) {
    return;
  }
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delCanteenList(queryParams).then(() => {
        message.success("删除成功");
        dlgVisible.value = false;
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

function handleOk(e: HTMLElement) {
  //启动from表单里的提交editFormChange回调处理方法
  if (delForm.value) {
    delForm.value.submitForm(delFormChange);
  }
}
function handleCancel() {
  if (delForm.value) {
    delForm.value.resetForm();
  }
  if (gatherForm.value) {
    gatherForm.value.resetForm();
  }
  dlgVisible.value = false;
  gatherVisible.value = false;
}

function batchDel() {
  // filedFormItems.
  if (delForm.value) {
    delForm.value.resetForm();
  }
  dlgVisible.value = true;
}

function gatherFormChange(queryParams: canteenOrderFace) {
  if (!queryParams) {
    return;
  }
  console.log("queryParams", queryParams);
  gatherCanteen(queryParams).then(() => {
    message.success("汇总成功");
    gatherVisible.value = false;
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

function gatherHandleOk(e: HTMLElement) {
  //启动from表单里的提交editFormChange回调处理方法
  if (gatherForm.value) {
    gatherForm.value.submitForm(gatherFormChange);
  }
}

// 汇总
function gather() {
  if (gatherForm.value) {
    gatherForm.value.resetForm();
  }
  gatherVisible.value = true;
}

function putOut() {
  // console.log('search.value', search.value);
  // console.log('tableData.value', tableData.value);
  if (tableData.value.length === 0) {
    message.error("请点击查询-查数据后再导出");
    return false;
  }
  let exportPage = "xls/exportShopOrderSumDetail";
  // 方山食堂单独接口
  CanteenDownload(exportPage, search.value, "食堂交易明细").then(() => {
    message.success("导出成功");
  });
}

function putOutDay() {
  // console.log('search.value', search.value);
  // console.log('tableData.value', tableData.value);
  if (tableData.value.length === 0) {
    message.error("请点击查询-查数据后再导出");
    return false;
  }
  let exportPage = "xls/exportShopOrderSumDay";
  CanteenDownload(exportPage, search.value, "食堂每日汇总").then(() => {
    message.success("导出成功");
  });
}

onMounted(() => {
  getCanteenOptions();
  getDepartOptions();
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      ref="seachForm"
      @search="searchChange"
      :isMount="true"
      @reset="searchReset"
      name="shopOrderSum:querySum"
    >
      <cu-button
        type="primary"
        @click="putOut"
        name="canteenOrder:export"
        :disabled="ifClick ? false : true"
      >
        导出明细
      </cu-button>
      <cu-button
        type="primary"
        @click="putOutDay"
        name="canteenOrder:sumExport"
        :disabled="ifClick ? false : true"
      >
        汇总导出
      </cu-button>
      <cu-button type="primary" @click="gather" name="canteenOrder:gather">
        汇总
      </cu-button>
      <!-- <cu-button type="danger" @click="batchDel" name="canteenOrder:batchDel"> 批量删除 </cu-button> -->
    </cu-action>
    <!-- <cu-card :items="payTypeCols" :data-list="mapData"></cu-card> -->
    <cu-table
      :columns="tableCols"
      :data-list="tableData"
      :pagination="pageOptions"
      :loading="loading"
      @pagechange="getTableData"
    >
    </cu-table>
    <cu-dialog
      width="700px"
      title="批量删除"
      :visible="dlgVisible"
      @ok="handleOk"
      @cancel="handleCancel"
    >
      <cu-form :form-items="fieldData" ref="delForm" :span="24"> </cu-form>
    </cu-dialog>
    <cu-dialog
      width="500px"
      title="汇总"
      :visible="gatherVisible"
      @ok="gatherHandleOk"
      @cancel="handleCancel"
      okName="shopOrderSum:khdDateTrans"
    >
      <cu-form :form-items="gatherFieldData" ref="gatherForm" :span="24">
      </cu-form>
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
