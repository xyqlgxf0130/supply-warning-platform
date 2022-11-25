<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getOrder, auditOrder,orderCols } from "@/api/order/order"
import { DataFace, OrderAuditFace } from "@/interface/orderFace"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message, Modal } from "@/utils/ui"
import { txnStatus, orderTypes, payTypes, replacePays, sceneTypes } from "@/api/cfg"
import { dateTool } from '@/utils/dateTool'
import { refdata } from '@/hooks/refdata'

const loading = ref(false)
const dlgVisible=ref(false)
const pageOptions = refdata.pageOptions()

const tableCols1 = refdata.columnsRef([
    {
      label: '机构',
      propName: 'orgCode',
      key: 'orgCode',
      width: '160px'
    },
    // {
    //     label: '加油订单号',
    //     propName: 'vsOrderNo',
    //     width:'170px'
    // },
    // {
    //     label: '车牌号',
    //     propName: 'plateNo',
    //     width:'170px'
    // },    
    {
      label: '交易时间',
      propName: 'txnTime',
      width: '110px'
    },
    {
      label: '订单类型',
      propName: 'orderType',
      key: 'orderType',
      width: '60px'
    },
    {
      label: '商户订单号',
      propName: 'merOrderNo',
      width: '100px'
    },
    {
      label: '交易金额',
      propName: 'txnAmt',
      width: '80px',
      type: 'amt',
    },
    // {
    //     label: '优惠金额',
    //     propName: 'actAmt',
    //     width:'100px',
    //     align:'right'
    // },
    // {
    //     label: '承诺优惠金额',
    //     propName: 'promiseAmt',
    //     width:'120px',
    //     align:'right'
    // },   
    {
      label: '实付金额',
      propName: 'payAmt',
      width: '60px',
      type: 'amt',
    },
    // {
    //     label: '退款金额',
    //     propName: 'refundAmt',
    //     width:'100px',
    //     align:'right'
    // },        
    // {
    //     label: '缴费类型名称',
    //     propName: 'typeName',
    //     width:'110px'
    // },
    // {
    //     label: '业务模块',
    //     propName: 'merType',
    // 	width:'100px'
    // }, 
    // {
    //     label: '渠道',
    //     propName: 'payChannelNo',
    //     width:'70px'
    // },
    {
      label: '支付类型',
      propName: 'payType',
      key: 'payType',
      width: '60px'
    },
    // {
    //     label: '场景类型',
    //     propName: 'sceneType',
    //     key: 'sceneType',
    //     width: '60px'
    // },
    {
      label: '状态',
      propName: 'status',
      //key: 'status',
      options: txnStatus,
      width: '50px'
    },
    // {
    //     label: '失败信息',
    //     propName: 'errMsg',
    //     width:'100px'
    // },
    {
      label: '商户编号',
      propName: 'merNo',
      width: '100px'
    },
    {
      label: '支付商户名称',
      propName: 'merName',
      width: '110px'
    },
    // {
    //     label: '门店编号',
    //     propName: 'shopNo',
    //     width:'100px'
    // },
    // {
    //     label: '商户名称',
    //     propName: 'shopName',
    //     width:'100px'
    // },
    {
      label: '应缴人',
      propName: 'replaceName',
      width: '100px',
      propCode: 'replacePhone',
    },
    // {
    //     label: '应缴姓名',
    //     propName: 'replaceName',
    //     width: '100px'
    // },
    {
      label: '支付手机号',
      propName: 'phone',
      width: '100px'
    },
    {
      label: '代缴类型',
      propName: 'replacePay',
      key: 'replacePay',
      width: '100px',
    },
    // {
    //     label: '详细',
    //     propName: 'info',
    //     width:'90px',
    //     ellipsis:true
    // }, 
    {
      label: '银行商户订单号 ',
      propName: 'txnOrderNo',
      width: '100px'
    },
    // {
    //     label: '第三方订单编号',
    //     propName: 'platOrderNo',
    //     width:'200px',
    // 	// ellipsis:true
    // },
    // {
    //     label: '收单机构编号',
    //     propName: 'issuOrgCode',
    //     width:'100px'
    // }, 
    // {
    //     label: '受理机构编号',
    //     propName: 'acqOrgCode',
    //     width:'100px'
    // }, 
    {
      label: '会员号',
      propName: 'vipNo',
      width: '150px'
    },
    // {
    //     label: '营销id',
    //     propName: 'actId',
    // 	width:'100px'
    // },
    // {
    //     label: '二维码id',
    //     propName: 'qrcode',
    // 	width:'100px'
    // },
    {
      label: 'pos编号',
      propName: 'posNo',
      width: '100px'
    },
    // {
    //     label: '消费用户编号',
    //     propName: 'payAccount',
    // 	width:'220px'
    // },
    // {
    //     label: '原交易商户订单编号',
    //     propName: 'srcOrderNo',
    // 	width:'160px'
    // },
    // {
    //     label: '优惠订单号',
    //     propName: 'mktOrderNo',
    // 	width:'160px'
    // },
    // {
    //     label: '优惠计算状态',
    //     propName: 'mktStatus',
    // 	width:'160px'
    // },
    // {
    //     label: '支付退款状态',
    //     propName: 'refundStatus',
    // 	width:'160px'
    // },
    // {
    //     label: 'payParams',
    //     propName: 'payParams',
    // 	width:'160px',
    //     ellipsis:true
    // },
    // {
    //     label: '异步支付回调地址',
    //     propName: 'noticeUrl',
    //     width:'100px',
    //     ellipsis:true
    // }, 
    {
      label: '备注',
      propName: 'memo',
      width: '100px'
    },
    {
      label: '操作员',
      propName: 'posTeller',
      width: '100px'
    },
    // {
    //     label: '交易上送时间',
    //     propName: 'reqTime',
    // 	width:'160px'
    // },
    // {
    //     label: '创建时间',
    //     propName: 'crtTime',
    // 	width:'160px'
    // },
    // {
    //     label: '更新时间',
    //     propName: 'updTime',
    // 	width:'160px'
    // },

])
const tableCols = refdata.columnsRef(orderCols)
//申请退款

