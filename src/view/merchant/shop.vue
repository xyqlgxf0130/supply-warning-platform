<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { shopList, addShop, editShop, delShop } from "@/api/merchant/shop";
import { mchPayList } from "@/api/merchant/mchPay";
import { ShopDataFace, MchPayDataFace } from "@/interface/merchant";
import { PaginationFace, FormItemFace } from "@/components/types/uiFace";
import { message, Modal } from "@/utils/ui";
import { provinceCityFace } from "@/interface/indexFace";
import { email, mobile, integer } from "@/utils/ui/RegExp";
import { shopStatus } from "@/api/cfg";
import { getProvinceCity } from "@/api/base/index";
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
    width: "200px",
  },
  {
    label: "支付商户编号",
    propName: "merNo",
    width: "150px",
  },
  {
    label: "线上支付商户编号",
    propName: "merNoLine",
    width: "150px",
  },
  {
    label: "门店",
    propName: "shopName",
    propCode: "shopNo",
    width: "300px",
  },
  // {
  //   label: "注册名称",
  //   propName: "regName",
  //   width: "200px",
  // },
  // {
  //     label: '业务模块',
  //     propName: 'merType',
  //     width:'100px'
  // },
  {
    label: "地区",
    propName: "provinceName",
    propShow: ["cityName", "areaName"],
    width: "250px",
  },
  {
    label: "状态",
    propName: "status",
    switchProps: {
      name: "shop:swtich",
      onChange: statusChg,
    },
    options: shopStatus,
    width: "100px",
  },
  // {
  //   label: "楼层",
  //   propName: "floor",
  //   width: "100px",
  // },
  // {
  //   label: "商铺简称",
  //   propName: "mchAlias",
  //   width: "200px",
  // },
  // {
  //   label: "店铺图标",
  //   propName: "mchPic",
  //   width: "100px",
  // },
  {
    label: "商户地址",
    propName: "maddress",
    width: "300px",
  },
  {
    label: "联系人",
    propName: "linkMan",
    width: "100px",
  },
  {
    label: "联系电话",
    propName: "linkTel",
    width: "120px",
  },
  // {
  //   label: "电子邮箱",
  //   propName: "emall",
  //   width: "190px",
  // },
  // {
  //   label: "签约时间",
  //   propName: "signDate",
  //   width: "120px",
  // },
  // {
  //   label: "合同到期日期",
  //   propName: "expDate",
  //   width: "120px",
  // },
  // {
  //   label: "合同编号",
  //   propName: "contractNo",
  //   width: "150px",
  // },
  // {
  //   label: "开户行全称",
  //   propName: "settleBank",
  //   width: "200px",
  // },
  // {
  //   label: "银行账号",
  //   propName: "bankName",
  //   width: "150px",
  // },
  // {
  //   label: "账号名称",
  //   propName: "settleAccnoName",
  //   width: "150px",
  // },
  // {
  //   label: "结算账号",
  //   propName: "settleAccno",
  //   width: "150px",
  // },
  {
    label: "店铺介绍",
    propName: "mchDesc",
    width: "150px",
  },
  {
    label: "更新时间",
    propName: "updTime",
    width: "160px",
  },
  {
    label: "更新人",
    propName: "updName",
    width: "100px",
  },
]);

