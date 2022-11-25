<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import {
  getVipTownPayList,
  addVipTownPay,
  editVipTownPay,
  delVipTownPay,
} from "@/api/townVip/vipTownPay"; //接口
import {
  vipTownPayDataFace,
  vipTownPayFormFace,
  vipTownPayQueryParamsFace,
} from "@/interface/vipTown";
import { PaginationFace, FormItemFace } from "@/components/types/uiFace";
import { message, Modal } from "@/utils/ui";
import { refdata } from "@/hooks/refdata";
import { file } from "@/api/fileApi";

const loading = ref(false);
const dlgVisible = ref(false);
const isShowInto = ref(false);
const pageOptions = refdata.pageOptions();

const tableCols = refdata.columnsRef([
  {
    label: "省",
    propName: "provinceName",
    propCode: "provinceCode",
    width: "180px",
  },
  {
    label: "地区",
    propName: "cityName",
    propShow: ["districtName", "townName"],
  },
  // {
  //   label: '市',
  //   propName: 'cityCode',
  //   key: 'cityCode',
  //   width: '200px'
  // },
  // {
  //   label: '区',
  //   propName: 'districtCode',
  //   key: 'districtCode',
  //   width: '200px'
  // },
  // {
  //   label: '乡镇',
  //   propName: 'townCode',
  //   key: 'townCode',
  //   width: '300px'
  // },
  {
    label: "缴费金额",
    propName: "payAmt",
    precision: 2,
    width: "150px",
  },
  {
    label: "更新时间",
    propName: "updTime",
    width: "200px",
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
    replaceFields: {
      children: "children",
      label: "orgName",
      key: "id",
      value: "orgCode",
    },
    span: 24,
  },
  {
    numberProps: {},
    label: "缴费金额",
    propName: "payAmt",
    placeholder: "请输入缴费金额",
    rules: [
      {
        required: true,
        message: "请输入缴费金额",
      },
    ],
    span: 24,
  },
]);

const searchFiled = refdata.itemsRef([
  {
    label: "机构名称",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构名称",
    replaceFields: {
      children: "children",
      label: "orgName",
      key: "id",
      value: "orgCode",
    },
  },
  {
    numberProps: {},
    label: "缴费金额",
    propName: "payAmt",
    placeholder: "请输入缴费金额",
  },
]);

const normFieldData = refdata.itemsRef([
  {
    label: "乡镇名称",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择乡镇",
    rules: [
      {
        required: true,
        message: "请选择乡镇",
      },
    ],
    onChange: normOrgSelect,
  },
  {
    label: "上传文件",
    uploadProps: {
      uploadMethod: normUpload,
      fileType: "xls",
      listType: "text",
      query: {},
    },
    propName: "townUser",
    rules: [
      {
        required: true,
        message: "请上传文件",
      },
    ],
    disabled: true,
    span: 24,
  },
]);

const tableData = ref([] as vipTownPayDataFace[]);
const form = ref({} as vipTownPayFormFace);
let seach = ref({} as { [key: string]: any });
const intoFormlist = ref<null | HTMLFormElement>(null);
const editForm = ref<null | HTMLFormElement>(null);

/**
 * 获取数据相关
 * start
 */
async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await getVipTownPayList<vipTownPayDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function handleSearch(pagination: PaginationFace) {
  let { pageSize, current } = pagination;
  pageOptions.pageSize = pageSize;
  pageOptions.current = current;
  getTableData();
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
function editFormChange(queryParams: vipTownPayQueryParamsFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  // console.log('params', params)
  if (form.value.addType) {
    // delete params.id;
    addVipTownPay(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editVipTownPay(params.id, params).then((res) => {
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
  form.value.addType = true;
  dlgVisible.value = true;
}
//修改
async function edit(row: vipTownPayDataFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = true;
    }
  });
  let { id, orgCode, provinceCode, cityCode, districtCode, townCode, payAmt } =
    row;
  form.value.addType = false;
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        id,
        orgCode,
        provinceCode,
        cityCode,
        districtCode,
        townCode,
        payAmt,
      });
    }
  });
}
//删除操作
function del(row: vipTownPayDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delVipTownPay(row.id).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
  });
}
// function statusChg(checked: Boolean, row: any) {
//   console.log("checked", checked);
//   row.status = checked ? 2 : 3
//   editVipTown(row).then(() => {
//     getTableData()
//     message.success('状态切换成功');
//   })
// }

function getInto() {
  if (intoFormlist.value) {
    intoFormlist.value.resetForm();
  }
  isShowInto.value = true;
}

function normDownTmpXls() {
  // let tidUrl = '/vipTownPay/download?fileName=vipTownPayTemplate'
  let tidUrl = "/xls/downloadTemp?fileName=vipTownPayTemplate";
  file.download(tidUrl, "乡镇缴费标准模板.xlsx");
}

function normOrgSelect(code: String) {
  let uploadItem = normFieldData.value[1];
  uploadItem.disabled = !code;
  uploadItem.uploadProps.query = { orgCode: code };
}

async function normUpload(data: FormData, params: any) {
  let uploadItem = normFieldData.value[1];
  params = uploadItem.uploadProps.query;
  let url = "/vipTownPay/batch";
  const res = await file.upload(data, params, url);
  if (res == true) isShowInto.value = false;
  setTimeout(() => {
    getTableData();
  }, 1000);
}

const sFormRef = ref();
onMounted(() => {});

const buttons = [
  { label: "编 辑", onClick: edit, name:"pay:edit" },
  { label: "删 除", onClick: del, color: "orange",name:"pay:del"  },
];
</script>


<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange">
      <cu-button name="pay:add" type="primary" icon="plus" @click="add">新 增</cu-button>
      <cu-button
      name="pay:downLoad"
        style="margin-left: 10px"
        @click="normDownTmpXls"
        color="#409eff"
      >
        下载模板
      </cu-button>
      <cu-button  name="pay:getInto" type="primary" style="margin-left: 10px" @click="getInto"
        >导 入</cu-button
      >
    </cu-action>

    <cu-table
      :columns="tableCols"
      :data-list="tableData"
      :pagination="pageOptions"
      :loading="loading"
      @pagechange="getTableData"
      :row-actions="buttons"
    >
    </cu-table>
    <cu-dialog
      :title="form.addType ? '新增' : '修改'"
      :visible="dlgVisible"
      width="500px"
      @ok="handleOk"
      @cancel="handleCancel"
    >
      <cu-form :form-items="fieldData" ref="editForm"></cu-form>
    </cu-dialog>

    <cu-dialog
      title="乡镇缴费标准导入"
      :visible="isShowInto"
      width="600px"
      okText=""
      @cancel="isShowInto = false"
    >
      <cu-form bordered :form-items="normFieldData" ref="intoFormlist">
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