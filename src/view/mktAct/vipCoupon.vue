<script lang="ts" setup>
import { onMounted, ref, nextTick, reactive } from 'vue';
import { VipCouponFace } from '@/interface/mktAct';
import { getVipCoupon } from '@/api/mktAct/mktAct'; //接口
import { couponTypes, subFlag, multiFlag, couponStatus } from '@/api/cfg';
import { exportVipCoupon } from '@/api/export/xls';
import { refdata } from '@/hooks/refdata';
import jsonTool from '@/utils/jsonTool';
import { message, Modal } from '@/utils/ui';
const loading = ref(false);
// const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: '券名称',
    propName: 'couponName',
    width: '100px',
  },
  {
    label: '券号',
    propName: 'couponNo',
    width: '150px',
  },
  {
    label: '券类型',
    propName: 'couponType',
    options: couponTypes,
    width: '120px',
  },
  {
    label: '券面额',
    propName: 'faceAmt',
    width: '120px',
  },
  {
    label: '券有效起始时间',
    propName: 'startTime',
    width: '180px',
  },
  {
    label: '券有效结束时间',
    propName: 'expTime',
    width: '180px',
  },
  {
    label: '适用机构',
    propName: 'useSubFlag',
    options: subFlag,
    width: '120px',
  },
  {
    label: '是否支持活动叠加',
    propName: 'useMultiFlag',
    options: multiFlag,
    width: '120px',
  },
  {
    label: '优先级',
    propName: 'usePriority',
    width: '80px',
  },
  {
    label: '发放机构',
    propName: 'orgCode',
    propCode: 'orgName',
    width: '200px',
  },
  {
    label: '受理机构',
    propName: 'acqOrgCode',
    propCode: 'acqOrgName',
    width: '200px',
  },
  {
    label: '券使用条件',
    propName: 'useCondition',
    width: '200px',
  },
  {
    label: '会员编号',
    propName: 'vipNo',
    width: '130px',
  },
  {
    label: '活动编号',
    propName: 'actId',
    width: '130px',
  },
  {
    label: '权益编号',
    propName: 'actSubId',
    width: '130px',
  },
  {
    label: '购买金额',
    propName: 'payAmt',
    width: '130px',
  },
  {
    label: '购买商户订单号',
    propName: 'merOrderNo',
    width: '130px',
  },
  {
    label: '核销商户订单号',
    propName: 'ckOrderNo',
    width: '180px',
  },
  {
    label: '状态',
    propName: 'status',
    options: couponStatus,
    width: '120px',
  },
  {
    label: '更新时间',
    propName: 'updTime',
    width: '180px',
  },
  {
    label: '修改人',
    propName: 'updName',
    width: '100px',
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: '发行机构',
    orgSelect: {},
    propName: 'orgCode',
    placeholder: '请选择发行机构',
    replaceFields: {
      children: 'children',
      label: 'orgName',
      key: 'id',
      value: 'orgCode',
    },
  },
  {
    label: '受理机构',
    orgSelect: {},
    propName: 'acqOrgCode',
    placeholder: '请选择受理机构',
    replaceFields: {
      children: 'children',
      label: 'orgName',
      key: 'id',
      value: 'orgCode',
    },
  },
  {
    inputProps: {},
    label: '券名称',
    propName: 'couponName',
    placeholder: '请填写券名称',
  },
  {
    inputProps: {},
    label: '券号',
    propName: 'couponNo',
    placeholder: '请填写券号',
  },
  {
    selectProps: {},
    label: '券类型',
    propName: 'couponType',
    options: couponTypes,
    placeholder: '请选择券类型',
  },
  {
    numberProps: {},
    label: '优先级',
    propName: 'usePriority',
    placeholder: '请填写优先级',
  },
  {
    inputProps: {},
    label: '购买商户订单号',
    propName: 'merOrderNo',
    placeholder: '购买商户订单号',
  },
  {
    inputProps: {},
    label: '核销商户订单号',
    propName: 'ckOrderNo',
    placeholder: '核销商户订单号',
  },
]);

const tableData = ref([] as VipCouponFace[]);
let search = ref({} as { [key: string]: any });
/**
 * 获取数据相关
 * start
 */
async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await getVipCoupon<VipCouponFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}
// 导出
let sAction = '';
const sForm = ref();
function exportXls(e: any) {
  sAction = 'exp';
  sForm.value.submitForm(e);
}
function searchChange(searchParams: VipCouponFace) {
  if (sAction === 'exp') {
    sAction = '';
    exportVipCoupon(searchParams);
    return;
  }
  if (searchParams) {
    // 执行查询
    search.value = searchParams;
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
</script>

<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange" ref="searchForm">
      <cu-button @click="exportXls" name="vipCoupon:export"> 导出 </cu-button>
    </cu-action>

    <cu-table :columns="tableCols" actionWidth="120px" :dataList="tableData" :pagination="pageOptions" :loading="loading" :defaultExpandAll="true" @pagechange="getTableData">
      <!-- <template #action="{ scope }">
        <button-grp>
          <cu-button @click="edit(scope)" size="small" shape="round" name="mktActInfo:edit" iconName="edit" color="blue"> </cu-button>
          <cu-button @click="del(scope)" size="small" shape="round" name="transType:del" iconName="del" color="red"></cu-button>
        </button-grp> 
      </template>-->
    </cu-table>
  </div>
</template>

<style lang="scss" scoped>
.idCard-box {
  margin-left: 28px;
  margin-bottom: 12px;

  .idCard-input {
    width: 400px;
  }
}

.action-btn {
  margin-right: 10px;

  &:last-child {
    margin-right: 0px;
  }
}
</style>
