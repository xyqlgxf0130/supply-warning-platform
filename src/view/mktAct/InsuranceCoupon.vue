<script lang="ts" setup>
import { ref, nextTick, computed, onMounted } from "vue";
import {
  queryBx,
  delCoupon,
  getUnionCoupon,
  couponDownload,
  downloadTemp,
  uploadBx,
  uploadHXBx,
  bxStatusUpdate,
} from "@/api/mktAct/mktAct";
import { CouponInfoFace } from "@/interface/mktAct";
import { refdata } from "@/hooks/refdata";
import { couponTypes, InsuranceCouponStatus } from "@/api/cfg";
import { message, Modal } from "@/utils/ui";
import { useRoute } from "vue-router";
import datetool from "@/utils/dateTool";

const txnSearchDate = datetool.dayRange(-7);
const route = useRoute();
const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgName",
    propCode: "orgCode",
    width: "200px",
  },
  {
    label: "优惠券",
    propName: "couponName",
    propCode: "couponNo",
    width: "260px",
  },
  {
    label: "活动名称",
    propName: "actName",
    width: "160px",
  },
  {
    label: "券面额",
    propName: "faceAmt",
    width: "100px",
  },
  {
    label: "状态",
    propName: "status",
    options: InsuranceCouponStatus,
    width: "100px",
  },
  {
    label: "姓名",
    propName: "vipName",
    width: "140px",
  },
  {
    label: "手机号",
    propName: "vipNo",
    width: "120px",
  },
  {
    label: "银行卡号",
    propName: "cardNo",
    width: "200px",
  },
  {
    label: "开户行",
    propName: "bankName",
    width: "200px",
  },
  {
    label: "开户地址",
    propName: "bankAddr",
    width: "200px",
  },
  {
    label: "开始时间",
    propName: "startTime",
    width: "200px",
  },
  {
    label: "结束时间 ",
    propName: "expTime",
    width: "200px",
  },
  {
    label: "券类型",
    propName: "couponType",
    options: couponTypes,
    width: "100px",
  },
  {
    label: "备注",
    propName: "remark",
    width: "200px",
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
    label: "姓名",
    propName: "vipName",
    placeholder: "请填写姓名",
  },
  {
    inputProps: {},
    label: "手机号",
    propName: "vipNo",
    placeholder: "请填写手机号",
  },
  {
    inputProps: {},
    label: "活动名称",
    propName: "actName",
    placeholder: "请填写活动名称",
  },
  {
    inputProps: {},
    label: "券名称",
    propName: "couponName",
    placeholder: "请填写券名称",
  },
  {
    selectProps: {},
    label: "券类型",
    propName: "couponType",
    options: couponTypes,
    placeholder: "请选择券类型",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    options: InsuranceCouponStatus,
    placeholder: "请选择状态",
  },
  {
    inputProps: {},
    label: "批次号",
    propName: "batchNo",
    placeholder: "请填写批次号",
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

const tableData = ref([] as CouponInfoFace[]);
const form = refdata.formOper();
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);
const searchForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await queryBx<CouponInfoFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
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

//删除操作
function del(row: CouponInfoFace) {
  Modal.confirm({
    title: "确定删除操作？",
    ext: {
      showConfirmButton: "vipCouponPre:deleteCoupon",
    },
    onOk() {
      delCoupon({ couponNo: row.couponNo }).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

const selectedRowKeys = ref([] as string | number[]);
function onSelectChange(selectedKeys: string | number[]) {
  selectedRowKeys.value = [];
  selectedRowKeys.value = selectedKeys;
}

function send(row: CouponInfoFace) {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  let { couponNo } = row;
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        couponNo,
      });
    }
  });
}

function editFormChange(queryParams: CouponInfoFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams);
  getUnionCoupon(params).then((res) => {
    dlgVisible.value = false;
    message.success("发放成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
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
}

function putOut() {
  let exportPage = "xls/exportCouponBxList";
  couponDownload(exportPage, seach.value, "保险代理优惠券").then(() => {
    message.success("导出成功");
  });
}

function download() {
  downloadTemp("vipCouponPreBx", "保险代理优惠券导入模版");
}

function couponBx(uploadInfo: any) {
  const file = uploadInfo.file;
  const formData = new FormData();
  formData.append("file", file); // uploadFileNames
  let params = {};
  uploadBx(formData, params).then((res) => {
    message.success("上传成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

function hexiaoBx(uploadInfo: any) {
  const file = uploadInfo.file;
  const formData = new FormData();
  formData.append("file", file); // uploadFileNames
  let params = {};
  uploadHXBx(formData, params).then((res) => {
    message.success("付款成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

function update(row: CouponInfoFace) {
  bxStatusUpdate(row).then((res) => {
    message.success("付款成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

onMounted(() => {
  let batchNo = route.query.batchNo;
  let crtTime = route.query.crtTime?.slice(0, 10);
  let startTime = crtTime + " " + "00:00:00";
  let endTime = crtTime + " " + "23:59:59";
  let txntimeRange = [startTime, endTime];
  if (batchNo) {
    nextTick(() => {
      if (searchForm.value) {
        searchForm.value.setFormVal({
          batchNo: batchNo,
          txntimeRange: txntimeRange,
          startTime: startTime,
          endTime: endTime,
        });
      }
    });
  }
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      name="vipCouponPre:queryBx"
    >
      <!-- <cu-button @click="download" type="primary"> 下载模板 </cu-button> -->
      <cu-button @click="putOut"> 导 出 </cu-button>
      <!-- <el-upload
        class="upload-demo"
        action=""
        :http-request="couponBx"
        :show-file-list="false"
        style="float: left"
      >
        <cu-button size="small" type="primary" name="vipCouponPre:batchBx"
          >批量上传</cu-button
        >
      </el-upload> -->
      <el-upload
        class="upload-demo"
        action=""
        :http-request="hexiaoBx"
        :show-file-list="false"
        style="margin-right: 10px; float: left"
      >
        <cu-button size="small" type="primary" name="vipCouponPre:batchBxStatus"
          >批量付款</cu-button
        >
      </el-upload>
    </cu-action>
    <cu-table
      rowKey="couponNo"
      :columns="tableCols"
      :data-list="tableData"
      :pagination="pageOptions"
      :loading="loading"
      @pagechange="getTableData"
      @select-change="onSelectChange"
      :scroll="{ x: 4000 }"
      actionWidth="120px"
    >
      <template #action="{ scope }">
        <button-grp>
          <cu-button
            @click="update(scope)"
            size="small"
            name="vipCouponPre:bxStatusUpdate"
            color="red"
            label="付款"
            v-if="scope.status == 'S'"
          >
          </cu-button>
        </button-grp>
      </template>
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
