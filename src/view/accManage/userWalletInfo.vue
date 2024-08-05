<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { carProperty, vipStatus, moneyTypes } from "@/api/cfg";
import { userWalletInfoList, walletDownload } from "@/api/merchant/userWallet";
import { userWalletInfoDataFace } from "@/interface/merchant";
import { useRouter } from "vue-router";
import { message, Modal } from "@/utils/ui";

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const router = useRouter();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgCode",
    propCode: "orgName",
    width: "280px",
  },
  {
    label: "钱包名称",
    propName: "name",
    width: "110px",
  },
  {
    label: "钱包类型",
    propName: "type",
    options: moneyTypes,
    width: "110px",
  },
  {
    label: "用户编号",
    propName: "vipNo",
    propCode: "realName",
    width: "280px",
  },
  {
    label: "状态",
    propName: "status",
    options: vipStatus,
    width: "80px",
  },
  {
    label: "钱包编号",
    propName: "id",
    width: "180px",
  },
  {
    label: "银行编号",
    propName: "bankId",
    width: "120px",
  },
  {
    label: "累计充值",
    propName: "chargeAmt",
    precision: 2,
  },
  {
    label: "累计消费",
    propName: "saleAmt",
    precision: 2,
  },
  {
    label: "手机号",
    propName: "phone",
    width: "200px",
  },
  // {
  //   label: "营销活动编号",
  //   propName: "actId",
  //   width: "200px",
  // },
  // {
  //   label: '通知次数',
  //   propName: 'lowAmtNotifyNum',
  //   precision: 2,
  //   width: '100px',
  // },
  // {
  //   label: "可用金额",
  //   propName: "avaAmt",
  //   precision: 2,
  //   width: "100px",
  // },
  // {
  //   label: "所有金额",
  //   propName: "amt",
  //   precision: 2,
  //   width: "100px",
  // },
  // {
  //   label: "锁定金额",
  //   propName: "lockAmt",
  //   precision: 2,
  //   width: "100px",
  // },
  // {
  //   label: "服务费金额",
  //   propName: "feeAmt",
  //   precision: 2,
  //   width: "150px",
  // },
  // {
  //   label: "商户已优惠金额",
  //   propName: "merYhAmt",
  //   precision: 2,
  //   width: "150px",
  // },
  // {
  //   label: "营销已优惠金额",
  //   propName: "marketingYhAmt",
  //   precision: 2,
  //   width: "150px",
  // },
  // {
  //   label: "累计充值金额",
  //   propName: "chargeAmt",
  //   precision: 2,
  //   width: "150px",
  // },
  // {
  //   label: "累计消费金额",
  //   propName: "saleAmt",
  //   precision: 2,
  //   width: "150px",
  // },
  // {
  //   label: "时间单位",
  //   propName: "timeUnit",
  // },
  // {
  //   label: "时间间隔",
  //   propName: "timeNum",
  // },
  {
    label: "更新人",
    propName: "updName",
    width: "180px",
  },
  {
    label: "更新时间",
    propName: "updTime",
    width: "180px",
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "issuId",
    placeholder: "请选择机构",
  },
  {
    inputProps: {},
    label: "钱包名称",
    propName: "name",
    placeholder: "请填写钱包名称",
  },
  // {
  //   inputProps: {},
  //   label: '银行编号',
  //   propName: 'bankId',
  //   placeholder: '请填写银行编号',
  // },
  {
    inputProps: {},
    label: "用户编号",
    propName: "vipNo",
    placeholder: "请填写用户编号",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    options: vipStatus,
    placeholder: "请选择状态",
  },
  {
    inputProps: {},
    label: "手机号",
    propName: "phone",
    placeholder: "请填写手机号",
  },
  // {
  //   inputProps: {},
  //   label: "营销活动编号",
  //   propName: "actId",
  //   placeholder: "请填写营销活动编号",
  // },
]);

const tableData = ref([] as userWalletInfoDataFace[]);
let search = ref({} as { [key: string]: any });

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await userWalletInfoList<userWalletInfoDataFace>(
    search.value,
    params
  );
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: userWalletInfoDataFace) {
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

// 跳转钱包交易
function toTrans(row: userWalletInfoDataFace) {
  router.push({
    path: "/trans",
    query: {
      walletId: row.id,
    },
  });
}
function toAcc(row: userWalletInfoDataFace) {
  router.push({
    path: "/userAccount",
    query: {
      walletId: row.id,
    },
  });
}

function putOut() {
  let exportPage = "xls/exportAccUserWalletInfo";
  walletDownload(exportPage, search.value, "用户钱包汇总").then(() => {
    message.success("导出成功");
  });
}
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      name="userWalletInfo:query"
    >
      <cu-button type="primary" @click="putOut" name="acc:export">
        导 出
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
      <template #action="{ scope }" v-if="true">
        <button-grp style="display: flex; justify-content: center">
          <cu-button
            @click="toAcc(scope)"
            color="#3366FF"
            shape="round"
            size="small"
            icon-name="acc:payAmt"
            label="账户"
          />
          <cu-button
            @click="toTrans(scope)"
            color="#3366FF"
            shape="round"
            size="small"
            icon-name="eye"
            name="acc:order"
            label="交易"
          >
          </cu-button>
        </button-grp>
      </template>
    </cu-table>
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
