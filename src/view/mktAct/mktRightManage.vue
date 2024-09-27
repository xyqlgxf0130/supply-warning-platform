<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { rightCodes } from "@/api/cfg";
import { refdata } from "@/hooks/refdata";
import {
  mktBankInfo,
  addBankInfo,
  editBankInfo,
  delBankInfo,
} from "@/api/mktAct/mktAct"; //接口
import { MktRightManageFace } from "@/interface/mktAct";
import { message, Modal } from "@/utils/ui";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "银行",
    propName: "orgCode",
    propCode: "orgName",
    width: "200px",
  },
  {
    label: "优惠券权限",
    propName: "couponFlag",
    options: rightCodes,
    width: "200px",
  },
  {
    label: "邀请好礼权限",
    propName: "invitingFlag",
    options: rightCodes,
    width: "200px",
  },
  {
    label: "转盘权限",
    propName: "turnFlag",
    options: rightCodes,
    width: "200px",
  },
  {
    label: "积分兑换权限",
    propName: "pointFlag",
    options: rightCodes,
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
    label: "银行",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择银行",
    replaceFields: {
      children: "children",
      label: "orgName",
      key: "id",
      value: "orgCode",
    },
  },
  {
    selectProps: {},
    label: "优惠券权限",
    propName: "couponFlag",
    options: rightCodes,
    placeholder: "请选择优惠券权限",
  },
  {
    selectProps: {},
    label: "邀请好礼权限",
    propName: "invitingFlag",
    options: rightCodes,
    placeholder: "请选择邀请好礼权限",
  },
  {
    selectProps: {},
    label: "转盘权限",
    propName: "turnFlag",
    options: rightCodes,
    placeholder: "请选择转盘权限",
  },
  {
    selectProps: {},
    label: "积分兑换权限",
    propName: "pointFlag",
    options: rightCodes,
    placeholder: "请选择积分兑换权限",
  },
]);

const fieldData = refdata.itemsRef([
  {
    label: "银行",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择银行",
    rules: [
      {
        required: true,
        message: "请选择银行",
      },
    ],
    replaceFields: {
      children: "children",
      label: "orgName",
      key: "id",
      value: "orgCode",
    },
  },
  {
    selectProps: {},
    label: "优惠券权限",
    propName: "couponFlag",
    options: rightCodes,
    placeholder: "请选择优惠券权限",
    rules: [
      {
        required: true,
        message: "请选择优惠券权限",
      },
    ],
  },
  {
    selectProps: {},
    label: "邀请好礼权限",
    propName: "invitingFlag",
    options: rightCodes,
    placeholder: "请选择邀请好礼权限",
    rules: [
      {
        required: true,
        message: "请选择邀请好礼权限",
      },
    ],
  },
  {
    selectProps: {},
    label: "转盘权限",
    propName: "turnFlag",
    options: rightCodes,
    placeholder: "请选择转盘权限",
    rules: [
      {
        required: true,
        message: "请选择转盘权限",
      },
    ],
  },
  {
    selectProps: {},
    label: "积分兑换权限",
    propName: "pointFlag",
    options: rightCodes,
    placeholder: "请选择积分兑换权限",
    rules: [
      {
        required: true,
        message: "请选择积分兑换权限",
      },
    ],
  },
]);

const tableData = ref([] as MktRightManageFace[]);
let search = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);
const form = refdata.formOper();

/**
 * 表格数据 start
 */
async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await mktBankInfo<MktRightManageFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: MktRightManageFace) {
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
/**
 * 表格数据 end
 */

/**
 * 浮窗提交和取消操作
 * start
 */
function onFormListChange(queryParams: MktRightManageFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    addBankInfo(params).then((res) => {
      message.success("新增成功");
      dlgVisible.value = false;
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editBankInfo(params.id, params).then((res) => {
      message.success("修改成功");
      dlgVisible.value = false;
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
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

/**
 * 浮窗提交和取消操作
 * end
 */

// 新增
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

//修改
function edit(row: MktRightManageFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = true;
    }
  });
  let { id, orgCode, couponFlag, invitingFlag, turnFlag, pointFlag } = row;
  form.value.operType = false;
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        id,
        orgCode,
        couponFlag,
        invitingFlag,
        turnFlag,
        pointFlag,
      });
    }
  });
}

// 删除操作
function del(row: MktRightManageFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delBankInfo(row.id).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
    >
      <cu-button name="mktRight:add" type="primary" @click="add">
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
            name="mktRight:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="mktRight:del"
            iconName="del"
            color="red"
          >
          </cu-button>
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