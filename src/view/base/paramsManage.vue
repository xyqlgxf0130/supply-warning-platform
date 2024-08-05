<script lang="ts" setup>
import { onMounted, ref, nextTick, createVNode } from "vue";
import {
  sysArgList,
  addSysArg,
  editSysArg,
  delSysArg,
  uploadImage,
} from "@/api/base/menu";
import { ArgFace } from "@/interface/baseuserFace";
import { message, Modal } from "@/utils/ui";
import { refdata } from "@/hooks/refdata";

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
    label: "参数名称",
    propName: "name",
    width: "200px",
  },
  {
    label: "参数值",
    propName: "value",
  },
  {
    label: "参数描述",
    propName: "description",
  },
]);
const fieldData = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构",
    rules: [
      {
        required: true,
        message: "请选择机构",
      },
    ],
    span: 12,
  },
  {
    label: "参数名称", // 控件显示的文本
    propName: "name",
    placeholder: "请输入参数名称", // 默认控件的空值文本
    rules: [
      {
        required: true,
        message: "请输入参数名称",
      },
    ],
    span: 12,
  },
  {
    label: "参数值", // 控件显示的文本
    propName: "value",
    slot: "urlValue",
  },
  {
    label: "备注", // 控件显示的文本
    propName: "description",
    placeholder: "请输入备注", // 默认控件的空值文本
    span: 12,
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
    label: "参数名称",
    propName: "name",
    placeholder: "请输入参数名称",
  },
]);

const tableData = ref([] as ArgFace[]);
const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);
const val = ref("");

/**
 * 获取数据相关
 * start
 */

let search = {};
async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await sysArgList<ArgFace>(search, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: object) {
  if (searchParams) {
    // 执行查询
    search = searchParams;
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    search = {};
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

function editFormChange(queryParams: ArgFace) {
  if (!queryParams) {
    return;
  }
  if (val.value == "") {
    message.error("请输入参数值");
    return;
  }
  let params = Object.assign(queryParams, form.value);
  params.value = val.value;
  if (form.value.operType) {
    addSysArg(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editSysArg(params).then((res) => {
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
  val.value = "";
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
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode" || item.propName == "name") {
      item.disabled = false;
    }
  });
  form.value.operType = true;
  dlgVisible.value = true;
}

function edit(row: ArgFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode" || item.propName == "name") {
      item.disabled = true;
    }
  });
  let { name, orgCode, value, description } = row;
  form.value.operType = false;
  dlgVisible.value = true;
  val.value = value;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({ name, orgCode, value, description });
    }
  });
}
function del(row: ArgFace) {
  Modal.confirm({
    title: "确定删除【" + row.name + "】？",
    onOk() {
      delSysArg(row.name).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

function argPic(uploadInfo: any) {
  const file = uploadInfo.file;
  const formData = new FormData();
  formData.append("file", file); // uploadFileNames
  let params = {};
  uploadImage(formData, params).then((res: any) => {
    val.value = res[0].detail;
    message.success("上传成功");
  });
}
</script>


<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange">
      <cu-button name="sysArg:add" type="primary" @click="add">
        新增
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
            name="sysArg:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="sysArg:del"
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
      labelWidth="120px"
    >
      <cu-form :form-items="fieldData" ref="editForm">
        <template #urlValue>
          <div style="display: flex; margin-left: -64px">
            <span style="width: 70px"
              ><i style="color: red; margin-right: 4px">*</i>参数值</span
            >
            <div>
              <el-input
                v-model="val"
                placeholder="请输入参数值"
                clearable
                style="width: 252px; height: 33px; margin-left: 9px"
              />
              <el-upload
                class="upload-demo"
                action=""
                :http-request="argPic"
                :show-file-list="false"
                style="margin-right: 10px; float: left"
              >
                <cu-button
                  style="margin-left: 9px"
                  type="primary"
                  name="file:uploadImage"
                  >上传图片</cu-button
                >
              </el-upload>
            </div>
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