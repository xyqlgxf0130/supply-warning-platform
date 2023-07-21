<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import {
  stationHexList,
  addStationHex,
  editStationHex,
  delStationHex,
} from "@/api/merchant/entryManage"; //接口
import { EntryDataFace } from "@/interface/merchant";
import { PaginationFace, FormItemFace } from "@/components/types/uiFace";
import { message, Modal } from "@/utils/ui";
import { refdata } from "@/hooks/refdata";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "车站hex编码",
    propName: "stationHex",
    width: "200px",
  },
  {
    label: "收费站",
    propName: "stationName",
    propCode: "stationNo",
  },
  {
    label: "更新时间",
    propName: "updTime",
  },
  {
    label: "更新人",
    width: "100px",
  },
]);
const searchFiled = refdata.itemsRef([
  {
    inputProps: {},
    label: "车站hex编码",
    propName: "stationHex",
    placeholder: "请填写车站hex编码",
  },
  {
    inputProps: {},
    label: "收费站名称",
    propName: "stationName",
    placeholder: "请填写收费站名称",
  },
  {
    inputProps: {},
    label: "收费站站号",
    propName: "stationNo",
    placeholder: "请填写收费站站号",
  },
]);
const fieldData = refdata.itemsRef([
  {
    inputProps: {},
    label: "车站hex编码",
    propName: "stationHex",
    placeholder: "请输入车站hex编码",
    rules: [
      {
        required: true,
        message: "请填写车站hex编码",
      },
    ],
    span: 12,
  },
  {
    inputProps: {},
    label: "收费站名称",
    propName: "stationName",
    placeholder: "请输入收费站名称",
    rules: [
      {
        required: true,
        message: "请填写收费站名称",
      },
    ],
    span: 12,
  },
  {
    inputProps: {},
    label: "收费站站号",
    propName: "stationNo",
    placeholder: "请输入收费站站号",
    rules: [
      {
        required: true,
        message: "请填写收费站站号",
      },
    ],
    span: 12,
  },
]);

const tableData = ref([] as EntryDataFace[]);
const form = refdata.formOper();
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);
const qrVisible = ref(false);
const qrUrl = ref("");

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await stationHexList<EntryDataFace>(seach.value, params);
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

function editFormChange(queryParams: EntryDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.addType) {
    delete params.id;
    addStationHex(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editStationHex(params, params.id).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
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

/**
 * 浮窗提交和取消操作
 * end
 * 浮窗相关操作
 * start
 */
function add() {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.addType = true;
  dlgVisible.value = true;
}
//修改
async function edit(row: EntryDataFace) {
  let { id, stationHex, stationName, stationNo } = row;
  form.value.addType = false;
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        id,
        stationHex,
        stationName,
        stationNo,
      });
    }
  });
}

//删除操作
function del(row: EntryDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delStationHex(row.id).then(() => {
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
    >
      <cu-button name="entryManage:add" type="primary" @click="add">
        新 增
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
      <template #action="{ scope }">
        <button-grp>
          <cu-button
            @click="edit(scope)"
            size="small"
            shape="round"
            name="entryManage:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="entryManage:del"
            iconName="del"
            color="red"
          >
          </cu-button>
        </button-grp>
      </template>
    </cu-table>
    <cu-dialog
      width="700px"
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