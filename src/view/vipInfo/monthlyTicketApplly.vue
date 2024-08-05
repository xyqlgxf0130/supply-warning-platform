<script lang="ts" setup>
import { onMounted, ref, nextTick, reactive } from "vue";
import { refdata } from "@/hooks/refdata";
import {
  monthCarInfo,
  editCarManage,
  Download,
  queryAmt,
  addApplyInfo,
} from "@/api/mTicket/index";
import { MCarDataFace } from "@/interface/mTicket";
import { VipMonthCarList } from "@/api/vip/vipCar";
import {
  statuss,
  plateType,
  carTypeList,
  carPropertiesList,
  isPayList,
  carPayType,
} from "@/api/cfg";
import { message, Modal } from "@/utils/ui";
import jsonTool from "@/utils/jsonTool";
import { debounce } from "lodash";

const loading = ref(false);
const dlgVisible = ref(false);
const isShow = ref(false);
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
    width: "200px",
  },
  {
    label: "车牌号码",
    propName: "plateNo",
  },
  {
    label: "车牌颜色",
    propName: "plateType",
    options: plateType,
    width: "100px",
  },
  {
    label: "车辆类型",
    propName: "carType",
    options: carTypeList,
    width: "100px",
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
    width: "100px",
  },
  {
    label: "支付方式",
    propName: "payType",
    options: carPayType,
    width: "100px",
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
    tagProps: {},
    label: "车牌颜色",
    propName: "plateType",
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
    span: 2,
  },
  {
    imageProps: {},
    label: "行车证",
    propName: "vehicleLicenceDisc",
    span: 2,
  },
  {
    imageProps: {},
    label: "身份证",
    propName: "idCard",
    span: 2,
  },
  {
    imageProps: {},
    label: "营业执照",
    propName: "businessLicense",
    span: 2,
  },
  {
    imageProps: {},
    label: "租赁合同",
    propName: "leaseContract",
    span: 2,
  },
  {
    imageProps: {},
    label: "其他",
    propName: "otherImg",
    span: 2,
  },
]);
const addData = refdata.itemsRef([
  {
    selectProps: {},
    label: "车牌号",
    propName: "plateNo",
    placeholder: "请选择车牌号",
    rules: [
      {
        required: true,
        message: "请选择车牌号",
      },
    ],
    span: 12,
    showSpecs: true,
    remoteMethod: searchCar,
    onChange: getCarInfo,
  },
  {
    selectProps: {},
    label: "车牌颜色",
    propName: "plateType",
    options: plateType,
    span: 12,
  },
  {
    label: "苏通卡号",
    propName: "cardNumber",
    span: 12,
  },
  {
    selectProps: {},
    label: "支付方式",
    propName: "payType",
    options: carPayType,
    placeholder: "请选择支付方式",
    rules: [
      {
        required: true,
        message: "请选择支付方式",
      },
    ],
    span: 12,
  },
  {
    monthPicker: {
      isRange: true,
    },
    label: "月份",
    propName: "chooseDate",
    placeholder: "月份",
    span: 12,
    onChange: getPrice,
  },
  {
    label: "月票费用",
    propName: "txnAmt",
    span: 12,
    visible: () => {
      return amtInfo.value != null;
    },
  },
]);

const tableData = ref([] as MCarDataFace[]);
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);
const formFieds = jsonTool.arrayToJson(addData.value, "propName");

async function searchCar(query: any) {
  if (!query) {
    return;
  }
  const mchPayOptions = await VipMonthCarList<MCarDataFace>(
    { plateNo: query },
    { page: 1, pageSize: 99 }
  );
  formFieds.plateNo.options = mchPayOptions.rows.map((item) => {
    plateType.map((site) => {
      if (item.plateType == site.value) {
        item.plateTypeAmt = site.label;
      }
    });
    return {
      label: item.plateNo,
      value: item.plateNo,
      flag: item.plateTypeAmt,
    };
  });
}

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await monthCarInfo<MCarDataFace>(seach.value, params);
  data.rows.forEach((item) => {
    if (item.vehicleLicenceDisc) {
      item.vehicleLicenceDisc = JSON.parse(item.vehicleLicenceDisc);
    }
    if (item.otherImg) {
      item.otherImg = JSON.parse(item.otherImg);
    }
    if (item.oilType) {
      item.oilType = JSON.parse(item.oilType);
    }
  });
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

const srcRow = ref();
function handleInfo(row: MCarDataFace) {
  srcRow.value = row;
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
    message.success("状态切换成功");
  });
}

let printObj = reactive({
  id: "printCar", //绑定打印区域id
});

