<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import {
  sysCanteenList,
  khdGoodsTrans,
  queryGoods,
} from "@/api/basicInformation/sysCanteen";

import { getCanteenList } from "@/api/canteenManage/canteenOrder";

import { refdata } from "@/hooks/refdata";
import { KhdGoodFace } from "@/interface/canteen";
import { sysCanteenDataFace } from "@/interface/basicInformation";
import jsonTool from "@/utils/jsonTool";
import { message, Modal } from "@/utils/ui";

const loading = ref(false);
const gatherVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "食堂",
    propName: "canteenName",
    propCode: "canteenNo",
    width: "260px",
  },
  {
    label: "分类",
    propName: "categoryName",
  },
  {
    label: "商品名称",
    propName: "goodsName",
  },
  {
    label: "商品图片",
    propName: "goodsImg",
  },
  {
    label: "商品价格",
    propName: "goodsPricce",
  },
]);
const gatherFieldData = refdata.itemsRef([
  {
    selectProps: {},
    label: "食堂名称",
    propName: "shopId",
    placeholder: "请选择食堂名称",
    width: "200px",
    rules: [
      {
        required: true,
        message: "请选择食堂名称",
      },
    ],
  },
]);
const searchFiled = refdata.itemsRef([
  {
    selectProps: {},
    label: "食堂名称",
    propName: "shopId",
    placeholder: "请选择食堂名称",
    width: "200px",
    onChange: getCanteenInfo,
  },
  {
    inputProps: {},
    label: "类别",
    propName: "categoryName",
    placeholder: "请输入类别",
    width: "200px",
  },
  {
    inputProps: {},
    label: "商品名称",
    propName: "goodsName",
    placeholder: "请输入商品名称",
    width: "200px",
  },
]);

const tableData = ref([] as KhdGoodFace[]);
let search = ref({} as { [key: string]: any });
const gatherForm = ref<null | HTMLFormElement>(null);
const gatherFormItems = jsonTool.arrayToJson(gatherFieldData.value, "propName");
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const seachForm = ref<null | HTMLFormElement>(null);
const ifClick = ref(false);

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await queryGoods<KhdGoodFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: KhdGoodFace) {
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

// 获取食堂
async function getCanteenOptions() {
  const canteenOptions = await getCanteenList<any>();
  searchFormItems.shopId.options = gatherFormItems.shopId.options =
    canteenOptions.map((item: any) => {
      return {
        label: item.canteenName,
        value: item.canteenNo,
      };
    });
}

// 选择食堂
function getCanteenInfo(value: string) {
  search.value.shopId = value;
  if (search.value.shopId) {
    ifClick.value = true;
  }
}
//搜索重置
function searchReset() {
  search.value.shopId = "";
  ifClick.value = false;
}

function handleCancel() {
  if (gatherForm.value) {
    gatherForm.value.resetForm();
  }
  gatherVisible.value = false;
}

function gatherFormChange(queryParams: any) {
  if (!queryParams) {
    return;
  }
  khdGoodsTrans(queryParams).then(() => {
    message.success("同步成功");
    gatherVisible.value = false;
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

function gatherHandleOk(e: HTMLElement) {
  //启动from表单里的提交editFormChange回调处理方法
  if (gatherForm.value) {
    gatherForm.value.submitForm(gatherFormChange);
  }
}

// 汇总
function gather() {
  if (gatherForm.value) {
    gatherForm.value.resetForm();
  }
  gatherVisible.value = true;
}

onMounted(() => {
  getCanteenOptions();
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      ref="seachForm"
      @search="searchChange"
      :isMount="true"
      @reset="searchReset"
      name="shopOrderSum:queryGoods"
    >
      <cu-button type="primary" @click="gather" name="canteenOrder:gather">
        同步商品
      </cu-button>
    </cu-action>
    <cu-table
      :columns="tableCols"
      :data-list="tableData"
      :pagination="pageOptions"
      :loading="loading"
      @pagechange="getTableData"
    >
    </cu-table>
    <cu-dialog
      width="500px"
      title="同步"
      :visible="gatherVisible"
      @ok="gatherHandleOk"
      @cancel="handleCancel"
      okName="shopOrderSum:khdGoodsTrans"
    >
      <cu-form :form-items="gatherFieldData" ref="gatherForm" :span="24">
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
