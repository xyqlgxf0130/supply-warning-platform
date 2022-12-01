<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { openType, imgType } from "@/api/cfg";
import { sysCompanyImgList, addCompanyImg, editCompanyImg, delCompanyImg,uploadImage } from "@/api/basicInformation/companyimg";
import { companyimgDataFace } from "@/interface/basicInformation";
import { message, Modal } from "@/utils/ui";
import richEditor from "@/components/editorTiny.vue";


const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgCode",
    propCode: "orgName",
  },
  {
    label: "名称",
    propName: "sysName",
  },
  {
    label: "详细内容",
    propName: "sysContant",
    overflow: true
  },
  {
    label: "状态",
    propName: "status",
    options: openType,
    switchProps: {
      name: "companyImg:switch",
      onChange: statusChg,
      title: (scope: any) => (scope.status == "1" ? "停用" : "启用"),
    },
  },
  {
    label: "图片类型",
    propName: "type",
    options: imgType,
    width: "100px",
  },
  {
    label: "创建人",
    propName: "crtName",
    width: "100px",
  },
  {
    label: "创建时间",
    propName: "crtTime",
    width: "180px",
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
    inputProps: {},
    label: "名称",
    propName: "sysName",
    placeholder: "请填写名称",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    options: openType,
    placeholder: "请选择状态",
  },
  {
    selectProps: {},
    label: "类型",
    propName: "type",
    options: imgType,
    placeholder: "请选择类型",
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
    label: "名称",
    propName: "sysName",
    placeholder: "请输入名称",
    rules: [
      {
        required: true,
        message: "请输入名称",
      },
    ],
    span: 12,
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
  },
  {
    selectProps: {},
    label: "图片类型",
    propName: "type",
    placeholder: "请选择图片类型",
    options: imgType,
    rules: [
      {
        required: true,
        message: "请选择图片类型",
      },
    ],
  },
  {
    label: "详细内容",
    propName: "sysContant",
    slot: "noticeMemo",
    placeholder: "请输入详细内容",
    rules: [
      {
        required: true,
        message: "请输入详细内容",
      },
    ],
  },
]);

const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);
const tableData = ref([] as companyimgDataFace[]);
let seach = ref({} as { [key: string]: any });
const rtext = ref("");

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await sysCompanyImgList<companyimgDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: companyimgDataFace) {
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
  rtext.value = "";
}

function editFormChange(queryParams: companyimgDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  params.sysContant = rtext.value;
    if (form.value.operType) {
      // delete params.id;
      addCompanyImg(params).then((res) => {
        dlgVisible.value = false;
        message.success("新增成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    } else {
      editCompanyImg(params.id, params).then((res) => {
        dlgVisible.value = false;
        message.success("修改成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    }
}

function add() {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  dlgVisible.value = true;
}

function edit(row: companyimgDataFace) {
  let { id, orgCode, sysName, status,sysContant,type } = row;
  form.value.operType = false;
  rtext.value = row.sysContant;
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({ id, orgCode, sysName, status,sysContant,type });
    }
  });
}

//删除操作
function del(row: companyimgDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delCompanyImg(row.id).then(() => {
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
  row.status = checked ? "1" : "2";
  editCompanyImg(row.id, row).then(() => {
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
    >
      <cu-button name="companyImg:add" type="primary" @click="add">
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
            name="companyImg:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="companyImg:del"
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
      <cu-form :form-items="fieldData" ref="editForm" :span="24">
        <template #noticeMemo>
          <rich-Editor
            v-model="rtext"
            v-if="dlgVisible"
            :height="800"
          ></rich-Editor>
        </template></cu-form>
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