const fieldData = refdata.itemsRef([
  {
    label: "机构名称",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构名称",
    onSelect: getOrg,
  },
  {
    selectProps: {},
    label: "商户",
    propName: "merNo",
    placeholder: "请选择商户",
    remoteMethod: getMchPayData,
  },
  {
    inputProps: {},
    label: "门店编号",
    propName: "shopNo",
    placeholder: "请输入门店编号",
    rules: [
      {
        required: true,
        message: "请填写门店编号",
      },
    ],
  },
  {
    inputProps: {},
    label: "门店名称",
    propName: "shopName",
    placeholder: "请输入门店名称",
    rules: [
      {
        required: true,
        message: "请填写门店名称",
      },
    ],
  },
  // {
  //   inputProps: {},
  //   label: "注册名称",
  //   propName: "regName",
  //   placeholder: "请输入注册名称",
  // },
  // {
  //   inputProps: {},
  //   label: "楼层",
  //   propName: "floor",
  //   placeholder: "请输入楼层",
  //   rules: [
  //     {
  //       max: 3,
  //       message: "最多为3位",
  //     },
  //     {
  //       pattern: integer,
  //       message: "请输入纯数字",
  //     },
  //   ],
  // },
  // {
  //   inputProps: {},
  //   label: "商铺简称",
  //   propName: "mchAlias",
  //   placeholder: "请输入商铺简称",
  // },
  // {
  //   inputProps: {},
  //   label: "店铺图标",
  //   propName: "mchPic",
  //   placeholder: "请输入店铺图标",
  // },
  {
    // type: "cascader",
    cascaderProps: {},
    label: "省市区",
    propName: "provinceCity",
    placeholder: "请选择省市区",
    rules: [
      {
        required: true,
        message: "请选择省市区",
      },
    ],
    replaceFields: {
      children: "children",
      label: "label",
      key: "value",
      value: "value",
    },
  },
  {
    inputProps: {},
    label: "商户地址",
    propName: "maddress",
    placeholder: "请输入商户地址",
  },
  {
    inputProps: {},
    label: "联系人",
    propName: "linkMan",
    placeholder: "请输入联系人",
    rules: [
      {
        max: 5,
        message: "五个字以内",
      },
    ],
  },
  {
    inputProps: {},
    label: "联系电话",
    propName: "linkTel",
    placeholder: "请输入联系人手机号码",
    rules: [
      {
        pattern: mobile,
        message: "不是手机号",
      },
    ],
  },
  {
    inputProps: {},
    label: "操作员编号",
    propName: "merTeller",
    placeholder: "请输入操作员编号",
  },
  {
    inputProps: {},
    label: "支付渠道编号",
    propName: "channelNo",
    placeholder: "请输入支付渠道编号",
  },
  {
    selectProps: {},
    label: "线上支付商户号",
    propName: "merNoLine",
    placeholder: "请输入线上支付商户号",
  },
  // {
  //   inputProps: {},
  //   label: "电子邮箱",
  //   propName: "emall",
  //   placeholder: "请输入电子邮箱",
  //   rules: [
  //     {
  //       pattern: email,
  //       message: "不是邮箱",
  //     },
  //   ],
  // },
  // {
  //   inputProps: {},
  //   label: "商户类型",
  //   propName: "merType",
  //   placeholder: "请输入商户类型",
  //   rules: [
  //     {
  //       max: 4,
  //       message: "不能超过4位",
  //     },
  //   ],
  // },
  // {
  //   label: "签约时间",
  //   propName: "signDate",
  //   placeholder: "请选择签约时间",
  //   datePicker: {
  //     showTime: false,
  //   },
  //   span: 12,
  // },
  // {
  //   label: "合同到期日期",
  //   propName: "expDate",
  //   placeholder: "请选择合同到期日期",
  //   datePicker: {
  //     showTime: false,
  //   },
  //   span: 12,
  // },
  // {
  //   inputProps: {},
  //   label: "合同编号",
  //   propName: "contractNo",
  //   placeholder: "请输入合同编号",
  // },
  // {
  //   inputProps: {},
  //   label: "开户行全称",
  //   propName: "settleBank",
  //   placeholder: "请输入开户行全称",
  // },
  // {
  //   inputProps: {},
  //   label: "银行账号",
  //   propName: "bankName",
  //   placeholder: "请输入银行账号",
  // },
  // {
  //   inputProps: {},
  //   label: "结算账号",
  //   propName: "settleAccno",
  //   placeholder: "请输入账号",
  // },
  // {
  //   inputProps: {},
  //   label: "账号户名",
  //   propName: "settleAccnoName",
  //   placeholder: "请输入开户行账号户名",
  // },
  // {
  //   inputProps: {},
  //   label: "店铺介绍",
  //   propName: "mchDesc",
  //   placeholder: "请输入店铺介绍",
  // },
]);
const searchFiled = refdata.itemsRef([
  {
    label: "机构名称",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构名称",
  },
  {
    inputProps: {},
    label: "门店编号",
    propName: "shopNo",
    placeholder: "请填写门店编号",
  },
  {
    inputProps: {},
    label: "门店名称",
    propName: "shopName",
    placeholder: "请填写门店名称",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    placeholder: "请选择状态",
    options: shopStatus,
  },
  {
    inputProps: {},
    label: "联系人",
    propName: "linkMan",
    placeholder: "请填写联系人",
  },
  {
    inputProps: {},
    label: "联系电话",
    propName: "linkTel",
    placeholder: "请填写联系人手机号码",
  },
]);
const actFormItems = jsonTool.arrayToJson(fieldData.value, "propName");
const tableData = ref([] as ShopDataFace[]);
const form = refdata.formOper();
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);
const orgCode = ref("");

