<script lang="ts" setup>
import { ref, nextTick } from "vue";
import {
  otherCouponInfo,
  delCoupon,
  downloadCoupon,
  downloadTemp,
  getUnionCoupon,
  couponDownload,
  upload,
} from "@/api/mktAct/mktAct";
import { CouponInfoFace } from "@/interface/mktAct";
import { refdata } from "@/hooks/refdata";
import { couponTypes, couponsStatus } from "@/api/cfg";
import { message, Modal } from "@/utils/ui";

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
    label: "活动",
    propName: "actName",
    propCode: "actId",
    width: "300px",
  },
  {
    label: "优惠券",
    propName: "couponName",
    propCode: "couponNo",
    width: "300px",
  },
  {
    label: "会员编号",
    propName: "vipNo",
    width: "200px",
  },
  {
    label: "状态",
    propName: "status",
    options: couponsStatus,
    width: "100px",
  },
  {
    label: "券类型",
    propName: "couponType",
    options: couponTypes,
    width: "100px",
  },
  {
    label: "券面额",
    propName: "faceAmt",
  },
  {
    label: "券有效起始时间",
    propName: "startTime",
    width: "200px",
  },
  {
    label: "券有效结束时间 ",
    propName: "expTime",
    width: "200px",
  },
  {
    label: "更新人",
    propName: "updName",
  },
  {
    label: "更新时间",
    propName: "updTime",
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
    label: "活动编号",
    propName: "actId",
    placeholder: "请填写活动编号",
  },
  {
    inputProps: {},
    label: "活动名称",
    propName: "actName",
    placeholder: "请填写活动名称",
  },
  {
    inputProps: {},
    label: "券号",
    propName: "couponNo",
    placeholder: "请填写券号",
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
    options: couponsStatus,
    placeholder: "请选择状态",
  },
]);
const fieldData = refdata.itemsRef([
  {
    label: "优惠券编号",
    propName: "couponNo",
    placeholder: "请输入优惠券编号",
    rules: [
      {
        required: true,
        message: "请输入优惠券编号",
      },
    ],
    span: 24,
    disabled: true,
  },
  {
    label: "手机号",
    propName: "mobile",
    placeholder: "请输入手机号",
    rules: [
      {
        required: true,
        message: "请输入手机号",
      },
    ],
    span: 24,
  },
]);

const tableData = ref([] as CouponInfoFace[]);
const form = refdata.formOper();
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await otherCouponInfo<CouponInfoFace>(seach.value, params);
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
  console.log("selectedRowKeys.value", selectedRowKeys.value);
}

function download() {
  if (selectedRowKeys.value.length == 0) {
    message.error("请选择要下载的优惠券");
    return false;
  }
  downloadCoupon({ couponNos: selectedRowKeys.value }).then((res) => {
    downloadTemp(res, "优惠券管理");
    message.success("下载成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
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
  let exportPage = "xls/exportCouponList";
  couponDownload(exportPage, seach.value, "优惠券管理").then(() => {
    message.success("导出成功");
  });
}

function preCoupon(uploadInfo: any) {
  const file = uploadInfo.file;
  const formData = new FormData();
  formData.append("file", file); // uploadFileNames
  let params = {};
  upload(formData, params).then((res) => {
    message.success("上传成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      name="vipCouponPre:query"
    >
      <cu-button
        name="vipCouponPre:downloadCoupon"
        @click="download"
        type="primary"
      >
        下载
      </cu-button>
      <cu-button @click="putOut"> 导 出 </cu-button>
      <el-upload
        class="upload-demo"
        action=""
        :http-request="preCoupon"
        :show-file-list="false"
        style="margin-right: 10px; float: left"
      >
        <cu-button size="small" type="primary" name="vipCouponPre:batch"
          >批量上传</cu-button
        >
      </el-upload>
    </cu-action>
    <cu-table
      rowKey="couponNo"
      showCheckbox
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
            @click="del(scope)"
            size="small"
            shape="round"
            name="couponManage:del"
            iconName="del"
            color="red"
            v-if="scope.status == 'S' && scope.otherCouponNo"
          >
          </cu-button>
          <cu-button
            @click="send(scope)"
            size="small"
            shape="round"
            name="couponManage:send"
            color="blue"
            label="优惠券发放"
            v-if="scope.status == 'R'"
          >
          </cu-button>
        </button-grp>
      </template>
    </cu-table>

    <cu-dialog
      title="优惠券发放"
      :visible="dlgVisible"
      @ok="handleOk"
      @cancel="handleCancel"
      okName="vipCouponPre:getUnionCoupon"
      width="500px"
    >
      <cu-form :form-items="fieldData" ref="editForm"> </cu-form>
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
