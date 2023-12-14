<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import {
  vipType,
  vipstatus,
  idType,
  sexStr,
  vipLevels,
  companyTypes,
  whetherTypes,
  auditTypes,
  auditLevels,
} from "@/api/cfg";
import {
  vipInfoList,
  addVip,
  ToCompanyVip,
  upload,
  editVip,
  vipDownload,
  ToParty,
  queryMenu,
  editVipUser
} from "@/api/vip/vipManage";
import { vipInfoFace } from "@/interface/vip";
import { message, Modal } from "@/utils/ui";
import { downloadTemp } from "@/api/export/xls";
import { vipDepartList } from "@/api/base/vipDepart";
import { vipDepartFace } from "@/interface/baseuserFace";
import jsonTool from "@/utils/jsonTool";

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
    label: "会员名称",
    propName: "vipName",
  },
  {
    label: "手机号",
    propName: "mobilePhone",
    width: "200px",
  },
  {
    label: "会员编号",
    propName: "vipNo",
    width: "200px",
  },
  {
    label: "所属部门",
    propName: "departName",
    width: "180px",
  },
  {
    label: "会员类型",
    propName: "vipType",
    options: vipType,
  },
  {
    label: "企业会员",
    propName: "companyType",
    options: companyTypes,
  },
  {
    label: "会员等级",
    propName: "vipLevel",
    options: vipLevels,
  },
  {
    label: "是否为党员",
    propName: "isParty",
    options: whetherTypes,
  },
  // {
  //   label: "证件类型",
  //   propName: "idType",
  //   options: idType,
  // },
  // {
  //   label: "证件编号",
  //   propName: "idNum",
  //   width: "150px",
  // },
  {
    label: "昵称",
    propName: "nickName",
    width: "200px",
  },
  // {
  //   label: "电子邮箱",
  //   propName: "email",
  // },
  // {
  //   label: "性别",
  //   propName: "sex",
  //   options: sexStr,
  // },
  // {
  //   label: "头像地址",
  //   propName: "avatarUrl",
  // },
  // {
  //   label: "会员状态",
  //   propName: "status",
  //   options: vipstatus,
  // },
  // {
  //   label: "推荐人编号",
  //   propName: "vipRec",
  // },
  {
    label: "备注",
    propName: "remark",
    width: "200px",
  },
  {
    label: "openId",
    propName: "openId",
  },
  // {
  //   label: "更新人",
  //   propName: "updName",
  // },
  {
    label: "更新时间",
    propName: "updTime",
    width: "180px",
  },
]);
const fieldData = refdata.itemsRef([
  {
    label: "开卡机构号",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择开卡机构号",
    rules: [
      {
        required: true,
        message: "请选择开卡机构号",
      },
    ],
    replaceFields: {
      children: "children",
      label: "orgName",
      key: "id",
      value: "orgCode",
    },
    span: 24,
    // onSelect: getDepartList,
  },
  {
    selectProps: {},
    label: "所属部门",
    propName: "departNo",
    placeholder: "请选择所属部门",
    remoteMethod: fieldDepart,
    span: 24,
  },
  {
    inputProps: {},
    label: "会员名称",
    propName: "vipName",
    placeholder: "请填写会员名称",
    span: 24,
    rules: [
      {
        required: true,
        message: "请填写会员名称",
      },
    ],
  },
  {
    inputProps: {},
    label: "手机号",
    propName: "mobilePhone",
    placeholder: "请输入手机号",
    span: 24,
    rules: [
      {
        required: true,
        message: "请输入手机号",
      },
    ],
  },
  {
    selectProps: {},
    label: "会员等级",
    propName: "vipLevel",
    placeholder: "请选择会员等级",
    options: vipLevels,
    defaultValue: "1",
    span: 24,
    rules: [
      {
        required: true,
        message: "请选择会员等级",
      },
    ],
  },
  {
    selectProps: {},
    label: "企业会员",
    propName: "companyType",
    options: companyTypes,
    defaultValue: "1",
    placeholder: "请选择企业会员",
    span: 24,
    rules: [
      {
        required: true,
        message: "请选择企业会员",
      },
    ],
  },
  {
    selectProps: {},
    label: "审核类型",
    propName: "auditType",
    options: auditTypes,
    placeholder: "请选择审核类型",
    span: 24,
  },
  {
    selectProps: {},
    label: "审核级别",
    propName: "auditLevel",
    options: auditLevels,
    placeholder: "请选择审核级别",
    span: 24,
  },
  {
    label: "权限", // 控件显示的文本
    propName: "menuInfo",
    defaultValue: [],
    checkGrpProps: {},
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构",
    // onSelect: getDepartList,
  },
  {
    selectProps: {},
    label: "所属部门",
    propName: "departNo",
    placeholder: "请选择所属部门",
    remoteMethod: searchDepart,
    span: 24,
  },
  {
    inputProps: {},
    label: "会员编号",
    propName: "vipNo",
    placeholder: "请填写会员编号",
  },
  {
    inputProps: {},
    label: "手机号",
    propName: "mobilePhone",
    placeholder: "请填写手机号",
  },
  {
    selectProps: {},
    label: "会员类型",
    propName: "vipType",
    options: vipType,
    placeholder: "请选择会员类型",
  },
  {
    inputProps: {},
    label: "推荐人编号",
    propName: "vipRec",
    placeholder: "请填写推荐人编号",
  },
  {
    selectProps: {},
    label: "会员状态",
    propName: "status",
    options: vipstatus,
    placeholder: "请选择会员状态",
  },
  {
    selectProps: {},
    label: "是否为党员",
    propName: "isParty",
    options: whetherTypes,
    placeholder: "是否为党员",
  },
  {
    inputProps: {},
    label: "会员名称",
    propName: "vipName",
    placeholder: "请填写会员名称",
  },
  {
    selectProps: {},
    label: "证件类型",
    propName: "idType",
    options: idType,
    placeholder: "请选择证件类型",
  },
  {
    inputProps: {},
    label: "证件编号",
    propName: "idNum",
    placeholder: "请填写证件编号",
  },
  {
    selectProps: {},
    label: "性别",
    propName: "sex",
    options: sexStr,
    placeholder: "请选择性别",
  },
]);
const fieldFormItems = jsonTool.arrayToJson(fieldData.value, "propName");
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const tableData = ref([] as vipInfoFace[]);
// const form = ref({} as vipInfoFace);
const form = refdata.formOper();
let search = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);

