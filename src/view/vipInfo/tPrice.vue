<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import {
  vipCarTypePriceList,
  addVipCarTypePrice,
  editVipCarTypePrice,
  delVipCarTypePrice,
  querySelect,
} from "@/api/vip/tPrice";
import { MPriceFace } from "@/interface/mTicket";
import { message, Modal } from "@/utils/ui";
import { carTypeList } from "@/api/cfg";
import jsonTool from "@/utils/jsonTool";
import { refdata } from "@/hooks/refdata";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "车辆类型",
    propName: "carType",
    options: carTypeList,
  },
  {
    label: "单价",
    propName: "typePrice",
    precision: 2,
  },
  {
    label: "更新人",
    propName: "updName",
  },
  {
    label: "更新时间",
    propName: "updTime",
  },
]);

const fieldData = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构",
    span: 24,
    onSelect: getMerNo,
  },
  {
    selectProps: {},
    label: "车辆类型",
    propName: "carType",
    options: carTypeList,
    placeholder: "请选择车辆类型",
    rules: [
      {
        required: true,
        message: "请选择车辆类型",
      },
    ],
    span: 24,
  },
  {
    numberProps: {},
    label: "单价",
    propName: "typePrice",
    placeholder: "单价",
    rules: [
      {
        required: true,
        message: "请输入单价",
      },
    ],
    span: 24,
  },
  {
    selectProps: {},
    label: "支付商户号",
    propName: "merNo",
    placeholder: "请选择支付商户号",
    span: 24,
    rules: [
      {
        required: true,
        message: "请选择支付商户号",
      },
    ],
    width: "280px",
    remoteMethod: queryMch,
  },
]);
const searchFiled = refdata.itemsRef([
  {
    selectProps: {},
    label: "车辆类型",
    propName: "carType",
    placeholder: "请选择车辆类型",
    options: carTypeList,
  },
]);
const fieldFormItems = jsonTool.arrayToJson(fieldData.value, "propName");
const tableData = ref([] as MPriceFace[]);
const form = refdata.formOper();
let seach = ref({} as { [key: string]: any });
const orgCode = ref("");
const editForm = ref<null | HTMLFormElement>(null);

function getMerNo(e: string) {
  orgCode.value = e;
  queryMch();
}

async function queryMch(query?: any) {
  const mchPay = await querySelect(
    { merName: query, orgCode: orgCode.value },
    { pageSize: 20, page: 1 }
  );
  fieldFormItems.merNo.options = mchPay.rows.map((item: any) => {
    return {
      label: item.merName,
      value: item.merNo,
    };
  });
}

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await vipCarTypePriceList<MPriceFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
  orgCode.value = "";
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

function editFormChange(queryParams: MPriceFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);

  if (form.value.operType) {
    delete params.id;
    addVipCarTypePrice(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editVipCarTypePrice(params, params.id).then((res) => {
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
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  dlgVisible.value = true;
}
//修改
async function edit(row: MPriceFace) {
  let { id, orgCode, carType, typePrice, merNo } = row;
  form.value = {
    operType: false,
    id,
  };
  dlgVisible.value = true;

  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        orgCode,
        carType,
        typePrice,
        merNo,
      });
    }
  });
}
//删除操作
function del(row: MPriceFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delVipCarTypePrice(row.id).then(() => {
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
      name="vipCarTypePrice:query"
    >
      <cu-button name="tPrice:add" type="primary" icon="plus" @click="add"
        >新增</cu-button
      >
    </cu-action>

    <cu-table
      :columns="tableCols"
      :data-list="tableData"
      :pagination="pageOptions"
      :loading="loading"
      @pagechange="getTableData"
      :scroll="{ x: 4000 }"
    >
      <template #action="{ scope }">
        <button-grp>
          <cu-button
            iconName="edit"
            @click="edit(scope)"
            shape="round"
            size="small"
            name="tPrice:edit"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="tPrice:del"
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
      width="500px"
    >
      <cu-form
        :form-items="fieldData"
        ref="editForm"
        :inline="true"
        label-width="120px"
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
