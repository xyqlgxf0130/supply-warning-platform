<script lang="ts">
import { ref, nextTick, onMounted } from "vue";
import { MchPayDataFace } from "@/interface/merchant";
import { mchPayList } from "@/api/merchant/mchPay";
import { shopList, addShop } from "@/api/merchant/shop";
import { refdata } from "@/hooks/refdata";
import { defineComponent } from "vue";
import { message } from "@/utils/ui";
import { ShopDataFace } from "@/interface/merchant";
import jsonTool from "@/utils/jsonTool";
import { mobile } from "@/utils/ui/RegExp";
import { getProvinceCity } from "@/api/base/index";
import { provinceCityFace } from "@/interface/indexFace";

export default defineComponent({
  propName: "shopInfoFlow",
});
</script>

<script lang="ts" setup>
const loading = ref(false);
const activeName = ref("1");
const tableData = ref([] as any);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "id",
    propName: "id",
    width: "300px",
  },
  {
    label: "门店",
    propName: "shopName",
    propCode: "shopNo",
    width: "300px",
  },
]);
const fieldData = refdata.itemsRef([
  {
    label: "机构名称",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构名称",
  },
  {
    selectProps: {},
    label: "商户",
    propName: "merNo",
    placeholder: "请选择商户",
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
    placeholder: "请选择线上支付商户号",
  },
]);
const editForm = ref<null | HTMLFormElement>(null);
const actFormItems = jsonTool.arrayToJson(fieldData.value, "propName");
const info = ref();

async function getPrCi() {
  //查询省市区
  const options = await getProvinceCity<provinceCityFace[]>();
  let orgItem = actFormItems.provinceCity;
  if (orgItem) {
    orgItem.options = options;
  }
}

async function getTableData(row: any) {
  info.value = row;
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let search = { orgCode: row.orgCode, merNo: row.merNo };
  let data = await shopList<ShopDataFace>(search, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

/**
 * 获取支付商户数组
 * 参数 orgCode：value
 * @param value
 */
async function getMchPayData(value: string) {
  console.log(111111);
  const mchPayOptions = await mchPayList<MchPayDataFace>(
    { orgCode: value },
    { page: 1, pageSize: 99 }
  );
  let mchPayItem = actFormItems.merNo;
  let merNoLineItem = actFormItems.merNoLine;
  if (mchPayItem)
    mchPayItem.options = merNoLineItem.options = mchPayOptions.rows.map(
      (item) => {
        return {
          label: item.merName,
          value: item.merNo,
        };
      }
    );
}

const emit = defineEmits(["childEvent"]);
function editFormChange(queryParams: ShopDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams);
  if (params.provinceCity) {
    params.province = params.provinceCity[0];
    params.city = params.provinceCity[1];
    params.area = params.provinceCity[2];
  }
  addShop(params).then((res) => {
    dlgVisible.value = false;
    message.success("新增成功");
    setTimeout(() => {
      getTableData(info.value);
      emit("childEvent", info.value);
    }, 1000);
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

function add() {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  fieldData.value.forEach((item) => {
    switch (item.propName) {
      case "orgCode":
        item.disabled = true;
        break;
      case "merNo":
        item.disabled = true;
        getMchPayData(info.value.orgCode);
        break;
    }
  });
  let { orgCode, merNo } = info.value;
  dlgVisible.value = true;
  activeName.value = "1";
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        orgCode: orgCode,
        merNo: merNo,
        status: 1,
      });
    }
  });
}

defineExpose({
  getTableData,
});

onMounted(() => {
  getPrCi();
});
</script>

<template>
  <div>
    <el-tabs v-model="activeName" class="demo-tabs">
      <el-tab-pane name="1">
        <template #label>
          <span
            class="custom-tabs-label"
            style="padding: 0 50px; display: flex; align-items: center"
            @click="add"
          >
            <el-icon><Plus /></el-icon>新增
          </span>
        </template>
      </el-tab-pane>
      <div class="box-card">
        <div v-for="o in tableData" :key="o.id">
          <el-card>
            <div v-for="(i, index) in tableCols" :key="index" class="cardLine">
              <div>
                <span style="color: #000; font-weight: bold"
                  >{{ i.label }}：</span
                >
                <span>{{ o[i.propName] }}</span>
              </div>
            </div>
          </el-card>
        </div>
      </div>
    </el-tabs>

    <cu-dialog
      title="新增"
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
.box-card {
  margin-top: 10px;
  display: grid;
  grid-template-columns: repeat(auto-fit, 230px);
  grid-gap: 20px;
}

.cardLine {
  // padding: 6px 0;
  // white-space: nowrap; /* 防止文本换行 */
  // overflow: hidden; /* 隐藏多余内容 */
  // text-overflow: ellipsis; /* 显示省略号 */
}

:deep(.el-card__body) {
  display: flex;
  flex-direction: column;
}
</style>