<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { specsTypes } from "@/api/cfg";
import {
  stockList,
  addStock,
  editStock,
  delStock,
} from "@/api/shopGoods/stock";
import { StockDataFace } from "@/interface/shopGoods";
import { goodsList } from "@/api/shopGoods/goods";
import { GoodsDataFace } from "@/interface/shopGoods";
import { message, Modal } from "@/utils/ui";
import jsonTool from "@/utils/jsonTool";
import { useRoute } from "vue-router";

const route = useRoute();
const loading = ref(false);
const dlgVisible = ref(false);
const productList = ref([]);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgCode",
    propCode: "orgName",
    width: "220px",
  },
  {
    label: "商品名称",
    propName: "productName",
  },
  {
    label: "售卖库存",
    propName: "stock",
  },
  {
    label: "实际库存",
    propName: "realStock",
  },
  {
    label: "状态",
    propName: "status",
    // switchProps: {
    //   name: "stock:switch",
    //   onChange: statusChg,
    // },
    options: specsTypes,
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
const searchFiled = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "机构",
  },
  {
    inputProps: {},
    label: "商品名称",
    propName: "propName",
    placeholder: "请输入商品名称",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    options: specsTypes,
    placeholder: "请选择状态",
  },
  {
    datePicker: {
      isRange: true,
      showTime: true,
    },
    label: "时间",
    propName: "txntimeRange",
    propNames: {
      start: "startTime",
      end: "endTime",
    },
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
    selectProps: {},
    label: "商品名称",
    propName: "productId",
    options: productList,
    placeholder: "请选择商品",
    remoteMethod: searchGood,
    span: 12,
    showSpecs: true,
  },
  {
    label: "售卖库存",
    propName: "stock",
    placeholder: "请输入售卖库存",
    rules: [
      {
        required: true,
        message: "请输入售卖库存",
      },
    ],
    span: 12,
  },
  {
    label: "实际库存",
    propName: "realStock",
    placeholder: "请输入实际库存",
    rules: [
      {
        required: true,
        message: "请输入实际库存",
      },
    ],
    span: 12,
  },
  {
    radioBtn: {},
    label: "状态",
    propName: "status",
    options: specsTypes,
    placeholder: "请选择状态",
    rules: [
      {
        required: true,
        message: "请选择状态",
      },
    ],
    defaultValue: "1",
    span: 12,
  },
]);

const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);
const fieldItems = jsonTool.arrayToJson(fieldData.value, "propName");
const tableData = ref([] as StockDataFace[]);
let seach = ref({} as { [key: string]: any });

async function searchGood(query: any) {
  const mchPayOptions = await goodsList<GoodsDataFace>(
    { paramName: query },
    { page: 1, pageSize: 20 }
  );
  fieldItems.productId.options = mchPayOptions.rows.map((item) => {
    return {
      label: item.productName,
      value: item.productId,
      flag: item.specsName,
      info: item,
    };
  });
}

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await stockList<StockDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: StockDataFace) {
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

function editFormChange(queryParams: StockDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    delete params.stockId;
    addStock(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editStock(params, params.stockId).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

function add() {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode" || item.propName == "productId") {
      item.disabled = false;
    }
  });
  form.value.operType = true;
  dlgVisible.value = true;
}

function edit(row: StockDataFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = true;
    }
    if (item.propName == "productId") {
      item.disabled = false;
    }
  });
  let { stockId, productId, orgCode, stock, realStock, status } = row;
  form.value = {
    operType: false,
    stockId,
  };
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        stockId,
        productId,
        orgCode,
        stock,
        realStock,
        status,
      });
    }
    searchGood(productId);
  });
}

//删除操作
function del(row: StockDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delStock(row.stockId).then(() => {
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
  let orgCode = route.query.orgCode;
  let productId = route.query.productId;
  if (orgCode && productId) {
    if (editForm.value) {
      editForm.value.resetForm();
    }
    fieldData.value.forEach((item) => {
      if (item.propName == "orgCode" || item.propName == "productId") {
        item.disabled = true;
      }
    });
    form.value.operType = true;
    dlgVisible.value = true;

    nextTick(() => {
      if (editForm.value) {
        editForm.value.setFormVal({
          productId,
          orgCode,
        });
      }
      searchGood(productId);
    });
  }
});
// function statusChg(checked: Boolean, row: any) {
//   row.status = checked ? "1" : "0";
//   editStock(row, row.stockId).then(() => {
//     getTableData();
//     message.success("状态切换成功");
//   });
// }
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
    >
      <cu-button name="stock:add" type="primary" @click="add">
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
            name="stock:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="stock:del"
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
