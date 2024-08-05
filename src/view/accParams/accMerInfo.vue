<script lang="ts" setup>
import { onMounted, ref } from "vue";
import { refdata } from "@/hooks/refdata";
import {
  accMerInfoList,
  addAccMerInfo,
  editAccMerInfo,
  delAccMerInfo,
} from "@/api/accountManage/accountManage"; //接口
import { accMerInfoFace } from "@/interface/accountManage";
import { sysBankList } from "@/api/basicInformation/sysBank";
import { sysBankDataFace } from "@/interface/basicInformation";
import { message, Modal } from "@/utils/ui";
import {
  openSign,
  openTypes,
  certTypes,
  shopIsDefault,
  merstatus,
} from "@/api/cfg";
import jsonTool from "@/utils/jsonTool";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构名称",
    propName: "orgCode",
    propCode: "orgName",
    width: "250px",
  },
  {
    label: "银行id",
    propName: "bankId",
    width: "180px",
  },
  {
    label: "企业编号",
    propName: "userId",
    width: "260px",
  },
  {
    label: "二级商户号",
    propName: "userNo",
    width: "180px",
  },
  {
    label: "银行内部帐户",
    propName: "acctNo",
    width: "180px",
  },
  {
    label: "开户标记",
    propName: "openSign",
    options: openSign,
    width: "150px",
  },
  {
    label: "开户方性质",
    propName: "openType",
    options: openTypes,
    width: "150px",
  },
  {
    label: "证件类型",
    propName: "certType",
    options: certTypes,
    width: "150px",
  },
  {
    label: "是否结算",
    propName: "settleFlag",
    options: shopIsDefault,
    width: "150px",
  },
  {
    label: "是否给云化",
    propName: "yunhuaSettleFlag",
    options: shopIsDefault,
    width: "150px",
  },
  {
    label: "是否是服务费账户",
    propName: "serviceChargeFlag",
    options: shopIsDefault,
    width: "150px",
  },
  {
    label: "是否是垫资户",
    propName: "refundFlag",
    options: shopIsDefault,
    width: "150px",
  },
  {
    label: "商户状态",
    propName: "status",
    options: merstatus,
    width: "150px",
  },
  {
    label: "用户名称",
    propName: "userName",
    width: "180px",
  },
  {
    label: "证件号码",
    propName: "certNo",
    width: "180px",
  },
  {
    label: "营业执照有效期",
    propName: "certValidDate",
    width: "180px",
  },
  {
    label: "预留手机号",
    propName: "preMobile",
    width: "180px",
  },
  {
    label: "银行账号",
    propName: "bankCardNo",
    width: "180px",
  },
  {
    label: "法人姓名",
    propName: "legalName",
    width: "180px",
  },
  {
    label: "法人证件号",
    propName: "legalCertNo",
    width: "180px",
  },
  {
    label: "工商检查标志",
    propName: "icCheck",
    width: "180px",
  },
  {
    label: "备注",
    propName: "memo",
    width: "180px",
  },
  {
    label: "更新人",
    propName: "updName",
    width: "180px",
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
    placeholder: "请选择发放机构",
  },
  {
    selectProps: {},
    label: "银行id",
    propName: "bankId",
    placeholder: "请选择银行",
  },
  {
    inputProps: {},
    label: "企业编号",
    propName: "userId",
    placeholder: "请填写企业编号",
  },
  {
    selectProps: {},
    label: "开户方性质",
    propName: "openType",
    options: openTypes,
    placeholder: "请选择开户方性质",
  },
  {
    selectProps: {},
    label: "证件类型",
    propName: "certType",
    options: certTypes,
    placeholder: "请选择证件类型",
  },
  {
    selectProps: {},
    label: "商户状态",
    propName: "status",
    options: merstatus,
    placeholder: "请选择商户状态",
  },
  {
    inputProps: {},
    label: "用户名称",
    propName: "userName",
    placeholder: "请填写用户名称",
  },
  {
    inputProps: {},
    label: "证件号码",
    propName: "certNo",
    placeholder: "请填写证件号码",
  },
  {
    inputProps: {},
    label: "预留手机号",
    propName: "preMobile",
    placeholder: "请填写预留手机号",
  },
  {
    inputProps: {},
    label: "银行账号",
    propName: "bankCardNo",
    placeholder: "请填写银行账号",
  },
]);
const fieldData = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构名称",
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
    label: "银行编号",
    propName: "bankId",
    placeholder: "请选择银行",
    rules: [
      {
        required: true,
        message: "请选择银行",
      },
    ],
    span: 12,
  },
  {
    label: "企业编号",
    propName: "userId",
    placeholder: "请输入企业编号",
    rules: [
      {
        required: true,
        message: "请输入企业编号",
      },
    ],
    span: 12,
  },
  {
    label: "二级商户号",
    propName: "userNo",
    placeholder: "请输入二级商户号",
    span: 12,
  },
  {
    label: "银行内部帐户",
    propName: "acctNo",
    placeholder: "请输入银行内部帐户",
    span: 12,
  },
  {
    selectProps: {},
    label: "开户标记",
    propName: "openSign",
    placeholder: "请选择开户标记",
    options: openSign,
    span: 12,
  },
  {
    selectProps: {},
    label: "开户方性质",
    propName: "openType",
    placeholder: "请选择开户方性质",
    options: openTypes,
    span: 12,
  },
  {
    selectProps: {},
    label: "证件类型",
    propName: "certType",
    placeholder: "请选择证件类型",
    options: certTypes,
    span: 12,
  },
  {
    selectProps: {},
    label: "是否结算",
    propName: "settleFlag",
    placeholder: "请选择是否结算",
    options: shopIsDefault,
    span: 12,
  },
  {
    selectProps: {},
    label: "是否给云化",
    propName: "yunhuaSettleFlag",
    placeholder: "请选择是否给云化",
    options: shopIsDefault,
    span: 12,
  },
  {
    selectProps: {},
    label: "是否是服务费账户",
    propName: "serviceChargeFlag",
    placeholder: "请选择是否是服务费账户",
    options: shopIsDefault,
    span: 12,
  },
  {
    selectProps: {},
    label: "是否是垫资户",
    propName: "refundFlag",
    placeholder: "请选择是否是垫资户",
    options: shopIsDefault,
    span: 12,
  },
  {
    selectProps: {},
    label: "商户状态",
    propName: "status",
    placeholder: "请选择商户状态",
    options: merstatus,
    span: 12,
  },
  {
    label: "用户名称",
    propName: "userName",
    placeholder: "请输入用户名称",
    span: 12,
  },
  {
    label: "证件号码",
    propName: "certNo",
    placeholder: "请输入证件号码",
    span: 12,
  },
  {
    datePicker: {
      isRange: false,
      showTime: false,
    },
    label: "营业执照有效期",
    propName: "certValidDate",
    placeholder: "请输入营业执照有效期",
    span: 12,
  },
  {
    label: "预留手机号",
    propName: "preMobile",
    placeholder: "请输入预留手机号",
    span: 12,
  },
  {
    label: "银行账号",
    propName: "bankCardNo",
    placeholder: "请输入银行账号",
    span: 12,
  },
  {
    label: "法人姓名",
    propName: "legalName",
    placeholder: "请输入法人姓名",
    span: 12,
  },
  {
    label: "法人证件号",
    propName: "legalCertNo",
    placeholder: "请输入法人证件号",
    span: 12,
  },
  {
    label: "备注",
    propName: "memo",
    placeholder: "请输入备注",
    span: 12,
  },
]);

