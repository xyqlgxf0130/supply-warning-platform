<script lang="ts" setup>
import { onMounted, ref, nextTick, reactive } from "vue";
import { refdata } from "@/hooks/refdata";
import {
  goodsList,
  addGoods,
  editGoods,
  delGoods,
  uploadImage,
  isEmptyStock,
} from "@/api/shopGoods/goods";
import {
  GoodsDataFace,
  TypeDataFace,
  SpecsDataFace,
} from "@/interface/shopGoods";
import { shopList } from "@/api/merchant/shop";
import { ShopDataFace } from "@/interface/merchant";
import { typeList } from "@/api/shopGoods/type";
import { specsList } from "@/api/shopGoods/specs";
import jsonTool from "@/utils/jsonTool";
import { uppStatusStr } from "@/api/cfg";
import Goods from "@/view/shopManage/addGoods.vue";
import { message, Modal } from "@/utils/ui";
import { useRouter, useRoute } from "vue-router";

const router = useRouter();
const dlgVisible = ref(false);
const loading = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgCode",
    propCode: "orgName",
    width: "200px",
  },
  {
    label: "门店",
    propName: "shopNo",
    propCode: "shopName",
    width: "200px",
  },
  // {
  //   imageProps: {},
  //   label: "商品主图",
  //   propName: "productImg",
  // },
  {
    label: "商品名称",
    propName: "productName",
  },
  {
    label: "商品简介",
    propName: "productDesc",
    width: "300px",
  },
  {
    label: "商品二维码",
    propName: "productNo",
    width: "200px",
  },
  {
    label: "商品分类",
    propName: "typeName",
  },
  {
    label: "商品规格",
    propName: "specsName",
  },
  {
    label: "状态",
    propName: "status",
    options: uppStatusStr,
    width: "80px",
  },
  {
    label: "售卖价",
    propName: "salePrice",
  },
  {
    label: "进货价",
    propName: "purchasPrice",
  },
  {
    label: "购买上限",
    propName: "buyLimitMax",
  },
  {
    label: "购买下限",
    propName: "buyLimitMin",
  },
  // {
  //   label: "最小进货价",
  //   propName: "salePriceMin",
  // },
  // {
  //   label: "最大进货价",
  //   propName: "salePriceMax",
  // },
  {
    label: "售卖库存",
    propName: "stock",
  },
  {
    label: "实际库存",
    propName: "realStock",
  },
  {
    label: "上架时间",
    propName: "startTime",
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
    selectProps: {},
    label: "门店",
    propName: "shopNo",
    placeholder: "请选择门店",
  },
  {
    inputProps: {},
    label: "商品名称",
    propName: "paramName",
    placeholder: "请填写商品名称",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    placeholder: "请选择状态",
    options: uppStatusStr,
  },
  {
    selectProps: {},
    label: "规格",
    propName: "specsId",
    placeholder: "请选择规格",
  },
  {
    selectProps: {},
    label: "分类",
    propName: "typeId",
    placeholder: "请选择分类",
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
    label: "门店",
    propName: "shopNo",
    placeholder: "请选择门店",
    rules: [
      {
        required: true,
        message: "请选择门店",
      },
    ],
    span: 12,
  },
  {
    selectProps: {},
    label: "类型",
    propName: "typeId",
    placeholder: "请选择类型",
    rules: [
      {
        required: true,
        message: "请选择类型",
      },
    ],
    span: 12,
  },
  {
    label: "商品名称",
    propName: "productName",
    placeholder: "请输入商品名称",
    rules: [
      {
        required: true,
        message: "请输入商品名称",
      },
    ],
    span: 12,
  },
  {
    label: "商品二维码",
    propName: "productNo",
    placeholder: "请输入商品二维码",
    rules: [
      {
        required: true,
        message: "请输入商品二维码",
      },
    ],
    span: 12,
  },
  {
    numberProps: {},
    label: "排序",
    propName: "sort",
    placeholder: "请输入排序",
    rules: [
      {
        required: true,
        message: "请输入排序",
      },
    ],
    span: 12,
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    placeholder: "请选择状态",
    options: [
      { value: "1", label: "上架" },
      { value: "2", label: "待上架" },
    ],
    rules: [
      {
        required: true,
        message: "请选择状态",
      },
    ],
    defaultValue: "2",
    span: 12,
  },
  {
    datePicker: {
      isRange: false,
      showTime: true,
    },
    label: "上架时间",
    propName: "startTime",
    placeholder: "上架时间",
    rules: (scope: any) => {
      if (scope.status == "2") {
        let a = [
          {
            required: true,
            message: "请选择上架时间",
          },
        ];
        return a;
      }
    },
    visible: (scope: any) => {
      return scope.status == "2";
    },
    span: 12,
  },
  {
    type: "textarea",
    label: "商品简介",
    propName: "productDesc",
    placeholder: "请输入商品简介",
    rules: [
      {
        required: true,
        message: "请输入商品简介",
      },
    ],
    span: 24,
  },
  {
    uploadProps: {
      uploadMethod: uploadImage,
      listType: "picture-card",
      showFileList: true,
      maxCount: 1,
    },
    label: "商品主图",
    propName: "productImg",
    placeholder: "请选择图片",
    rules: [
      {
        required: true,
        message: "请上传图片",
      },
    ],
    span: 24,
  },
  {
    uploadProps: {
      uploadMethod: uploadImage,
      maxCount: 5,
      listType: "banner",
      showFileList: false,
      multiple: true,
      imgWidth: 375,
      imgHeight: 200,
    },
    label: "商品轮播图",
    propName: "imgCarousel",
    placeholder: "请选择商品轮播图",
    rules: [
      {
        required: true,
        message: "请上传商品轮播图",
      },
    ],
    span: 24,
  },
  {
    propName: "specData",
    slot: "specData",
    span: 24,
  },
]);

