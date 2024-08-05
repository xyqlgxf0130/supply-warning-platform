<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { bankDefault } from "@/api/cfg";
import {
  sysIssuBankList,
  addBank,
  editBank,
  delBank,
} from "@/api/merchant/lssuBank";
import { sysBankList } from "@/api/basicInformation/sysBank";
import { lssuBankDataFace } from "@/interface/merchant";
import { sysBankDataFace } from "@/interface/basicInformation";
import { message, Modal } from "@/utils/ui";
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
    label: "钱包名称",
    propName: "walletName",
  },
  {
    label: "是否默认",
    propName: "defaultFlag",
    options: bankDefault,
  },
  // {
  //   label: '银行编号',
  //   propName: 'bankId',
  // },
  {
    label: "管理渠道",
    propName: "name",
    propCode: "bankId",
    width: "200px",
  },
  {
    label: "钱包描述",
    propName: "description",
    width: "200px",
  },
  {
    label: "更新人",
    propName: "updName",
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
  },
  {
    selectProps: {},
    label: "管理渠道",
    propName: "bankId",
    placeholder: "请选择银行",
  },
  // {
  //   inputProps: {},
  //   label: '银行名称',
  //   propName: 'name',
  //   placeholder: '请填写银行名称',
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
    span: 12,
  },
  {
    selectProps: {},
    label: "管理渠道",
    propName: "bankInfo",
    placeholder: "请选择银行",
    rules: [
      {
        required: true,
        message: "请选择银行",
      },
    ],
    span: 12,
  },
  // {
  //   label: '银行名称',
  //   propName: 'name',
  //   placeholder: '请输入银行名称',
  //   rules: [
  //     {
  //       required: true,
  //       message: '请输入银行名称',
  //     },
  //   ],
  //   disabled: true,
  //   span: 12,
  // },
  // {
  //   label: '银行编号',
  //   propName: 'bankId',
  //   placeholder: '请输入银行编号',
  //   rules: [
  //     {
  //       required: true,
  //       message: '请输入银行编号',
  //     },
  //   ],
  //   span: 12,
  // },
  {
    label: "钱包名称",
    propName: "walletName",
    placeholder: "请输入钱包名称",
    rules: [
      {
        required: true,
        message: "请输入钱包名称",
      },
    ],
    span: 24,
  },
  {
    label: "银行描述",
    propName: "description",
    placeholder: "请输入银行描述",
    span: 24,
  },
  {
    label: "显示顺序",
    propName: "displayOrder",
    placeholder: "请输入显示顺序",
    numberProps: {},
    span: 12,
  },
  {
    selectProps: {},
    label: "是否默认",
    propName: "defaultFlag",
    placeholder: "请选择",
    options: bankDefault,
    rules: [
      {
        required: true,
        message: "请选择",
      },
    ],
    span: 12,
  },
]);

const tableData = ref([] as lssuBankDataFace[]);
let seach = ref({} as { [key: string]: any });
const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const fieldDataItems = jsonTool.arrayToJson(fieldData.value, "propName");
const searchForm = ref<null | HTMLFormElement>(null);
// 获取银行信息
async function getBankInfo() {
  const bankList = await sysBankList<sysBankDataFace>(
    {},
    {
      page: 1,
      pageSize: 99,
    }
  );
  searchFormItems.bankId.options = bankList.rows.map((item) => {
    return {
      label: item.name + `[${item.id}]`,
      value: item.id,
    };
  });
  fieldDataItems.bankInfo.options = bankList.rows.map((item) => {
    return {
      label: item.name + `[${item.id}]`,
      value: { id: item.id, name: item.name },
    };
  });
}

// async function getBankName() {
//   const bankInfo = await sysBankList<sysBankDataFace>(
//     {},
//     {
//       page: 1,
//       pageSize: 99,
//     }
//   );
// }

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await sysIssuBankList<lssuBankDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: lssuBankDataFace) {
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

function edit(row: lssuBankDataFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = true;
    }
  });
  let {
    id,
    orgCode,
    description,
    walletName,
    displayOrder,
    defaultFlag,
    bankId,
    name,
  } = row;
  let bankInfo = { id: bankId, name: name };
  form.value = {
    operType: false,
    id,
  };
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        orgCode,
        bankInfo,
        description,
        walletName,
        displayOrder,
        defaultFlag,
      });
    }
  });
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

function editFormChange(queryParams: lssuBankDataFace) {
  if (!queryParams) {
    return;
  }

  let params = Object.assign(queryParams, form.value);
  params.name = params.bankInfo.name;
  params.bankId = params.bankInfo.id;
  if (form.value.operType) {
    delete params.id;
    addBank(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editBank(params.id, params).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

//删除操作
function del(row: lssuBankDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delBank(row.id).then(() => {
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
  getBankInfo();
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      name="sysIssuBank:query"
    >
      <cu-button name="bank:add" type="primary" @click="add"> 新 增 </cu-button>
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
            name="bank:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="bank:del"
            iconName="del"
            color="red"
          >
          </cu-button>
        </button-grp>
      </template>
    </cu-table>
    <cu-dialog
      width="680px"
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
