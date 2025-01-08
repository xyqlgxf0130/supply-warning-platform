<script lang="ts" setup>
import { ref, nextTick, computed, onMounted } from "vue";
import {
  queryBatch,
  uploadBx,
  downloadTemp,
  batchBxStatusUpdate,
  couponDownload,
  batchBxPayStatusUpdate,
  uploadImage,
  updateReceipt,
} from "@/api/mktAct/mktAct";
import { CouponInfoFace } from "@/interface/mktAct";
import { refdata } from "@/hooks/refdata";
import { couponTypes, InsuranceSumStatus } from "@/api/cfg";
import { message, Modal } from "@/utils/ui";
import datetool from "@/utils/dateTool";
import { useRouter } from "vue-router";

const txnSearchDate = datetool.dayRange(-7);
const router = useRouter();
const loading = ref(false);
const dlgVisible = ref(false);
const isShow = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgName",
    propCode: "orgCode",
    width: "200px",
  },
  {
    label: "批次号",
    propName: "batchNo",
    width: "200px",
  },
  {
    label: "数量",
    propName: "cnt",
    width: "100px",
  },
  {
    label: "总金额",
    propName: "txnAmt",
    width: "100px",
  },
  {
    label: "已付数量",
    propName: "paidCnt",
    width: "100px",
  },
  {
    label: "已付金额",
    propName: "paidAmt",
    width: "100px",
  },
  {
    label: "状态",
    propName: "status",
    options: InsuranceSumStatus,
    width: "100px",
  },
  {
    label: "备注",
    propName: "remark",
    width: "200px",
  },
  {
    label: "更新时间",
    propName: "updTime",
  },
  {
    label: "更新人",
    propName: "updName",
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构",
  },
  {
    inputProps: {},
    label: "批次号",
    propName: "batchNo",
    placeholder: "请填写批次号",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    options: InsuranceSumStatus,
    placeholder: "请选择状态",
  },
  {
    datePicker: {
      isRange: true,
      showTime: true,
    },
    label: "创建时间",
    propName: "txntimeRange",
    propNames: {
      start: "startTime",
      end: "endTime",
    },
    placeholder: "创建时间",
    defaultValue: txnSearchDate,
  },
]);
const uploadData = refdata.itemsRef([
  {
    inputProps: {},
    label: "备注",
    propName: "remark",
    placeholder: "请输入备注",
    span: 24,
  },
  {
    label: "上传",
    uploadProps: {
      uploadMethod: uploadBatch,
      fileType: "xls",
      listType: "xls",
      query: {},
      name: "vipCouponPre:batchBx",
    },
    span: 24,
  },
]);
const huizhiData = refdata.itemsRef([
  {
    label: "备注",
    propName: "receiptRemark",
    placeholder: "请输入备注",
    span: 24,
  },
  {
    uploadProps: {
      uploadMethod: uploadImage,
      maxCount: 5,
      listType: "banner",
      showFileList: false,
      multiple: true,
      imgWidth: 250,
      imgHeight: 150,
    },
    label: "图片",
    propName: "receiptImg",
    placeholder: "请上传图片",
    rules: [
      {
        required: true,
        message: "请上传图片",
      },
    ],
    span: 24,
  },
]);
const payTypeCols = refdata.columnsRef([
  {
    label: "总金额",
    propName: "txnAmtSum",
  },
  {
    label: "总笔数",
    propName: "cntSum",
  },
]);

const tableData = ref([] as CouponInfoFace[]);
const mapData = ref([] as any);
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);
const huizhiForm = ref<null | HTMLFormElement>(null);
const uploadForm = ref<null | HTMLFormElement>(null);
const tableDataForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data: any = await queryBatch<CouponInfoFace>(seach.value, params);
  tableData.value = data.rows.rows;
  mapData.value = data.sum;
  pageOptions.total = data.rows.total;
  selectedRowKeys.value = [];
  if (tableDataForm.value) {
    tableDataForm.value.clearSelectKeys();
  }
  loading.value = false;
}

