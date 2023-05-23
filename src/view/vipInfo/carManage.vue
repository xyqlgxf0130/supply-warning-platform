<script lang="ts" setup>
import { onMounted, ref, nextTick,reactive } from "vue";
import { refdata } from "@/hooks/refdata";
import { monthCarInfo, editCarManage,Download } from "@/api/mTicket/index";
import { MCarDataFace } from "@/interface/mTicket";
import { statuss, plateType, carTypeList,bankDefault,carPropertiesList,isPayList } from "@/api/cfg";
import { message, Modal } from '@/utils/ui';

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "申请人",
    propName: "applyName",
  },
  // {
  //   label: "会员编号",
  //   propName: "vipNo",
  //   width:'190px'
  // },
  // {
  //   label: "联系人姓名",
  //   propName: "linkMan",
  // },
  {
    label: "联系电话",
    propName: "mobilePhone",
  },
  {
    label: "联系地址",
    propName: "address",
    width:'200px'
  },
  {
    label: "车牌号码",
    propName: "plateNo",
  },
  {
    label: "车牌颜色",
    propName: "plateType",
    options: plateType,
    width:'100px'
  },
  {
    label: "车辆类型",
    propName: "carType",
    options: carTypeList,
    width:'100px'
  },
  {
    label: "车辆性质",
    propName: "carProperties",
    options: carPropertiesList,
  },
  // {
  //   label: "月票车辆",
  //   propName: "isMonthCar",
  //   options: bankDefault,
  // },
  {
    label: "状态",
    propName: "applyStatus",
    options: statuss,
    width:'100px'
  },
  // {
  //   label: "签订免密续费",
  //   propName: "isPay",
  //   options: isPayList,
  //   width:'120px'
  // },
  // {
  //   label: "油品",
  //   propName: "oilType",
  //   width:'200px',
  //   slot: 'oilType',
  // },
  {
    label: "ETC号",
    propName: "cardNumber",
  },
  // {
  //   label: "租凭合同",
  //   propName: "leaseContract",
  // },
  {
    label: "月票开始时间",
    propName: "applyStartDate",
  },
  {
    label: "月票结束时间",
    propName: "applyEndDate",
  },
]);
const searchFiled = refdata.itemsRef([
  {
    inputProps: {},
    label: "申请人",
    propName: "applyName",
    placeholder: "请填写申请人",
  },
  {
    inputProps: {},
    label: "联系电话",
    propName: "mobilePhone",
    placeholder: "请填写联系电话",
  },
  {
    inputProps: {},
    label: "车牌号",
    propName: "plateNo",
    placeholder: "请填写车牌号",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    options: statuss,
    placeholder: "请选择状态",
  },
  // {
  //   selectProps: {},
  //   label: "车牌颜色",
  //   propName: "plateType",
  //   options: plateType,
  //   placeholder: "请选择车牌颜色",
  // },
  // {
  //   selectProps: {},
  //   label: "车类型",
  //   propName: "carType",
  //   options: carTypeList,
  //   placeholder: "请选择车类型",
  // },
]);
const fieldData = refdata.itemsRef([
  {
    tagProps: {},
    label: "申请人",
    propName: "applyName",
  },
  {
    label: "联系地址",
    tagProps: {},
    propName: "address",
  },
  {
    tagProps: {},
    label: "联系人",
    propName: "linkMan",
  },
  {
    tagProps: {},
    label: "联系电话",
    propName: "mobilePhone",
  },
  {
    tagProps: {},
    label: "车牌号码",
    propName: "plateNo",
  },
  {
      tagProps:{},
      label: '车牌颜色',
      propName:'plateType',
      options: plateType,
  },
  {
    tagProps: {},
    label: "车辆类型",
    propName: "carType",
    options: carTypeList,
  },
  {
    label: "ETC号",
    propName: "cardNumber",
  },
  {
    label: "月票开始时间",
    propName: "applyStartDate",
  },
  {
    label: "月票结束时间",
    propName: "applyEndDate",
  },
  {
    imageProps: {},
    label: "户口本",
    propName: "householdRegistrationBook",
    span:2
  },
  {
    imageProps: {},
    label: "行车证",
    propName: "vehicleLicenceDisc",
    span:2
  },
  {
    imageProps: {},
    label: "身份证",
    propName: "idCard",
    span:2
  },
  {
    imageProps: {},
    label: "营业执照",
    propName: "businessLicense",
    span:2
  },
  {
    imageProps: {},
    label: "租赁合同",
    propName: "leaseContract",
    span:2
  },
  {
    imageProps: {},
    label: "其他",
    propName: "otherImg",
    span:2
  },
]);

const tableData = ref([] as MCarDataFace[]);
let seach = ref({} as { [key: string]: any });

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await monthCarInfo<MCarDataFace>(seach.value, params);
  data.rows.forEach(item => {
    if(item.vehicleLicenceDisc){
      item.vehicleLicenceDisc = JSON.parse(item.vehicleLicenceDisc)
    }
    if(item.otherImg){
      item.otherImg = JSON.parse(item.otherImg)
    }
    if(item.oilType){
      item.oilType = JSON.parse(item.oilType)
    }
  })
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: MCarDataFace) {
  if (searchParams) {
    // 执行查询
    seach.value = searchParams;
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    seach.value = {};
  }
  pageOptions.current = 1;
  getTableData();
}

const srcRow = ref()
function handleInfo(row:MCarDataFace){
  srcRow.value = row
  dlgVisible.value = true;
}

function handleRefundOk(e: any) {
  //启动from表单里的提交editFormChange回调处理方法
  dlgVisible.value = false;
}

function handleRefundCancel(e: any) {
  //启动from表单里的提交editFormChange回调处理方法
  dlgVisible.value = false;
}
// 状态切换
function statusChg(row: MCarDataFace) {
  editCarManage(row.applyId).then(() => {
    getTableData();
    message.success('状态切换成功');
  });
}

let printObj = reactive({
  id: "printCar", //绑定打印区域id
});

// 车辆信息
function carInfo() {
  Download('/xls/queryCar', seach.value, '车辆信息').then(() => {
    message.success('导出成功');
  });
}

// 财务报表
function cwExcel() {
  Download('/xls/queryCw', seach.value, '财务报表').then(() => {
    message.success('导出成功');
  });
}

</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
    >
    <cu-button size="small" type="primary" name="carManage:car" @click="carInfo">车辆信息</cu-button>
    <cu-button size="small" type="primary" name="carManage:cw" @click="cwExcel">财务报表</cu-button>
    </cu-action>
    <cu-table
      :columns="tableCols"
      actionWidth="160px"
      :dataList="tableData"
      :pagination="pageOptions"
      :loading="loading"
      :defaultExpandAll="true"
      @pagechange="getTableData"
    >
    <template #oilType="{ scope }">
      <cu-tag v-for="item,index in scope.oilType" :key="index">{{ item }}</cu-tag>
    </template>
    <template #action="{ scope }">
      <cu-button  color="blue" shape="round" @click="handleInfo(scope)">
          预览
      </cu-button>
      <cu-button v-if="scope.applyStatus == '1'" @click="statusChg(scope)" size="small" shape="round" name="carManagee:switch" iconName="edit" color="blue" label="处理"> </cu-button>
    </template>
    </cu-table>

    <cu-dialog
      title="详情"
      :visible="dlgVisible"
      @ok="handleRefundOk"
      @cancel="handleRefundCancel"
      cancelText=""
      :isprint="true"
      :printObj="printObj"
    >
    <div id="printCar" class="print">
      <cu-descriptions :items="fieldData" :value="srcRow"></cu-descriptions>
    </div>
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
