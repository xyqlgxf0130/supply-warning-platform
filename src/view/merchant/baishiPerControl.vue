<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import {
  baishiCheckList,
  addBaishiCheck,
  editBaishiCheck,
  delBaishiCheck,
} from "@/api/merchant/baishiPerControl";
import { BaishiCheckDataFace } from "@/interface/merchant";
import { message, Modal } from "@/utils/ui";
import { feeCodes } from "@/api/cfg";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgCode",
    propCode: "orgName",
    width: "200px",
  },
  {
    label: "类型",
    propName: "feeCode",
    options: feeCodes,
    width: "120px",
  },
  {
    label: "开始时间",
    propName: "beginTime",
  },
  {
    label: "结束时间",
    propName: "endTime",
  },
  {
    label: "金额阈值",
    propName: "txnAmt",
  },
  {
    label: "已使用金额",
    propName: "useAmt",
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
const fieldData = refdata.itemsRef([
  {
    label: "机构名称",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构名称",
    rules: [
      {
        required: true,
        message: "请选择机构名称",
      },
    ],
    span: 12,
  },
  {
    inputProps: {},
    label: "金额阈值",
    propName: "txnAmt",
    placeholder: "请输入金额阈值",
    rules: [
      {
        required: true,
        message: "请输入金额阈值",
      },
    ],
    span: 12,
  },
  {
    inputProps: {},
    label: "已使用金额",
    propName: "useAmt",
    placeholder: "请输入已使用金额",
    rules: [
      {
        required: true,
        message: "请输入已使用金额",
      },
    ],
    defaultValue: 0,
    span: 12,
  },
  {
    selectProps: {},
    label: "类型",
    propName: "feeCode",
    options: feeCodes,
    placeholder: "请选择类型",
    rules: [
      {
        required: true,
        message: "请选择类型",
      },
    ],
    span: 12,
  },
  {
    datePicker: {
      isRange: true,
      showTime: true,
    },
    label: "时间",
    propName: "timeRange",
    propNames: {
      start: "beginTimeString",
      end: "endTimeString",
    },
    placeholder: "请选择时间",
    span: 24,
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: "机构名称",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构名称",
  },
  {
    datePicker: {
      isRange: true,
      showTime: true,
    },
    label: "时间",
    propName: "timeRange",
    propNames: {
      start: "startTime",
      end: "endTime",
    },
    placeholder: "请选择时间",
  },
]);

const tableData = ref([] as BaishiCheckDataFace[]);
const form = refdata.formOper();
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await baishiCheckList<BaishiCheckDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: BaishiCheckDataFace) {
  if (searchParams) {
    // 执行查询
    seach.value = searchParams;
    if (!seach.value.timeRange) {
      delete seach.value.startTime;
      delete seach.value.endTime;
    }
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    seach.value = {};
  }
  pageOptions.current = 1;
  getTableData();
}

function add() {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode" || item.propName == "useAmt") {
      item.disabled = false;
    }
  });
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  dlgVisible.value = true;
}

function edit(row: BaishiCheckDataFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode" || item.propName == "useAmt") {
      item.disabled = true;
    }
  });
  let { id, orgCode, orgName, beginTime, endTime, txnAmt, useAmt, feeCode } =
    row;
  form.value = {
    operType: false,
  };
  var newStr1 = beginTime.replace(/T/g, " ");
  var newStr2 = endTime.replace(/T/g, " ");
  let timeRange = [newStr1, newStr2];
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        id,
        orgCode,
        orgName,
        timeRange,
        txnAmt,
        useAmt,
        feeCode,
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

function editFormChange(queryParams: BaishiCheckDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    addBaishiCheck(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    params.beginTimeString = params.timeRange[0];
    params.endTimeString = params.timeRange[1];
    editBaishiCheck(params).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

//删除操作
function del(row: BaishiCheckDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delBaishiCheck(row.id).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      name="baishiCheck:query"
    >
      <cu-button name="baishiCheck:add" type="primary" @click="add">
        新 增
      </cu-button>
    </cu-action>
    <cu-table
      :columns="tableCols"
      actionWidth="120px"
      :dataList="tableData"
      :pagination="pageOptions"
      :loading="loading"
      :defaultExpandAll="true"
      @pagechange="getTableData"
    >
      <template #action="{ scope }">
        <button-grp>
          <cu-button
            @click="edit(scope)"
            size="small"
            shape="round"
            name="baishiCheck:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="baishiCheck:del"
            iconName="del"
            color="red"
          >
          </cu-button>
        </button-grp>
      </template>
    </cu-table>
    <cu-dialog
      :title="form.operType ? '新增' : '修改'"
      :visible="dlgVisible"
      @ok="handleOk"
      @cancel="handleCancel"
      width="700px"
    >
      <cu-form :form-items="fieldData" ref="editForm" :span="24"> </cu-form>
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
