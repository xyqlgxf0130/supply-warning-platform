<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { openType, gradeStatus, oilType, orgBuildType } from "@/api/cfg";
import {
  getServiceList,
  addServiceInfo,
  editServiceInfo,
  delServiceInfo,
} from "@/api/basicInformation/serviceInfo";
import { serviceDataFace } from "@/interface/basicInformation";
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
    label: "服务区",
    propName: "serviceNo",
    propCode: "serviceName",
    width: "220px",
  },
  {
    label: "电话号码",
    propName: "mobilePhone",
    width: "230px",
    copy: true,
  },
  {
    label: "服务区地址",
    propName: "orgAddr",
    width: "300px",
    copy: true,
  },
  {
    label: "油品类型",
    propName: "oilType",
    options: oilType,
    width: "180px",
  },
  {
    label: "站点建筑",
    propName: "orgJson",
    options: orgBuildType,
    width: "260px",
  },
  {
    label: "经度",
    propName: "longitude",
    width: "120px",
  },
  {
    label: "纬度",
    propName: "latitude",
    width: "120px",
  },
  {
    label: "状态",
    propName: "status",
    options: openType,
    switchProps: {
      name: "service:switch",
      onChange: statusChg,
      title: (scope: any) => (scope.status == "1" ? "停用" : "启用"),
    },
    width: "100px",
  },
  // {
  //   label: '服务区照片地址',
  //   propName: 'serviceImgUrl',
  //   width: '200px',
  // },
  // {
  //   label: '站点照片地址',
  //   propName: 'stationImgUrl',
  //   width: '200px',
  // },
  // {
  //   label: '站点名称',
  //   propName: 'stationName',
  //   width: '120px',
  // },
  {
    label: "操作员编号",
    propName: "operNo",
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
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构",
    replaceFields: {
      children: "children",
      label: "orgName",
      key: "id",
      value: "orgCode",
    },
  },
  {
    label: "服务区编号",
    propName: "serviceNo",
    placeholder: "请输入服务区编号",
    span: 12,
  },
  {
    label: "服务区名称",
    propName: "serviceName",
    placeholder: "请输入服务区名称",
    span: 12,
  },
  {
    inputProps: {},
    label: "联系电话",
    propName: "mobilePhone",
    placeholder: "请填写联系电话",
  },
  {
    inputProps: {},
    label: "服务区地址",
    propName: "orgAddr",
    placeholder: "请填写服务区地址",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    options: openType,
    placeholder: "请选择状态",
  },
  // {
  //   inputProps: {},
  //   label: '操作员编号',
  //   propName: 'operNo',
  //   placeholder: '请填写操作员编号',
  // },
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
    radioBtn: {},
    label: "状态",
    propName: "status",
    options: openType,
    placeholder: "请选择状态",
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
    label: "服务区编号",
    propName: "serviceNo",
    placeholder: "请输入服务区编号",
    rules: [
      {
        required: true,
        message: "请输入服务区编号",
      },
    ],
    span: 12,
  },
  {
    label: "服务区名称",
    propName: "serviceName",
    placeholder: "请输入服务区名称",
    rules: [
      {
        required: true,
        message: "请输入服务区名称",
      },
    ],
    span: 12,
  },
  {
    label: "服务区地址",
    propName: "orgAddr",
    placeholder: "请输入服务区地址",
    rules: [
      {
        required: true,
        message: "请输入服务区地址",
      },
    ],
  },
  {
    label: "联系电话",
    propName: "mobilePhone",
    placeholder: "请输入联系电话",
    rules: [
      {
        required: true,
        message: "请输入联系电话",
      },
    ],
  },
  // {
  //   selectProps: {},
  //   label: '子母站',
  //   propName: 'gradeId',
  //   placeholder: '请选择子母站',
  //   options: gradeStatus,
  //   rules: [
  //     {
  //       required: true,
  //       message: '请选择子母站',
  //     },
  //   ],
  //   // defaultValue: '1',
  //   span: 12,
  // },
  {
    label: "经度",
    propName: "longitude",
    placeholder: "请输入经度",
    rules: [
      {
        required: true,
        message: "请输入经度",
      },
    ],
    span: 12,
  },
  {
    label: "纬度",
    propName: "latitude",
    placeholder: "请输入纬度",
    rules: [
      {
        required: true,
        message: "请输入纬度",
      },
    ],
    span: 12,
  },
  {
    checkGrpProps: {},
    label: "油品类型",
    propName: "oilType",
    options: oilType,
    placeholder: "请选择油品类型",
  },
  {
    checkGrpProps: {},
    label: "站点建筑",
    propName: "orgJson",
    options: orgBuildType,
    placeholder: "请选择站点建筑",
  },
]);

const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);
const tableData = ref([] as serviceDataFace[]);
let seach = ref({} as { [key: string]: any });

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await getServiceList<serviceDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: serviceDataFace) {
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
}

function editFormChange(queryParams: serviceDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  params.oilType = JSON.stringify(params.oilType);
  params.orgJson = JSON.stringify(params.orgJson);
  if (form.value.operType) {
    delete params.id;
    addServiceInfo(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editServiceInfo(params.id, params).then((res) => {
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

function edit(row: serviceDataFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = true;
    }
  });
  let {
    id,
    orgCode,
    status,
    serviceNo,
    serviceName,
    orgAddr,
    longitude,
    latitude,
    mobilePhone,
    oilType,
    orgJson,
  } = row;
  if (oilType && oilType.length > 0) {
    oilType = JSON.parse(oilType);
  } else {
    oilType = [];
  }
  if (orgJson && orgJson.length > 0) {
    orgJson = JSON.parse(orgJson);
  } else {
    orgJson = [];
  }
  form.value = {
    operType: false,
    id,
  };
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        orgCode,
        status,
        serviceNo,
        serviceName,
        orgAddr,
        longitude,
        latitude,
        mobilePhone,
        oilType,
        orgJson,
      });
    }
  });
}

//删除操作
function del(row: serviceDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delServiceInfo(row.id).then(() => {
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
  editServiceInfo(row.id, row).then(() => {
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
      name="sysServiceInfo:query"
    >
      <cu-button name="service:add" type="primary" @click="add">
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
            name="service:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="service:del"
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
      :okName="form.operType ? 'sysServiceInfo:add' : 'sysServiceInfo:update'"
    >
      <cu-form :form-items="fieldData" ref="editForm" :span="24"></cu-form>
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