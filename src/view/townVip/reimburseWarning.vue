<script lang="ts" setup>
import { onMounted, ref, nextTick, reactive } from "vue";
import {
  getTownReimburseWarning,toVoidErrReimburse
} from "@/api/townVip/townReimburse"; //接口
import {
  TownReimburseDataFace,TownReimburseQueryParamsFace
} from "@/interface/vipTown";
import jsonTool from "@/utils/jsonTool";
import { refdata } from "@/hooks/refdata";
import { message, Modal } from "@/utils/ui";
import dayjs from "dayjs";
import { voidFlags } from "@/api/cfg";
const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();

const tableCols = refdata.columnsRef([
{
    label: "乡镇",
    propName: "orgCode",
    propCode: "townName",
    width: "220px",
  },
  {
    label: "姓名",
    propName: "name",
    width: "250px",
  },
  {
    label: "户号",
    propName: "householdCode",
    width: "200px",
  },
  {
    label: "身份证号",
    propName: "idCard",
    copy: true,
    width: "220px",
  },
  {
    label: "电话",
    propName: "phone",
    copy: true,
    width: "150px",
  },
  {
    label: "应报金额",
    propName: "shouldAmount",
    width: "100px",
  },
  {
    label: "实报金额",
    propName: "actualAmount",
    width: "100px",
  },
  {
    label: "状态",
    propName: "status",
    options: voidFlags,
    width: "100px",
  },
  {
    label: "病种代码",
    propName: "diseaseCode",
    width: "200px",
  },
  {
    label: "病种名称",
    propName: "diseaseName",
    width: "200px",
  },
  {
    label: "病种认定日期",
    propName: "diseaseDate",
    width: "150px",
  },
  {
    label: "更新时间",
    propName: "updTime",
    width: "180px",
  },
  {
    label: "更新人",
    propName: "updName",
    width: "120px",
  },
]);

const fieldData = refdata.itemsRef([
  {
    inputProps: {},
    label: "姓名",
    propName: "name",
    placeholder: "请输入姓名",
    rules: [
      {
        required: true,
        message: "请输入姓名",
      },
    ],
    span: 12,
  },
  {
    inputProps: {},
    label: "电话",
    propName: "phone",
    placeholder: "请输入电话",
    rules: [
      {
        required: true,
        message: "请输入电话",
      },
    ],
    span: 12,
  },
  {
    inputProps: {},
    label: "身份证",
    propName: "idCard",
    placeholder: "请输入身份证",
    rules: [
      {
        required: true,
        message: "请输入身份证",
      },
    ],
    span: 12,
  },
  {
    label: "乡镇名称",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择乡镇名称",
    rules: [
      {
        required: true,
        message: "请选择乡镇名称",
      },
    ],
    replaceFields: {
      children: "children",
      label: "orgName",
      key: "id",
      value: "orgCode",
    },
    span: 12,
  },
  {
    inputProps: {},
    label: "户号",
    propName: "householdCode",
    placeholder: "请输入户号",
    rules: [
      {
        required: true,
        message: "请输入户号",
      },
    ],
    span: 12,
  },
  {
    inputProps: {},
    label: "病种代码",
    propName: "diseaseCode",
    placeholder: "请输入病种代码",
    rules: [
      {
        required: true,
        message: "请输入病种代码",
      },
    ],
    span: 12,
  },
  {
    inputProps: {},
    label: "病种名称",
    propName: "diseaseName",
    placeholder: "请输入病种名称",
    rules: [
      {
        required: true,
        message: "请输入病种名称",
      },
    ],
    span: 12,
  },
  {
    datePicker: {},
    label: "病种认定时间",
    propName: "diseaseDate",
    placeholder: "请输入病种认定时间",
    rules: [
      {
        required: true,
        message: "请输入病种认定时间",
      },
    ],
    span: 12,
  },
  {
    numberProps: {},
    label: "应报金额",
    propName: "shouldAmount",
    placeholder: "应报金额",
    precision: 2,
    rules: [
      {
        required: true,
        message: "请输入应报金额",
      },
    ],
    span: 12,
  },
  {
    numberProps: {},
    label: "实报金额",
    propName: "actualAmount",
    placeholder: "实报金额",
    precision: 2,
    rules: [
      {
        required: true,
        message: "请输入实报金额",
      },
    ],
    span: 12,
  },
]);

const searchFiled = refdata.itemsRef([
  {
    label: "乡镇名称",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择乡镇名称",
    replaceFields: {
      children: "children",
      label: "orgName",
      key: "id",
      value: "orgCode",
    },
  },
  {
    inputProps: {},
    label: "户号",
    propName: "householdCode",
    placeholder: "请输入户号",
  },
  {
    inputProps: {},
    label: "姓名",
    propName: "realName",
    placeholder: "请输入姓名",
  },
  {
    inputProps: {},
    label: "身份证号",
    propName: "idCard",
    placeholder: "请输入身份证号",
  },
  {
    inputProps: {},
    label: "电话",
    propName: "phone",
    placeholder: "请输入电话",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    placeholder: "报销状态",
    options: voidFlags,
  },
]);

const tableData = ref([] as TownReimburseDataFace[]);
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);


/**
 * 获取数据相关
 * start
 */
async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await getTownReimburseWarning<TownReimburseDataFace>(seach.value, params);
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

async function edit(row: TownReimburseDataFace) {
  // console.log('进来', row)
  let {
    id,
    name,
    idCard,
    phone,
    orgCode,
    householdCode,
    diseaseCode,
    diseaseName,
    diseaseDate,
    shouldAmount,
    actualAmount,
  } = row;
  // if (diseaseDate) {
  //   diseaseDate = dayjs(diseaseDate, 'YYYY-MM-DD')
  // }
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        id,
        name,
        idCard,
        phone,
        orgCode,
        householdCode,
        diseaseCode,
        diseaseName,
        diseaseDate,
        shouldAmount,
        actualAmount,
      });
    }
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


// 提交信息
function editFormChange(queryParams: TownReimburseQueryParamsFace) {
  if (!queryParams) {
    return;
  }
  // if (queryParams.diseaseDate) {
  //   queryParams.diseaseDate = queryParams.diseaseDate.format("YYYY-MM-DD")
  // }
  toVoidErrReimburse(queryParams).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
}

onMounted(() => {
  getTableData();
});

const buttons = [
  { label: "修 正", onClick: edit,name:"burseErr:edit" }
];
</script>


<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange"> </cu-action>

    <cu-table
      :columns="tableCols"
      :data-list="tableData"
      :pagination="pageOptions"
      :loading="loading"
      @pagechange="getTableData"
      :row-actions="buttons"
    >
    </cu-table>
    <cu-dialog
      title="修改"
      :visible="dlgVisible"
      width="800px"
      @ok="handleOk"
      @cancel="handleCancel"
    >
      <cu-form
        :form-items="fieldData"
        label-width="110px"
        ref="editForm"
      ></cu-form>
    </cu-dialog>
  </div>
</template>



<style lang="less" scoped>
.idCard-box {
  margin-left: 42px;
  margin-bottom: 12px;

  .idCard-input {
    width: 400px;
  }
}

.action-btn {
  margin-right: 10px;

  &:last-child {
    margin-right: 0px;
  }
}
</style>