const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);
const actFormItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const fieldItems = jsonTool.arrayToJson(fieldData.value, "propName");
const tableData = ref([] as GoodsDataFace[]);
let seach = ref({} as { [key: string]: any });
const specsL = ref([] as any);
const isAddSpecs = ref("0");

// 门店
async function getshopData() {
  const mchPayOptions = await shopList<ShopDataFace>(
    {},
    { page: 1, pageSize: 99 }
  );
  actFormItems.shopNo.options = fieldItems.shopNo.options =
    mchPayOptions.rows.map((item) => {
      return {
        label: item.shopName,
        value: item.shopNo,
      };
    });
}

// 类型
async function getTypeData() {
  const mchPayOptions = await typeList<TypeDataFace>(
    {},
    { page: 1, pageSize: 99 }
  );
  actFormItems.typeId.options = fieldItems.typeId.options =
    mchPayOptions.rows.map((item) => {
      return {
        label: item.typeName,
        value: item.typeId,
      };
    });
}

// 规格
async function getSpecsData() {
  const mchPayOptions = await specsList<SpecsDataFace>(
    {},
    { page: 1, pageSize: 99 }
  );
  specsL.value = actFormItems.specsId.options = mchPayOptions.rows.map(
    (item) => {
      return {
        label: item.specsName,
        value: item.specsId,
      };
    }
  );
}

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await goodsList<GoodsDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: GoodsDataFace) {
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

const specsInfo = ref([] as any);
function add() {
  isAddSpecs.value = "0";
  fieldData.value.forEach((item) => {
    if (
      item.propName == "orgCode" ||
      item.propName == "shopNo" ||
      item.propName == "typeId" ||
      item.propName == "productName" ||
      item.propName == "productNo" ||
      item.propName == "status" ||
      item.propName == "sort" ||
      item.propName == "productDesc" ||
      item.propName == "productImg" ||
      item.propName == "imgCarousel" || 
      item.propName == "startTime"
    ) {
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
  isAddSpecs.value = "0";
  specsInfo.value = [];
  dlgVisible.value = false;
}

function editFormChange(queryParams: GoodsDataFace) {
  if (!queryParams) {
    return;
  }
  if (specsInfo.value.length == 0) {
    message.error("请填写商品信息");
    return;
  }
  let params = Object.assign(queryParams, form.value);
  params.productInfoListDto = specsInfo.value;
  params.isAddSpecs = isAddSpecs.value;
  if (form.value.operType) {
    delete params.productId;
    addGoods(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        // getTableData();
        location.reload();
      }, 1000);
    });
  } else {
    editGoods(params, params.productId).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

function edit(row: GoodsDataFace) {
  isAddSpecs.value = "0";
  specsInfo.value = [];
  fieldData.value.forEach((item) => {
    if (
      item.propName == "orgCode" ||
      item.propName == "shopNo" ||
      item.propName == "typeId" ||
      item.propName == "productName" ||
      item.propName == "productNo" ||
      item.propName == "status" ||
      item.propName == "sort" ||
      item.propName == "productDesc" ||
      item.propName == "productImg" ||
      item.propName == "imgCarousel" || 
      item.propName == "startTime"
    ) {
      item.disabled = true;
    }
  });
  let {
    productId,
    orgCode,
    productNo,
    status,
    productName,
    shopNo,
    typeId,
    productImg,
    imgCarousel,
    sort,
    productDesc,
    specsId,
    salePrice,
    purchasPrice,
    buyLimitMax,
    buyLimitMin,
    productDetail,
    startTime
  } = row;
  form.value = {
    operType: false,
  };
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        productId,
        orgCode,
        productNo,
        status,
        productName,
        shopNo,
        typeId,
        productImg,
        imgCarousel,
        sort,
        productDesc,
        startTime
      });
    }
    specsInfo.value.push({
      specsId,
      salePrice,
      purchasPrice,
      buyLimitMax,
      buyLimitMin,
      productDetail,
    });
  });
}

