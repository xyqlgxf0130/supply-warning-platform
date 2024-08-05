<script lang="ts" setup>
import { onMounted, ref } from "vue";
import { refdata } from "@/hooks/refdata";
import { accPersonalChargeList } from "@/api/accountManage/accountManage"; //接口
import { accPersonalChargeFace } from "@/interface/accountManage";
import { sysAccTypeList } from "@/api/account/sysAccType";
import { sysAccTypeFace } from "@/interface/account";
import { accProperty } from "@/api/cfg";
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
    label: "银行id",
    propName: "bankId",
    width: "180px",
  },
  {
    label: "清算日期",
    propName: "clearDate",
    width: "120px",
  },
  {
    label: "帐户类型",
    propName: "accType",
    width: "120px",
  },
  {
    label: "帐户性质",
    propName: "accProperty",
    options: accProperty,
    width: "120px",
  },
  {
    label: "上日充值总账",
    propName: "lastAmt",
    precision: 2,
    width: "120px",
  },
  {
    label: "充值总账",
    propName: "amt",
    precision: 2,
    width: "120px",
  },
  {
    label: "差额",
    propName: "diffAmt",
    precision: 2,
    width: "120px",
  },
  {
    label: "笔数",
    propName: "cnt",
    precision: 2,
    width: "120px",
  },
  {
    label: "更新人",
    propName: "updName",
    width: "180px",
  },
  {
    label: "更新时间",
    propName: "updTime",
    width: "180px",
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
    label: "银行id",
    propName: "bankId",
    placeholder: "请填写银行id",
  },
  {
    selectProps: {},
    label: "帐户类型",
    propName: "accType",
    placeholder: "请选择帐户类型",
  },
  {
    selectProps: {},
    label: "帐户性质",
    propName: "accProperty",
    options: accProperty,
    placeholder: "请选择帐户性质",
  },
]);
const tableData = ref([] as accPersonalChargeFace[]);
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
  let data = await accPersonalChargeList<accPersonalChargeFace>(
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

async function getAccType() {
  const acctype = await sysAccTypeList<sysAccTypeFace>(
    {},
    {
      page: 1,
      pageSize: 99,
    }
  );
  searchFormItems.accType.options = tableColsItems.accType.options =
    acctype.rows.map((item) => {
      return {
        label: item.name,
        value: item.id,
      };
    });
}

onMounted(() => {
  getAccType();
});
</script>


<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      name="accRptPersonalCharge:query"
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