<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import {
  mktWhiteList,
  addWhiteList,
  editWhiteList,
  delWhiteList,
  uploadWhite,
  whiteListActPay,
} from "@/api/mktAct/mktAct"; //接口
import { downloadTemp } from "@/api/export/xls";
import { MktWhiteListFace } from "@/interface/mktAct";
import { message, Modal } from "@/utils/ui";
import { getMktActInfo } from "@/api/mktAct/mktAct"; //接口
import { MktActInfoFace } from "@/interface/mktAct";
import jsonTool from "@/utils/jsonTool";

const loading = ref(false);
const dlgVisible = ref(false);
const isShow = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "活动",
    propName: "actId",
    propCode: "actName",
    width: "300px",
  },
  {
    label: "姓名",
    propName: "userName",
    width: "300px",
  },
  {
    label: "手机号",
    propName: "mobilePhone",
    width: "300px",
  },
  // {
  //   label: "有效起始时间",
  //   propName: "startTime",
  // },
  // {
  //   label: "有效结束时间",
  //   propName: "expTime",
  // },
  {
    label: "更新人",
    propName: "updName",
  },
  {
    label: "更新时间",
    propName: "updTime",
  },
]);
const searchFiled = refdata.itemsRef([
  {
    selectProps: {},
    label: "活动",
    propName: "actId",
    placeholder: "请选择活动",
  },
  {
    inputProps: {},
    label: "姓名",
    propName: "userName",
    placeholder: "请填写姓名",
  },
  {
    inputProps: {},
    label: "手机号",
    propName: "mobilePhone",
    placeholder: "请填写手机号",
  },
]);

const fieldData = refdata.itemsRef([
  {
    selectProps: {},
    label: "活动",
    propName: "actId",
    placeholder: "请选择活动",
    rules: [
      {
        required: true,
        message: "请选择活动",
      },
    ],
  },
  {
    label: "姓名",
    propName: "userName",
    placeholder: "请输入姓名",
    rules: [
      {
        required: true,
        message: "请输入姓名",
      },
    ],
  },
  {
    label: "手机号",
    propName: "mobilePhone",
    placeholder: "请输入手机号",
    rules: [
      {
        required: true,
        message: "请输入手机号",
      },
    ],
  },
  {
    datePicker: {
      isRange: true,
      showTime: false,
    },
    label: "有效时间",
    propName: "timeRange",
    propNames: {
      start: "startTime",
      end: "expTime",
    },
    placeholder: "有效时间",
  },
]);
const payData = refdata.itemsRef([
  {
    selectProps: {},
    label: "白名单活动",
    propName: "whiteActId",
    placeholder: "请选择白名单活动",
    rules: [
      {
        required: true,
        message: "请选择白名单活动",
      },
    ],
  },
  {
    selectProps: {},
    label: "发放活动",
    propName: "actId",
    placeholder: "请选择发放活动",
    rules: [
      {
        required: true,
        message: "请选择发放活动",
      },
    ],
  },
  {
    label: "会员手机号",
    propName: "mobilePhone",
    placeholder: "请输入会员手机号",
  },
]);

const tableData = ref([] as MktWhiteListFace[]);
let search = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);
const payForm = ref<null | HTMLFormElement>(null);
const form = refdata.formOper();
const fieldDataItems = jsonTool.arrayToJson(fieldData.value, "propName");
const payDataItems = jsonTool.arrayToJson(payData.value, "propName");
const searchDataItems = jsonTool.arrayToJson(searchFiled.value, "propName");

/**
 * 表格数据 start
 */
async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await mktWhiteList<MktWhiteListFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: MktWhiteListFace) {
  if (searchParams) {
    // 执行查询
    search.value = searchParams;
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    search.value = {};
  }
  pageOptions.current = 1;
  getTableData();
}
/**
 * 表格数据 end
 */

/**
 * 浮窗提交和取消操作
 * start
 */
function onFormListChange(queryParams: MktWhiteListFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    addWhiteList(params).then((res) => {
      message.success("新增成功");
      dlgVisible.value = false;
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editWhiteList(params.id, params).then((res) => {
      message.success("修改成功");
      dlgVisible.value = false;
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

function handleOk(e: HTMLElement) {
  //启动from表单里的提交editFormChange回调处理方法
  if (editForm.value) {
    editForm.value.submitForm(onFormListChange);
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
 */

// 新增
function add() {
  fieldData.value.forEach((item) => {
    if (item.propName == "actId") {
      item.disabled = false;
    }
  });
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  dlgVisible.value = true;
}

//修改
function edit(row: MktWhiteListFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "actId") {
      item.disabled = true;
    }
  });
  let { id, actId, mobilePhone, userName, startTime, expTime } = row;
  let timeRange = [startTime, expTime];
  form.value.operType = false;
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        id,
        actId,
        mobilePhone,
        userName,
        timeRange,
      });
    }
  });
}

// 删除操作
function del(row: MktWhiteListFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delWhiteList(row.id).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

async function getActInfo() {
  const actList = await getMktActInfo<MktActInfoFace>(
    {},
    {
      page: 1,
      pageSize: 99,
    }
  );
  fieldDataItems.actId.options =
    searchDataItems.actId.options =
    payDataItems.whiteActId.options =
    payDataItems.actId.options =
      actList.rows.map((item) => {
        return {
          label: item.actName,
          value: item.actId,
        };
      });
}

function downTmpXls() {
  downloadTemp("whiteListTemplate", "营销白名单导入模版");
}

function mktWhiteListUp(uploadInfo: any) {
  const file = uploadInfo.file;
  const formData = new FormData();
  formData.append("file", file); // uploadFileNames
  let params = {};
  uploadWhite(formData, params).then((res) => {
    message.success("上传成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

function actPay() {
  if (payForm.value) {
    payForm.value.resetForm();
  }
  isShow.value = true;
}

function handlePayOk(e: HTMLElement) {
  if (payForm.value) {
    payForm.value.submitForm(onFormPayChange);
  }
}

function handlePayCancel() {
  if (payForm.value) {
    payForm.value.resetForm();
  }
  isShow.value = false;
}

function onFormPayChange(queryParams: MktWhiteListFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams);
  whiteListActPay(params).then((res) => {
    message.success("发放成功");
    isShow.value = false;
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

onMounted(() => {
  getActInfo();
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
    >
      <cu-button name="mktWhiteList:add" type="primary" @click="add">
        新 增
      </cu-button>
      <cu-button name="mktWhiteList:download" @click="downTmpXls">
        下载模板
      </cu-button>
      <el-upload
        class="upload-demo"
        action=""
        :http-request="mktWhiteListUp"
        :show-file-list="false"
        style="float: left"
      >
        <cu-button size="small" type="primary" name="mktWhiteList:batch"
          >批量新增</cu-button
        >
      </el-upload>
      <cu-button name="mktWhiteList:actPay" @click="actPay">
        批量发放
      </cu-button>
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
            @click="edit(scope)"
            size="small"
            shape="round"
            name="mktWhiteList:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="mktWhiteList:del"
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
      width="600px"
    >
      <cu-form
        :form-items="fieldData"
        ref="editForm"
        :span="24"
        labelWidth="150px"
        btnHidden
      >
      </cu-form>
    </cu-dialog>
    <cu-dialog
      title="批量发放"
      :visible="isShow"
      @ok="handlePayOk"
      @cancel="handlePayCancel"
      width="600px"
    >
      <cu-form
        :form-items="payData"
        ref="payForm"
        :span="24"
        labelWidth="150px"
        btnHidden
      >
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