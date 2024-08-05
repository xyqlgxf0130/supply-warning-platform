<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { openType, upimgType } from "@/api/cfg";
import {
  sysImgList,
  addImg,
  editImg,
  delImg,
  uploadImage,
} from "@/api/basicInformation/img";
import { imgDataFace } from "@/interface/basicInformation";
import { message, Modal } from "@/utils/ui";
import jsonTool from "@/utils/jsonTool";
import richEditor from "@/components/editorTiny.vue";
import { UploadProps } from "element-plus";
import { resolve } from "path";
import { reject } from "lodash";
import { getMktActInfo } from "@/api/mktAct/mktAct"; //接口
import { MktActInfoFace } from "@/interface/mktAct";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgCode",
    propCode: "orgName",
    width: "220px",
  },
  {
    label: "标题",
    propName: "titleName",
    width: "200px",
  },
  {
    label: "轮播抬头",
    propName: "imageTitle",
    width: "160px",
  },
  {
    label: "轮播图地址",
    propName: "imagePath",
    width: "400x",
  },
  {
    label: "轮播内容",
    propName: "imageContent",
    overflow: true,
  },
  {
    label: "状态",
    propName: "status",
    options: openType,
    switchProps: {
      name: "img:switch",
      onChange: statusChg,
      title: (scope: any) => (scope.status == "1" ? "停用" : "启用"),
    },
    width: "100px",
  },
  {
    label: "图片类型",
    propName: "type",
    options: upimgType,
    width: "120px",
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
    label: "轮播抬头",
    propName: "imageTitle",
    placeholder: "请填写轮播抬头",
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
    options: upimgType,
    placeholder: "请选择类型",
  },
]);
const disWidth = ref("710px");
const disHeight = ref("120px");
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
    span: 12,
  },
  {
    label: "轮播抬头",
    propName: "imageTitle",
    placeholder: "请输入轮播抬头",
    rules: [
      {
        required: true,
        message: "请输入轮播抬头",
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
    span: 12,
  },
  {
    selectProps: {},
    label: "图片类型",
    propName: "type",
    placeholder: "请选择图片类型",
    options: upimgType,
    rules: [
      {
        required: true,
        message: "请选择图片类型",
      },
    ],
    span: 12,
  },
  {
    label: "跳转地址",
    propName: "titlePath",
    placeholder: "请输入跳转地址",
    span: 12,
  },
  {
    selectProps: {},
    label: "活动名称",
    propName: "actId",
    placeholder: "请选择活动",
    remoteMethod: searchAct,
    // onChange: getActInfo,
    span: 12,
  },
  {
    label: "标题",
    propName: "titleName",
    placeholder: "请输入标题",
    span: 24,
  },
  {
    uploadProps: {
      uploadMethod: uploadImage,
      params: { index: "1" },
    },
    label: "图片",
    propName: "imagePath",
    placeholder: "请选择图片",
    rules: [
      {
        required: true,
        message: "请上传图片",
      },
    ],
    span: 12,
    // visible: false,
  },
  {
    label: "轮播内容",
    propName: "imageContent",
    slot: "noticeMemo",
    placeholder: "请输入轮播内容",
    rules: [
      {
        required: true,
        message: "请输入轮播内容",
      },
    ],
  },
]);
const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);
const tableData = ref([] as imgDataFace[]);
let seach = ref({} as { [key: string]: any });
const rtext = ref("");
const formFieds = jsonTool.arrayToJson(fieldData.value, "propName");

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await sysImgList<imgDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: imgDataFace) {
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

function editFormChange(queryParams: imgDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  params.imageContent = rtext.value;
  if (form.value.operType) {
    delete params.id;
    addImg(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editImg(params.id, params).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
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

function edit(row: imgDataFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = true;
    }
  });
  let {
    id,
    orgCode,
    imageTitle,
    status,
    imagePath,
    type,
    imageContent,
    titlePath,
    actId,
    titleName,
  } = row;
  form.value = {
    operType: false,
    id,
  };
  rtext.value = row.imageContent;
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        orgCode,
        imageTitle,
        status,
        imagePath,
        type,
        imageContent,
        titlePath,
        actId,
        titleName,
      });
    }
  });
}

//删除操作
function del(row: imgDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delImg(row.id).then(() => {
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
  editImg(row.id, row).then(() => {
    getTableData();
    message.success("状态切换成功");
  });
}

async function searchAct(query: any) {
  if (!query) {
    return;
  }
  const mchPayOptions = await getMktActInfo<MktActInfoFace>(
    { actName: query, status: "S", timeStatus: "S" },
    { page: 1, pageSize: 20 }
  );
  formFieds.actId.options = mchPayOptions.rows.map((item) => {
    return {
      label: item.actName,
      value: item.actId,
    };
  });
}

function getActInfo(e: any) {
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        actId: e,
      });
    }
  });
}
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      name="sysImg:query"
    >
      <cu-button name="img:add" type="primary" @click="add"> 新 增 </cu-button>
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
            name="img:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="img:del"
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
      <cu-form :form-items="fieldData" ref="editForm" :span="24">
        <template #noticeMemo>
          <rich-Editor
            v-model="rtext"
            v-if="dlgVisible"
            :height="800"
          ></rich-Editor> </template
      ></cu-form>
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
