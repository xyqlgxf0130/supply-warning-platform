<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { openType } from "@/api/cfg";
import {
  sysNoticeList,
  addNotice,
  editNotice,
  delNotice,
} from "@/api/basicInformation/notice";
import { noticeDataFace } from "@/interface/basicInformation";
import richEditor from "@/components/editorTiny.vue";
import { message, Modal } from "@/utils/ui";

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
    label: "公告标题",
    propName: "noticeTitle",
    width: "300px",
  },
  {
    label: "公告内容",
    propName: "noticeContent",
    overflow: true,
  },
  {
    label: "状态",
    propName: "status",
    options: openType,
    switchProps: {
      name: "notice:switch",
      onChange: statusChg,
      title: (scope: any) => (scope.status == "1" ? "停用" : "启用"),
    },
    width: "100px",
  },
  {
    label: "更新人",
    propName: "updName",
    width: "100px",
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
    propName: "orgCode",
    placeholder: "请选择机构",
  },
  {
    inputProps: {},
    label: "公告标题",
    propName: "noticeTitle",
    placeholder: "请填写公告标题",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    options: openType,
    placeholder: "请选择状态",
  },
]);
const fieldData = refdata.itemsRef([
  {
    label: "机构名称",
    propName: "orgCode",
    placeholder: "请选择机构名称",
    orgSelect: {},
    rules: [
      {
        required: true,
        message: "请选择机构名称",
      },
    ],
  },
  {
    label: "公告标题",
    propName: "noticeTitle",
    placeholder: "请输入公告标题",
    rules: [
      {
        required: true,
        message: "请输入公告标题",
      },
    ],
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    placeholder: "请选择状态",
    options: openType,
    rules: [
      {
        required: true,
        message: "请选择状态",
      },
    ],
    defaultValue: "1",
    span: 12,
  },
  {
    label: "公告内容",
    propName: "noticeContent",
    slot: "noticeMemo",
    placeholder: "请输入公告内容",
    rules: [
      {
        required: true,
        message: "请输入公告内容",
      },
    ],
  },
]);

const tableData = ref([] as noticeDataFace[]);
const form = refdata.formOper();
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);
const rtext = ref("");

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await sysNoticeList<noticeDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: noticeDataFace) {
  if (searchParams) {
    // 执行查询
    seach.value = searchParams;
    if (!seach.value.orgCode) {
      delete seach.value.orgCode;
    }
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    seach.value = {};
  }
  pageOptions.current = 1;
  getTableData();
}

function add() {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = false;
    }
  });
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  dlgVisible.value = true;
}

function edit(row: noticeDataFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = true;
    }
  });
  let { id, orgCode, noticeTitle, status } = row;
  form.value = {
    operType: false,
    id,
  };
  rtext.value = row.noticeContent;
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({ orgCode, noticeTitle, status });
    }
  });
}
const preVisible = ref(false);
function preview(row: noticeDataFace) {
  // fieldData.value.forEach(item => {
  //       if (item.propName == "orgCode") {
  //           item.disabled = true
  //       }
  //   })
  let { id, orgCode, noticeTitle, status } = row;
  form.value.operType = false;
  rtext.value = row.noticeContent;
  preVisible.value = true;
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
  rtext.value = "";
  dlgVisible.value = false;
  preVisible.value = false;
}

function editFormChange(queryParams: noticeDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  params.noticeContent = rtext.value;
  if (form.value.operType) {
    delete params.id;
    addNotice(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editNotice(params.id, params).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

//删除操作
function del(row: noticeDataFace) {
  console.log("row", row);
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delNotice(row.id).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

function statusChg(checked: Boolean, row: any) {
  console.log("checked", checked);
  row.status = checked ? "1" : "2";
  editNotice(row.id, row).then(() => {
    getTableData();
    message.success("状态切换成功");
  });
}
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      name="sysNotice:query"
    >
      <cu-button name="notice:add" type="primary" @click="add">
        新 增
      </cu-button>
    </cu-action>
    <cu-table
      :columns="tableCols"
      actionWidth="150px"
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
            name="notice:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="preview(scope)"
            size="small"
            shape="round"
            iconName="eye"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="notice:del"
            iconName="del"
            color="red"
          >
          </cu-button>
        </button-grp>
      </template>
    </cu-table>
    <cu-dialog
      width="960px"
      :title="form.operType ? '新增' : '修改'"
      :visible="dlgVisible"
      @ok="handleOk"
      @cancel="handleCancel"
    >
      <cu-form :form-items="fieldData" ref="editForm" :span="24">
        <template #noticeMemo>
          <rich-Editor
            v-model="rtext"
            v-if="dlgVisible"
            :height="800"
          ></rich-Editor>
        </template>
      </cu-form>
    </cu-dialog>
    <cu-dialog
      width="375px"
      title="预览"
      :visible="preVisible"
      @cancel="handleCancel"
      okText=""
    >
      <p v-html="rtext"></p>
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
