<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { openType } from "@/api/cfg";
import {
  getCarParkList,
  addCarPark,
  editCarPark,
  delCarPark,
  uploadImage,
} from "@/api/basicInformation/carPark";
import { carParkDataFace } from "@/interface/basicInformation";
import { message, Modal } from "@/utils/ui";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgCode",
    propCode: "orgName",
    width: "220px",
  },
  {
    label: "停车场编号",
    propName: "parkingNo",
    width: "160px",
  },
  {
    label: "停车场名称",
    propName: "parkingName",
    width: "200px",
  },
  {
    label: "电话号码",
    propName: "mobilePhone",
    // overflow: true,
  },
  {
    label: "经度",
    propName: "longitude",
    width: "120px",
  },
  {
    label: "纬度",
    propName: "latitude",
    width: "120px",
  },
  {
    label: "风景区地址",
    propName: "parkingAddress",
    width: "200px",
  },
  {
    label: "状态",
    propName: "status",
    options: openType,
    switchProps: {
      name: "carPark:switch",
      onChange: statusChg,
      title: (scope: any) => (scope.status == "1" ? "停用" : "启用"),
    },
    width: "100px",
  },
  {
    label: "图片地址",
    propName: "imgUrl",
    width: "120px",
  },
  {
    label: "操作员编号",
    propName: "operNo",
    width: "120px",
  },
  {
    label: "更新人",
    propName: "updName",
    width: "100px",
  },
  {
    label: "更新时间",
    propName: "updTime",
    width: "180px",
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构",
    replaceFields: {
      children: "children",
      label: "orgName",
      key: "id",
      value: "orgCode",
    },
  },
  {
    inputProps: {},
    label: "停车场编号",
    propName: "parkingNo",
    placeholder: "请填写停车场编号",
  },
  {
    inputProps: {},
    label: "停车场名称",
    propName: "parkingName",
    placeholder: "请填写停车场名称",
  },
  {
    inputProps: {},
    label: "联系电话",
    propName: "mobilePhone",
    placeholder: "请填写联系电话",
  },
  {
    inputProps: {},
    label: "停车场地址",
    propName: "parkingAddress",
    placeholder: "请填写停车场地址",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    options: openType,
    placeholder: "请选择状态",
  },
  {
    inputProps: {},
    label: "操作员编号",
    propName: "operNo",
    placeholder: "请填写操作员编号",
  },
]);
const fieldData = refdata.itemsRef([
  {
    label: "机构名称",
    propName: "orgCode",
    placeholder: "请选择机构名称",
    orgSelect: {},
    rules: [
      {
        required: true,
        message: "请选择机构名称",
      },
    ],
    span: 12,
  },
  {
    radioBtn: {},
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
    defaultValue: "1",
    span: 12,
  },
  {
    label: "停车场编号",
    propName: "parkingNo",
    placeholder: "请输入停车场编号",
    rules: [
      {
        required: true,
        message: "请输入停车场编号",
      },
    ],
    span: 12,
  },
  {
    label: "停车场名称",
    propName: "parkingName",
    placeholder: "请输入停车场名称",
    rules: [
      {
        required: true,
        message: "请输入停车场名称",
      },
    ],
    span: 12,
  },

  {
    label: "经度",
    propName: "longitude",
    placeholder: "请输入经度",
    rules: [
      {
        required: true,
        message: "请输入经度",
      },
    ],
    span: 12,
  },
  {
    label: "纬度",
    propName: "latitude",
    placeholder: "请输入纬度",
    rules: [
      {
        required: true,
        message: "请输入纬度",
      },
    ],
    span: 12,
  },
  {
    label: "停车场地址",
    propName: "parkingAddress",
    placeholder: "请输入停车场地址",
    rules: [
      {
        required: true,
        message: "请输入停车场地址",
      },
    ],
    span: 24,
  },
  {
    label: "联系电话",
    propName: "mobilePhone",
    placeholder: "请输入联系电话",
    rules: [
      {
        required: true,
        message: "请输入联系电话",
      },
    ],
    span: 12,
  },
  {
    label: "备注",
    propName: "memo",
    placeholder: "请输入备注",
    span: 12,
  },
  {
    uploadProps: {
      uploadMethod: uploadImage,
      params: { index: "1" },
    },
    label: "图片",
    propName: "imagePath",
    placeholder: "请选择图片",
    // rules: [
    //   {
    //     required: true,
    //     message: '请上传图片',
    //   },
    // ],
    visible: dlgVisible,
  },
]);

const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);
const tableData = ref([] as carParkDataFace[]);
let seach = ref({} as { [key: string]: any });

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await getCarParkList<carParkDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: carParkDataFace) {
  if (searchParams) {
    // 执行查询
    seach.value = searchParams;
    if (!seach.value.orgCode) {
      delete seach.value.orgCode;
    }
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    seach.value = {};
  }
  pageOptions.current = 1;
  getTableData();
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

function editFormChange(queryParams: carParkDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    delete params.id;
    addCarPark(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editCarPark(params.id, params).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

function add() {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = false;
    }
  });
  form.value.operType = true;
  dlgVisible.value = true;
}

function edit(row: carParkDataFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = true;
    }
  });
  let {
    id,
    orgCode,
    status,
    parkingNo,
    parkingName,
    longitude,
    latitude,
    parkingAddress,
    mobilePhone,
    memo,
  } = row;
  form.value = {
    operType: false,
    id,
  };
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        orgCode,
        status,
        parkingNo,
        parkingName,
        longitude,
        latitude,
        parkingAddress,
        mobilePhone,
        memo,
      });
    }
  });
}

//删除操作
function del(row: carParkDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delCarPark(row.id).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

function statusChg(checked: Boolean, row: any) {
  row.status = checked ? "1" : "2";
  editCarPark(row.id, row).then(() => {
    getTableData();
    message.success("状态切换成功");
  });
}
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      name="sysParkingInfo:query"
    >
      <cu-button name="carPark:add" type="primary" @click="add">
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
            name="carPark:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="carPark:del"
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
