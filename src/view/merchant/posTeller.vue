<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import {
  posTellerList,
  addPosTeller,
  editPosTeller,
  delPosTeller,
} from "@/api/merchant/posTeller";
import { posInfoList } from "@/api/merchant/posInfo";
import { shopList } from "@/api/merchant/shop";
import {
  posInfoDataFace,
  posTellerDataFace,
  ShopDataFace,
} from "@/interface/merchant";
import { message, Modal } from "@/utils/ui";
import { email, mobile, integer } from "@/utils/ui/RegExp";
import { shopIsDefault } from "@/api/cfg";
import jsonTool from "@/utils/jsonTool";
import { refdata } from "@/hooks/refdata";
import dayjs from "dayjs";
import { Md5 } from "ts-md5";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  // {
  //   label: "机构号",
  //   propName: "orgName",
  //   propCode: "orgCode",
  //   width: "200px",
  // },
  {
    label: "操作员名称",
    propName: "tellerName",
  },
  {
    label: "操作员编号",
    propName: "tellerNo",
  },
  {
    label: "门店",
    propCode: "shopName",
    propName: "shopNo",
    width: "200px",
  },
  {
    label: "pos名称",
    propName: "posName",
  },
  {
    label: "pos编号",
    propName: "posNo",
  },
  {
    label: "密码",
    propName: "pwd",
    width: "400px",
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
    onChange: getMchPayData,
  },
  {
    inputProps: {},
    label: "操作员名称",
    propName: "tellerName",
    placeholder: "请输入操作员名称",
    rules: [
      {
        required: true,
        message: "请填写操作员名称",
      },
    ],
  },
  {
    inputProps: {},
    label: "操作员编号",
    propName: "tellerNo",
    placeholder: "请输入操作员编号",
    rules: [
      {
        required: true,
        message: "请填写操作员编号",
      },
    ],
  },
  {
    selectProps: {},
    label: "门店号",
    propName: "shopNo",
    placeholder: "请选择门店号",
    rules: [
      {
        required: true,
        message: "请选择门店号",
      },
    ],
    onChange: getPos,
  },
  {
    selectProps: {},
    label: "pos名称",
    propName: "posNo",
    placeholder: "请选择pos名称",
    rules: [
      {
        required: true,
        message: "请选择pos名称",
      },
    ],
    onChange: onPosInfo,
  },
  {
    inputProps: {},
    label: "密码",
    propName: "pwd",
    placeholder: "请输入密码",
    rules: [
      {
        required: true,
        message: "请填写密码",
      },
    ],
  },
]);
const searchFiled = refdata.itemsRef([
  // {
  //   label: "机构名称",
  //   orgSelect: {},
  //   propName: "orgCode",
  //   placeholder: "请选择机构名称",
  // },
  {
    inputProps: {},
    label: "操作员名称",
    propName: "tellerName",
    placeholder: "请填写操作员名称",
  },
  {
    inputProps: {},
    label: "操作员编号",
    propName: "tellerNo",
    placeholder: "请填写操作员编号",
  },
  {
    selectProps: {},
    label: "pos号",
    propName: "posNo",
    placeholder: "请填写pos号",
  },
]);
const actFormItems = jsonTool.arrayToJson(fieldData.value, "propName");
const searchItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const tableData = ref([] as posTellerDataFace[]);
const form = refdata.formOper();
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);

async function getMchPayData(value: string) {
  const mchPayOptions = await shopList<ShopDataFace>(
    { orgCode: value },
    { page: 1, pageSize: 99 }
  );
  actFormItems.shopNo.options = mchPayOptions.rows.map((item) => {
    return {
      label: item.shopName,
      value: item.shopNo,
    };
  });
}

async function getPos(value: string) {
  const mchPayOptions = await posInfoList<posInfoDataFace>(
    { shopNo: value },
    { page: 1, pageSize: 99 }
  );
  actFormItems.posNo.options = mchPayOptions.rows.map((item) => {
    return {
      label: item.posName,
      value: item.posNo,
    };
  });
}

async function onPosInfo() {
  let posInfo = actFormItems.posNo.options[0];
  form.value.posName = posInfo.label;
}

/**
 * 获取pos
 * 参数 orgCode：value
 * @param value
 */
async function getposData() {
  const mchPayOptions = await posInfoList<posInfoDataFace>(
    {},
    { page: 1, pageSize: 99 }
  );
  searchItems.posNo.options = mchPayOptions.rows.map((item) => {
    return {
      label: item.posName,
      value: item.posNo,
    };
  });
}

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await posTellerList<posTellerDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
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

function editFormChange(queryParams: posTellerDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  params.pwd = Md5.hashStr(params.pwd);
  if (form.value.operType) {
    delete params.id;
    addPosTeller(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editPosTeller(params.id, params).then((res) => {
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
      case "posNo":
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
async function edit(row: posTellerDataFace) {
  fieldData.value.forEach((item) => {
    switch (item.propName) {
      case "orgCode":
        item.disabled = true;
        break;
      case "shopNo":
        getMchPayData(row.orgCode);
        break;
      case "posNo":
        getPos(row.shopNo);
        break;
    }
  });
  let { id, tellerName, tellerNo, posNo, pwd, shopNo } = row;
  form.value = {
    operType: false,
    id,
  };
  dlgVisible.value = true;

  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        tellerName,
        tellerNo,
        posNo,
        pwd,
        shopNo,
      });
    }
  });
}
//删除操作
function del(row: posTellerDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delPosTeller(row.id).then(() => {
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
  getposData();
});
</script>

<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange">
      <cu-button name="posTeller:add" type="primary" icon="plus" @click="add"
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
            name="posTeller:edit"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="posTeller:del"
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