const fieldData = refdata.itemsRef([
  {
    inputProps: {},
    label: '退款金额',
    propName: 'payAmt',
    placeholder: '',
    rules: [
      {
        required: true,
        message: ''
      }
    ],
  },
  {
    inputProps: {},
    label: '退款描述',
    propName: 'memo',
    placeholder: '请输入备注',
  },
])
const txnSearchDate = dateTool.dayRange(-30)
const searchFiled = refdata.itemsRef([
  {
    label: '机构名称',
   orgSelect: {},
    propName: 'orgCode',
    placeholder: '请选择机构名称',
    replaceFields: {
      children: "children",
      label: "orgName",
      key: "id",
      value: "orgCode",
    },
  },
  {
    datePicker:{
            isRange:true,
            showTime:true,
        },
    label: '请求时间',
    propName: 'txntimeRange',
    propNames: {
      start: 'startTime',
      end: 'endTime',
    },
    defaultValue: txnSearchDate,	
    placeholder: ['开始时间', '结束时间'],
    rules: [
      {
        required: true,
        message: '请选择交易起始时间'
      }
    ],
  },
  // {
  //     inputProps: {},
  //     label: '加油订单号',
  //     propName: 'vsOrderNo',
  //     placeholder: '请填写加油订单号',
  // },
  {
    inputProps: {},
    label: '商户订单编号',
    propName: 'merOrderNo',
    placeholder: '请填写商户订单编号',
  },
  {
    label: '银行商户订单号',
    inputProps: {},
    propName: 'txnOrderNo',
    placeholder: '请填写银行商户订单号',
  },
  // {
  //     label: '第三方订单编号',
  //     inputProps: {},
  //     propName: 'platOrderNo',
  //     placeholder: '请填写第三方订单编号',
  // },
  // {
  //     label: '门店编号',
  //     inputProps: {},
  //     propName: 'shopNo',
  //     placeholder: '请填写门店编号',
  // },
  // {
  //     inputProps: {},
  //     label: '渠道编号',
  //     propName: 'payChannelNo',
  //     placeholder: '请填写渠道编号',
  // },
  // {
  //     label: '支付商户号',
  //     inputProps: {},
  //     propName: 'merNo',
  //     placeholder: '请填写营销id',
  // },
  // {
  //     label: '营销id',
  //     inputProps: {},
  //     propName: 'actId',
  //     placeholder: '请填写营销id',
  // },
  {
    label: '会员号',
    inputProps: {},
    propName: 'vipNo',
    placeholder: '请填写会员号',
  },
  {
    label: '支付手机号',
    inputProps: {},
    propName: 'phone',
    placeholder: '请填写支付手机号',
  },
  {
    label: '渠道',
    selectProps:{},
    propName: 'payType',
    options: payTypes,
    placeholder: '支付渠道',
  },
  {
    selectProps:{},
    label: '支付状态',
    propName: 'status',
    options: txnStatus,
    defaultValue: 'V',
    placeholder: '支付状态',
  },
  // {
  //     type:'datetime',
  //     label: '开始时间',
  //     propName: 'startTime',
  //     placeholder: '请选择开始时间',
  // },
  // {
  //     type:'datetime',
  //     label: '结束时间',
  //     propName: 'endTime',
  //     placeholder: '请选择结束时间',
  // },
  // {
  //     label: '二维码编号',
  //     inputProps: {},
  //     propName: 'qrcode',
  //     placeholder: '请填写二维码编号',
  // },
  // {
  //     label: 'pos编号',
  //     inputProps: {},
  //     propName: 'posNo',
  //     placeholder: '请填写pos编号',
  // },
  // {
  //     selectProps:{},
  //     label: '订单类型',
  //     propName: 'orderType',
  //     options: orderTypes,
  //     placeholder: '请选择订单类型',
  // },
  // {
  //     label: '业务模块',
  //     inputProps: {},
  //     propName: 'merType',
  //     placeholder: '请填写业务模块',
  // },
  {
    label: '缴费类型',
    inputProps: {},
    propName: 'feeType',
    placeholder: '请填写缴费类型',
  }
])

