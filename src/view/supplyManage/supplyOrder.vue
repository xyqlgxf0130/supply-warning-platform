<script lang="ts" setup>
import { onMounted, ref, nextTick, computed } from "vue";
import { refdata } from "@/hooks/refdata";
import { goodOrdersOpts, receiverFlags } from "@/api/cfg";
import {
  supplyList,
  queryProduct,
  queryTemp,
  addSupplyorderTemp,
  editSupplyorderTemp,
  deleteSupplyorderTemp,
  addSupplyorder,
} from "@/api/supply/index";
import { SupplyDataFace } from "@/interface/supply";
import jsonTool from "@/utils/jsonTool";
import { message, Modal } from "@/utils/ui";

const loading = ref(false);
const dlgVisible = ref(false);
const isShow = ref(false);
const pageOptions = refdata.pageOptions();
const supplyPageOptions = refdata.pageOptions();
const searchFiled = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构",
  },
  {
    inputProps: {},
    label: "用户姓名",
    propName: "userName",
    placeholder: "请填写用户姓名",
  },
  {
    selectProps: {},
    propName: "status",
    options: goodOrdersOpts,
    placeholder: "请选择订单状态",
  },
  {
    selectProps: {},
    propName: "receiverFlag",
    options: receiverFlags,
    placeholder: "请选择收取标识",
  },
  {
    inputProps: {},
    label: "收货人姓名",
    propName: "receiverName",
    placeholder: "请填写收货人姓名",
  },
  {
    inputProps: {},
    label: "收货人电话",
    propName: "receiverPhone",
    placeholder: "请填写收货人电话",
  },
  {
    inputProps: {},
    label: "送货人电话",
    propName: "deliverPhone",
    placeholder: "请填写送货人电话",
  },
]);
const tableCols = refdata.columnsRef([
  {
    label: "机构名称",
    propName: "orgName",
    propCode: "orgCode",
    width: "180px",
  },
  {
    label: "门店",
    propName: "shopName",
    propCode: "shopNo",
    width: "180px",
  },
  {
    label: "用户姓名",
    propName: "userName",
  },
  {
    label: "应付金额",
    propName: "payAmt",
    precision: 2,
    width: "100px",
  },
  {
    label: "订单总金额",
    propName: "totalAmt",
    precision: 2,
    width: "100px",
  },
  {
    label: "订单状态",
    propName: "status",
    options: goodOrdersOpts,
  },
  {
    label: "收取标识",
    propName: "receiverFlag",
    options: receiverFlags,
  },
  {
    label: "收货人姓名",
    propName: "receiverName",
  },
  {
    label: "收货人电话",
    propName: "receiverPhone",
  },
  {
    label: "收货人地址",
    propName: "receiverAddress",
    width: "200px",
  },
  {
    label: "送货人电话",
    propName: "deliverPhone",
  },
  {
    label: "物流单号",
    propName: "logisticOrderNo",
    width: "200px",
  },
  {
    label: "审核人",
    propName: "shTeller",
  },
  {
    label: "审核意见",
    propName: "shDesc",
  },
]);
const fieldData = refdata.itemsRef([
  {
    selectProps: {},
    label: "商品信息",
    propName: "productNo",
    placeholder: "请输入商品信息",
    rules: [
      {
        required: true,
        message: "请输入商品信息",
      },
    ],
    remoteMethod: getGoodsData,
    onChange: getInfo,
    span: 8,
  },
  {
    label: "商品类型",
    propName: "typeName",
    span: 8,
    disabled: true,
    visible: (scope: any) => {
      return isShow.value;
    },
  },
  {
    label: "商品规格",
    propName: "specsName",
    span: 8,
    disabled: true,
    visible: (scope: any) => {
      return isShow.value;
    },
  },
  {
    label: "商品单价",
    propName: "purchasPrice",
    span: 8,
    disabled: true,
    visible: (scope: any) => {
      return isShow.value;
    },
  },
  {
    label: "商品库存",
    propName: "realStock",
    span: 8,
    disabled: true,
    visible: (scope: any) => {
      return isShow.value;
    },
  },
  {
    label: "商品Id",
    propName: "productId",
    visible: false,
    span: 8,
  },
  {
    slot: "subBtn",
    visible: (scope: any) => {
      return isShow.value;
    },
  },
  {
    dividerProps: {},
    label: "供货列表",
    propName: "supplyList",
    span: 24,
  },
  {
    slot: "supplySlot",
  },
]);
const supplyCols = refdata.columnsRef([
  {
    label: "门店",
    propName: "shopName",
    propCode: "shopNo",
    width: "200px",
  },
  {
    label: "用户姓名",
    propName: "userName",
    width: "200px",
  },
  {
    label: "商品名称",
    propName: "productName",
    width: "200px",
  },
  {
    label: "购买数量",
    propName: "saleNums",
    precision: 2,
    width: "100px",
  },
  {
    label: "进货价",
    propName: "purchasPrice",
    precision: 2,
    width: "100px",
  },
  {
    label: "订单总金额",
    propName: "totalAmt",
    precision: 2,
    width: "100px",
  },
]);

const tableData = ref([] as SupplyDataFace[]);
const supplyData = ref([] as SupplyDataFace[]);
const form = refdata.formOper();
let seach = ref({} as { [key: string]: any });
const searchForm = ref<null | HTMLFormElement>(null);
const editForm = ref<null | HTMLFormElement>(null);
const fieldItems = jsonTool.arrayToJson(fieldData.value, "propName");
const num: any = ref("0.00");
const total = computed(() => {
  if (num.value) {
    let data = editForm.value?.getFormVal().purchasPrice * num.value;
    return data.toFixed(2);
  }
  return "0.00";
});

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  tableData.value = [];
  let data = await supplyList<SupplyDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: SupplyDataFace) {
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

function getInfo(e: any) {
  if (!e) {
    isShow.value = false;
    num.value = "0.00";
    return;
  }
  let data = fieldItems.productNo.options;
  let info = {} as any;
  info = data.filter((item: any) => item.value == e);
  let { typeName, specsName, purchasPrice, stock, productId } = info[0].info;
  isShow.value = true;
  num.value = "0.00";
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        typeName,
        specsName,
        purchasPrice,
        stock,
        productId,
      });
    }
  });
}

