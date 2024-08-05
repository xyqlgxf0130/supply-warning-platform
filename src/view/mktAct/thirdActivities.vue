<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import {
  getOtherInfo,
  addOther,
  editOther,
  delOther,
  otherActNum,
} from "@/api/mktAct/mktAct";
import { ThirdInfoFace } from "@/interface/mktAct";
import { message, Modal } from "@/utils/ui";
import jsonTool from "@/utils/jsonTool";
import { refdata } from "@/hooks/refdata";
import { otherActTypes, otherStatus } from "@/api/cfg";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "活动名称",
    propName: "actName",
    propCode: "actId",
    width: "300px",
  },
  {
    label: "活动类型",
    propName: "actType",
    options: otherActTypes,
  },
  {
    label: "开始时间",
    propName: "startTime",
    width: "200px",
  },
  {
    label: "结束时间",
    propName: "endTime",
    width: "200px",
  },
  {
    label: "周期状态",
    propName: "status",
    options: otherStatus,
  },
  {
    label: "活动总次数",
    propName: "actCnt",
  },
  {
    label: "已使用次数",
    propName: "useCnt",
  },
  {
    label: "剩余次数",
    propName: "remainCnt",
  },
  {
    label: "银联渠道号",
    propName: "chnlId",
  },
  {
    label: "更新人",
    propName: "updName",
  },
  {
    label: "更新时间",
    propName: "updTime",
    width: "200px",
  },
]);
const fieldData = refdata.itemsRef([
  {
    label: "活动编号",
    propName: "actId",
    placeholder: "请输入活动编号",
    rules: [
      {
        required: true,
        message: "请输入活动编号",
      },
    ],
    span: 12,
  },
  {
    label: "活动名称",
    propName: "actName",
    placeholder: "请输入活动名称",
    span: 12,
  },
  {
    selectProps: {},
    label: "活动类型",
    propName: "actType",
    placeholder: "请选择活动类型",
    options: otherActTypes,
    rules: [
      {
        required: true,
        message: "请选择活动类型",
      },
    ],
    span: 12,
  },
  {
    selectProps: {},
    label: "周期状态",
    propName: "status",
    placeholder: "请选择周期状态",
    options: otherStatus,
    rules: [
      {
        required: true,
        message: "请选择周期状态",
      },
    ],
    span: 12,
  },
  {
    label: "活动总次数",
    propName: "actCnt",
    placeholder: "请输入活动总次数",
    rules: [
      {
        required: true,
        message: "请输入活动总次数",
      },
    ],
    span: 12,
  },
  {
    label: "已使用次数",
    propName: "useCnt",
    placeholder: "请输入已使用次数",
    rules: [
      {
        required: true,
        message: "请输入已使用次数",
      },
    ],
    span: 12,
    disabled: true,
    defaultValue: 0,
  },
  {
    label: "银联渠道号",
    propName: "chnlId",
    placeholder: "请输入银联渠道号",
    rules: [
      {
        required: true,
        message: "请输入银联渠道号",
      },
    ],
    span: 12,
  },
]);
const searchFiled = refdata.itemsRef([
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
    selectProps: {},
    label: "周期状态",
    propName: "status",
    options: otherStatus,
    placeholder: "请选择周期状态",
  },
  {
    selectProps: {},
    label: "活动类型",
    propName: "actType",
    options: otherActTypes,
    placeholder: "请选择活动类型",
  },
]);

const tableData = ref([] as ThirdInfoFace[]);
const form = refdata.formOper();
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await getOtherInfo<ThirdInfoFace>(seach.value, params);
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

/**
 * 获取数据相关
 * end
 * 浮窗提交和取消操作
 * start
 */

function editFormChange(queryParams: ThirdInfoFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    delete params.id;
    addOther(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editOther(params, params.id).then((res) => {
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
  fieldData.value.forEach((item) => {
    if (item.propName == "actCnt") {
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
async function edit(row: ThirdInfoFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "actCnt") {
      item.disabled = true;
    }
  });
  let { id, actId, actType, actName, status, actCnt, useCnt, chnlId } = row;
  form.value = {
    operType: false,
    id,
  };
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        actId,
        actType,
        actName,
        status,
        actCnt,
        useCnt,
        chnlId,
      });
    }
  });
}
//删除操作
function del(row: ThirdInfoFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delOther(row.id).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

function searchOther(row: ThirdInfoFace) {
  otherActNum({ actId: row.actId }).then(() => {
    message.success("查询成功");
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
      name="mktOtheractCycle:query"
    >
      <cu-button name="thirdOther:add" type="primary" icon="plus" @click="add"
        >新增</cu-button
      >
    </cu-action>

    <cu-table
      :columns="tableCols"
      :data-list="tableData"
      :pagination="pageOptions"
      :loading="loading"
      actionWidth="180px"
      @pagechange="getTableData"
      :scroll="{ x: 4000 }"
    >
      <template #action="{ scope }">
        <button-grp>
          <cu-button
            @click="searchOther(scope)"
            shape="round"
            size="small"
            label="查询"
            name="mktOtheractCycle:otherActNum"
          >
          </cu-button>
          <cu-button
            iconName="edit"
            @click="edit(scope)"
            shape="round"
            size="small"
            name="thirdOther:edit"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="thirdOther:del"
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
      width="800px"
    >
      <cu-form :form-items="fieldData" ref="editForm"> </cu-form>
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