function getOrg(e: string) {
  orgCode.value = e;
  getMchPayData();
}

/**
 * 获取支付商户数组
 * 参数 orgCode：value
 * @param value
 */
async function getMchPayData(query?: string) {
  const mchPayOptions = await mchPayList<MchPayDataFace>(
    { orgCode: orgCode.value, merName: query },
    { page: 1, pageSize: 20 }
  );
  let mchPayItem = actFormItems.merNo;
  let merNoLineItem = actFormItems.merNoLine;
  if (mchPayItem)
    mchPayItem.options = merNoLineItem.options = mchPayOptions.rows.map(
      (item) => {
        return {
          label: item.merName + `[${item.merNo}]`,
          value: item.merNo,
        };
      }
    );
}

async function getPrCi() {
  //查询省市区
  const options = await getProvinceCity<provinceCityFace[]>();
  let orgItem = actFormItems.provinceCity;
  if (orgItem) {
    orgItem.options = options;
  }
}

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await shopList<ShopDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
  orgCode.value = ''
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

function editFormChange(queryParams: ShopDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (params.provinceCity) {
    params.province = params.provinceCity[0];
    params.city = params.provinceCity[1];
    params.area = params.provinceCity[2];
  }

  if (form.value.operType) {
    delete params.id;
    addShop(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editShop(params.id, params).then((res) => {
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
      case "merNo":
        item.disabled = false;
        item.options = [];
        break;
      case "merNoLine":
        item.disabled = false;
        item.options = [];
        break;
    }
  });
  if (editForm.value) {
    editForm.value.resetForm();
  }
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({ status: 1 });
    }
  });
  form.value.operType = true;
  dlgVisible.value = true;
}
//修改
async function edit(row: ShopDataFace) {
  fieldData.value.forEach((item) => {
    switch (item.propName) {
      case "orgCode":
        item.disabled = true;
        break;
      case "merNo":
        getMchPayData(row.orgCode);
        break;
    }
  });
  let {
    id,
    orgCode,
    shopNo,
    shopName,
    regName,
    floor,
    mchAlias,
    mchPic,
    status,
    province,
    city,
    area,
    maddress,
    linkMan,
    linkTel,
    emall,
    merType,
    signDate,
    expDate,
    contractNo,
    settleBank,
    bankName,
    settleAccno,
    settleAccnoName,
    mchDesc,
    merNo,
    merTeller,
    channelNo,
    merNoLine,
  } = row;
  form.value = {
    operType: false,
    id,
  };
  dlgVisible.value = true;
  var provinceCity: any = [];
  provinceCity[0] = province;
  provinceCity[1] = city;
  provinceCity[2] = area;

  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        orgCode,
        shopNo,
        shopName,
        regName,
        floor,
        mchAlias,
        mchPic,
        status,
        province,
        city,
        area,
        provinceCity,
        maddress,
        linkMan,
        linkTel,
        emall,
        merType,
        signDate,
        expDate,
        contractNo,
        settleBank,
        bankName,
        settleAccno,
        settleAccnoName,
        mchDesc,
        merNo,
        merTeller,
        channelNo,
        merNoLine,
      });
    }
  });
}
function statusChg(checked: Boolean, row: any) {
  console.log("checked", checked);
  row.status = checked ? 2 : 3;
  editShop(row.id, row).then(() => {
    getTableData();
    message.success("状态切换成功");
  });
}
//删除操作
function del(row: ShopDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delShop(row.id).then(() => {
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
  getPrCi();
});
</script>

<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange">
      <cu-button name="shop:add" type="primary" icon="plus" @click="add"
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
      <template #provinceName="{ scope }">
        <span>{{
          `${scope.provinceName} - ${scope.cityName} - ${scope.areaName}`
        }}</span>
      </template>

      <template #action="{ scope }">
        <cu-button
          iconName="edit"
          @click="edit(scope)"
          shape="round"
          size="small"
          name="shop:edit"
        >
        </cu-button>
        <cu-button
          @click="del(scope)"
          size="small"
          shape="round"
          name="shop:del"
          iconName="del"
          color="red"
        >
        </cu-button>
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