async function getGoodsData(query: any) {
  if (!query) {
    return;
  }
  const goods: any = await queryProduct({ productNo: query });
  if (form.value.operType) {
    isShow.value = false;
    num.value = "0.00";
  } else {
    let { typeName, specsName, stock } = goods[0];
    nextTick(() => {
      if (editForm.value) {
        editForm.value.setFormVal({
          typeName,
          specsName,
          stock,
        });
      }
    });
  }
  fieldItems.productNo.options = goods.map((item: any) => {
    return {
      label: item.productName + "-" + item.productNo,
      value: item.productNo,
      info: item,
    };
  });
}

function add() {
  fieldData.value.forEach((item) => {
    if (item.propName == "productNo") {
      item.disabled = false;
    }
  });
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  dlgVisible.value = true;
  getSupplyList();
}

async function getSupplyList() {
  let { pageSize, current } = supplyPageOptions;
  let params = { pageSize, page: current };
  supplyData.value = [];
  let data = await queryTemp<SupplyDataFace>(seach.value, params);
  supplyData.value = data.rows;
  supplyPageOptions.total = data.total;
}

function addSupply() {
  if (num.value == "0" || num.value == "0.00") {
    message.error("请输入数量");
    return;
  }
  fieldData.value.forEach((item) => {
    if (item.propName == "productNo") {
      item.disabled = false;
    }
  });
  let params: any = {
    productId: editForm.value?.getFormVal().productId,
    purchasPrice: editForm.value?.getFormVal().purchasPrice,
    saleNums: num.value,
    totalAmt: total.value,
  };
  if (form.value.operType) {
    addSupplyorderTemp(params).then(() => {
      message.success("添加成功");
      if (editForm.value) {
        editForm.value.resetForm();
        num.value = "0.00";
        isShow.value = false;
      }
      form.value.operType = true;
      setTimeout(() => {
        getSupplyList();
      }, 1000);
    });
  } else {
    params.id = editForm.value?.getFormVal().id;
    editSupplyorderTemp(params).then(() => {
      message.success("修改成功");
      if (editForm.value) {
        editForm.value.resetForm();
        num.value = "0.00";
        isShow.value = false;
      }
      form.value.operType = true;
      setTimeout(() => {
        getSupplyList();
      }, 1000);
    });
  }
}

function edit(row: any) {
  fieldData.value.forEach((item) => {
    if (item.propName == "productNo") {
      item.disabled = true;
    }
  });
  let { id, purchasPrice, productId, saleNums } = row;
  form.value.operType = false;
  isShow.value = true;
  num.value = saleNums;
  getGoodsData(productId);
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        productNo: productId,
        id,
        purchasPrice,
        productId,
      });
    }
  });
}

//删除操作
function del(row: any) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      deleteSupplyorderTemp(row).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getSupplyList();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

function handleOk() {
  addSupplyorder(supplyData.value).then(() => {
    handleCancel();
    message.success("新增成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

function handleCancel() {
  if (editForm.value) {
    editForm.value.resetForm();
    num.value = "0.00";
    isShow.value = false;
  }
  dlgVisible.value = false;
}
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
    >
      <cu-button name="supplyOrder:add" type="primary" @click="add">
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
      <!-- <template #action="{ scope }">
        <button-grp>
          <cu-button
            @click="editOrder(scope)"
            size="small"
            shape="round"
            name="supplyOrder:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
        </button-grp>
      </template> -->
    </cu-table>

    <cu-dialog
      width="960px"
      :title="form.operType ? '新增' : '修改'"
      :visible="dlgVisible"
      @ok="handleOk"
      @cancel="handleCancel"
    >
      <cu-form :form-items="fieldData" ref="editForm" :span="24">
        <template #subBtn>
          <div
            style="
              display: flex;
              justify-content: space-between;
              width: 100%;
              margin-top: 50px;
            "
            v-show="isShow"
          >
            <div>
              <el-input-number
                v-model="num"
                controls-position="right"
                placeholder="请输入商品数量"
                :precision="2"
                :step="1"
                :min="0"
                clearable
                style="width: 200px"
              />
              <el-input
                v-model="total"
                disabled
                style="width: 200px; margin-left: 40px"
              />
            </div>
            <el-button type="primary" @click="addSupply">{{
              form.operType ? "新增" : "修改"
            }}</el-button>
          </div>
        </template>
        <template #supplySlot>
          <cu-table
            style="margin-left: -100px; overflow: auto"
            :columns="supplyCols"
            actionWidth="120px"
            :dataList="supplyData"
            :pagination="supplyPageOptions"
            :defaultExpandAll="true"
            @pagechange="getSupplyList"
          >
            <template #action="{ scope }">
              <button-grp>
                <cu-button
                  @click="edit(scope)"
                  size="small"
                  shape="round"
                  name="supplyOrderTemp:edit"
                  iconName="edit"
                  color="blue"
                >
                </cu-button>
                <cu-button
                  @click="del(scope)"
                  size="small"
                  shape="round"
                  name="supplyOrderTemp:del"
                  iconName="del"
                  color="red"
                >
                </cu-button>
              </button-grp>
            </template>
          </cu-table>
        </template>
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
