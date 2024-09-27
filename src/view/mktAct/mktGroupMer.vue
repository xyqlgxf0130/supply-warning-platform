<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { groupMers, merTypes } from "@/api/cfg";
import { refdata } from "@/hooks/refdata";
import {
  mktGroupMer,
  addGroupMer,
  editGroupMer,
  delGroupMer,
} from "@/api/mktAct/mktAct"; //接口
import { MktGroupMerFace } from "@/interface/mktAct";
import { message, Modal } from "@/utils/ui";
import { getMktActInfo } from "@/api/mktAct/mktAct"; //接口
import { MktActInfoFace } from "@/interface/mktAct";
import jsonTool from "@/utils/jsonTool";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "活动",
    propName: "actId",
    propCode: "actName",
    width: "300px",
  },
  {
    label: "商户",
    propName: "merNo",
    propCode: "merName",
    width: "300px",
  },
  {
    label: "商户类型",
    propName: "merType",
    options: merTypes,
    width: "200px",
  },
  {
    label: "商户地址",
    propName: "merAddr",
    width: "400px",
  },
  {
    label: "状态",
    propName: "status",
    options: groupMers,
    width: "200px",
  },
  {
    label: "更新人",
    propName: "updName",
  },
  {
    label: "更新时间",
    propName: "updTime",
    width: "180px",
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
    label: "商户编号",
    propName: "merNo",
    placeholder: "请填写商户编号",
  },
  {
    inputProps: {},
    label: "商户名称",
    propName: "merName",
    placeholder: "请填写商户名称",
  },
  {
    selectProps: {},
    label: "商户类型",
    propName: "merType",
    options: merTypes,
    placeholder: "请选择商户类型",
  },
  // {
  //   selectProps: {},
  //   label: "状态",
  //   propName: "status",
  //   options: groupMers,
  //   placeholder: "请选择状态",
  // },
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
    label: "商户编号",
    propName: "merNo",
    placeholder: "请输入商户编号",
    rules: [
      {
        required: true,
        message: "请输入商户编号",
      },
    ],
  },
  {
    label: "商户名称",
    propName: "merName",
    placeholder: "请输入商户名称",
    rules: [
      {
        required: true,
        message: "请输入商户名称",
      },
    ],
  },
  {
    selectProps: {},
    label: "商户类型",
    propName: "merType",
    options: merTypes,
    placeholder: "请选择商户类型",
    rules: [
      {
        required: true,
        message: "请选择商户类型",
      },
    ],
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    options: groupMers,
    placeholder: "请选择状态",
    rules: [
      {
        required: true,
        message: "请选择状态",
      },
    ],
  },
  {
    label: "商户地址",
    propName: "merAddr",
    placeholder: "请输入商户地址",
    rules: [
      {
        required: true,
        message: "请输入商户地址",
      },
    ],
  },
]);

const tableData = ref([] as MktGroupMerFace[]);
let search = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);
const form = refdata.formOper();
const fieldDataItems = jsonTool.arrayToJson(fieldData.value, "propName");
const searchDataItems = jsonTool.arrayToJson(searchFiled.value, "propName");

/**
 * 表格数据 start
 */
async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await mktGroupMer<MktGroupMerFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: MktGroupMerFace) {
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
function onFormListChange(queryParams: MktGroupMerFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    addGroupMer(params).then((res) => {
      message.success("新增成功");
      dlgVisible.value = false;
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editGroupMer(params.id, params).then((res) => {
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
function edit(row: MktGroupMerFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "actId") {
      item.disabled = true;
    }
  });
  let { id, actId, merType, merNo, merName, merAddr, status } = row;
  form.value.operType = false;
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        id,
        actId,
        merType,
        merNo,
        merName,
        merAddr,
        status,
      });
    }
  });
}

// 删除操作
function del(row: MktGroupMerFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delGroupMer(row.id).then(() => {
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
  fieldDataItems.actId.options = searchDataItems.actId.options =
    actList.rows.map((item) => {
      return {
        label: item.actName,
        value: item.actId,
      };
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
      <cu-button name="mktGroupMer:add" type="primary" @click="add">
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
            name="mktGroupMer:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="mktGroupMer:del"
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