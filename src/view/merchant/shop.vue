<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import {
  shopList,
  addShop,
  editShop,
  delShop,
  shopGroupList,
  addGroups,
  addMember,
  mvMember,
} from "@/api/merchant/shop";
import { mchPayList } from "@/api/merchant/mchPay";
import { ShopDataFace, MchPayDataFace } from "@/interface/merchant";
import { PaginationFace, FormItemFace } from "@/components/types/uiFace";
import { message, Modal } from "@/utils/ui";
import { provinceCityFace } from "@/interface/indexFace";
import { email, mobile, integer } from "@/utils/ui/RegExp";
import { shopStatus, memberTypes } from "@/api/cfg";
import { getProvinceCity } from "@/api/base/index";
import jsonTool from "@/utils/jsonTool";
import { refdata } from "@/hooks/refdata";

import { posTellerList } from "@/api/merchant/posTeller";
import { posInfoList } from "@/api/merchant/posInfo";
import { posTellerDataFace, posInfoDataFace } from "@/interface/merchant";
import dayjs from "dayjs";

const loading = ref(false);
const loadingGroup = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const memberCols = refdata.columnsRef([
  {
    label: "名称",
    propName: "memberName",
  },
  {
    label: "编号",
    propName: "memberId",
  },
  {
    label: "类型",
    propName: "memberType",
    options: memberTypes,
  },
]);
const groupCols = refdata.columnsRef([
  {
    label: "编号",
    propName: "groupId",
    width: "300px",
  },
  {
    label: "名称",
    propName: "groupName",
  },
  {
    label: "类型",
    propName: "memberType",
    options: memberTypes,
  },
]);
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
    label: "招商默认终端编号",
    propName: "merPosNo",
    width: "150px",
  },
  {
    label: "门店",
    propName: "shopName",
    propCode: "shopNo",
    width: "300px",
  },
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
const groupData = refdata.itemsRef([
  {
    inputProps: {},
    label: "分组名称",
    propName: "groupName",
    placeholder: "请输入分组名称",
    rules: [
      {
        required: true,
        message: "请输入分组名称",
      },
    ],
    span: 24,
  },
]);
const memberData = refdata.itemsRef([
  {
    selectProps: {},
    label: "类型",
    propName: "memberType",
    options: [
      { value: 0, label: "操作员" },
      { value: 1, label: "POS机" },
    ],
    placeholder: "请选择类型",
    rules: [
      {
        required: true,
        message: "请选择类型",
      },
    ],
    span: 24,
    onChange: changeType,
  },
  {
    selectProps: {},
    label: "编号",
    propName: "memberId",
    placeholder: "请选择",
    rules: [
      {
        required: true,
        message: "请选择",
      },
    ],
    remoteMethod: getListData,
    span: 24,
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
    remoteMethod: getLinePayData,
  },
  {
    inputProps: {},
    label: "招商默认终端编号",
    propName: "merPosNo",
    placeholder: "请输入招商默认终端编号",
  },
  {
    inputProps: {},
    label: "广场编码",
    propName: "plazaCode",
    placeholder: "请输入广场编码",
  },
  {
    inputProps: {},
    label: "广场名称",
    propName: "plazaName",
    placeholder: "请输入广场名称",
  },
  {
    inputProps: {},
    label: "收银员",
    propName: "salesclerkId",
    placeholder: "请输入收银员",
  },
  {
    inputProps: {},
    label: "店铺编码",
    propName: "storeCode",
    placeholder: "请输入店铺编码",
  },
  {
    inputProps: {},
    label: "店铺名称",
    propName: "storeName",
    placeholder: "请输入店铺名称",
  },
  {
    inputProps: {},
    label: "经度",
    propName: "lat",
    placeholder: "请输入经度",
  },
  {
    inputProps: {},
    label: "纬度",
    propName: "lng",
    placeholder: "请输入纬度",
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
const memberFormItems = jsonTool.arrayToJson(memberData.value, "propName");
const tableData = ref([] as ShopDataFace[]);
const form = refdata.formOper();
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);
const groupForm = ref<null | HTMLFormElement>(null);
const memberForm = ref<null | HTMLFormElement>(null);
const orgCode = ref("");

function getOrg(e: string) {
  orgCode.value = e;
  getMchPayData();
  getLinePayData();
}

function changeType(e) {
  nextTick(() => {
    if (memberForm.value) {
      memberForm.value.setFormVal({
        memberId: "",
      });
    }
  });
}

async function getListData(query?: string) {
  let type = memberForm.value?.getFormVal().memberType;

  if (type != 0 && type != 1) {
    message.error("请先选择类型");
    return false;
  }
  let memberIdItem = memberFormItems.memberId;

  if (type == 0) {
    const options = await posTellerList<posTellerDataFace>(
      { tellerName: query, shopNo: shopInfo.value.shopNo },
      { page: 1, pageSize: 50 }
    );
    if (memberIdItem)
      memberIdItem.options = options.rows.map((item) => {
        return {
          label: item.tellerName + `[${item.id}]`,
          value: item.id,
        };
      });
  } else if (type == 1) {
    const options = await posInfoList<posInfoDataFace>(
      { posName: query, shopNo: shopInfo.value.shopNo },
      { page: 1, pageSize: 50 }
    );
    if (memberIdItem)
      memberIdItem.options = options.rows.map((item) => {
        return {
          label: item.posName + `[${item.id}]`,
          value: item.id,
        };
      });
  }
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
  if (mchPayItem)
    mchPayItem.options = mchPayOptions.rows.map((item) => {
      return {
        label: item.merName + `[${item.merNo}]`,
        value: item.merNo,
      };
    });
}

async function getLinePayData(query?: string) {
  const mchPayOptions = await mchPayList<MchPayDataFace>(
    { orgCode: orgCode.value, merName: query },
    { page: 1, pageSize: 20 }
  );
  let merNoLineItem = actFormItems.merNoLine;
  if (merNoLineItem)
    merNoLineItem.options = mchPayOptions.rows.map((item) => {
      return {
        label: item.merName + `[${item.merNo}]`,
        value: item.merNo,
      };
    });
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
      case "merNoLine":
        getLinePayData(row.orgCode);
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
    plazaCode,
    plazaName,
    salesclerkId,
    storeCode,
    storeName,
    lat,
    lng,
    merPosNo,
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
        plazaCode,
        plazaName,
        salesclerkId,
        storeCode,
        storeName,
        lat,
        lng,
        merPosNo,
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

const isShow = ref(false);
const shopInfo = ref({} as any);
const groupList = ref([] as any);

async function shopGroup(row: any) {
  shopInfo.value = row;
  isShow.value = true;

  loadingGroup.value = true;
  let data = await shopGroupList<ShopDataFace>({ shopId: row.id });
  groupList.value = data;
  groupList.value.forEach((item) => {
    item.memberType = -1;
    if (item.members != 0) {
      item.children = item.members.map((site) => {
        return {
          ...site, // 保留其他属性
          groupName: site.memberName,
          groupId: site.memberId,
        };
      });
    }
  });
  console.log("groupList.value", groupList.value);
  loadingGroup.value = false;
}

const isAddG = ref(false);
function addGroup() {
  if (groupForm.value) {
    groupForm.value.resetForm();
  }
  isAddG.value = true;
}

function editFormGroup(queryParams: any) {
  if (!queryParams) {
    return;
  }
  queryParams.shopId = shopInfo.value.id;
  addGroups(queryParams).then((res) => {
    isAddG.value = false;
    message.success("新增成功");
    setTimeout(() => {
      shopGroup(shopInfo.value);
    }, 1000);
  });
}

function handleOkG() {
  if (groupForm.value) {
    groupForm.value.submitForm(editFormGroup);
  }
}

function handleCancelG() {
  if (groupForm.value) {
    groupForm.value.resetForm();
  }
  isAddG.value = false;
}

const buttons = [
  //
  {
    iconName: "edit",
    label: "编辑",
    name: "shop:edit",
    onClick: edit,
    shape: "round",
    size: "small",
  },
  {
    name: "shop:del",
    onClick: del,
    color: "red",
    iconName: "del",
    label: "删除",
    shape: "round",
    size: "small",
  },
  {
    name: "shop:group",
    label: "门店组管理",
    onClick: shopGroup,
    color: "blue",
    shape: "round",
    size: "small",
  },
];

const isAddM = ref(false);
const groupInfo = ref({} as any);
function addM(row: any) {
  groupInfo.value = row;
  if (memberForm.value) {
    memberForm.value.resetForm();
  }
  isAddM.value = true;
}

function editFormMember(queryParams: any) {
  if (!queryParams) {
    return;
  }
  queryParams.groupId = groupInfo.value.groupId;
  addMember(queryParams).then((res) => {
    isAddM.value = false;
    message.success("新增成功");
    setTimeout(() => {
      shopGroup(shopInfo.value);
    }, 1000);
  });
}

function handleOkM() {
  if (memberForm.value) {
    memberForm.value.submitForm(editFormMember);
  }
}

function handleCancelM() {
  if (memberForm.value) {
    memberForm.value.resetForm();
  }
  isAddM.value = false;
}

function delM(row: any) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      mvMember({ id: row.id }).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          shopGroup(shopInfo.value);
        }, 1000);
      });
    },
    onCancel() {},
  });
}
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
      actionWidth="120"
    >
      <template #provinceName="{ scope }">
        <span>{{
          `${scope.provinceName} - ${scope.cityName} - ${scope.areaName}`
        }}</span>
      </template>
      <template #action="{ scope }">
        <cu-popup :actions="buttons" :scope="scope"></cu-popup>
      </template>
    </cu-table>
    <cu-dialog
      :title="form.operType ? '新增' : '修改'"
      :visible="dlgVisible"
      @ok="handleOk"
      @cancel="handleCancel"
    >
      <cu-form :form-items="fieldData" ref="editForm" label-width="140px">
      </cu-form>
    </cu-dialog>

    <cu-dialog
      title="门店组管理"
      :visible="isShow"
      :modal="false"
      :escape="false"
      @ok="
        isShow = false;
        shopInfo = {};
      "
      cancelText=""
      @cancel="
        isShow = false;
        shopInfo = {};
      "
    >
      <cu-button type="primary" icon="plus" @click="addGroup">新增</cu-button>
      <cu-table
        :columns="groupCols"
        :dataList="groupList"
        rowKey="groupId"
        :loading="loading"
        :pagination="null"
        :show-number="false"
        keepHeight="226px"
      >
        <template #action="{ scope }">
          <cu-button
            @click="addM(scope)"
            size="small"
            label="新增"
            v-if="!scope.id"
          >
          </cu-button>
          <cu-button @click="delM(scope)" size="small" label="删除" v-else>
          </cu-button>
        </template>
      </cu-table>
    </cu-dialog>

    <cu-dialog
      title="新增分组"
      :visible="isAddG"
      :modal="false"
      :escape="false"
      @ok="handleOkG"
      @cancel="handleCancelG"
      width="600px"
    >
      <cu-form :form-items="groupData" ref="groupForm"> </cu-form>
    </cu-dialog>

    <cu-dialog
      title="新增组员"
      :visible="isAddM"
      :modal="false"
      :escape="false"
      @ok="handleOkM"
      @cancel="handleCancelM"
      width="600px"
    >
      <cu-form :form-items="memberData" ref="memberForm"> </cu-form>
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