// 车辆信息
function carInfo() {
  Download("/xls/queryCar", seach.value, "车辆信息").then(() => {
    message.success("导出成功");
  });
}

// 财务报表
function cwExcel() {
  Download("/xls/queryCw", seach.value, "财务报表").then(() => {
    message.success("导出成功");
  });
}

const info: any = ref(null);
function add() {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  formFieds.plateType.disabled = true;
  formFieds.cardNumber.disabled = true;
  isShow.value = true;
}

async function getCarInfo(e: any) {
  const car = await VipMonthCarList<MCarDataFace>(
    { plateNo: e },
    { page: 1, pageSize: 99 }
  );
  info.value = car.rows[0];
  let { plateType, cardNumber } = info.value;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        plateType,
        cardNumber,
      });
    }
  });
}

function handleOk() {
  //启动from表单里的提交editFormChange回调处理方法
  if (editForm.value) {
    editForm.value.submitForm(editFormChange);
  }
}
function handleCancel() {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  amtInfo.value = null;
  info.value = {};
  isShow.value = false;
}

function editFormChange(queryParams: MCarDataFace) {
  if (!queryParams) {
    return;
  }
  console.log(queryParams);
  let tempEnd =
    queryParams.chooseDate[1] +
    "-" +
    getDaysInMonth(
      queryParams.chooseDate[1].split("-")[0],
      queryParams.chooseDate[1].split("-")[1]
    );
  let params = {
    applyStartDate: queryParams.chooseDate[0] + "-01",
    applyEndDate: tempEnd,
    id: info.value.id,
    orgCode: "01001",
    txnAmt: amtInfo.value.txnAmt,
    payType: queryParams.payType,
  };
  addApplyInfo(params).then((res: any) => {
    amtInfo.value = null;
    info.value = null;
    isShow.value = false;
    message.success("新增成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

const amtInfo: any = ref(null);
function getPrice(e: any) {
  let tempEnd =
    e[1] + "-" + getDaysInMonth(e[1].split("-")[0], e[1].split("-")[1]);
  let params = {
    applyStartDate: e[0] + "-01",
    applyEndDate: tempEnd,
    carType: info.value.carType,
  };
  queryAmt(params).then((res: any) => {
    amtInfo.value = res;
    let { txnAmt } = res;
    formFieds.txnAmt.disabled = true;
    nextTick(() => {
      if (editForm.value) {
        editForm.value.setFormVal({
          txnAmt,
        });
      }
    });
  });
}

function getDaysInMonth(year: any, month: any) {
  // 创建一个指定年份和月份的Date对象，将日期设置为1号
  const date = new Date(year, month - 1, 1);

  // 将日期设置为下个月的1号
  date.setMonth(date.getMonth() + 1);

  // 将日期设置为上个月的最后一天
  date.setDate(date.getDate() - 1);

  // 返回日期的天数
  return date.getDate();
}

onMounted(() => {
  // getCarData();
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      name="VipMonthCar:query"
    >
      <cu-button name="tApply:add" shape="round" type="primary" @click="add">
        新 增
      </cu-button>
      <cu-button size="small" type="primary" name="tApply:car" @click="carInfo"
        >车辆信息</cu-button
      >
      <cu-button size="small" type="primary" name="tApply:cw" @click="cwExcel"
        >财务报表</cu-button
      >
    </cu-action>
    <cu-table
      :columns="tableCols"
      actionWidth="200px"
      :dataList="tableData"
      :pagination="pageOptions"
      :loading="loading"
      :defaultExpandAll="true"
      @pagechange="getTableData"
    >
      <template #oilType="{ scope }">
        <cu-tag v-for="(item, index) in scope.oilType" :key="index">{{
          item
        }}</cu-tag>
      </template>
      <template #action="{ scope }">
        <button-grp>
          <cu-button color="blue" shape="round" @click="handleInfo(scope)">
            预览
          </cu-button>
          <!-- <cu-button
            v-if="scope.applyStatus == '1'"
            @click="statusChg(scope)"
            size="small"
            shape="round"
            name="tApply:switch"
            iconName="edit"
            color="blue"
            label="处理"
          >
          </cu-button> -->
        </button-grp>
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

    <cu-dialog
      width="800px"
      title="新增"
      :visible="isShow"
      @ok="handleOk"
      @cancel="handleCancel"
      okName="VipMonthCar:addApplyInfo"
    >
      <cu-form
        :form-items="addData"
        ref="editForm"
        :span="24"
        labelWidth="150px"
      >
      </cu-form>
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
