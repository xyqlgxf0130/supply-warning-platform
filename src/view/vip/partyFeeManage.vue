<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import {
  partyFeeList,
  upload,
  addPartyFee,
  editPartyFee,
  delPartyFee,
} from "@/api/vip/partyFeeManage";
import { PartyFeeDataFace } from "@/interface/vip";
import { vipstatus, isAutos } from "@/api/cfg";
import { message, Modal } from "@/utils/ui";
import { downloadTemp } from "@/api/export/xls";
import jsonTool from "@/utils/jsonTool";
import { vipInfoList } from "@/api/vip/vipManage";
import { vipInfoFace } from "@/interface/vip";
import { useRouter } from "vue-router";

const loading = ref(false);
const router = useRouter();
const pageOptions = refdata.pageOptions();
const dlgVisible = ref(false);
const tableCols = refdata.columnsRef([
  {
    label: "党支部",
    propName: "departName",
    propCode: "departNo",
    width: "250px",
  },
  {
    label: "会员",
    propName: "vipName",
    propCode: "vipNo",
    width: "250px",
  },
  {
    label: "手机号",
    propName: "mobilePhone",
    width: "160px",
  },
  {
    label: "月支付金额",
    propName: "payAmt",
    precision: 2,
  },
  {
    label: "状态",
    propName: "status",
    options: vipstatus,
    width: "120px",
  },
  {
    label: "是否自动生成订单",
    propName: "isAuto",
    options: isAutos,
    width: "180px",
  },
  {
    label: "备注",
    propName: "remark",
    width: "300px",
  },
  {
    label: "更新人",
    propName: "updName",
  },
  {
    label: "更新时间",
    propName: "updTime",
    width: "180px",
  },
]);
const fieldData = refdata.itemsRef([
  {
    label: "支部名称",
    propName: "departNo",
    placeholder: "请选择支部名称",
    departmentSelect: {
      departFlag: "2",
    },
    rules: [
      {
        required: true,
        message: "请选择支部名称",
      },
    ],
    span: 12,
    size: "default",
    onChange: selectDepForm,
  },
  {
    selectProps: {},
    label: "会员",
    propName: "vipNo",
    placeholder: "请选择会员",
    rules: [
      {
        required: true,
        message: "请选择会员",
      },
    ],
    remoteMethod: getFormVipData,
    onChange: getVip,
    span: 12,
  },
  {
    inputProps: {},
    label: "手机号",
    propName: "mobilePhone",
    placeholder: "请输入手机号",
    rules: [
      {
        required: true,
        message: "请输入手机号",
      },
    ],
    span: 12,
  },
  {
    inputProps: {},
    label: "月支付金额",
    propName: "payAmt",
    placeholder: "请输入月支付金额",
    rules: [
      {
        required: true,
        message: "请输入月支付金额",
      },
    ],
    span: 12,
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    options: vipstatus,
    placeholder: "请选择状态",
    rules: [
      {
        required: true,
        message: "请选择状态",
      },
    ],
    defaultValue: "2",
    span: 12,
  },
  {
    selectProps: {},
    label: "自动生成订单",
    propName: "isAuto",
    options: isAutos,
    placeholder: "请选择是否自动生成订单",
    rules: [
      {
        required: true,
        message: "请选择是否自动生成订单",
      },
    ],
    defaultValue: "2",
    span: 12,
  },
  {
    inputProps: {},
    label: "备注",
    propName: "remark",
    placeholder: "请输入备注",
    span: 24,
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: "党支部",
    departmentSelect: {
      departFlag: "2",
    },
    propName: "departNo",
    placeholder: "请选择党支部",
    onChange: selectDepSearch,
  },
  {
    selectProps: {},
    label: "会员",
    propName: "vipNo",
    placeholder: "请选择会员",
    remoteMethod: searchVipData,
  },
  {
    inputProps: {},
    label: "手机号",
    propName: "mobilePhone",
    placeholder: "请填写手机号",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    options: vipstatus,
    placeholder: "请选择状态",
  },
]);

const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);
const tableData = ref([] as PartyFeeDataFace[]);
let search = ref({} as { [key: string]: any });
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const fieldFormItems = jsonTool.arrayToJson(fieldData.value, "propName");
const departNoForm = ref("");
const departNoSearch = ref("");

function selectDepForm(val: string) {
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        vipNo: "",
        mobilePhone: "",
      });
    }

    const isVipNoDisabled = !val;
    fieldData.value.forEach((item) => {
      if (item.propName === "vipNo") {
        item.disabled = isVipNoDisabled;
      }
    });

    if (val) {
      departNoForm.value = val;
    }
  });
}

function selectDepSearch(val: string) {
  departNoSearch.value = val;
}

