<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { actTypeStatus, martekTypes, turnFlags } from "@/api/cfg";
import { refdata } from "@/hooks/refdata";
import datetool from "@/utils/dateTool";
import {
  mktActType,
  addActType,
  editActType,
  delActType,
} from "@/api/mktAct/mktAct"; //接口
import { MktActTypeFace } from "@/interface/mktAct";
import { message, Modal } from "@/utils/ui";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "运营机构",
    propName: "orgCode",
    propCode: "orgName",
    width: "180px",
  },
  {
    label: "活动类型编码",
    propName: "actTypeCode",
    width: "200px",
  },
  {
    label: "活动类型名称",
    propName: "actTypeName",
    width: "200px",
  },
  {
    label: "类型状态",
    propName: "status",
    options: actTypeStatus,
    width: "150px",
  },
  {
    label: "营销模式",
    propName: "martekType",
    options: martekTypes,
    width: "150px",
  },
  {
    label: "跳转标识",
    propName: "turnFlag",
    options: turnFlags,
    width: "150px",
  },
  {
    label: "更新人",
    propName: "updName",
  },
  {
    label: "更新时间",
    propName: "updTime",
    // width: '180px',
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: "运营机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择运营机构",
    replaceFields: {
      children: "children",
      label: "orgName",
      key: "id",
      value: "orgCode",
    },
  },
  {
    inputProps: {},
    label: "活动类型编码",
    propName: "actTypeCode",
    placeholder: "请填写活动类型编码",
  },
  {
    inputProps: {},
    label: "活动类型名称",
    propName: "actTypeName",
    placeholder: "请填写活动类型名称",
  },
  {
    selectProps: {},
    label: "活动类型状态",
    propName: "status",
    options: actTypeStatus,
    placeholder: "请选择活动状态",
  },
  {
    selectProps: {},
    label: "营销模式",
    propName: "martekType",
    options: martekTypes,
    placeholder: "请选择营销模式",
  },
  // {
  //   selectProps: {},
  //   label: "跳转标识",
  //   propName: "turnFlag",
  //   options: turnFlags,
  //   placeholder: "请选择跳转标识",
  // },
]);

const fieldData = refdata.itemsRef([
  {
    label: "运营机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择发行机构",
    rules: [
      {
        required: true,
        message: "请选择机构名称",
      },
    ],
    replaceFields: {
      children: "children",
      label: "orgName",
      key: "id",
      value: "orgCode",
    },
  },
  {
    inputProps: {},
    label: "活动类型编码",
    propName: "actTypeCode",
    placeholder: "请填写活动类型编码",
    rules: [
      {
        required: true,
        message: "请填写活动类型编码",
      },
    ],
  },
  {
    inputProps: {},
    label: "活动类型名称",
    propName: "actTypeName",
    placeholder: "请填写活动类型名称",
    rules: [
      {
        required: true,
        message: "请填写活动类型名称",
      },
    ],
  },
  {
    selectProps: {},
    label: "营销模式",
    propName: "martekType",
    options: martekTypes,
    placeholder: "请选择营销模式",
    rules: [
      {
        required: true,
        message: "请选择营销模式",
      },
    ],
  },
  {
    selectProps: {},
    label: "跳转标识",
    propName: "turnFlag",
    options: turnFlags,
    placeholder: "请选择跳转标识",
    rules: (scope: any) => {
      if (scope.martekType == "other") {
        return [
          {
            required: true,
            message: "请选择跳转标识",
          },
        ];
      }
    },
  },
  // {
  //   selectProps: {},
  //   label: '活动类型状态',
  //   propName: 'status',
  //   options: actTypeStatus,
  //   placeholder: '请选择活动类型状态',
  //   defaultValue:'S',
  //   disabled: true,
  //   rules: [
  //     {
  //       required: true,
  //       message: '请选择活动类型状态',
  //     },
  //   ],
  // },
]);

const tableData = ref([] as MktActTypeFace[]);
let search = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);
const form = refdata.formOper();

/**
 * 表格数据 start
 */
async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await mktActType<MktActTypeFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: MktActTypeFace) {
  if (searchParams) {
    // 执行查询
    search.value = searchParams;
    if (!search.value.orgCode) {
      delete search.value.orgCode;
    }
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
function onFormListChange(queryParams: MktActTypeFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  // console.log('params', queryParams);
  // return false;
  if (form.value.operType) {
    params.status = "S";
    addActType(params).then((res) => {
      message.success("新增成功");
      dlgVisible.value = false;
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editActType(params.id, params).then((res) => {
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

//修改
function edit(row: MktActTypeFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = true;
    }
  });
  let { id, orgCode, actTypeCode, actTypeName, status, martekType, turnFlag } =
    row;
  form.value.operType = false;
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        id,
        orgCode,
        actTypeCode,
        actTypeName,
        status,
        martekType,
        turnFlag,
      });
    }
  });
}

// 删除操作
function del(row: MktActTypeFace) {
  console.log("row", row);
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delActType(row.id).then(() => {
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
      <cu-button name="mktActType:add" type="primary" @click="add">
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
            name="mktActType:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="mktActType:del"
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