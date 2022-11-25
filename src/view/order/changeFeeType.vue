<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { getQueryApprovalList, payTypeChange } from "@/api/vip/queryApproval";
import {
  queryApprovalDataFace,
  approvalChangePayMerTypeQueryParamsFace,
} from "@/interface/vipFace";
import { message, Modal } from "@/utils/ui";
import { PaginationFace, FormItemFace } from "@/components/types/uiFace";
// import { loading, tableCols, seachFiled, pageOptions, addVisible, fieldData } from '@/hooks/useTableRefdata';
import { orgTableFace } from "@/interface/orgFace";
import useOptions from "@/hooks/useOptions";
import { orderTypes, txnStatus, replacePays } from "@/api/cfg";
import dateTool from "@/utils/dateTool";
import { refdata } from "@/hooks/refdata";
const loading = ref(false);
const addVisible = ref(false);
const pageOptions = refdata.pageOptions();
//后台获取缴费类型
let feeTypes = [
  { value: "01", label: "党费" },
  { value: "02", label: "房租" },
  { value: "03", label: "宽带费" },
  { value: "04", label: "水费" },
  { value: "05", label: "电费" },
  { value: "06", label: "燃气费" },
];
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgName",
    propCode: "orgCode",
    width: "160px",
  },
  {
    label: "加油订单号",
    propName: "vsOrderNo",
    width: "180px",
  },
  {
    label: "交易请求时间",
    propName: "reqTime",
    width: "180px",
  },
  {
    label: "会员号",
    propName: "vipNo",
    width: "190px",
  },
  {
    label: "应缴手机号",
    propName: "phone",
    width: "120px",
  },
  {
    label: "交易金额",
    propName: "txnAmt",
    width: "120px",
  },
  {
    label: "实付金额",
    propName: "payAmt",
    width: "120px",
  },
  {
    label: "应缴类型",
    propName: "feeType",
    options: feeTypes,
    width: "120px",
  },
  {
    label: "原缴类型",
    propCode: "feeTypeOld",
    propName: "feeTypeOldName",
    // width: '120px',
  },
  {
    label: "支付",
    propName: "replacePay",
    options: replacePays,
    width: "120px",
  },
]);

const fieldData = refdata.itemsRef([
  {
    label: "机构名称",
    orgSelect: {},
    propName: "orgName",
    placeholder: "请选择机构名称",
    rules: [
      {
        required: true,
        message: "机构名称",
      },
    ],
  },
  {
    label: "入账商户",
    inputProps: {},
    propName: "merName",
    placeholder: "",
    rules: [
      {
        required: true,
        message: "商户名称",
      },
    ],
  },
  {
    label: "应缴类型",
    orgSelect: {},
    propName: "feeTypeCode",
    placeholder: "应缴费类型",
    options: feeTypes, //增加接口，后台返回
    rules: [
      {
        required: true,
        message: "请选择正确的类型",
      },
    ],
  },
  {
    label: "已缴类型",
    orgSelect: {},
    propName: "feeTypeCodeOld",
    options: feeTypes,
    placeholder: "",
    rules: [
      {
        required: true,
        message: "",
      },
    ],
  },
  {
    label: "支付时间",
    datePicker: {},
    propName: "txnTime",
    placeholder: "",
    rules: [
      {
        required: true,
        message: "",
      },
    ],
  },
  {
    label: "缴费金额",
    numberProps: {},
    propName: "txnAmt",
    placeholder: "",
    precision: 2,
    rules: [
      {
        required: true,
        message: "",
      },
    ],
  },
  {
    label: "应缴人",
    inputProps: {},
    propName: "replaceName",
    placeholder: "",
    rules: [
      {
        required: true,
        message: "欠款人",
      },
    ],
  },
  {
    label: "代缴人",
    inputProps: {},
    propName: "vipNo",
    placeholder: "实际支付人",
    rules: [
      {
        required: true,
        message: "",
      },
    ],
  },
]);

const txnSearchDate = dateTool.dayRange(-30);

const searchFiled = refdata.itemsRef([
  {
    label: "机构名称",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构名称",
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
    label: "请求时间",
    propName: "txntimeRange",
    propNames: {
      start: "startTime",
      end: "endTime",
    },
    defaultValue: txnSearchDate,
    placeholder: "请求时间",
    rules: [
      {
        required: true,
        message: "请选择交易起始时间",
      },
    ],
  },
  {
    inputProps: {},
    label: "会员号",
    propName: "vipNo",
    placeholder: "请选择会员号",
  },
  {
    inputProps: {},
    label: "支付手机号",
    propName: "phone",
    placeholder: "请填写支付手机号",
  },
  {
    label: "商户订单编号",
    inputProps: {},
    propName: "merOrderNo",
    placeholder: "请填写商户订单编号",
  },
]);


const tableData = ref([] as queryApprovalDataFace[]);
const form = ref({} as queryApprovalDataFace);
let seach = ref({} as { [key: string]: any });
const formlist = ref<null | HTMLFormElement>(null);

/**
 * 获取数据相关
 * start
 */
async function getOptions() {
  // const options = await useOptions<orgTableFace[]>("orgCode")
  // let orgItem = fieldData.value.find(item => {
  //     return item.name == "orgCode"
  // })
  // let seachOrgItem = seachFiled.value.find(item => {
  //     return item.name == "orgCode"
  // })
  // if (orgItem) {
  //     orgItem.options = options
  // }
  // if (seachOrgItem) {
  //     seachOrgItem.options = options
  // }
}

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await getQueryApprovalList<queryApprovalDataFace>(
    seach.value,
    params
  );
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

