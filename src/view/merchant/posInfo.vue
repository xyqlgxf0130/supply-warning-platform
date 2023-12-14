<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import {
  posInfoList,
  addPosInfo,
  editPosInfo,
  delPosInfo,
} from "@/api/merchant/posInfo";
import { shopList } from "@/api/merchant/shop";
import { stationLandList } from "@/api/merchant/land";
import {
  posInfoDataFace,
  ShopDataFace,
  LandDataFace,
} from "@/interface/merchant";
import { message, Modal } from "@/utils/ui";
import { email, mobile, integer } from "@/utils/ui/RegExp";
import { posStatus, channelType } from "@/api/cfg";
import jsonTool from "@/utils/jsonTool";
import { refdata } from "@/hooks/refdata";
import dayjs from "dayjs";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构号",
    propName: "orgName",
    propCode: "orgCode",
  },
  {
    label: "pos名称",
    propName: "posName",
  },
  {
    label: "pos号",
    propName: "posNo",
  },
  {
    label: "门店",
    propName: "shopName",
    propCode: "shopNo",
    width: "300px",
  },
  // {
  //   label: "渠道号",
  //   propName: "channelNo",
  //   width: "300px",
  // },
  // {
  //   label: "渠道类型",
  //   propName: "channelType",
  //   options: channelType,
  //   width: "100px",
  // },
  // {
  //   label: "机具产权",
  //   propName: "belong",
  //   width: "100px",
  // },
  // {
  //   label: "机具型号",
  //   propName: "model",
  //   width: "120px",
  // },
  {
    label: "机具序列号",
    propName: "serialNo",
  },
  // {
  //   label: "押金",
  //   propName: "depositFee",
  //   precision: 2,
  //   width: "120px",
  // },
  {
    label: "状态",
    propName: "status",
    options: posStatus,
  },
  {
    label: "更新时间",
    propName: "updTime",
  },
  {
    label: "更新人",
    propName: "updName",
  },
]);

const fieldData = refdata.itemsRef([
  {
    label: "机构名称",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构名称",
    rules: [
      {
        required: true,
        message: "请选择机构名称",
      },
    ],
    onSelect: getOrg,
  },
  {
    inputProps: {},
    label: "pos名称",
    propName: "posName",
    placeholder: "请输入pos名称",
    rules: [
      {
        required: true,
        message: "请填写pos名称",
      },
    ],
  },
  {
    inputProps: {},
    label: "pos号",
    propName: "posNo",
    placeholder: "请输入pos号",
    rules: [
      {
        required: true,
        message: "请填写pos号",
      },
    ],
  },
  {
    selectProps: {},
    label: "门店",
    propName: "shopNo",
    placeholder: "请选择门店号",
    rules: [
      {
        required: true,
        message: "请选择门店号",
      },
    ],
    remoteMethod: getShopData,
  },
  {
    inputProps: {},
    label: "机具序列号",
    propName: "serialNo",
    placeholder: "请输入机具序列号",
    rules: [
      {
        required: true,
        message: "请填写机具序列号",
      },
    ],
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    options: posStatus,
    placeholder: "请选择状态",
    rules: [
      {
        required: true,
        message: "请选择状态",
      },
    ],
  },
  {
    selectProps: {},
    label: "默认车道编号",
    propName: "laneNo",
    placeholder: "请选择默认车道编号",
    rules: [
      {
        required: true,
        message: "请选择默认车道编号",
      },
    ],
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: "机构名称",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构名称",
    onSelect: searchOrg,
  },
  {
    selectProps: {},
    label: "门店",
    propName: "shopNo",
    placeholder: "请选择门店",
    remoteMethod: searchShopData,
  },
  {
    inputProps: {},
    label: "pos名称",
    propName: "posName",
    placeholder: "请填写pos名称",
  },
  {
    inputProps: {},
    label: "pos号",
    propName: "posNo",
    placeholder: "请填写pos号",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    placeholder: "请选择状态",
    options: posStatus,
  },
  {
    inputProps: {},
    label: "机具序列号",
    propName: "serialNo",
    placeholder: "请填写机具序列号",
  },
]);
const actFormItems = jsonTool.arrayToJson(fieldData.value, "propName");
const tableItems = jsonTool.arrayToJson(tableCols.value, "propName");
const searchItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const tableData = ref([] as posInfoDataFace[]);
const form = refdata.formOper();
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);
const orgCode = ref("");
const searchOrgCode = ref("");

async function getOptionsData(
  type:string,
  optionsItem: any,
  apiFunction: Function,
  orgCodeValue: string,
  query?: string,
) {
  const options = await apiFunction(
    { orgCode: orgCodeValue, [type + 'Name']: query },
    { page: 1, pageSize: 20 }
  );
  optionsItem.options = options.rows.map((item: any) => {
    return {
      label: item[type + 'Name'],
      value: item[type + 'No'],
    };
  });
}

function searchOrg(e: string) {
  searchOrgCode.value = e;
  searchShopData();
}

function getOrg(e: string) {
  orgCode.value = e;
  getShopData();
}

async function getShopData(query?: string) {
  await getOptionsData('shop',actFormItems.shopNo, shopList,orgCode.value,query);
}

async function searchShopData(query?: string) {
  await getOptionsData('shop',searchItems.shopNo, shopList,searchOrgCode.value,query);
}

/**
 * 获取支付商户数组
 * 参数 orgCode：value
 * @param value
 */
async function getlandData() {
  const mchPayOptions = await stationLandList<LandDataFace>(
    {},
    { page: 1, pageSize: 99 }
  );
  actFormItems.laneNo.options = mchPayOptions.rows.map((item) => {
    return {
      label: item.landName,
      value: item.landNo,
    };
  });
}

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await posInfoList<posInfoDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
  orgCode.value = "";
  searchOrgCode.value = ''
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

function editFormChange(queryParams: posInfoDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);

  if (form.value.operType) {
    delete params.id;
    addPosInfo(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editPosInfo(params.id, params).then((res) => {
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
  fieldData.value.forEach((item) => {
    switch (item.propName) {
      case "orgCode":
        item.disabled = false;
        break;
      case "shopNo":
        item.options = [];
        break;
    }
  });
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  dlgVisible.value = true;
}
//修改
async function edit(row: posInfoDataFace) {
  fieldData.value.forEach((item) => {
    switch (item.propName) {
      case "orgCode":
        item.disabled = true;
        break;
      case "shopNo":
        getShopData(row.shopName);
        break;
    }
  });
  let { id, orgCode, posName, posNo, shopNo, serialNo, status, laneNo } = row;
  form.value = {
    operType: false,
    id,
  };
  dlgVisible.value = true;

  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        orgCode,
        posName,
        posNo,
        shopNo,
        serialNo,
        status,
        laneNo,
      });
    }
  });
}
//删除操作
function del(row: posInfoDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delPosInfo(row.id).then(() => {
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
  getlandData();
});
</script>

<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange">
      <cu-button name="posInfo:add" type="primary" icon="plus" @click="add"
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
            name="posInfo:edit"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="posInfo:del"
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
    >
      <cu-form :form-items="fieldData" ref="editForm" label-width="120px">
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
