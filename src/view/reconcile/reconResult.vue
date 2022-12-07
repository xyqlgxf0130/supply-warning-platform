<script lang="ts" setup>
import { onMounted, ref } from "vue";
import { refdata } from "@/hooks/refdata";
import datetool from '@/utils/dateTool'
import { getDzStatResult } from "@/api/reconcile/reconcile"//接口
import { ReconResultFace } from "@/interface/reconcile"
const txnSearchDate = datetool.dayRange(-7)
const loading = ref(false);
const pageOptions = refdata.pageOptions();

const tableCols = refdata.columnsRef([
{
    label: '机构名称',
    propName: 'orgName',
    propCode: 'orgCode',
    width: '150px'
  },
  {
    label: '商户编号',
    propName: 'merNo',
    width: '180px'
  },
  {
    label: '对账日期',
    propName: 'txnDate',
    width: '150px'
  },
  {
    label: '交易笔数',
    propName: 'cnt',
  },
  {
    label: '交易金额',
    propName: 'amt',
    precision: 2,
  },
  {
    label: '长款笔数',
    propName: 'overCnt',
  },
  {
    label: '长款金额',
    propName: 'overAmt',
    precision: 2,
  },
  {
    label: '短款笔数',
    propName: 'shortCnt',
  },
  {
    label: '短款金额',
    propName: 'shortAmt',
    precision: 2,
  },
  {
    label: '错款笔数',
    propName: 'wrongCnt',
  },
  {
    label: '错款金额',
    propName: 'wrongAmt',
    precision: 2,
  },
  {
    label: '交易手续费',
    propName: 'txnFee',
    precision: 2,
  },
]);

const searchFiled = refdata.itemsRef([
{
    label: '机构',
    orgSelect: {},
    propName: "orgCode",
    placeholder: '请选择发放机构',
    replaceFields: {
      children: "children",
      label: "orgName",
      key: "id",
      value: "orgCode",
    },
  },
  {
    datePicker: {
      isRange: true,
      showTime: true,
    },
    label: "对账时间",
    propName: "txntimeRange",
    propNames: {
      start: "startTime",
      end: "endTime",
    },
    defaultValue: txnSearchDate,
    placeholder: "对账时间",
  },
  {
    inputProps: {},
    label: '商户号',
    propName: 'merNo',
    placeholder: '请填写商户号',
  },
]);
const tableData = ref([] as ReconResultFace[]);
let search = ref({} as { [key: string]: any });

/**
 * 获取数据相关
 * start
 */
async function getTableData() {
    loading.value = true
  let { pageSize, current } = pageOptions
  let params = { pageSize, page: current }
  let data = await getDzStatResult<ReconResultFace>(search.value, params)
  tableData.value = data.rows
  pageOptions.total = data.total
  loading.value = false
}

function searchChange(searchParams: object) {
    if (searchParams) {
    // 执行查询
    search.value = searchParams
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    search.value = {}
  }
  pageOptions.current = 1
  getTableData()
}
/**
 * 获取数据相关
 * end
 */

onMounted(() => {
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