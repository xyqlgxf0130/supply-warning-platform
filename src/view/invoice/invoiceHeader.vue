<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue';
import { getInvoiceHeader} from "@/api/invoice/invoice"
import { mchPayList } from '@/api/merchant/mchPay'; //接口
import { invoiceHeader } from "@/interface/invoice"
import { MchPayDataFace } from '@/interface/merchant';
import { addressDefault, enterpriseType  } from '@/api/cfg';
import { refdata } from '@/hooks/refdata';
import jsonTool from '@/utils/jsonTool';
import { useRouter, useRoute } from 'vue-router';
import { message, Modal } from '@/utils/ui';
const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: '会员号',
    propName: 'vipNo',
    width: '180px',
  },
  {
    label: '客户手机号',
    propName: 'phone',
    width: '130px',
  },
  {
    label: '客户邮箱',
    propName: 'email',
    width: '180px',
  },
  {
    label: '发票抬头',
    propName: 'buyerName',
    width: '300px',
  },
  {
    label: '税号',
    propName: 'buyerTaxNum',
    width: '180px',
  },
  {
    label: '电话',
    propName: 'buyerTel',
    width: '150px',
  },
  {
    label: '地址',
    propName: 'buyerAddress',
    width: '300px',
    overflow: true
  },
  {
    label: '开户行账号',
    propName: 'buyerAccount',
    width: '300px',
  },
  {
    label: '开户行名称',
    propName: 'bankName',
    width: '230px',
  },
  {
    label: '企业类型',
    propName: 'type',
    options: enterpriseType
    // width: '150px',
  },
  {
    label: '是否默认',
    propName: 'defaultFlag',
    options: addressDefault
    // width: '150px',
  },
  {
    label: '创建时间',
    propName: 'crtTime',
    width: '180px',
  },
  {
    label: '更新时间',
    propName: 'updTime',
    width: '180px',
  },
]);

const searchFiled = refdata.itemsRef([

    {
      inputProps: {},
      label: '会员号',
      propName: 'vipNo',
      placeholder: '请填写会员号',
    },
    {
      inputProps: {},
      label: '手机号',
      propName: 'phone',
      placeholder: '请填写手机号',
    },

    {
      selectProps: {},
      label: '企业类型',
      propName: 'type',
      placeholder: '请选择企业类型',
      options: enterpriseType
    },
]);

const tableData = ref([] as invoiceHeader[]);
let search = ref({} as { [key: string]: any });
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, 'propName');
// const fieldFormItems = jsonTool.arrayToJson(fieldData.value, 'propName');
// const form = refdata.formOper();
// const editForm = ref<null | HTMLFormElement>(null);


/**
 * 获取支付商户数据相关
 * start
 */
// async function getMchPayList(value:string, mchPay?:string) {
//   console.log('value', value)
//   // 获取商户列表
//   const options = await mchPayList<MchPayDataFace>({ orgCode: value }, { page: 1, pageSize: 99 });
//   let merNoItem = fieldFormItems.merNo;
//   merNoItem.options = options.rows.map(item => {
//     return {
//       label: item.merName,
//       value: item.merNo,
//     };
//   });
//   if(mchPay){
//     merNoItem.defaultValue = mchPay
//   }
// }

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await getInvoiceHeader<invoiceHeader>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: invoiceHeader) {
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




onMounted(() => {

});

</script>

<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange" ref="searchForm">
      <!-- <cu-button name="invoiceCompany:add" type="primary" @click="add"> 新 增 </cu-button> -->
    </cu-action>
    <cu-table :columns="tableCols" actionWidth="120px" :dataList="tableData" :pagination="pageOptions" :loading="loading" :defaultExpandAll="true" @pagechange="getTableData">
      <!-- <template #action="{ scope }">
        <button-grp>
          <cu-button @click="edit(scope)" size="small" shape="round" name="invoiceCompany:edit" iconName="edit" color="blue"> </cu-button>
          <cu-button @click="del(scope)" size="small" shape="round" name="invoiceCompany:del" iconName="del" color="red"> </cu-button>
        </button-grp>
      </template> -->
    </cu-table>
    <!-- <cu-dialog :title="form.operType ? '新增' : '修改'" :visible="dlgVisible" @ok="handleOk" @cancel="handleCancel" width="800px">
      <cu-form :form-items="fieldData" ref="editForm" :span="24" labelWidth="130px" btnHidden> </cu-form>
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