const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);
const fieldDataItems = jsonTool.arrayToJson(fieldData.value, "propName");
const searchDataItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const tableData = ref([] as accMerInfoFace[]);
let search = ref({} as { [key: string]: any });

// 获取银行信息
async function getBankInfo() {
  const bankList = await sysBankList<sysBankDataFace>(
    {},
    {
      page: 1,
      pageSize: 99,
    }
  );
  fieldDataItems.bankId.options = searchDataItems.bankId.options =
    bankList.rows.map((item) => {
      return {
        label: item.name + `[${item.id}]`,
        value: item.id,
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
  let data = await accMerInfoList<accMerInfoFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: object) {
  if (searchParams) {
    // 执行查询
    search.value = searchParams;
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    search.value = {};
  }
  pageOptions.current = 1;
  getTableData();
}

function add() {
  // fieldData.value.forEach((item) => {
  //   if (item.propName == "id") {
  //     item.disabled = false;
  //   }
  // });
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  dlgVisible.value = true;
}

// function edit(row: accMerInfoFace) {
//   fieldData.value.forEach((item) => {
//     if (item.propName == "channelNo") {
//       item.disabled = true;
//     }
//   });
//   let { id, channelName, channelNo, userId, userToken, memo } = row;
//   form.value = {
//     operType: false,
//     id,
//   };
//   dlgVisible.value = true;
//   nextTick(() => {
//     if (editForm.value) {
//       editForm.value.setFormVal({
//         channelName,
//         channelNo,
//         userId,
//         userToken,
//         memo,
//       });
//     }
//   });
// }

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

function editFormChange(queryParams: accMerInfoFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    delete params.id;
    addAccMerInfo(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editAccMerInfo(params, params.id).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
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
      name="accMerInfo:query"
    >
      <cu-button name="accMerInfo:add" type="primary" @click="add">
        新 增
      </cu-button>
    </cu-action>

    <cu-table
      :columns="tableCols"
      :data-list="tableData"
      :pagination="pageOptions"
      :loading="loading"
      @pagechange="getTableData"
    >
      <!-- <template #action="{ scope }">
        <button-grp>
          <cu-button
            @click="edit(scope)"
            size="small"
            shape="round"
            name="accMerInfo:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="accMerInfo:del"
            iconName="del"
            color="red"
          >
          </cu-button>
        </button-grp>
      </template> -->
    </cu-table>

    <cu-dialog
      :title="form.operType ? '新增' : '修改'"
      :visible="dlgVisible"
      @ok="handleOk"
      @cancel="handleCancel"
    >
      <cu-form
        :form-items="fieldData"
        ref="editForm"
        :span="24"
        labelWidth="120px"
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