<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue';
import { refdata } from '@/hooks/refdata';
import { orderTypes, payTypes, txnStatus } from '@/api/cfg';
import { orderPreList, addPre, editPre } from '@/api/order/orderPre'
import { OrderPreFace } from '@/interface/order';
import { message, Modal } from '@/utils/ui';
import datetool from '@/utils/dateTool';
import jsonTool from '@/utils/jsonTool';
const txnSearchDate = datetool.dayRange(-7);

const loading = ref(false);
const dlgVisible = ref(false);
const qrVisible = ref(false)
const qrUrl = ref("");
const pageOptions = refdata.pageOptions();
const searchFiled = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构",
  },
  {
    inputProps: {},
    label: '用户名',
    propName: 'userName',
    placeholder: '请选择用户名',
  },
]);
const tableCols = refdata.columnsRef([
  {
		label: "机构",
		propName: "orgCode",
		propCode: "orgName",
		width: "230px",
	},
  {
		label: "用户",
		propName: "userId",
		propCode: "userName",
		width: "230px",
	},
  {
    label: '金额',
    propName: 'amount',
  },
  {
    label: '手续费',
    propName: 'fee',
  },

  {
    label: '支付订单号',
    propName: 'merOrderNoPay',
    width: '150px',
    copy: true
  },
  {
    label: '支付方式',
    propName: 'payType',
    options: payTypes,
  },
  {
    label: '支付状态',
    propName: 'status',
    options: txnStatus,
  },
  {
    label: '退款单号',
    propName: 'merOrderNoRefund',
    width: '150px',
    copy: true
  },
  {
    label: '退款状态',
    propName: 'refundStatus',
    options: txnStatus,
    copy: true
  },
  {
    label: '退款金额',
    propName: 'refundAmt',
  },
  {
    label: '创建人',
    propName: 'crtName',
  },
  {
    label: '创建时间',
    propName: 'crtTime',
    width: '180px',
  },
]);
const fieldData = refdata.itemsRef([
  {
    numberProps: {
      min:0,
      step: 0.01,
      precision:2
    },
    label: '金额',
    propName: 'amount',
    placeholder: '请输入金额',
    rules: [
      {
        required: true,
        message: '请输入金额',
      },
    ],
    span: 12,
  },
]);


const tableData = ref([] as OrderPreFace[]);
let search = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);
const form = refdata.formOper();

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await orderPreList<OrderPreFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: OrderPreFace) {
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

function add(){
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  dlgVisible.value = true;
}

function edit(row: OrderPreFace) {
  let { id, amount } = row;

  form.value.operType = false;
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({ id, amount });
    }
  });
  // editFormItems.id.disabled = true;
}

function handleOk(e: HTMLElement) {
  //启动from表单里的提交editFormChange回调处理方法
  if (editForm.value) {
    editForm.value.submitForm(editFormChange);
  }
}
function handleCancel() {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  dlgVisible.value = false;
  qrVisible.value = false
  qrUrl.value = "";
}

function editFormChange(queryParams: OrderPreFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    // delete params.id;
    addPre(params).then((res) => {
      dlgVisible.value = false;
      message.success('新增成功');
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editPre(params).then((res) => {
      dlgVisible.value = false;
      message.success('修改成功');
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

function showQr(row: OrderPreFace) {
  console.log('row', row)
  qrUrl.value = row.qrCode;
  // https://fqqtest.woyeepay.com/spay/#/merOrderNo=id
  qrVisible.value = true;
}
</script>

<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange" ref="searchForm" :showCount="15">
      <cu-button name="orderPre:add" type="primary" @click="add">
        收款金额
      </cu-button>
    </cu-action>
    <cu-table :columns="tableCols" actionWidth="120px" :dataList="tableData" :pagination="pageOptions" :loading="loading" :defaultExpandAll="true" @pagechange="getTableData">
      <template #action="{ scope }">
        <button-grp>
          <cu-button @click="showQr(scope)" size="small" shape="round" name="orderPre:qrcode" iconName="qrcode" v-if="scope.status == 'T'"></cu-button>
          <cu-button @click="edit(scope)" size="small" shape="round" name="orderPre:edit" iconName="edit" color="blue" v-if="scope.status == 'T'"></cu-button>
        </button-grp>
      </template>
    </cu-table>
    <cu-dialog
      width="600px"
      :title="form.operType ? '收款金额' : '修改'"
      :visible="dlgVisible"
      @ok="handleOk"
      @cancel="handleCancel"
    >
      <cu-form :form-items="fieldData" ref="editForm" :span="24"> </cu-form>
    </cu-dialog>
        <cu-dialog
      title="二维码图片"
      :visible="qrVisible"
      @cancel="handleCancel"
      @ok="handleCancel"
      width="380px"
    >
      <qrImg :code="qrUrl"></qrImg>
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
