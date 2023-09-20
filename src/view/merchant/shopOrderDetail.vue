<script lang="ts">
import { onMounted, ref, nextTick } from "vue";
import { MchPayDataFace } from "@/interface/merchant";
import { bankDefault } from "@/api/cfg";
import { refdata } from "@/hooks/refdata";
import datetool from "@/utils/dateTool";
import { defineComponent } from "vue";
import { shopList } from "@/api/merchant/shop";
import { ShopDataFace } from "@/interface/merchant";
import { orderList, orderCols } from "@/api/order/order";
import { orderFace } from "@/interface/order";
import shopInfoFlow from "@/view/merchant/shopInfoFlow.vue";

export default defineComponent({
  propName: "shopOrderDetail",
});
</script>

<script lang="ts" setup>
const loading = ref(false);
const pageOptions = refdata.pageOptions();
const isShowDetail = ref(false);
const activeName = ref("1");
const shopInfo = ref([] as any);
const shopNo = ref("");
const txntimeRange = ref([] as any);
const tableTabs = ref([
  {
    title: "当日交易",
    name: "1",
  },
  {
    title: "历史交易",
    name: "2",
  },
]);
const fieldData = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构名称",
    span: 12,
  },
  {
    inputProps: {},
    label: "商户编码",
    propName: "merNo",
    placeholder: "请输入商户编码",
    span: 12,
  },
  {
    inputProps: {},
    label: "商户名称",
    propName: "merName",
    placeholder: "请输入支付商户名称",
    span: 12,
  },
  {
    inputProps: {},
    label: "密钥",
    propName: "posMd5Key",
    placeholder: "请输入MD5签名加密密钥",
    span: 12,
  },
  {
    inputProps: {},
    label: "支付URL",
    propName: "payUrl",
    placeholder: "请输入支付Url",
    span: 24,
  },
  {
    inputProps: {},
    label: "回调Url",
    propName: "notifyUrl",
    placeholder: "请输入回调Url",
    span: 24,
  },
  {
    selectProps: {},
    label: "是否是新平台",
    propName: "isNew",
    options: bankDefault,
    placeholder: "请选择是否是新平台",
    span: 12,
  },
  {
    inputProps: {},
    label: "渠道编码",
    propName: "channelCode",
    placeholder: "请输入渠道编码",
    span: 12,
  },
  {
    inputProps: {},
    label: "交易码",
    propName: "transCode",
    placeholder: "请输入交易码",
    span: 12,
  },
  {
    inputProps: {},
    label: "证书名称",
    propName: "certName",
    placeholder: "请输入证书名称",
    span: 12,
  },
  {
    inputProps: {},
    label: "证书密钥",
    propName: "certPasswd",
    placeholder: "请输入证书密钥",
    span: 12,
  },
  {
    inputProps: {},
    label: "银行操作员",
    propName: "merTeller",
    placeholder: "请输入招商银行操作员",
    span: 12,
  },
  {
    inputProps: {},
    label: "银行终端号",
    propName: "merPosNo",
    placeholder: "请输入银行终端号",
    span: 12,
  },
]);
const editForm = ref<null | HTMLFormElement>(null);
const tableCols = refdata.columnsRef(orderCols);
const tableData = ref([] as orderFace[]);
const shopFlow = ref();

function handleDetail(row: MchPayDataFace) {
  fieldData.value.forEach((item) => {
    item.disabled = true;
  });
  let {
    id,
    orgCode,
    merTeller,
    status,
    merNo,
    merName,
    posMd5Key,
    payUrl,
    notifyUrl,
    certName,
    merPosNo,
    certPasswd,
    isNew,
    channelCode,
    transCode,
  } = row;
  isShowDetail.value = true;
  activeName.value = "1";
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        orgCode,
        merTeller,
        status,
        merNo,
        merName,
        posMd5Key,
        payUrl,
        notifyUrl,
        certName,
        merPosNo,
        certPasswd,
        isNew,
        channelCode,
        transCode,
      });
    }
  });
  remoteMethod(row);
  txntimeRange.value = datetool.dayRange(0).value;
  pageOptions.current = 1;
  getTableData();
  nextTick(() => {
    shopFlow.value?.getTableData(row);
  });
}

function handleClick(tab: any) {
  txntimeRange.value = datetool.dayRange(tab.props.name === "1" ? 0 : -7).value;
  pageOptions.current = 1;
  shopNo.value = "";
  getTableData();
}

async function remoteMethod(row: any) {
  const shopOptions = await shopList<ShopDataFace>(
    { orgCode: row.orgCode, merNo: row.merNo },
    { page: 1, pageSize: 99 }
  );
  shopInfo.value = shopOptions.rows;
}

function selectShop(e: any) {
  pageOptions.current = 1;
  getTableData();
}
function selectTime(e: any) {
  pageOptions.current = 1;
  getTableData();
}

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let search = {
    shopNo: shopNo.value,
    startTime: txntimeRange.value ? txntimeRange.value[0] : "",
    endTime: txntimeRange.value ? txntimeRange.value[1] : "",
  };
  tableData.value = [];
  let data = await orderList<orderFace>(search, params);
  tableCols.value = refdata.filterCols(orderCols, data.showCol);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

defineExpose({
  handleDetail,
});
</script>

<template>
  <cu-dialog
    width="1050px"
    title="明细"
    :visible="isShowDetail"
    @ok="isShowDetail = false"
    @cancel="isShowDetail = false"
    cancelText=""
  >
    <cu-form
      :form-items="fieldData"
      ref="editForm"
      :span="24"
      labelWidth="120px"
    >
    </cu-form>
    <el-divider />
    <shopInfoFlow ref="shopFlow" @childEvent="remoteMethod" ></shopInfoFlow>
    <el-divider />
    <div style="position: relative">
      <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
        <el-tab-pane
          v-for="item in tableTabs"
          :key="item.name"
          :label="item.title"
          :name="item.name"
        >
          <cu-table
            keepHeight="500px"
            :columns="tableCols"
            actionWidth="120px"
            :dataList="tableData"
            :pagination="pageOptions"
            :loading="loading"
            :defaultExpandAll="true"
            @pagechange="getTableData"
          >
          </cu-table>
        </el-tab-pane>
      </el-tabs>
      <div
        style="
          position: absolute;
          right: 10px;
          top: 5px;
          display: flex;
          align-items: center;
        "
      >
        <el-select
          v-model="shopNo"
          placeholder="请输入门店"
          size="small"
          clearable
          @change="selectShop"
        >
          <el-option
            v-for="item in shopInfo"
            :key="item.shopNo"
            :label="item.shopName"
            :value="item.shopNo"
          />
        </el-select>
        <el-date-picker
          v-model="txntimeRange"
          type="datetimerange"
          range-separator="~"
          start-placeholder="开始时间"
          end-placeholder="结束时间"
          size="small"
          style="margin-left: 10px; width: 300px"
          value-format="YYYY-MM-DD HH:mm:ss"
          @change="selectTime"
        />
      </div>
    </div>
  </cu-dialog>
</template>
<style lang="less" scoped>
.action-btn {
  margin-right: 10px;

  &:last-child {
    margin-right: 0px;
  }
}

.orderInfo {
  margin-bottom: 30px;
}
</style>