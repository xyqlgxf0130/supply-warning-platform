<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { chargeRecordList, chargeDownload } from "@/api/account/chargeRecords";
import { ChargeRecordFace } from "@/interface/chargeRecords";
import { getDepartList } from "@/api/canteenManage/canteenOrder";
import { departListFace } from "@/interface/canteen";
import { sysBankList } from "@/api/basicInformation/sysBank";
import { sysBankDataFace } from "@/interface/basicInformation";
import { refdata } from "@/hooks/refdata";
import { message, Modal } from "@/utils/ui";
import jsonTool from "@/utils/jsonTool";
import datetool from "@/utils/dateTool";

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const txnSearchDate = datetool.dayRange(0, "day");
const tableCols = refdata.columnsRef([
  {
    label: "会员",
    propName: "vipName",
    propCode: "vipNo",
    width: "300px",
  },
  {
    label: "部门",
    propName: "departName",
    propCode: "departNo",
    width: "300px",
  },
  {
    label: "银行编号",
    propName: "bankId",
    width: "300px",
  },
  {
    label: "手机号",
    propName: "mobilePhone",
    width: "180px",
  },
  {
    label: "创建时间",
    propName: "crtTime",
    width: "180px",
  },
  {
    label: "充值金额",
    propName: "totalAmt",
    precision: 2,
    width: "180px",
  },
  {
    label: "余额",
    propName: "balance",
    precision: 2,
    width: "180px",
  },
]);
const searchFiled = refdata.itemsRef([
  {
    datePicker: {
      isRange: true,
      showTime: false,
    },
    label: "选择时间",
    propName: "txntimeRange",
    propNames: {
      start: "startTime",
      end: "endTime",
    },
    defaultValue: txnSearchDate,
    placeholder: "选择时间",
  },
  {
    selectProps: {},
    label: "部门",
    propName: "departNo",
    placeholder: "请选择部门",
    width: "200px",
    // onChange: getDepartInfo,
  },
  {
    inputProps: {},
    label: "会员号",
    propName: "vipNo",
    placeholder: "请填写会员号",
  },
  {
    inputProps: {},
    label: "会员名",
    propName: "vipName",
    placeholder: "请填写会员号",
  },
  {
    inputProps: {},
    label: "手机号",
    propName: "mobilePhone",
    placeholder: "手机号",
  },
  {
    selectProps: {},
    label: "银行编号",
    propName: "bankId",
    placeholder: "请选择银行",
  },
]);

const tableData = ref([] as ChargeRecordFace[]);
let search = ref({} as { [key: string]: any });
const form = refdata.formOper();
// let mapData = ref({});
type Key = string | number;
// const gatherFormItems = jsonTool.arrayToJson(gatherFieldData.value, 'propName');
// const filedFormItems = jsonTool.arrayToJson(fieldData.value, 'propName');
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const searchForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await chargeRecordList<ChargeRecordFace>(search.value, params);
  tableData.value = data.rows;
  // mapData.value = data.other;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: ChargeRecordFace) {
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

// 获取部门
async function getDepartOptions() {
  const departOptions = await getDepartList<departListFace[]>();
  // console.log(departOptions);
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

async function getBank() {
  const bank = await sysBankList<sysBankDataFace>(
    {},
    {
      page: 1,
      pageSize: 99,
    }
  );
  searchFormItems.bankId.options = bank.rows.map((item) => {
    return {
      label: item.name,
      value: item.id,
    };
  });
}

// 导出
function putOut() {
  chargeDownload("/xls/exportChargeRecords", search.value, "会员充值记录").then(
    () => {
      message.success("导出成功");
    }
  );
}

onMounted(() => {
  // getTableData();
  // getCanteenOptions();
  getDepartOptions();
  getBank();
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      ref="searchForm"
      @search="searchChange"
      :isMount="false"
    >
      <cu-button
        size="small"
        type="primary"
        name="chargeRecords:export"
        @click="putOut"
        >导出</cu-button
      >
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