function getVip(e: string) {
  nextTick(() => {
    if (editForm.value) {
      if (!e) {
        editForm.value.setFormVal({
          mobilePhone: "",
        });
      } else {
        let foundObject = fieldFormItems.vipNo.options.find(
          (item: any) => item.value == e
        );
        if (foundObject) {
          editForm.value.setFormVal({
            mobilePhone: foundObject.mobilePhone,
          });
        }
      }
    }
  });
}

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await partyFeeList<PartyFeeDataFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: PartyFeeDataFace) {
  if (searchParams) {
    // 执行查询
    search.value = searchParams;
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    search.value = {};
  }
  pageOptions.current = 1;
  getTableData();
}

// 数据提交
function editFormChange(queryParams: PartyFeeDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    addPartyFee(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      fieldFormItems.vipNo.options = [];
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editPartyFee(params).then((res: any) => {
      message.success("修改成功");
      dlgVisible.value = false;
      fieldFormItems.vipNo.options = [];
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

// 新增显示
function add() {
  fieldData.value.forEach((item) => {
    if (item.propName == "vipNo") {
      item.disabled = true;
    }
    if (item.propName == "mobilePhone") {
      item.disabled = true;
    }
  });
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  dlgVisible.value = true;
}
// 修改显示
function edit(row: PartyFeeDataFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "vipNo") {
      item.disabled = true;
    }
    if (item.propName == "mobilePhone") {
      item.disabled = false;
    }
  });
  let {
    id,
    vipNo,
    vipName,
    mobilePhone,
    departNo,
    departName,
    payAmt,
    status,
    remark,
    crtTime,
    updTime,
    crtName,
    updName,
    isAuto,
  } = row;
  getFormVipData(vipName);
  form.value.operType = false;
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        id,
        vipNo,
        vipName,
        mobilePhone,
        departNo,
        departName,
        payAmt,
        status,
        remark,
        crtTime,
        updTime,
        crtName,
        updName,
        isAuto,
      });
    }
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

function downTmpXls() {
  downloadTemp("vipPartyFee", "党费批量导入模版");
}

function preQuestion(uploadInfo: any) {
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

//删除操作
function del(row: PartyFeeDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delPartyFee(row.id).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

async function getFormVipData(query?: string) {
  if (query) {
    const vipList: any = await vipInfoList<vipInfoFace>(
      { partyDepartNo: departNoForm.value, vipName: query },
      { page: 1, pageSize: 20 }
    );
    fieldFormItems.vipNo.options = vipList.rows.map((item: any) => {
      return {
        label: item.vipName,
        value: item.vipNo,
        mobilePhone: item.mobilePhone,
      };
    });
  }
}

async function searchVipData(query?: string) {
  if (query) {
    const vipList: any = await vipInfoList<vipInfoFace>(
      { departNo: departNoSearch.value, vipName: query },
      { page: 1, pageSize: 20 }
    );
    searchFormItems.vipNo.options = vipList.rows.map((item: any) => {
      return {
        label: item.vipName,
        value: item.vipNo,
      };
    });
  }
}

function bill(row: PartyFeeDataFace) {
  router.push({
    path: "/partyFeeOrder",
    query: {
      feeInfo: JSON.stringify(row as any),
    },
  });
}
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      name="partyFee:query"
    >
      <cu-button name="partyFee:add" type="primary" @click="add">
        新 增
      </cu-button>
      <cu-button name="partyFee:download" @click="downTmpXls">
        下载模板
      </cu-button>
      <el-upload
        class="upload-demo"
        action=""
        :http-request="preQuestion"
        :show-file-list="false"
        style="margin-right: 10px; float: left"
      >
        <cu-button size="small" type="primary" name="partyFee:batch"
          >批量新增</cu-button
        >
      </el-upload>
    </cu-action>
    <cu-table
      :columns="tableCols"
      actionWidth="180px"
      :dataList="tableData"
      :pagination="pageOptions"
      :loading="loading"
      :defaultExpandAll="true"
      @pagechange="getTableData"
    >
      <template #action="{ scope }">
        <button-grp>
          <cu-button
            @click="bill(scope)"
            size="small"
            shape="round"
            name="partyFee:bill"
            color="blue"
            label="账单"
          >
          </cu-button>
          <cu-button
            @click="edit(scope)"
            size="small"
            shape="round"
            name="partyFee:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="partyFee:del"
            iconName="del"
            color="red"
          >
          </cu-button>
        </button-grp>
      </template>
    </cu-table>
    <cu-dialog
      width="700px"
      :title="form.operType ? '新增' : '修改'"
      :visible="dlgVisible"
      @ok="handleOk"
      @cancel="handleCancel"
    >
      <cu-form
        :form-items="fieldData"
        ref="editForm"
        :span="24"
        labelWidth="160px"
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
