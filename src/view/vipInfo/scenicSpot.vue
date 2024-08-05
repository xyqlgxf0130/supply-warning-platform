<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { openType } from "@/api/cfg";
import {
  getScenicSpotList,
  addScenicSpot,
  editScenicSpot,
  delScenicSpot,
  uploadImage,
} from "@/api/basicInformation/scenicSpot";
import { scenicSpotDataFace } from "@/interface/basicInformation";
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
    label: "风景区编号",
    propName: "attractionsNo",
    width: "120px",
  },
  {
    label: "风景区名称",
    propName: "attractionsName",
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
    propName: "attractionsAddress",
    width: "250px",
  },
  {
    label: "状态",
    propName: "status",
    options: openType,
    switchProps: {
      name: "scenicSpot:switch",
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
    label: "风景区编号",
    propName: "attractionsNo",
    placeholder: "请填写风景区编号",
  },
  {
    inputProps: {},
    label: "风景区名称",
    propName: "attractionsName",
    placeholder: "请填写风景区名称",
  },
  {
    inputProps: {},
    label: "联系电话",
    propName: "mobilePhone",
    placeholder: "请填写联系电话",
  },
  {
    inputProps: {},
    label: "风景区地址",
    propName: "attractionsAddress",
    placeholder: "请填写风景区地址",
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
    label: "风景区编号",
    propName: "attractionsNo",
    placeholder: "请输入风景区编号",
    rules: [
      {
        required: true,
        message: "请输入风景区编号",
      },
    ],
    span: 12,
  },
  {
    label: "风景区名称",
    propName: "attractionsName",
    placeholder: "请输入风景区名称",
    rules: [
      {
        required: true,
        message: "请输入风景区名称",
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
    label: "风景区地址",
    propName: "attractionsAddress",
    placeholder: "请输入风景区地址",
    rules: [
      {
        required: true,
        message: "请输入风景区地址",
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
const tableData = ref([] as scenicSpotDataFace[]);
let seach = ref({} as { [key: string]: any });

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await getScenicSpotList<scenicSpotDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: scenicSpotDataFace) {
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

function editFormChange(queryParams: scenicSpotDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    delete params.id;
    addScenicSpot(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editScenicSpot(params.id, params).then((res) => {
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

function edit(row: scenicSpotDataFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = true;
    }
  });
  let {
    id,
    orgCode,
    status,
    attractionsNo,
    attractionsName,
    longitude,
    latitude,
    attractionsAddress,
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
        attractionsNo,
        attractionsName,
        longitude,
        latitude,
        attractionsAddress,
        mobilePhone,
        memo,
      });
    }
  });
}

//删除操作
function del(row: scenicSpotDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delScenicSpot(row.id).then(() => {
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
  editScenicSpot(row.id, row).then(() => {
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
      name="sysAttractionsInfo:query"
    >
      <cu-button name="scenicSpot:add" type="primary" @click="add">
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
            name="scenicSpot:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="scenicSpot:del"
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
      <cu-form :form-items="fieldData" ref="editForm" :span="24"></cu-form>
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
