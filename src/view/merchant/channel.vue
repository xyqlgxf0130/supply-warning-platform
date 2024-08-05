<script lang="ts" setup>
import { onMounted, ref, nextTick, computed } from "vue";
import { refdata } from "@/hooks/refdata";
import {
  ChannelList,
  addChannel,
  editChannel,
  delChannel,
} from "@/api/merchant/channel";
import { ChannelDataFace } from "@/interface/merchant";
import { message, Modal } from "@/utils/ui";
import jsonTool from "@/utils/jsonTool";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "渠道",
    propName: "channelNo",
    propCode: "channelName",
    width: "300px",
  },
  {
    label: "渠道用户Id",
    propName: "userId",
  },
  {
    label: "渠道用户token",
    propName: "userToken",
  },
  {
    label: "备注",
    propName: "memo",
    width: "300px",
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
    inputProps: {},
    label: "渠道名称",
    propName: "channelName",
    placeholder: "请输入渠道名称",
    rules: [
      {
        required: true,
        message: "请输入渠道名称",
      },
    ],
    span: 12,
  },
  {
    inputProps: {},
    label: "渠道编号",
    propName: "channelNo",
    placeholder: "请输入渠道编号",
    rules: [
      {
        required: true,
        message: "请输入渠道编号",
      },
    ],
    span: 12,
  },
  {
    inputProps: {},
    label: "用户Id",
    propName: "userId",
    placeholder: "请输入用户Id",
    rules: [
      {
        required: true,
        message: "请输入用户Id",
      },
    ],
    span: 12,
  },
  {
    inputProps: {},
    label: "用户Token",
    propName: "userToken",
    placeholder: "请输入用户Token",
    rules: [
      {
        required: true,
        message: "请输入用户Token",
      },
    ],
    span: 12,
  },
  {
    inputProps: {},
    label: "备注",
    propName: "memo",
    placeholder: "请输入备注",
    span: 12,
  },
]);
const searchFiled = refdata.itemsRef([
  {
    inputProps: {},
    label: "渠道名称",
    propName: "channelName",
    placeholder: "请填写渠道名称",
  },
  {
    inputProps: {},
    label: "渠道编号",
    propName: "channelNo",
    placeholder: "请填写渠道编号",
  },
]);

const tableData = ref([] as ChannelDataFace[]);
let seach = ref({} as { [key: string]: any });
const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await ChannelList<ChannelDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: ChannelDataFace) {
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

function edit(row: ChannelDataFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "channelNo") {
      item.disabled = true;
    }
  });
  let { id, channelName, channelNo, userId, userToken, memo } = row;
  form.value = {
    operType: false,
    id,
  };
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        channelName,
        channelNo,
        userId,
        userToken,
        memo,
      });
    }
  });
}

function add() {
  fieldData.value.forEach((item) => {
    if (item.propName == "channelNo") {
      item.disabled = false;
    }
  });
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  dlgVisible.value = true;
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

function editFormChange(queryParams: ChannelDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    delete params.id;
    addChannel(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editChannel(params, params.id).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

//删除操作
function del(row: ChannelDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delChannel(row.id).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      name="deviceChannel:query"
    >
      <cu-button name="channel:add" type="primary" @click="add">
        新 增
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
            name="channel:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="channel:del"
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
    >
      <cu-form
        :form-items="fieldData"
        ref="editForm"
        :span="24"
        labelWidth="120px"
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