function searchChange(searchParams: object) {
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

const isShowUpd = ref(false);
function uploadTmpXls() {
  if (uploadForm.value) {
    uploadForm.value.resetForm();
  }
  isShowUpd.value = true;
}

async function uploadBatch(data: FormData, params: any) {
  params.remark = uploadForm.value?.getFormVal().remark;
  uploadBx(data, params).then((res) => {
    message.success("上传成功");
    if (uploadForm.value) {
      uploadForm.value.resetForm();
    }
    isShowUpd.value = false;
    setTimeout(() => {
      location.reload();
    }, 1000);
  });
}

function download() {
  downloadTemp("vipCouponPreBx", "保险代理优惠券导入模版");
}

const selectedRowKeys = ref([] as any);
function onSelectChange(selectedKeys: string | number[]) {
  selectedRowKeys.value = [];
  selectedRowKeys.value = selectedKeys;
}

// 批量复核/操作复核
function fuhe(row?: CouponInfoFace) {
  if (row.batchNo) {
    selectedRowKeys.value.push(row.batchNo);
  } else {
    if (selectedRowKeys.value.length == 0) {
      message.error("请选择要复核的数据");
      return false;
    }
  }
  dlgVisible.value = true;
}

function cancelShenhe() {
  dlgVisible.value = false;
}

function okShenhe() {
  batchBxStatusUpdate({
    batchNos: selectedRowKeys.value,
    auditStatus: "S",
  }).then(() => {
    message.success("操作成功");
    dlgVisible.value = false;
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

function failShenhe() {
  batchBxStatusUpdate({
    batchNos: selectedRowKeys.value,
    auditStatus: "C",
  }).then(() => {
    message.success("操作成功");
    dlgVisible.value = false;
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

// 导出
function putOut() {
  let exportPage = "xls/exportCouponBatchBxList";
  couponDownload(exportPage, seach.value, "保险代理汇总").then(() => {
    message.success("导出成功");
  });
}

// 详细
function detail(row: CouponInfoFace) {
  router.push({
    path: "/InsuranceCoupon",
    query: {
      batchNo: row.batchNo,
      crtTime: row.crtTime,
    },
  });
}

// 批次付款
function batchBxPay(row: CouponInfoFace) {
  batchBxPayStatusUpdate({ batchNo: row.batchNo, orgCode: row.orgCode }).then(
    (res) => {
      message.success("付款成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    }
  );
}

// 回执按钮
function huizhi(row: CouponInfoFace) {
  if (huizhiForm.value) {
    huizhiForm.value.resetForm();
  }
  let { id } = row;
  isShow.value = true;
  nextTick(() => {
    if (huizhiForm.value) {
      huizhiForm.value.setFormVal({
        id,
      });
    }
  });
}

function handleOk(e: HTMLElement) {
  //启动from表单里的提交editFormChange回调处理方法
  if (huizhiForm.value) {
    huizhiForm.value.submitForm(onFormListChange);
  }
}

function handleCancel() {
  if (huizhiForm.value) {
    huizhiForm.value.resetForm();
  }
  isShow.value = false;
}

function onFormListChange(queryParams: CouponInfoFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams);
  if (params.receiptImg) {
    params.receiptImg = params.receiptImg.toString();
  }
  updateReceipt(params).then((res) => {
    message.success("操作成功");
    isShow.value = false;
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

// 查看图片
const isPic = ref(false);
const picAddr = ref([]);
function watchPic(row: CouponInfoFace) {
  isPic.value = true;
  if (
    row.receiptImg.indexOf("[") !== -1 ||
    row.receiptImg.indexOf("]") !== -1
  ) {
    picAddr.value = JSON.parse(row.receiptImg);
  } else {
    picAddr.value = row.receiptImg.split(",");
  }
}

const buttons = [
  {
    label: "复核",
    name: "InsuranceSum:fuhe",
    onClick: fuhe,
    visible: (scope: any) => {
      return scope.status == "T";
    },
  },
  {
    label: "详细",
    onClick: detail,
    name: "InsuranceSum:detail",
  },
  {
    label: "回执",
    onClick: huizhi,
    name: "InsuranceSum:updateReceipt",
    visible: (scope: any) => {
      return scope.status == "S";
    },
  },
  {
    label: "查看图片",
    name: "InsuranceSum:pic",
    onClick: watchPic,
    visible: (scope: any) => {
      return scope.receiptImg != null && scope.receiptImg != "";
    },
  },
  {
    label: "批次付款",
    name: "vipCouponPre:batchBxPayStatusUpdate",
    onClick: batchBxPay,
    visible: (scope: any) => {
      return scope.status == "S";
    },
  },
];
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      name="vipCouponPre:queryBatch"
    >
      <cu-button @click="download" type="primary"> 下载模板 </cu-button>
      <cu-button
        size="small"
        type="danger"
        name="InsuranceSum:import"
        @click="uploadTmpXls"
        >批量上传</cu-button
      >
      <cu-button @click="fuhe" type="primary" name="InsuranceSum:fuhe">
        批量复核
      </cu-button>
      <cu-button @click="putOut" name="vipCouponPre:exportCouponBatchBxList">
        导 出
      </cu-button>
    </cu-action>

    <cu-card :items="payTypeCols" :data-list="mapData"></cu-card>

    <cu-table
      rowKey="batchNo"
      ref="tableDataForm"
      :columns="tableCols"
      :data-list="tableData"
      :pagination="pageOptions"
      :loading="loading"
      @pagechange="getTableData"
      @select-change="onSelectChange"
      :scroll="{ x: 4000 }"
      actionWidth="120px"
      showCheckbox
    >
      <template #action="{ scope }">
        <cu-popup :actions="buttons" :scope="scope"></cu-popup>
      </template>
    </cu-table>

    <!-- 批量上传 -->
    <cu-dialog
      width="500px"
      title="批量上传"
      :visible="isShowUpd"
      okText=""
      @cancel="isShowUpd = false"
    >
      <cu-form
        :form-items="uploadData"
        ref="uploadForm"
        :span="24"
        labelWidth="120px"
      >
      </cu-form>
    </cu-dialog>

    <!-- 回执 -->
    <cu-dialog
      title="回执"
      :visible="isShow"
      @ok="handleOk"
      @cancel="handleCancel"
      okName="vipCouponPre:updateReceipt"
      width="800px"
    >
      <cu-form
        :form-items="huizhiData"
        ref="huizhiForm"
        :span="24"
        labelWidth="150px"
      >
      </cu-form>
    </cu-dialog>

    <!-- 查看图片 -->
    <cu-dialog
      title="图片预览"
      :visible="isPic"
      okText=""
      cancelText=""
      @cancel="isPic = false"
      width="800px"
    >
      <img
        :src="item"
        alt=""
        srcset=""
        style="width: 100%; height: 400px"
        v-for="(item, index) in picAddr"
        :key="index"
      />
    </cu-dialog>

    <!-- 复核 -->
    <cu-dialog
      width="500"
      title="复核确认"
      :visible="dlgVisible"
      @cancel="cancelShenhe"
      @ok="okShenhe"
      @slotFun="failShenhe"
      cancelText=""
      okText="审核通过"
      slotFunText="审核不通过"
      okName="vipCouponPre:batchBxStatusUpdate"
      slotName="vipCouponPre:batchBxStatusUpdate"
    >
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