//删除操作
function del(row: GoodsDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delGoods(row.productId).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

function handleEditFormData(formData: []) {
  specsInfo.value = formData;
}

function editStatus(row: GoodsDataFace) {
  if (row.status == "1") {
    checkStock(row);
  } else {
    isEmptyStock(row.productId).then((res) => {
      checkStock(row);
    });
  }
}

function checkStock(row: GoodsDataFace) {
  let statusTitle = row.status == "1" ? "下架" : "上架";
  let status = row.status == "1" ? "0" : "1";
  let productInfoListDto = [];
  productInfoListDto.push({
    specsId: row.specsId,
    salePrice: row.salePrice,
    purchasPrice: row.purchasPrice,
    buyLimitMax: row.buyLimitMax,
    buyLimitMin: row.buyLimitMin,
    productDetail: row.productDetail,
  });
  let params = {
    productId: row.productId,
    orgCode: row.orgCode,
    productNo: row.productNo,
    status: status,
    productName: row.productName,
    shopNo: row.shopNo,
    typeId: row.typeId,
    productImg: row.productImg,
    imgCarousel: row.imgCarousel,
    sort: row.sort,
    productDesc: row.productDesc,
    productInfoListDto: productInfoListDto,
  };
  Modal.confirm({
    title: "确定" + statusTitle + "吗？",
    onOk() {
      editGoods(params, params.productId).then((res) => {
        message.success("修改成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

function addSpecs(row: GoodsDataFace) {
  isAddSpecs.value = "1";
  specsInfo.value = [];
  fieldData.value.forEach((item) => {
    if (
      item.propName == "orgCode" ||
      item.propName == "shopNo" ||
      item.propName == "typeId" ||
      item.propName == "productName" ||
      item.propName == "productNo" ||
      item.propName == "status" ||
      item.propName == "sort" ||
      item.propName == "productDesc" ||
      item.propName == "productImg" ||
      item.propName == "imgCarousel" || 
      item.propName == "startTime"

    ) {
      item.disabled = true;
    }
  });
  let {
    productId,
    orgCode,
    productNo,
    status,
    productName,
    shopNo,
    typeId,
    productImg,
    imgCarousel,
    sort,
    productDesc,
  } = row;
  form.value.operType = true;
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        productId,
        orgCode,
        productNo,
        status,
        productName,
        shopNo,
        typeId,
        productImg,
        imgCarousel,
        sort,
        productDesc,
      });
    }
  });
}

function addStock(row: GoodsDataFace) {
  console.log(row);
  router.push({
    path: "/goodStock",
    query: {
      orgCode: row.orgCode,
      productId: row.productId,
    },
  });
}

onMounted(() => {
  getshopData();
  getTypeData();
  getSpecsData();
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
    >
      <cu-button type="primary" @click="add"> 新 增 </cu-button>
    </cu-action>
    <cu-table
      :columns="tableCols"
      actionWidth="100px"
      :dataList="tableData"
      :pagination="pageOptions"
      :loading="loading"
      :defaultExpandAll="true"
      @pagechange="getTableData"
    >
      <template #action="{ scope }">
        <el-dropdown @click.prevent placement="left">
          <el-button style="margin: 0 0" circle>
            <svg-icon name="setting2" color="black"></svg-icon>
          </el-button>
          <template #dropdown>
            <el-dropdown-menu
              style="
                display: flex;
                flex-direction: column;
                padding: 8px 8px 8px 0;
              "
            >
              <cu-button
                link
                @click="edit(scope)"
                size="small"
                shape="round"
                name="goods:edit"
                iconName="edit"
                label="编辑"
                color="blue"
              >
              </cu-button>
              <cu-button
                link
                @click="addSpecs(scope)"
                size="small"
                shape="round"
                name="goods:addSpecs"
                label="新增规格"
                color="blue"
              >
              </cu-button>
              <cu-button
                link
                @click="editStatus(scope)"
                size="small"
                shape="round"
                name="goods:editStatus"
                :label="scope.status == '1' ? '下架' : '上架'"
                color="blue"
              >
              </cu-button>
              <cu-button
                link
                @click="addStock(scope)"
                size="small"
                shape="round"
                name="goods:addStock"
                label="库存"
                color="blue"
              >
              </cu-button>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </template>
    </cu-table>
    <cu-dialog
      width="1200px"
      :title="form.operType ? '新增' : '修改'"
      :visible="dlgVisible"
      @ok="handleOk"
      @cancel="handleCancel"
    >
      <cu-form :form-items="fieldData" ref="editForm">
        <template #specData>
          <div style="display: flex; margin-left: -68px">
            <span style="width: 82px"
              ><i style="color: red; margin-right: 4px">*</i>商品</span
            >
            <Goods
              :editFormData="specsInfo"
              :specs="specsL"
              :form="form"
              @edit-form-data="handleEditFormData"
            />
          </div>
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