const descCols = refdata.columnsRef([
   // {label:"订单类型", propName:'orderType', options:orderTypes },
    {label:"机构", propName:'orgName'},
    {label:"商户订单号", propName:'merOrderNo'},
    {label:"付款渠道", propName:'payType', options:payTypes },
    {label:"交易时间", propName:'txnTime'},
    {label:"交易金额", propName:'txnAmt',},
    {label:"实付金额", propName:'payAmt'},
    {label:"应缴人", propName:'replaceName', propCode: 'phone'},
    {label:"状态", propName:'status',  options:txnStatus },    
    {label:"入账商户", propName:'merName',propCode: 'merNo', span:2},
])

const refundInfo = ref({} as DataFace)
const tableData = ref([] as DataFace[])
let seach = ref({
  //orderType: '03',
  //status:'V'
} as { [key: string]: any })
const editForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true
  let { pageSize, current } = pageOptions
  let params = { pageSize, page: current }
  let data = await getOrder<DataFace>(seach.value, params)
  tableData.value = data.rows
  pageOptions.total = data.total
  loading.value = false
}

function handleSearch(pagination: PaginationFace) {
  let { pageSize, current } = pagination
  pageOptions.pageSize = pageSize
  pageOptions.current = current
  getTableData()
}
function searchChange(searchParams: object) {
  if (searchParams) {
    // 执行查询
    seach.value = searchParams
    seach.value.orderType = '03'
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    seach.value = {
      orderType: '03'
    }
  }
  pageOptions.current = 1
  getTableData()
}

function handleCancel() {
  if (editForm.value) {
    editForm.value.resetForm()
  }
  dlgVisible.value = false
}

//审核
async function handleAudit(row: DataFace) {
  refundInfo.value = row
  dlgVisible.value = true
}

async function handleAuditOk() {
  let { merOrderNo, status, txnTime } = refundInfo.value
  let info: OrderAuditFace = {
    merOrderNo,
    status,
    txnTime
  }
  let data = await auditOrder(info)
  message.success('审核成功');
  dlgVisible.value = false
}
function handleAuditNot(e: HTMLElement) {
  console.log("您已经拒绝申请");
}

const sFormRef = ref()
onMounted(() => {
  //getTableData()
})

const exmButtons = [
  { name: 'close', label: "取消", onClick: handleCancel },
  { name: 'ok', label: "通过", onClick: handleAuditOk, danger: true },
  { name: 'refuse', label: "拒绝", onClick: handleAuditNot, type: 'primary' },
]

</script>

<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange"></cu-action>
    
    <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading"
          @pagechange="getTableData" actionWidth='80px'>
      <template #orgCode="{ scope }">
        <span>{{ `${scope.orgCode} / ${scope.orgName}` }}</span>
      </template>
      <template #sceneType="{ scope }">
        <cu-tag :options="sceneTypes" :value="scope.sceneType"></cu-tag>
      </template>
      <template #status="{ scope }">
        <cu-tag :options="txnStatus" :value="scope.status"></cu-tag>
      </template>
      <template #orderType="{ scope }">
        <cu-tag :options="orderTypes" :value="scope.orderType"></cu-tag>
      </template>
      <template #payType="{ scope }">
        <cu-tag :options="payTypes" :value="scope.payType"></cu-tag>
      </template>
      <template #replacePay="{ scope }">
        <cu-tag :options="replacePays" :value="scope.replacePay"></cu-tag>
      </template>
      <template #replacePhone="{ scope }">
        <span>{{ `${scope.replacePhone} / ${scope.replaceName}` }}</span>
      </template>
      <template #action="{ scope }">
        <cu-button name="refund:check" color="blue" shape="round" @click="handleAudit(scope)"
          v-if="scope.status === 'V'">
          审核
        </cu-button>
      </template>
    </cu-table>
    <cu-dialog title="退款审核" :visible="dlgVisible" :footer="exmButtons" @ok="handleAuditOk" @cancel="handleCancel">
       <cu-descriptions  width="380px" :value="refundInfo" :items="descCols" />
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

.orderInfo {
  margin-bottom: 30px;
}
</style>