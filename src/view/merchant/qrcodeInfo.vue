<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import {
  qrcodeList,
  addQrcode,
  editQrcode,
  delQrcode,
} from "@/api/merchant/qrcode"; //接口
import {
  QrcodeDataFace,
  MchPayDataFace,
  ShopDataFace,
} from "@/interface/merchant";
import { PaginationFace, FormItemFace } from "@/components/types/uiFace";
import { message, Modal } from "@/utils/ui";
import { qrcodeTypeStr, statusSwitch } from "@/api/cfg";
import jsonTool from "@/utils/jsonTool";
import { refdata } from "@/hooks/refdata";
import { mchPayList } from "@/api/merchant/mchPay"; //商户接口
import { shopList } from "@/api/merchant/shop"; //门店接口

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgCode",
    propCode: "orgName",
    width: "200px",
  },
  {
    label: "二维码id",
    propName: "qrcodeId",
    overflow: true,
  },
  {
    label: "门店",
    propName: "shopNo",
    propCode: "shopName",
    width: "320px",
  },
  {
    label: "商户",
    propName: "merNo",
    propCode: "merName",
    width: "320px",
  },
  {
    label: "状态",
    propName: "status",
    switchProps: {
      name: "qrcodeInfo:switch",
      onChange: statusChg,
    },
    options: statusSwitch,
  },
  {
    label: "二维码类型",
    propName: "type",
    options: qrcodeTypeStr,
  },
  {
    label: "更新时间",
    propName: "updTime",
  },
  {
    label: "更新人",
    width: "100px",
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: "机构名称",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构名称",
  },
  {
    selectProps: {},
    label: "商户号",
    propName: "merNo",
    placeholder: "请填写商户号",
  },
  {
    selectProps: {},
    label: "门店号",
    propName: "shopNo",
    placeholder: "请填写门店号",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    placeholder: "状态",
    options: statusSwitch,
  },
  {
    selectProps: {},
    label: "二维码类型",
    propName: "type",
    placeholder: "二维码类型",
    options: qrcodeTypeStr,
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
  },
  {
    selectProps: {},
    label: "商户编号",
    propName: "merNo",
    placeholder: "请输入商户编号",
    rules: [
      {
        required: true,
        message: "请选择商户编号",
      },
    ],
  },
  {
    selectProps: {},
    label: "门店编码",
    propName: "shopNo",
    placeholder: "请输入门店编码",
    onChange: selectShop,
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    placeholder: "请选择状态",
    options: statusSwitch,
    rules: [
      {
        required: true,
        message: "请选择状态",
      },
    ],
  },
  {
    selectProps: {},
    label: "二维码类型",
    propName: "type",
    placeholder: "请选择二维码类型",
    options: qrcodeTypeStr,
    rules: [
      {
        required: true,
        message: "请选择二维码类型",
      },
    ],
  },
  {
    inputProps: {},
    label: "二维码名称",
    propName: "qrcodeName",
    placeholder: "请输入二维码名称",
  },
  // {
  //   inputProps: {},
  //   label: "二维码地址",
  //   propName: "qrcodeUrl",
  //   placeholder: "请输入二维码地址",
  //   rules: [
  //     {
  //       required: true,
  //       message: "请填写二维码地址",
  //     },
  //   ],
  // },
  {
    inputProps: {},
    label: "二维码参数",
    propName: "qrcodeParam",
    placeholder: "请输入二维码参数",
  },
]);

const actSearchItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const actFormItems = jsonTool.arrayToJson(fieldData.value, "propName");
const tableData = ref([] as QrcodeDataFace[]);
const form = refdata.formOper();
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);
const qrVisible = ref(false);
const qrUrl = ref("");
const shopN = ref("");

function selectShop(e: any) {
  var elements = actFormItems.shopNo.options.filter(function (item: any) {
    return item.value === e;
  });
  shopN.value = elements[0].label;
}

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await qrcodeList<QrcodeDataFace>(seach.value, params);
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
 * 获取支付商户数组
 * 参数 orgCode：value
 * @param value
 */
async function getMchPayData(value?: string, merNo?: string) {
  const mchPayOptions = await mchPayList<MchPayDataFace>(
    { orgCode: value },
    { page: 1, pageSize: 999 }
  );
  let mchPayItem = actFormItems.merNo;
  let mchPaySearchItem = actSearchItems.merNo;
  mchPayItem.options = mchPaySearchItem.options = mchPayOptions.rows.map(
    (item) => {
      return {
        label: item.merName,
        value: item.merNo,
      };
    }
  );
  if (merNo) {
    mchPayItem.defaultValue = merNo;
  }
}
/**
 * 获取门店信息数组
 * 参数 merNo：value
 * @param value
 */
