<script lang="ts" setup>
import { onMounted, ref } from "vue";
import { refdata } from "@/hooks/refdata";
import { accPlatformTransList } from "@/api/accountManage/accountManage"; //接口
import { accPlatformTransFace } from "@/interface/accountManage";
import { txnStatus } from "@/api/cfg";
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
    label: "交易订单号",
    propName: "transId",
  },
  {
    label: "系统订单号",
    propName: "platformSysId",
  },
  {
    label: "平台编码",
    propName: "platformId",
  },
  {
    label: "交易类型",
    propName: "txnType",
    width: "180px",
  },
  {
    label: "交易金额",
    propName: "txnAmt",
    precision: 2,
    width: "150px",
  },
  {
    label: "交易状态",
    propName: "status",
    options: txnStatus,
    width: "150px",
  },
  {
    label: "更新人",
    propName: "updName",
  },
  {
    label: "更新时间",
    propName: "updTime",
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
    label: "交易订单号",
    propName: "transId",
    placeholder: "请填写交易订单号",
  },
  {
    inputProps: {},
    label: "系统订单号",
    propName: "platformSysId",
    placeholder: "请填写系统订单号",
  },
  {
    inputProps: {},
    label: "平台编码",
    propName: "platformId",
    placeholder: "请填写平台编码",
  },
  {
    selectProps: {},
    label: "交易类型",
    propName: "txnType",
    placeholder: "请选择交易类型",
  },
  {
    selectProps: {},
    label: "交易状态",
    propName: "status",
    options: txnStatus,
    placeholder: "请选择交易状态",
  },
]);
const tableData = ref([] as accPlatformTransFace[]);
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
  let data = await accPlatformTransList<accPlatformTransFace>(
    search.value,
    params
  );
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
      name="accPlatformTrans:query"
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