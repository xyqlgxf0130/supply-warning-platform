<script lang="ts" setup>
import { onMounted, ref, nextTick, reactive } from "vue";
import {
  getListTownBank,
  addTownCard,
  queryByIdCard,
  queryAll,
  crquery,
  delTownCard,
  editTownCard,
} from "@/api/townVip/townCard"; //接口
import { vipTownCardFace } from "@/interface/vipTown";
import { FormState } from "@/interface/vipTown";
import jsonTool from "@/utils/jsonTool";
import { refdata } from "@/hooks/refdata";
import { message, Modal } from "@/utils/ui";
import dayjs from "dayjs";
import { othBankFlags, statuss } from "@/api/cfg";
const loading = ref(false);
const dlgVisible = ref(false);
const ifDisabled = ref(false);
const pageOptions = refdata.pageOptions();
const formState = reactive<FormState>({
  idCard: "",
});

const tableCols = refdata.columnsRef([
  {
    label: "乡镇",
    propName: "orgCode",
    propCode: "orgName",
    width: "220px",
  },
  {
    label: "姓名",
    propName: "name",
    width: "250px",
  },
  {
    label: "身份证号",
    propName: "idCard",
    width: "220px",
  },
  {
    label: "他行标志",
    propName: "othBankFlag",
    options: othBankFlags,
    width: "150px",
  },
  {
    label: "状态",
    propName: "status",
    options: statuss,
    width: "150px",
  },
  {
    label: "账户",
    propName: "crAccNo",
    propCode: "crAccName",
  },
  {
    label: "银行编号",
    propName: "crBankNo",
    width: "250px",
  },
  {
    label: "省份编号",
    propName: "crProv",
    width: "100px",
  },
  {
    label: "币种编号",
    propName: "crCur",
    width: "100px",
  },
  {
    label: "更新时间",
    propName: "updTime",
    width: "180px",
  },
  {
    label: "更新人",
    propName: "updName",
    width: "120px",
  },
]);

const fieldData = refdata.itemsRef([
  {
    inputProps: {},
    label: "姓名",
    propName: "name",
    placeholder: "请输入姓名",
    rules: [
      {
        required: true,
        message: "请输入姓名",
      },
    ],
    span: 12,
  },
  {
    label: "乡镇名称",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择乡镇名称",
    rules: [
      {
        required: true,
        message: "请选择乡镇名称",
      },
    ],
    replaceFields: {
      children: "children",
      label: "orgName",
      key: "id",
      value: "orgCode",
    },
    span: 12,
  },
  {
    selectProps: {},
    label: "他行标志",
    propName: "othBankFlag",
    options: othBankFlags,
    placeholder: "请输入他行标志",
    rules: [
      {
        required: true,
        message: "请选择他行标志",
      },
    ],
  },
  {
    inputProps: {},
    label: "账户编号",
    propName: "crAccNo",
    placeholder: "请输入账户编号",
    rules: [
      {
        required: true,
        message: "请输入账户编号",
      },
    ],
    span: 12,
  },
  {
    inputProps: {},
    label: "账户名称",
    propName: "crAccName",
    placeholder: "请输入账户名称",
    rules: [
      {
        required: true,
        message: "请输入账户名称",
      },
    ],
    span: 12,
  },
  {
    inputProps: {},
    label: "银行编号",
    propName: "crBankNo",
    placeholder: "请输入银行编号",
    rules: [
      {
        required: true,
        message: "请输入银行编号",
      },
    ],
    span: 12,
  },
  {
    selectProps: {},
    label: "省份编号",
    propName: "crProv",
    placeholder: "请输入省份编号",
    rules: [
      {
        required: true,
        message: "请选择省份编号",
      },
    ],
  },
  {
    selectProps: {},
    label: "币种编号",
    propName: "crCur",
    placeholder: "请输入币种编号",
    rules: [
      {
        required: true,
        message: "请选择币种编号",
      },
    ],
  },
]);

const searchFiled = refdata.itemsRef([
  {
    label: "乡镇名称",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择乡镇名称",
    replaceFields: {
      children: "children",
      label: "orgName",
      key: "id",
      value: "orgCode",
    },
  },
  {
    inputProps: {},
    label: "身份证号",
    propName: "idCard",
    placeholder: "请输入身份证号",
  },
  {
    inputProps: {},
    label: "账户编号",
    propName: "crAccNo",
    placeholder: "请输入账户编号",
  },
  {
    inputProps: {},
    label: "银行编号",
    propName: "crBankNo",
    placeholder: "请输入银行编号",
  },
  {
    selectProps: {},
    label: "他行标志",
    propName: "othBankFlag",
    options: othBankFlags,
    placeholder: "他行标志",
  },
  {
    selectProps: {},
    label: "省份编号",
    propName: "crProv",
    placeholder: "省份编号",
    width: "150px",
  },
  {
    selectProps: {},
    label: "币种编号",
    propName: "crCur",
    placeholder: "币种编号",
  },
]);

