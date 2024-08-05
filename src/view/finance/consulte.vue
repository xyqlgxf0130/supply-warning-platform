<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { isFollowUps, bankDefault } from "@/api/cfg";
import { consulteList, followUp } from "@/api/finance/consulte";
import { ConsulteFace } from "@/interface/finance";
import { message, Modal } from "@/utils/ui";
import richEditor from "@/components/editorTiny.vue";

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
    label: "理财产品",
    propName: "financingName",
    propCode: "financingId",
    width: "200px",
  },
  {
    label: "会员编号",
    propName: "vipNo",
  },
  {
    label: "openld",
    propName: "openId",
  },
  {
    label: "手机号",
    propName: "mobilePhone",
  },
  {
    label: "是否回访",
    propName: "isFollowUp",
    options: isFollowUps,
  },
  {
    label: "是否第三方产品",
    propName: "otherProduct",
    options: bankDefault,
  },
  {
    label: "创建时间",
    propName: "crtTime",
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
    inputProps: {},
    label: "会员编号",
    propName: "vipNo",
    placeholder: "请填写会员编号",
  },
  {
    inputProps: {},
    label: "手机号",
    propName: "mobilePhone",
    placeholder: "请填写手机号",
  },
  {
    selectProps: {},
    label: "是否回访",
    propName: "isFollowUp",
    options: isFollowUps,
    placeholder: "请选择是否回访",
  },
]);

const fieldData = refdata.itemsRef([
  {
    slot: "consulte",
    span: 24,
  },
]);

const tableData = ref([] as ConsulteFace[]);
let seach = ref({} as { [key: string]: any });
const followUpDesc = ref("");
const followUpId = ref("");

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await consulteList<ConsulteFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: ConsulteFace) {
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

function consulteUser(scope: ConsulteFace) {
  followUpDesc.value = "";
  followUpId.value = scope.id;
  dlgVisible.value = true;
}

function handleOk() {
  followUp({ followUpDesc: followUpDesc.value, id: followUpId.value }).then(
    (res) => {
      dlgVisible.value = false;
      message.success("填写成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    }
  );
}

function handleCancel() {
  followUpDesc.value = "";
  followUpId.value = "";
  dlgVisible.value = false;
}
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      name="financingUser:query"
    >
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
            @click="consulteUser(scope)"
            size="small"
            shape="round"
            name="consulte:user"
            color="blue"
            label="回访"
          >
          </cu-button>
        </button-grp>
      </template>
    </cu-table>

    <cu-dialog
      title="回访"
      :visible="dlgVisible"
      okName="financingUser:followUp"
      @ok="handleOk"
      @cancel="handleCancel"
    >
      <cu-form :form-items="fieldData" :span="24" labelWidth="130px">
        <template #consulte>
          <div style="display: flex; margin-left: -68px">
            <rich-Editor v-model="followUpDesc" v-if="dlgVisible"></rich-Editor>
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