async function getShopNoData(value?: string, shopNo?: string) {
  const shopOptions = await shopList<ShopDataFace>(
    { merNo: value },
    { page: 1, pageSize: 99 }
  );
  let shopItem = actFormItems.shopNo;
  let shopSearchItem = actSearchItems.shopNo;
  shopItem.options = shopSearchItem.options = shopOptions.rows.map((item) => {
    return {
      label: item.shopName,
      value: item.shopNo,
    };
  });
  if (shopNo) {
    shopItem.defaultValue = shopNo;
  }
}

function statusChg(checked: Boolean, row: QrcodeDataFace) {
  row.status = checked ? 2 : 3;
  editQrcode(row.qrcodeId, row).then(() => {
    getTableData();
    message.success("修改成功");
  });
}

function editFormChange(queryParams: QrcodeDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  params.shopName = shopN.value;
  if (form.value.addType) {
    // delete params.id;
    addQrcode(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editQrcode(params.qrcodeId, params).then((res) => {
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
  qrVisible.value = false;
  qrUrl.value = "";
}

/**
 * 浮窗提交和取消操作
 * end
 * 浮窗相关操作
 * start
 */
function add() {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode" || item.propName == "merNo") {
      item.disabled = false;
    }
  });
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.addType = true;
  dlgVisible.value = true;
}
//修改
async function edit(row: QrcodeDataFace) {
  let {
    qrcodeId,
    orgCode,
    shopNo,
    shopName,
    merNo,
    status,
    type,
    qrcodeName,
    qrcodeUrl,
    qrcodeParam,
  } = row;
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode" || item.propName == "merNo") {
      item.disabled = true;
    }
  });
  form.value.addType = false;
  dlgVisible.value = true;
  shopN.value = shopName;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        qrcodeId,
        orgCode,
        shopNo,
        merNo,
        status,
        type,
        qrcodeName,
        qrcodeUrl,
        qrcodeParam,
      });
    }
  });
}

//删除操作
function del(row: QrcodeDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delQrcode(row.qrcodeId).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

function showQr(row: QrcodeDataFace) {
  qrUrl.value = row.qrcodeUrl;
  qrVisible.value = true;
}

onMounted(() => {
  getMchPayData();
  getShopNoData();
});

// const buttons = [
//   //
//   {
//     label: "二维码",
//     name: "qrcodeInfo:qrcode",
//     onClick: showQr,
//     iconName: "qrcode",
//   },
//   {
//     label: "修 改",
//     name: "qrcodeInfo:edit",
//     onClick: edit,
//     color: "blue",
//     iconName: "edit",
//   },
//   {
//     label: "删 除",
//     name: "qrcodeInfo:del",
//     onClick: del,
//     color: "red",
//     iconName: "del",
//   },
// ];
</script>



<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
    >
      <cu-button name="qrcodeInfo:add" type="primary" @click="add">
        新 增
      </cu-button>
    </cu-action>
    <cu-table
      :columns="tableCols"
      actionWidth="180px"
      :dataList="tableData"
      :pagination="pageOptions"
      :loading="loading"
      :defaultExpandAll="true"
      @pagechange="getTableData"
    >
      <!-- <template #action="{ scope }">
        <cu-popup :actions="buttons" :scope="scope"></cu-popup>
      </template> -->
      <template #action="{ scope }">
        <button-grp>
          <cu-button
            @click="showQr(scope)"
            size="small"
            shape="round"
            name="qrcodeInfo:qrcode"
            iconName="qrcode"
          >
          </cu-button>
          <cu-button
            @click="edit(scope)"
            size="small"
            shape="round"
            name="qrcodeInfo:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="qrcodeInfo:del"
            iconName="del"
            color="red"
          >
          </cu-button>
        </button-grp>
      </template>
    </cu-table>
    <cu-dialog
      width="500px"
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
    <cu-dialog
      title="二维码图片"
      :visible="qrVisible"
      @cancel="handleCancel"
      @ok="handleCancel"
      width="380px"
    >
      <qrImg :code="qrUrl"></qrImg>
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