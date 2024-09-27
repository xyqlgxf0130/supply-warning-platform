<script lang="ts" setup>
import { ref, nextTick } from "vue";
import { couponInfo, sendWx } from "@/api/mktAct/mktAct";
import { CouponInfoFace } from "@/interface/mktAct";
import { refdata } from "@/hooks/refdata";
import { couponTypes, couponsStatus, sendStatuss } from "@/api/cfg";
import { message, Modal } from "@/utils/ui";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgName",
    propCode: "orgCode",
    width: "200px",
  },
  {
    label: "活动",
    propName: "actName",
    propCode: "actId",
    width: "300px",
  },
  {
    label: "优惠券",
    propName: "couponName",
    propCode: "couponNo",
    width: "300px",
  },
  {
    label: "会员编号",
    propName: "vipNo",
    width: "200px",
  },
  {
    label: "状态",
    propName: "status",
    options: couponsStatus,
    width: "100px",
  },
  {
    label: "发放状态",
    propName: "sendStatus",
    options: sendStatuss,
    width: "100px",
  },
  {
    label: "券类型",
    propName: "couponType",
    options: couponTypes,
    width: "100px",
  },
  {
    label: "券面额",
    propName: "faceAmt",
  },
  {
    label: "券有效起始时间",
    propName: "startTime",
    width: "200px",
  },
  {
    label: "券有效结束时间 ",
    propName: "expTime",
    width: "200px",
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构",
  },
  {
    inputProps: {},
    label: "活动编号",
    propName: "actId",
    placeholder: "请填写活动编号",
  },
  {
    inputProps: {},
    label: "活动名称",
    propName: "actName",
    placeholder: "请填写活动名称",
  },
  {
    inputProps: {},
    label: "券号",
    propName: "couponNo",
    placeholder: "请填写券号",
  },
  {
    inputProps: {},
    label: "券名称",
    propName: "couponName",
    placeholder: "请填写券名称",
  },
  {
    selectProps: {},
    label: "券类型",
    propName: "couponType",
    options: couponTypes,
    placeholder: "请选择券类型",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    options: couponsStatus,
    placeholder: "请选择状态",
  },
]);

const tableData = ref([] as CouponInfoFace[]);
const form = refdata.formOper();
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await couponInfo<CouponInfoFace>(seach.value, params);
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

function send(scope: CouponInfoFace) {
  sendWx(scope).then((res) => {
    message.success("发放成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      name="vipCoupon:query"
    >
    </cu-action>
    <cu-table
      :columns="tableCols"
      :data-list="tableData"
      :pagination="pageOptions"
      :loading="loading"
      @pagechange="getTableData"
      :scroll="{ x: 4000 }"
      actionWidth="120px"
    >
      <template #action="{ scope }">
        <button-grp>
          <cu-button
            @click="send(scope)"
            size="small"
            shape="round"
            name="vipCoupon:sendWx"
            color="blue"
            label="微信发放"
            v-if="scope.sendStatus == '2' || scope.sendStatus == null"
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