//查询机构对应的角色
async function changeRoles() {
  const menuList: any = await queryMenu();
  fieldFormItems.menuInfo.options = menuList.map((item: any) => {
    return {
      label: item.menuName,
      value: item.id,
    };
  });
}

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await vipInfoList<vipInfoFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: vipInfoFace) {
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

// 获取会员部门
async function searchDepart(query: any) {
  if (!query) {
    return;
  }
  const departOptions = await vipDepartList<vipDepartFace>(
    { departName: query },
    { page: 1, pageSize: 20 }
  );
  searchFormItems.departNo.options = departOptions.rows.map((item) => {
    return {
      label: item.departName,
      value: item.departNo,
    };
  });
}

async function fieldDepart(query: any) {
  if (!query) {
    return;
  }
  const departOptions = await vipDepartList<vipDepartFace>(
    { departName: query },
    { page: 1, pageSize: 20 }
  );
  fieldFormItems.departNo.options = departOptions.rows.map((item) => {
    return {
      label: item.departName,
      value: item.departNo,
    };
  });
}
/**
 * 浮窗提交和取消操作
 * start
 */
function onFormListChange(queryParams: vipInfoFace) {
  if (!queryParams) {
    return;
  }
  if(queryParams.menuInfo){
    queryParams.menuInfo = queryParams.menuInfo.join(",");
  }else{
    queryParams.menuInfo = null
  }
  let params = Object.assign(queryParams, form.value);

  if (form.value.operType) {
    addVip(params).then((res: any) => {
      message.success("新增成功");
      dlgVisible.value = false;
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    if (form.value.isUser == "1") {
      editVipUser(params).then((res: any) => {
        message.success("修改成功");
        dlgVisible.value = false;
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    } else {
      editVip(params.vipNo, params).then((res: any) => {
        message.success("修改成功");
        dlgVisible.value = false;
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    }
  }
}

function handleOk(e: HTMLElement) {
  //启动from表单里的提交editFormChange回调处理方法
  if (editForm.value) {
    editForm.value.submitForm(onFormListChange);
  }
}

function handleCancel() {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  dlgVisible.value = false;
}

function add() {
  fieldData.value.forEach((item) => {
    if (
      item.propName == "orgCode" ||
      item.propName == "departNo" ||
      item.propName == "vipName" ||
      item.propName == "mobilePhone" ||
      item.propName == "vipLevel" ||
      item.propName == "companyType" ||
      item.propName == "menuInfo" ||
      item.propName == "auditType" ||
      item.propName == "auditLevel"
    ) {
      item.disabled = false;
    }
  });
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  form.value.isUser = "";
  dlgVisible.value = true;
}

function editUser(row: vipInfoFace) {
  fieldData.value.forEach((item) => {
    if (
      item.propName == "orgCode" ||
      item.propName == "departNo" ||
      item.propName == "mobilePhone"
    ) {
      item.disabled = true;
    } else {
      item.disabled = false;
    }
  });
  let {
    vipNo,
    orgCode,
    departNo,
    vipName,
    mobilePhone,
    vipLevel,
    companyType,
    menuInfo,
    auditType,
    auditLevel,
  } = row;
  form.value.operType = false;
  form.value.isUser = "1";
  dlgVisible.value = true;
  if(menuInfo){
    menuInfo = menuInfo.split(",")
  }else{
    menuInfo = []
  }
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        vipNo,
        orgCode,
        departNo,
        vipName,
        mobilePhone,
        vipLevel,
        companyType,
        menuInfo,
        auditType,
        auditLevel,
      });
    }
  });
}

function edit(row: vipInfoFace) {
  fieldData.value.forEach((item) => {
    if (
      item.propName == "orgCode" ||
      item.propName == "vipName" ||
      item.propName == "mobilePhone" ||
      item.propName == "vipLevel" ||
      item.propName == "menuInfo" ||
      item.propName == "auditType" ||
      item.propName == "auditLevel"
    ) {
      item.disabled = true;
    } else {
      item.disabled = false;
    }
  });
  let {
    vipNo,
    orgCode,
    departNo,
    vipName,
    mobilePhone,
    vipLevel,
    companyType,
    menuInfo,
    auditType,
    auditLevel,
  } = row;
  form.value.operType = false;
  form.value.isUser = "2";
  dlgVisible.value = true;
  if(menuInfo){
    menuInfo = menuInfo.split(",")
  }
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        vipNo,
        orgCode,
        departNo,
        vipName,
        mobilePhone,
        vipLevel,
        companyType,
        menuInfo,
        auditType,
        auditLevel,
      });
    }
  });
  fieldDepart(row.departName)
}
/**
 * 浮窗提交和取消操作
 * end
 */

