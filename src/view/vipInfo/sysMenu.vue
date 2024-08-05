<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { openType, whetherTypes, menuTypes, displayList } from "@/api/cfg";
import {
  sysMenuList,
  addSysMenu,
  editSysMenu,
  delSysMenu,
} from "@/api/basicInformation/sysMenu";
import { sysMenuDataFace } from "@/interface/basicInformation";
import { uploadImage } from "@/api/basicInformation/img";
import jsonTool from "@/utils/jsonTool";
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
    label: "菜单名称",
    propName: "menuName",
  },
  {
    label: "菜单类型",
    propName: "menuType",
    options: menuTypes,
    width: "180px",
  },
  {
    label: "菜单路径",
    propName: "menuPath",
    width: "250px",
    overflow: true,
  },
  {
    label: "菜单图片",
    propName: "menuImg",
    imageProps: true, //是否是图片
    // preview: true, // 图片是否预览
    span: 2,
  },
  {
    label: "会员权限",
    propName: "isDisplay",
    options: displayList,
  },
  {
    label: "优先级",
    propName: "priority",
  },
  {
    label: "appId",
    propName: "appId",
    overflow: true,
  },
  {
    label: "会员权益类型",
    propName: "vipRightsType",
    options: whetherTypes,
  },
  {
    label: "状态",
    propName: "status",
    options: openType,
    switchProps: {
      name: "sysMenu:switch",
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
    placeholder: "机构",
  },
  {
    inputProps: {},
    label: "菜单名称",
    propName: "menuName",
    placeholder: "菜单名称",
  },
  {
    selectProps: {},
    label: "菜单类型",
    propName: "menuType",
    options: menuTypes,
    placeholder: "菜单类型",
  },
  {
    numberProps: {},
    label: "优先级",
    propName: "priority",
    placeholder: "菜单名称",
  },
  {
    inputProps: {},
    label: "appId",
    propName: "appId",
    placeholder: "appId",
  },
  {
    selectProps: {},
    label: "会员权益类型",
    propName: "vipRightsType",
    options: whetherTypes,
    placeholder: "会员权益类型",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    options: openType,
    placeholder: "请选择状态",
  },
  {
    datePicker: {
      showTime: true,
    },
    label: "更新时间",
    propName: "updTime",
    placeholder: "更新时间",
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
    span: 12,
  },
  {
    inputProps: {},
    label: "菜单名称",
    propName: "menuName",
    placeholder: "菜单名称",
    rules: [
      {
        required: true,
        message: "请填写菜单名称",
      },
    ],
    span: 12,
  },
  {
    selectProps: {},
    label: "菜单类型",
    propName: "menuType",
    options: menuTypes,
    placeholder: "菜单类型",
    rules: [
      {
        required: true,
        message: "请选择菜单类型",
      },
    ],
    span: 12,
  },
  {
    inputProps: {},
    label: "appId",
    propName: "appId",
    placeholder: "appId",
    span: 12,
  },
  {
    numberProps: {},
    label: "优先级",
    propName: "priority",
    placeholder: "优先级",
    rules: [
      {
        required: true,
        message: "请填写优先级",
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
    label: "会员权益类型",
    propName: "vipRightsType",
    options: whetherTypes,
    placeholder: "会员权益类型",
    span: 12,
    rules: [
      {
        required: true,
        message: "请选择会员权益类型",
      },
    ],
  },
  {
    selectProps: {},
    label: "展示类型",
    propName: "isDisplay",
    placeholder: "请选择展示类型",
    options: displayList,
    rules: [
      {
        required: true,
        message: "请选择展示类型",
      },
    ],
    defaultValue: "1",
    span: 12,
  },
  {
    inputProps: {},
    label: "菜单路径",
    propName: "menuPath",
    placeholder: "菜单路径",
    rules: [
      {
        required: true,
        message: "请填写菜单路径",
      },
    ],
    span: 12,
  },
  {
    uploadProps: {
      uploadMethod: uploadImageInfo,
    },
    label: "图片",
    propName: "menuImg",
    span: 24,
    // rules: [
    //   {
    //     required: true,
    //     message: '请上传图片',
    //   },
    // ],
  },
]);

const fieldFormItems = jsonTool.arrayToJson(fieldData.value, "propName");
const tableData = ref([] as sysMenuDataFace[]);
const form = refdata.formOper();
let search = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await sysMenuList<sysMenuDataFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: sysMenuDataFace) {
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

const imagePath = ref("");
async function uploadImageInfo(data: FormData, params: any) {
  let uploadItem = fieldFormItems.menuImg;
  params = uploadItem.uploadProps.query;
  const result: any = await uploadImage(data, params);
  imagePath.value = result[0].detail;
  console.log("result", imagePath.value);
  // let menuImg = imagePath.value;
  // nextTick(() => {
  //   if (editForm.value) {
  //     editForm.value.setFormVal({ menuImg });
  //   }
  // });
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

function edit(row: sysMenuDataFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = true;
    }
  });
  let {
    id,
    orgCode,
    appId,
    menuImg,
    menuName,
    menuPath,
    menuType,
    priority,
    status,
    vipRightsType,
    isDisplay,
  } = row;
  form.value = {
    operType: false,
    id,
  };
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        orgCode,
        appId,
        menuImg,
        menuName,
        menuPath,
        menuType,
        priority,
        status,
        vipRightsType,
        isDisplay,
      });
    }
  });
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

function editFormChange(queryParams: sysMenuDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  // console.log('params', params);
  // return false;
  if (form.value.operType) {
    if (!imagePath.value) {
      message.error("请上传图片");
      return false;
    }
    params.menuImg = imagePath.value;
    delete params.id;
    addSysMenu(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    if (!params.menuImg && !imagePath.value) {
      message.error("请上传图片");
      return false;
    } else if (!params.menuImg && imagePath.value) {
      params.menuImg = imagePath.value;
    }
    editSysMenu(params.id, params).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

//删除操作
function del(row: sysMenuDataFace) {
  // console.log('row', row);
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delSysMenu(row.id).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

// 状态切换
function statusChg(checked: Boolean, row: any) {
  // console.log('checked', checked);
  row.status = checked ? "1" : "2";
  editSysMenu(row.id, row).then(() => {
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
      name="sysMenu:query"
    >
      <cu-button name="sysMenu:add" type="primary" @click="add">
        新 增
      </cu-button>
    </cu-action>
    <cu-table
      :columns="tableCols"
      actionWidth="150px"
      :dataList="tableData"
      :defaultExpandAll="true"
      :pagination="pageOptions"
      :loading="loading"
      @pagechange="getTableData"
    >
      <template #action="{ scope }">
        <button-grp>
          <cu-button
            @click="edit(scope)"
            size="small"
            shape="round"
            name="sysMenu:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="sysMenu:del"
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
        labelWidth="130px"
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