//审核
async function toExamine(
  queryParams: queryApprovalDataFace,
  checkStatus: number
) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  params.checkStatus = checkStatus;
  payTypeChange(params).then((res) => {
    addVisible.value = false;
    message.success("提交成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

//修改
async function edit(row: approvalChangePayMerTypeQueryParamsFace) {
  fieldData.value.forEach((item) => {
    if (item.name == "orgCode" || item.name == "communityCode") {
      item.disabled = true;
    }
  });
  let { id } = row;
  form.value.addType = false;
  addVisible.value = true;
  nextTick(() => {
    if (formlist.value) {
      formlist.value.setFormVal({ id });
    }
  });
}

const exmButtons = [
  { name: "close", label: "取消", click: handleCancel },
  { name: "ok", label: "通过", click: checkOk, danger: true },
  { name: "refuse", label: "拒绝", click: checkNot, type: "primary" },
];
let chgRow;
function handleChg(row: approvalChangePayMerTypeQueryParamsFace) {
  chgRow = row;
  form.value.addType = false;
  addVisible.value = true;
  nextTick(() => {
    if (formlist.value) {
      formlist.value.setFormVal(row);
    }
  });
}

function tableSearchChange(searchParams: object) {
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

function onFormListChange(queryParams: queryApprovalDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  params.checkStatus = form.value.addType ? 1 : 2;
  payTypeChange(params).then((res) => {
    addVisible.value = false;
    message.success("提交成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

function checkOk(e: HTMLElement) {
  //启动from表单里的提交onFormListChange回调处理方法
  form.value.addType = true;
  if (formlist.value) {
    formlist.value.submitForm(e);
  }
}
function checkNot(e: HTMLElement) {
  //启动from表单里的提交onFormListChange回调处理方法
  form.value.addType = false;
  if (formlist.value) {
    formlist.value.submitForm(e);
  }
}

function handleOk(e: HTMLElement) {
  //启动from表单里的提交onFormListChange回调处理方法
  if (formlist.value) {
    formlist.value.submitForm(e);
  }
}
function handleCancel() {
  if (formlist.value) {
    formlist.value.resetForm();
  }
  addVisible.value = false;
}

const searchform = ref();
onMounted(() => {
  //getTableData()
  getOptions();
  searchform.value.submitForm();
});
</script>


<template>
  <div>
    <cu-search
      bordered
      :form-items="searchFiled"
      @change="tableSearchChange"
      ref="searchform"
    />

    <cu-table
      :columns="tableCols"
      :dataSource="tableData"
      :pagination="pageOptions"
      :loading="loading"
      :defaultExpandAllRows="true"
      @pagechange="getTableData"
    >
      <!-- <template #toolbar class="inner-toolbar">
                <div class="toolbar-btns">
                    <a-button type="primary" @click="add">
                        新增楼栋
                    </a-button>
                </div>
            </template> -->
      <template #orgCode="{ scope }">
        <span>{{ `${scope.orgCode} / ${scope.orgName}` }}</span>
      </template>
      <template #orderType="{ scope }">
        <cu-tag :options="orderTypes" :value="scope.orderType"></cu-tag>
      </template>
      <template #status="{ scope }">
        <cu-tag :options="txnStatus" :value="scope.status"></cu-tag>
      </template>
      <template #replacePay="{ scope }">
        <cu-tag :options="replacePays" :value="scope.replacePay"></cu-tag>
      </template>
      <template #feeType="{ scope }">
        <span>{{ `${scope.feeTypeCode} / ${scope.feeTypeName}` }}</span>
      </template>
      <template #feeTypeOld="{ scope }">
        <span>{{ `${scope.feeTypeCodeOld} / ${scope.feeTypeOldName}` }}</span>
      </template>

      <template #action="{ scope }">
        <!-- <a-button class="action-btn" type="dashed" shape="circle" size="small">
                    <template #icon>
                        <a-popconfirm title="是否审核通过?" ok-text="通过" cancel-text="不通过" @confirm="toExamine(scope,1)" @cancel="toExamine(scope,2)">
                        审
                        </a-popconfirm>
                    </template>
                </a-button> -->
        <cu-button
          name="changeType:check"
          class="action-btn"
          type="dashed"
          color="blue"
          shape="round"
          size="small"
          @click="handleChg(scope)"
        >
          <template #icon> 审核 </template>
        </cu-button>

        <!-- <a-button class="action-btn" @click="del(scope)" type="dashed" shape="circle" danger size="small">
                    <template #icon>
                        <DeleteOutlined />
                    </template>
                </a-button> -->
      </template>
    </cu-table>
    <!-- <a-modal :title="form.addType ? '新增' : '修改'" :visible="addVisible" @ok="handleOk" @cancel="handleCancel">
            <form-list @change="onFormListChange" :form-items='fieldData' ref="formlist" btnHidden>
            </form-list>
        </a-modal> -->
    <cu-modal
      title="审核"
      :visible="addVisible"
      :footer="exmButtons"
      @ok="handleOk"
      @cancel="handleCancel"
    >
      <form-list
        @change="onFormListChange"
        :form-items="fieldData"
        ref="formlist"
        btnHidden
      ></form-list>
    </cu-modal>
  </div>
</template>