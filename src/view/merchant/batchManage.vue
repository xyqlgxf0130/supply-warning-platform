<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import {
  stationShiftList,
  addStationShift,
  editStationShift,
  delStationShift,
} from "@/api/merchant/batch";
import { BatchDataFace } from "@/interface/merchant";
import { message, Modal } from "@/utils/ui";
import { openType } from "@/api/cfg";
import { refdata } from "@/hooks/refdata";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构号",
    propName: "orgName",
    propCode: "orgCode",
  },
  {
    label: "班次",
    propName: "shiftNo",
    propCode: "shiftName",
    wdith: "300px",
  },
  {
    label: "状态",
    propName: "status",
    switchProps: {
      name: "batch:switch",
      onChange: statusChg,
    },
    options: openType,
  },
  {
    label: "开始时间",
    propName: "startTime",
  },
  {
    label: "结束时间",
    propName: "endTime",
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
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    options: openType,
    placeholder: "请选择状态",
    rules: [
      {
        required: true,
        message: "请选择状态",
      },
    ],
    span: 24,
  },
  {
    inputProps: {},
    label: "班次名称",
    propName: "shiftName",
    placeholder: "请输入班次名称",
    rules: [
      {
        required: true,
        message: "请填写班次名称",
      },
    ],
    span: 24,
  },
  {
    inputProps: {},
    label: "班次编号",
    propName: "shiftNo",
    placeholder: "请输入班次编号",
    rules: [
      {
        required: true,
        message: "请填写班次编号",
      },
    ],
    span: 24,
  },
  {
    inputProps: {},
    label: "开始时间",
    propName: "startTime",
    placeholder: "请输入开始时间",
    rules: [
      {
        required: true,
        message: "请填写开始时间",
      },
    ],
    span: 24,
  },
  {
    inputProps: {},
    label: "结束时间",
    propName: "endTime",
    placeholder: "请输入结束时间",
    rules: [
      {
        required: true,
        message: "请填写结束时间",
      },
    ],
    span: 24,
  },
  // {
  //   datePicker: {
  //     isRange: true,
  //     showTime: true,
  //   },
  //   label: '班次时间',
  //   propName: 'txntimeRange',
  //   propNames: {
  //     start: 'startTime',
  //     end: 'endTime',
  //   },
  //   placeholder: '班次时间',
  //   rules: [
  //     {
  //       required: true,
  //       message: '请选择班次时间',
  //     },
  //   ],
  //   span: 24,
  // }
]);
const searchFiled = refdata.itemsRef([
  {
    label: "机构名称",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构名称",
  },
  // {
  //   datePicker: {
  //     isRange: true,
  //     showTime: true,
  //   },
  //   propName: 'txntimeRange',
  //   propNames: {
  //     start: 'startTime',
  //     end: 'endTime',
  //   },
  //   placeholder: '请求时间',
  // },
]);
const tableData = ref([] as BatchDataFace[]);
const form = refdata.formOper();
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await stationShiftList<BatchDataFace>(seach.value, params);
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

/**
 * 获取数据相关
 * end
 * 浮窗提交和取消操作
 * start
 */

function statusChg(checked: Boolean, row: BatchDataFace) {
  row.status = checked ? 1 : 2;
  editStationShift(row, row.id).then(() => {
    getTableData();
    message.success("修改成功");
  });
}

function editFormChange(queryParams: BatchDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);

  if (form.value.operType) {
    delete params.id;
    addStationShift(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editStationShift(params, params.id).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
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

/**
 * 浮窗提交和取消操作
 * end
 * 浮窗相关操作
 * start
 */
function add() {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = false;
    }
  });
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  dlgVisible.value = true;
}
//修改
async function edit(row: BatchDataFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = true;
    }
  });
  let { id, orgCode, shiftName, shiftNo, status, startTime, endTime } = row;
  form.value = {
    operType: false,
    id,
  };
  dlgVisible.value = true;

  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        orgCode,
        shiftName,
        shiftNo,
        status,
        startTime,
        endTime,
      });
    }
  });
}
//删除操作
function del(row: BatchDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delStationShift(row.id).then(() => {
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
      name="StationShift:query"
    >
      <cu-button name="batch:add" type="primary" icon="plus" @click="add"
        >新增</cu-button
      >
    </cu-action>

    <cu-table
      :columns="tableCols"
      :data-list="tableData"
      :pagination="pageOptions"
      :loading="loading"
      @pagechange="getTableData"
      :scroll="{ x: 4000 }"
    >
      <template #action="{ scope }">
        <button-grp>
          <cu-button
            iconName="edit"
            @click="edit(scope)"
            shape="round"
            size="small"
            name="batch:edit"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="batch:del"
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
      width="550px"
    >
      <cu-form :form-items="fieldData" ref="editForm" label-width="120px">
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
