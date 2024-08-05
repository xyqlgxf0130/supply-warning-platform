<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { openType, whetherTypes, menuTypes } from "@/api/cfg";
import {
  sysCanteenList,
  addSysCanteen,
  editSysCanteen,
  delSysCanteen,
} from "@/api/basicInformation/sysCanteen";
import { sysCanteenDataFace } from "@/interface/basicInformation";
import { uploadImage } from "@/api/basicInformation/img";
import jsonTool from "@/utils/jsonTool";
import { message, Modal } from "@/utils/ui";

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
    label: "食堂名称",
    propName: "canteenNo",
    propCode: "canteenName",
    width: "200px",
  },
  {
    label: "地址",
    propName: "canteenAddress",
    width: "250px",
    overflow: true,
  },
  {
    label: "经度",
    propName: "longitude",
  },
  {
    label: "纬度",
    propName: "latitude",
  },

  {
    label: "图片路径",
    propName: "imgUrl",
    width: "250px",
    overflow: true,
  },
  // {
  //   label: '菜单图片',
  //   propName: 'menuImg',
  //   imageProps: true, //是否是图片
  //   // preview: true, // 图片是否预览
  //   span: 2,
  // },

  {
    label: "状态",
    propName: "status",
    options: openType,
    switchProps: {
      name: "sysCanteen:switch",
      onChange: statusChg,
      title: (scope: any) => (scope.status == "1" ? "停用" : "启用"),
    },
    width: "100px",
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
    placeholder: "机构",
  },
  {
    inputProps: {},
    label: "食堂名称",
    propName: "canteenName",
    placeholder: "食堂名称",
  },
  {
    inputProps: {},
    label: "食堂编号",
    propName: "canteenNo",
    placeholder: "食堂编号",
  },

  {
    selectProps: {},
    label: "状态",
    propName: "status",
    options: openType,
    placeholder: "请选择状态",
  },
  {
    datePicker: {
      showTime: true,
    },
    label: "更新时间",
    propName: "updTime",
    placeholder: "更新时间",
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
    inputProps: {},
    label: "食堂编号",
    propName: "canteenNo",
    placeholder: "食堂编号",
    rules: [
      {
        required: true,
        message: "请填写食堂编号",
      },
    ],
    span: 12,
  },
  {
    inputProps: {},
    label: "食堂名称",
    propName: "canteenName",
    placeholder: "食堂名称",
    rules: [
      {
        required: true,
        message: "请填写食堂名称",
      },
    ],
    span: 12,
  },
  {
    inputProps: {},
    label: "食堂地址",
    propName: "canteenAddress",
    placeholder: "食堂地址",
    rules: [
      {
        required: true,
        message: "请填写食堂地址",
      },
    ],
    span: 12,
  },
  {
    numberProps: {},
    label: "经度",
    propName: "longitude",
    placeholder: "食堂经度",
    // rules: [
    //   {
    //     required: true,
    //     message: '请填写食堂经度',
    //   },
    // ],
    span: 12,
  },
  {
    numberProps: {},
    label: "纬度",
    propName: "latitude",
    placeholder: "食堂纬度",
    // rules: [
    //   {
    //     required: true,
    //     message: '请填写食堂纬度',
    //   },
    // ],
    span: 12,
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    placeholder: "请选择状态",
    options: openType,
    rules: [
      {
        required: true,
        message: "请选择状态",
      },
    ],
    defaultValue: "1",
    span: 12,
  },
  // {
  //   inputProps: {},
  //   label: '图片路径',
  //   propName: 'imgUrl',
  //   placeholder: '图片路径',
  //   // rules: [
  //   //   {
  //   //     required: true,
  //   //     message: '请填写图片路径',
  //   //   },
  //   // ],
  //   span: 24,
  // },
  {
    uploadProps: {
      uploadMethod: uploadImageInfo,
    },
    label: "图片",
    propName: "imgUrl",
    span: 24,
    // rules: [
    //   {
    //     required: true,
    //     message: '请上传图片',
    //   },
    // ],
  },
]);

const fieldFormItems = jsonTool.arrayToJson(fieldData.value, "propName");
const tableData = ref([] as sysCanteenDataFace[]);
const form = refdata.formOper();
let search = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await sysCanteenList<sysCanteenDataFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: sysCanteenDataFace) {
  if (searchParams) {
    // 执行查询
    search.value = searchParams;
    if (!search.value.orgCode) {
      delete search.value.orgCode;
    }
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    search.value = {};
  }
  pageOptions.current = 1;
  getTableData();
}

const imagePath = ref("");
async function uploadImageInfo(data: FormData, params: any) {
  let uploadItem = fieldFormItems.imgUrl;
  params = uploadItem.uploadProps.query;
  const result: any = await uploadImage(data, params);
  imagePath.value = result[0].detail;
  console.log("result", imagePath.value);
  // let menuImg = imagePath.value;
  // nextTick(() => {
  //   if (editForm.value) {
  //     editForm.value.setFormVal({ menuImg });
  //   }
  // });
}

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

function edit(row: sysCanteenDataFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = true;
    }
  });
  let {
    id,
    orgCode,
    longitude,
    latitude,
    imgUrl,
    canteenNo,
    canteenName,
    canteenAddress,
    status,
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
        longitude,
        latitude,
        imgUrl,
        canteenNo,
        canteenName,
        canteenAddress,
        status,
        memo,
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

function editFormChange(queryParams: sysCanteenDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (imagePath.value) {
    params.imgUrl = imagePath.value;
  }
  // console.log('params', params);
  // return false;
  if (form.value.operType) {
    // if (!imagePath.value) {
    //   message.error('请上传图片');
    //   return false;
    // }
    delete params.id;
    addSysCanteen(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    // if (!params.imgUrl && !imagePath.value) {
    //   message.error('请上传图片');
    //   return false;
    // } else if (!params.imgUrl && imagePath.value) {
    //   params.imgUrl = imagePath.value;
    // }
    editSysCanteen(params.id, params).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

//删除操作
function del(row: sysCanteenDataFace) {
  // console.log('row', row);
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delSysCanteen(row.id).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

// 状态切换
function statusChg(checked: Boolean, row: any) {
  row.status = checked ? "1" : "2";
  editSysCanteen(row.id, row).then(() => {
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
      name="sysCanteenInfo:query"
    >
      <cu-button name="sysCanteen:add" type="primary" @click="add">
        新 增
      </cu-button>
    </cu-action>
    <cu-table
      :columns="tableCols"
      actionWidth="150px"
      :dataList="tableData"
      :defaultExpandAll="true"
      :pagination="pageOptions"
      :loading="loading"
      @pagechange="getTableData"
    >
      <template #action="{ scope }">
        <button-grp>
          <cu-button
            @click="edit(scope)"
            size="small"
            shape="round"
            name="sysCanteen:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="sysCanteen:del"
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
        labelWidth="130px"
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
