<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { whetherTypes, departFlags } from "@/api/cfg";
import {
  vipDepartList,
  departTreeList,
  addVipDepart,
  editVipDepart,
  delVipDepart,
  upload,
  vipDepartParent,
} from "@/api/base/vipDepart";
import { vipDepartFace } from "@/interface/baseuserFace";
import jsonTool from "@/utils/jsonTool";
import { downloadTemp } from "@/api/export/xls";
import { message, Modal } from "@/utils/ui";
import { sysBankList } from "@/api/basicInformation/sysBank";
import { sysBankDataFace } from "@/interface/basicInformation";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  // {
  //   label: "机构",
  //   propName: "orgCode",
  //   propCode: "orgName",
  //   width: "300px",
  // },
  {
    label: "部门名称/编号",
    propName: "departName",
    propCode: "departNo",
  },
  {
    label: "钱包编码",
    propName: "bankId",
  },
  {
    label: "享受企业折扣",
    propName: "departDis",
    options: whetherTypes,
  },
  // {
  //   label: "创建人",
  //   propName: "crtName",
  //   width: "100px",
  // },
  // {
  //   label: "创建时间",
  //   propName: "crtTime",
  // },
  // {
  //   label: "更新人",
  //   propName: "updName",
  //   width: "100px",
  // },
  // {
  //   label: "更新时间",
  //   propName: "updTime",
  // },
]);
const searchFiled = refdata.itemsRef([
  // {
  //   label: "机构",
  //   orgSelect: {},
  //   propName: "orgName",
  //   propCode: "orgCode",
  //   placeholder: "机构",
  // },
  {
    inputProps: {},
    label: "部门名称",
    propName: "departName",
    placeholder: "部门名称",
  },
  {
    inputProps: {},
    label: "部门编号",
    propName: "departNo",
    placeholder: "部门编号",
  },
  // {
  //   selectProps: {},
  //   label: "享受企业折扣",
  //   propName: "departDis",
  //   options: whetherTypes,
  //   placeholder: "享受企业折扣",
  // },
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
    label: "部门类型",
    propName: "departFlag",
    options: departFlags,
    placeholder: "请选择部门类型",
    rules: [
      {
        required: true,
        message: "请选择部门类型",
      },
    ],
    span: 24,
  },
  {
    inputProps: {},
    label: "部门编号",
    propName: "departNo",
    placeholder: "部门编号",
    rules: [
      {
        required: true,
        message: "请填写部门编号",
      },
    ],
    span: 24,
  },

  {
    inputProps: {},
    label: "部门名称",
    propName: "departName",
    placeholder: "部门名称",
    rules: [
      {
        required: true,
        message: "请填写部门名称",
      },
    ],
    span: 24,
  },
  {
    radioBtn: {},
    label: "享受企业折扣",
    propName: "departDis",
    options: whetherTypes,
    defaultValue: "1",
    rules: [
      {
        required: true,
        message: "请选择享受企业折扣",
      },
    ],
    span: 24,
  },
  {
    selectProps: {},
    label: "钱包编码",
    propName: "bankId",
    placeholder: "请选择钱包编码",
  },
]);

const fieldFormItems = jsonTool.arrayToJson(fieldData.value, "propName");
const tableData = ref([] as vipDepartFace[]);
const form = refdata.formOper();
let search = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true;
  let data: any = await departTreeList<vipDepartFace>(search.value);
  tableData.value = data;
  loading.value = false;
}

function searchChange(searchParams: vipDepartFace) {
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

function add(row: vipDepartFace) {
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
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        parentId: row.departNo,
        parentPath: row.path,
        parentNo: row.id,
      });
    }
  });
}

function edit(row: vipDepartFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = true;
    }
  });
  let {
    id,
    orgCode,
    departName,
    departNo,
    departDis,
    bankId,
    parentId,
    path,
    parentNo,
    departFlag,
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
        departName,
        departNo,
        departDis,
        bankId,
        parentId,
        path,
        parentNo,
        departFlag,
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

function editFormChange(queryParams: vipDepartFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    params.path = params.parentPath + "/" + params.departNo;
    delete params.id;
    addVipDepart(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    let lastIndex = params.path.lastIndexOf("/");
    params.path = params.path.substring(0, lastIndex + 1) + params.departNo;
    editVipDepart(params.id, params).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

//删除操作
function del(row: vipDepartFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delVipDepart(row.id).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

function downTmpXls() {
  downloadTemp("vipDepartImport", "部门批量导入模版");
}

function preVipDepart(uploadInfo: any) {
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

async function getBank() {
  const bank = await sysBankList<sysBankDataFace>(
    {},
    {
      page: 1,
      pageSize: 99,
    }
  );
  fieldFormItems.bankId.options = bank.rows.map((item) => {
    return {
      label: item.name,
      value: item.id,
    };
  });
}

onMounted(() => {
  getBank();
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
    >
      <!-- <cu-button name="vipDepart:add" type="primary" @click="add">
        新 增
      </cu-button> -->
      <cu-button name="vipDepart:download" @click="downTmpXls">
        下载模板
      </cu-button>
      <!-- <el-upload
        class="upload-demo"
        action=""
        :http-request="preVipDepart"
        :show-file-list="false"
        style="margin-right: 10px; float: left"
      >
        <cu-button size="small" type="primary" name="vipDepart:import"
          >批量新增</cu-button
        >
      </el-upload> -->
    </cu-action>
    <cu-table
      rowKey="departNo"
      :columns="tableCols"
      :dataList="tableData"
      :loading="loading"
      :pagination="null"
      :show-number="false"
      actionWidth="150px"
      :default-expand-all="true"
      keepHeight="226px"
    >
      <template #action="{ scope }">
        <button-grp>
          <cu-button
            name="vipDepart:add"
            @click="add(scope)"
            iconName="add"
            size="small"
            shape="round"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="edit(scope)"
            size="small"
            shape="round"
            name="vipDepart:edit"
            iconName="edit"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="vipDepart:del"
            iconName="del"
            color="red"
          >
          </cu-button>
        </button-grp>
      </template>
    </cu-table>
    <cu-dialog
      width="500px"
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
