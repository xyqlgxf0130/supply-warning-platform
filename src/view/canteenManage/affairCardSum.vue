<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { getCardSum } from "@/api/canteenManage/affairCardSum";
import {
  getDepartList,
  CanteenDownload,
} from "@/api/canteenManage/canteenOrder";
import { CardSumFace, departListFace } from "@/interface/canteen";
import { refdata } from "@/hooks/refdata";
import { message, Modal } from "@/utils/ui";
import jsonTool from "@/utils/jsonTool";
import datetool from "@/utils/dateTool";

const loading = ref(false);
const dlgVisible = ref(false);
const gatherVisible = ref(false);
const pageOptions = refdata.pageOptions();
const txnSearchDate = datetool.dayRange(0, "day");
const tableCols = refdata.columnsRef([
  {
    label: "部门信息",
    propName: "vipName",
    propCode: "vipNo",
    width: "300px",
  },
  {
    label: "消费会员",
    propName: "vipSaleName",
    propCode: "vipNoSale",
    width: "300px",
  },
  {
    label: "交易类型",
    propName: "txnType",
    options: [
      { value: "refund", label: "退款", color: "red" },
      { value: "sale", label: "售卖", color: "green" },
    ],
    width: "300px",
  },
  {
    label: "消费时间",
    propName: "crtTime",
    width: "300px",
  },
  {
    label: "交易金额",
    propName: "txnAmt",
    precision: 2,
  },
]);
const payTypeCols = refdata.columnsRef([
  {
    label: "总金额",
    propName: "sumAmt",
    precision: 2,
  },
  // {
  //   label: '部门名称',
  //   propName: 'departName',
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
    // defaultValue: txnSearchDate,
    placeholder: "交易日期",
  },
  {
    selectProps: {},
    label: "部门",
    propName: "departNo",
    placeholder: "请选择部门",
    width: "200px",
    // onChange: getDepartInfo,
  },
]);

const tableData = ref([] as CardSumFace[]);
let search = ref({} as { [key: string]: any });
const form = refdata.formOper();
let mapData = ref({});
type Key = string | number;
// const gatherFormItems = jsonTool.arrayToJson(gatherFieldData.value, 'propName');
// const filedFormItems = jsonTool.arrayToJson(fieldData.value, 'propName');
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const searchForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await getCardSum<CardSumFace>(search.value, params);
  tableData.value = data.rows;
  mapData.value = data.other;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: CardSumFace) {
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

// // 获取食堂
// async function getCanteenOptions() {
//   const CanteenOptions = await getCanteenList<canteenListFace[]>();
//   // console.log('data', CanteenOptions);
//   searchFormItems.shopId.options =
//     // filedFormItems.shopId.options =
//     // gatherFormItems.shopId.options =
//     CanteenOptions.map(item => {
//       return {
//         label: item.canteenName,
//         value: item.canteenNo,
//       };
//     });
// }

// 获取部门
async function getDepartOptions() {
  const departOptions = await getDepartList<departListFace[]>();
  console.log(departOptions);
  // console.log('data', CanteenOptions);
  searchFormItems.departNo.options =
    // filedFormItems.departNo.options =
    // gatherFormItems.departNo.options =
    departOptions.map((item) => {
      return {
        label: item.departName,
        value: item.id,
      };
    });
}

// function delFormChange(queryParams: canteenOrderFace) {
//   if (!queryParams) {
//     return;
//   }
//   Modal.confirm({
//     title: '确定删除操作？',
//     onOk() {
//       delCanteenList(queryParams).then(() => {
//         message.success('删除成功');
//         dlgVisible.value = false;
//         setTimeout(() => {
//           getTableData();
//         }, 1000);
//       });
//     },
//     onCancel() {},
//   });
// }

// function handleOk(e: HTMLElement) {
//   //启动from表单里的提交editFormChange回调处理方法
//   if (delForm.value) {
//     delForm.value.submitForm(delFormChange);
//   }
// // }
// function handleCancel() {
//   if (delForm.value) {
//     delForm.value.resetForm();
//   }
//   if (gatherForm.value) {
//     gatherForm.value.resetForm();
//   }
//   dlgVisible.value = false;
//   gatherVisible.value = false;
// }

// function batchDel() {
//   // filedFormItems.
//   if (delForm.value) {
//     delForm.value.resetForm();
//   }
//   dlgVisible.value = true;
// }

// function gatherFormChange(queryParams: canteenOrderFace) {
//   if (!queryParams) {
//     return;
//   }
//   console.log('queryParams', queryParams);
//   gatherCanteen(queryParams).then(() => {
//     message.success('汇总成功');
//     gatherVisible.value = false;
//     setTimeout(() => {
//       getTableData();
//     }, 1000);
//   });
// }

// function gatherHandleOk(e: HTMLElement) {
//   //启动from表单里的提交editFormChange回调处理方法
//   if (gatherForm.value) {
//     gatherForm.value.submitForm(gatherFormChange);
//   }
// }

// 汇总
// function gather() {
//   if (gatherForm.value) {
//     gatherForm.value.resetForm();
//   }
//   gatherVisible.value = true;
// }

function putOut() {
  // let form = {
  //   exportPage: "xls/exportCardSum",
  // };

  // let params = Object.assign(search.value, form);
  CanteenDownload("xls/exportCardSum", search.value, "食堂公务卡汇总").then(
    () => {
      message.success("导出成功");
    }
  );
}

onMounted(() => {
  // getTableData();
  // getCanteenOptions();
  getDepartOptions();
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      ref="searchForm"
      @search="searchChange"
      :isMount="false"
      name="shopOrderSum:queryCardSum"
    >
      <cu-button
        size="small"
        type="primary"
        name="affairCardSum:export"
        @click="putOut"
        >导出</cu-button
      >
    </cu-action>
    <cu-card :items="payTypeCols" :data-list="mapData"></cu-card>
    <cu-table
      :columns="tableCols"
      :data-list="tableData"
      :pagination="pageOptions"
      :loading="loading"
      @pagechange="getTableData"
    >
    </cu-table>
    <!-- <cu-dialog width="700px" title="批量删除" :visible="dlgVisible" @ok="handleOk" @cancel="handleCancel">
      <cu-form :form-items="fieldData" ref="delForm" :span="24"> </cu-form>
    </cu-dialog>
    <cu-dialog width="500px" title="汇总" :visible="gatherVisible" @ok="gatherHandleOk" @cancel="handleCancel">
      <cu-form :form-items="gatherFieldData" ref="gatherForm" :span="24"> </cu-form>
    </cu-dialog> -->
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