const tableData = ref([] as vipTownCardFace[]);
const form = ref({} as any);
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);
const idCardHolderInfo = ref({} as any);
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const tableColsItems = jsonTool.arrayToJson(tableCols.value, "propName");
const fieldDataItems = jsonTool.arrayToJson(fieldData.value, "propName");

async function getProv() {
  const stationWork: any = await queryAll({});
  searchFormItems.crProv.options =
    tableColsItems.crProv.options =
    fieldDataItems.crProv.options =
      stationWork.map((item: any) => {
        return {
          label: item.provinceName,
          value: item.provinceCode,
        };
      });
}

async function getCur() {
  const stationWork: any = await crquery({});
  searchFormItems.crCur.options =
    tableColsItems.crCur.options =
    fieldDataItems.crCur.options =
      stationWork.map((item: any) => {
        return {
          label: item.crName,
          value: item.crCode,
        };
      });
}

/**
 * 获取数据相关
 * start
 */
async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await getListTownBank<vipTownCardFace>(seach.value, params);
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

function add() {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.addType = true;
  dlgVisible.value = true;
  ifDisabled.value = false;
}

async function edit(row: vipTownCardFace) {
  console.log("进来", row);
  let {
    id,
    crAccName,
    crAccNo,
    crBankNo,
    crCur,
    crProv,
    idCard,
    name,
    orgCode,
    othBankFlag,
  } = row;
  form.value.addType = false;
  dlgVisible.value = true;
  formState.idCard = idCard;
  ifDisabled.value = true;
  fieldDataItems.orgCode.disabled = true
  fieldDataItems.name.disabled = true
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        id,
        crAccName,
        crAccNo,
        crBankNo,
        crCur,
        crProv,
        idCard,
        name,
        orgCode,
        othBankFlag,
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
  formState.idCard = "";
  form.value.idCard = formState.idCard;
  dlgVisible.value = false;
}

// // 提交信息
function editFormChange(queryParams: vipTownCardFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  console.log(";", params);
  if (form.value.addType) {
    delete params.id;
    params.idCard = formState.idCard
    addTownCard(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editTownCard(params.id, params).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

// 查询身份证号码
async function handleFinish() {
  form.value.idCard = formState.idCard;
  let data = await queryByIdCard(formState.idCard);
  idCardHolderInfo.value = data;
  if (idCardHolderInfo.value) {
    let name = idCardHolderInfo.value.realName;
    let orgCode = idCardHolderInfo.value.orgCode;
    if (editForm.value) {
      editForm.value.setFormVal({ name, orgCode });
    }
  } else {
    message.error("未查到该身份证数据");
  }
}

//删除操作
function del(row: vipTownCardFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delTownCard(row.id).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
  });
}

onMounted(() => {
  getTableData();
  getProv();
  getCur();
});

const buttons = [
  { label: "编 辑", onClick: edit, name: "bankCard:edit" },
  { label: "删 除", onClick: del, name: "bankCard:del" },
];
</script>


<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange">
      <cu-button
        name="bankCard:add"
        type="primary"
        icon="plus"
        @click="add"
        style="margin-right: 10px"
        >新增</cu-button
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
      width="800px"
      @ok="handleOk"
      @cancel="handleCancel"
    >
      <el-form :inline="true" :model="formState" class="demo-form-inline">
        <el-form-item label="身份证号" class="idCard-box">
          <el-input
            v-model="formState.idCard"
            placeholder="请输入身份证号"
            class="idCard-input"
            :disabled="ifDisabled"
            clearable
          >
          </el-input>
        </el-form-item>
        <el-form-item>
          <el-button
            type="primary"
            @click="handleFinish"
            :disabled="formState.idCard === '' || ifDisabled"
            >查询
          </el-button>
        </el-form-item>
      </el-form>
      <cu-form
        :form-items="fieldData"
        label-width="110px"
        ref="editForm"
      ></cu-form>
    </cu-dialog>
  </div>
</template>



<style lang="less" scoped>
.idCard-box {
  margin-left: 42px;
  margin-bottom: 12px;

  .idCard-input {
    width: 400px;
  }
}

.action-btn {
  margin-right: 10px;

  &:last-child {
    margin-right: 0px;
  }
}
</style>