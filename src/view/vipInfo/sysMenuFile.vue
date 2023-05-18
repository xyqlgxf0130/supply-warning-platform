<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import {
  menuFileList,
  addMenuFile,
  editMenuFile,
  delMenuFile,
} from "@/api/basicInformation/sysMenuFile";
import { sysCanteenList } from "@/api/basicInformation/sysCanteen";
import {
  MenuFileDataFace,
  sysCanteenDataFace,
} from "@/interface/basicInformation";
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
    width:'200px'
  },
  {
    label: "文件URl",
    propName: "documentUrl",
    overflow: true,
    width:'300px'
  },
  {
    label: "食堂",
    propName: "canteenId",
    propCode: "canteenName",
    width:'300px'
  },
  {
    label: "周一菜单",
    propName: "mondayMenu",
    width:'300px'
  },
  {
    label: "周二菜单",
    propName: "tuesdayMenu",
    width:'300px'
  },
  {
    label: "周三菜单",
    propName: "wednesdayMenu",
    width:'300px'
  },
  {
    label: "周四菜单",
    propName: "thursdayMenu",
    width:'300px'
  },
  {
    label: "周五菜单",
    propName: "fridayMenu",
    width:'300px'
  },
  {
    label: "周六菜单",
    propName: "saturdayMenu",
    width:'300px'
  },
  {
    label: "周日菜单",
    propName: "sundayMenu",
    width:'300px'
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
    label: "文件名称",
    propName: "documentName",
    placeholder: "文件名称",
  },
  {
    inputProps: {},
    label: "文件编号",
    propName: "documentNo",
    placeholder: "文件编号",
  },
  {
    selectProps: {},
    label: "食堂",
    propName: "canteenId",
    placeholder: "请选择食堂",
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
    span: 24,
  },
  {
    selectProps: {},
    label: "食堂",
    propName: "canteenId",
    placeholder: "请选择食堂",
    span: 24,
    rules: [
      {
        required: true,
        message: "请选择食堂",
      },
    ],
  },
  {
    inputProps: {},
    label: "周一菜单",
    propName: "mondayMenu",
    placeholder: "周一菜单",
    span: 24,
  },
  {
    inputProps: {},
    label: "周二菜单",
    propName: "tuesdayMenu",
    placeholder: "周二菜单",
    span: 24,
  },
  {
    inputProps: {},
    label: "周三菜单",
    propName: "wednesdayMenu",
    placeholder: "周三菜单",
    span: 24,
  },
  {
    inputProps: {},
    label: "周四菜单",
    propName: "thursdayMenu",
    placeholder: "周四菜单",
    span: 24,
  },
  {
    inputProps: {},
    label: "周五菜单",
    propName: "fridayMenu",
    placeholder: "周五菜单",
    span: 24,
  },
  {
    inputProps: {},
    label: "周六菜单",
    propName: "saturdayMenu",
    placeholder: "周六菜单",
    span: 24,
  },
  {
    inputProps: {},
    label: "周日菜单",
    propName: "sundayMenu",
    placeholder: "周日菜单",
    span: 24,
  },
  {
    datePicker: {
      isRange: true,
      showTime: true,
    },
    label: "有效期",
    propName: "txntimeRange",
    propNames: {
      start: "startDate",
      end: "endDate",
    },
    placeholder: "请求时间",
    rules: [
      {
        required: true,
        message: "请选择有效期",
      },
    ],
  },
  {
    uploadProps: {
      uploadMethod: uploadImageInfo,
    },
    label: "图片",
    propName: "documentUrl",
    span: 24,
  },
]);

const fieldFormItems = jsonTool.arrayToJson(fieldData.value, "propName");
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const tableData = ref([] as MenuFileDataFace[]);
const form = refdata.formOper();
let search = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);

// 获取食堂列表
async function getCanteenList() {
  const canteenOptions = await sysCanteenList<sysCanteenDataFace>(
    {},
    { pageSize: 99, page: 1 }
  );
  // console.log('departOptions', departOptions);
  fieldFormItems.canteenId.options = searchFormItems.canteenId.options =
    canteenOptions.rows.map((item) => {
      return {
        label: item.canteenName,
        value: item.id,
      };
    });
}

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await menuFileList<MenuFileDataFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: MenuFileDataFace) {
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
  console.log("sc");
  let uploadItem = fieldFormItems.documentUrl;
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
const lookVisible = ref(false);
const documentUrl = ref("");
function look(row: MenuFileDataFace) {
  lookVisible.value = true;
  documentUrl.value = row.documentUrl;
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

function edit(row: MenuFileDataFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = true;
    }
  });
  let {
    id,
    orgCode,
    documentName,
    documentNo,
    documentUrl,
    canteenId,
    type,
    endDate,
    startDate,
    mondayMenu,
    tuesdayMenu,
    wednesdayMenu,
    thursdayMenu,
    fridayMenu,
    saturdayMenu,
    sundayMenu,
  } = row;
  form.value.operType = false;
  form.value = {
    operType: false,
    id,
  };
  let txntimeRange = [startDate, endDate];
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        orgCode,
        documentName,
        documentNo,
        documentUrl,
        canteenId,
        type,
        txntimeRange,
        mondayMenu,
        tuesdayMenu,
        wednesdayMenu,
        thursdayMenu,
        fridayMenu,
        saturdayMenu,
        sundayMenu,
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
  lookVisible.value = false;
}

function editFormChange(queryParams: MenuFileDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  // console.log('params', params);
  // return false;
  if (form.value.operType) {
    if (!imagePath.value) {
      message.error("请上传图片");
      return false;
    }
    params.documentUrl = imagePath.value;
    delete params.id;
    addMenuFile(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    if (!params.documentUrl && !imagePath.value) {
      message.error("请上传图片");
      return false;
    } else if (!params.documentUrl && imagePath.value) {
      params.documentUrl = imagePath.value;
    }
    editMenuFile(params.id, params).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

//删除操作
function del(row: MenuFileDataFace) {
  // console.log('row', row);
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delMenuFile(row.id).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

onMounted(() => {
  getCanteenList();
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
    >
      <cu-button name="sysMenuFile:add" type="primary" @click="add">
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
            @click="look(scope)"
            size="small"
            shape="round"
            name="sysMenuFile:look"
            iconName="eye"
            color="green"
          >
          </cu-button>
          <cu-button
            @click="edit(scope)"
            size="small"
            shape="round"
            name="sysMenuFile:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="sysMenuFile:del"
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
    <cu-dialog
      width="800px"
      title="查看文件"
      :visible="lookVisible"
      @ok="handleCancel"
      @cancel="handleCancel"
    >
      <!-- <cu-image></cu-image> -->
      <cu-image :src="documentUrl" :preview="documentUrl" />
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