//转企业微信

type Key = string | number;
const selectedRowKeys = ref([] as Key[]);
function onSelectChange(selectedKeys: Key[]) {
  console.log("element... changed: ", selectedKeys);
  selectedRowKeys.value = selectedKeys;
}
function turnWeCom() {
  if (selectedRowKeys.value.length == 0) {
    message.error("请选择要转换的会员信息");
    return false;
  }
  ToCompanyVip(selectedRowKeys.value).then((res) => {
    message.success("转换成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

function turnParty() {
  if (selectedRowKeys.value.length == 0) {
    message.error("请选择要转党的会员信息");
    return false;
  }
  ToParty(selectedRowKeys.value).then((res) => {
    message.success("转换成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

function downTmpXls() {
  downloadTemp("vipInfoImport.xlsx", "会员信息批量导入模版");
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

function putOut() {
  let form = {
    exportPage: "xls/exportVipInfo",
  };

  let params = Object.assign(search.value, form);
  vipDownload("xls/exportVipInfo", search.value, "会员信息").then(() => {
    message.success("导出成功");
  });
}
onMounted(() => {
  changeRoles();
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      :showCount="15"
    >
      <cu-button name="vipManage:add" type="primary" @click="add">
        + 新增
      </cu-button>
      <cu-button name="vipManage:check" @click="turnWeCom">
        企业会员
      </cu-button>
      <cu-button name="vipManage:party" @click="turnParty">
        转为党员
      </cu-button>
      <cu-button
        size="small"
        type="primary"
        name="vipManage:export"
        @click="putOut"
        >导出</cu-button
      >
      <cu-button name="vipManage:download" @click="downTmpXls">
        下载模板
      </cu-button>
      <el-upload
        class="upload-demo"
        action=""
        :http-request="preVipDepart"
        :show-file-list="false"
        style="margin-right: 10px; float: left"
      >
        <cu-button size="small" type="primary" name="vipManage:import"
          >批量新增</cu-button
        >
      </el-upload>
    </cu-action>
    <cu-table
      showCheckbox
      :columns="tableCols"
      actionWidth="160px"
      :dataList="tableData"
      :pagination="pageOptions"
      :loading="loading"
      :defaultExpandAll="true"
      @pagechange="getTableData"
      @select-change="onSelectChange"
      rowKey="vipNo"
    >
      <template #action="{ scope }">
        <button-grp>
          <cu-button
            @click="editUser(scope)"
            size="small"
            shape="round"
            name="vipManage:editUser"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="edit(scope)"
            size="small"
            shape="round"
            name="vipManage:edit"
            type="primary"
          >
            更改部门</cu-button
          >
        </button-grp>
      </template>
    </cu-table>
    <cu-dialog
      :title="form.operType ? '新增' : '修改'"
      :visible="dlgVisible"
      @ok="handleOk"
      @cancel="handleCancel"
      width="600px"
    >
      <cu-form
        :form-items="fieldData"
        ref="editForm"
        :span="24"
        labelWidth="150px"
        btnHidden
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
