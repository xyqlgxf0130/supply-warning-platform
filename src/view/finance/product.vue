<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { labelStatuss, pathTypes } from "@/api/cfg";
import {
  productList,
  addProduct,
  editProduct,
  delProduct,
  uploadImage,
} from "@/api/finance/product";
import { labelList } from "@/api/finance/label";
import { LabelFace } from "@/interface/finance";
import { ProductFace } from "@/interface/finance";
import { message, Modal } from "@/utils/ui";

const loading = ref(false);
const dlgVisible = ref(false);
const elemNames = ref([] as string[]);
const ElemOptions = ref([] as any);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgName",
    propCode: "orgCode",
    width: "200px",
  },
  {
    label: "理财产品名称",
    propName: "financingName",
  },
  {
    label: "状态",
    propName: "status",
    options: labelStatuss,
    width: "80px",
  },
  {
    label: "年利率",
    propName: "financingRate",
  },
  {
    label: "理财标签",
    propName: "financingText",
    width: "180px",
  },
  {
    label: "理财产品标签",
    propName: "financingIds",
    width: "300px",
  },
  {
    label: "跳转类型",
    propName: "pathType",
    options: pathTypes,
  },
  {
    label: "跳转路径",
    propName: "financingPath",
    width: "300px",
  },
  {
    label: "appId",
    propName: "appId",
  },
  {
    imageProps: true, //是否是图片
    label: "理财产品图片",
    propName: "financingImg",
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
    placeholder: "请选择发放机构",
  },
  {
    inputProps: {},
    label: "理财产品名称",
    propName: "financingName",
    placeholder: "请填写理财产品名称",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    options: labelStatuss,
    placeholder: "请选择状态",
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
    span: 24,
  },
  {
    label: "理财产品名称",
    propName: "financingName",
    placeholder: "请输入理财产品名称",
    rules: [
      {
        required: true,
        message: "请输入理财产品名称",
      },
    ],
    span: 18,
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    placeholder: "请选择状态",
    options: labelStatuss,
    rules: [
      {
        required: true,
        message: "请选择状态",
      },
    ],
    span: 24,
  },
  {
    label: "年利率",
    propName: "financingRate",
    placeholder: "请输入年利率",
    rules: [
      {
        required: true,
        message: "请输入年利率",
      },
    ],
    span: 18,
  },
  {
    label: "理财标签",
    propName: "financingText",
    placeholder: "请输入理财标签",
    rules: [
      {
        required: true,
        message: "请输入理财标签",
      },
    ],
    span: 18,
  },
  {
    checkGrpProps: {},
    label: "理财产品标签",
    propName: "financingIds",
    placeholder: "请选择理财产品标签",
    options: ElemOptions,
    span: 24,
  },
  {
    selectProps: {},
    label: "跳转类型",
    propName: "pathType",
    placeholder: "请选择跳转类型",
    options: pathTypes,
    span: 24,
  },
  {
    label: "跳转路径",
    propName: "financingPath",
    placeholder: "请输入跳转路径",
    span: 18,
    rules: (scope: any) => {
      if (scope.pathType == "1" || scope.pathType == "2") {
        return [
          {
            required: true,
            message: "请输入跳转路径",
          },
        ];
      }
    },
  },
  {
    label: "appId",
    propName: "appId",
    placeholder: "请输入appId",
    span: 18,
    rules: (scope: any) => {
      if (scope.pathType == "2") {
        return [
          {
            required: true,
            message: "请输入appId",
          },
        ];
      }
    },
  },
  {
    uploadProps: {
      uploadMethod: uploadImage,
      listType: "picture-card",
      showFileList: true,
      maxCount: 1,
    },
    label: "理财产品图片",
    propName: "financingImg",
    placeholder: "请上传理财产品图片",
    rules: [
      {
        required: true,
        message: "请上传理财产品图片",
      },
    ],
    span: 24,
  },
]);

const tableData = ref([] as ProductFace[]);
let seach = ref({} as { [key: string]: any });
const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);

function ElemSelect(item: any) {
  // 检查新数组中是否已存在相同的数据
  const existingItem = elemNames.value.find(
    (newItem: any) => newItem.value === item.value
  );
  if (!existingItem) {
    elemNames.value.push(item);
  }
}

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await productList<ProductFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: ProductFace) {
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
  form.value.operType = true;
  dlgVisible.value = true;
}
function edit(row: ProductFace) {
  let {
    id,
    orgCode,
    financingName,
    status,
    financingRate,
    financingText,
    financingIds,
    financingImg,
    pathType,
    financingPath,
    appId,
  } = row;
  if (financingIds && financingIds.length > 0) {
    financingIds = JSON.parse(financingIds);
  } else {
    financingIds = [];
  }
  form.value.operType = false;
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        id,
        orgCode,
        financingName,
        status,
        financingRate,
        financingText,
        financingIds,
        financingImg,
        pathType,
        financingPath,
        appId,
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
  dlgVisible.value = false;
}

function editFormChange(queryParams: ProductFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  params.financingIds = JSON.stringify(params.financingIds);
  if (form.value.operType) {
    delete params.id;
    addProduct(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editProduct(params, params.id).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

//删除操作
function del(row: ProductFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delProduct(row.id).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

getLabel();

async function getLabel() {
  const labelOptions = await labelList<LabelFace>(
    { status: 1 },
    {
      page: 1,
      pageSize: 99,
    }
  );
  ElemOptions.value = labelOptions.rows.map((item) => {
    return {
      label: item.labelName,
      value: item.labelName,
    };
  });
}
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      name="financingProduct:query"
    >
      <cu-button name="financeProduct:add" type="primary" @click="add">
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
            name="financeProduct:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="financeProduct:del"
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
