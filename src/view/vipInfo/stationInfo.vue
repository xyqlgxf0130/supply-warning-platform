<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import {
  openType,
  upimgType,
  stationTypes,
  gradeStatus,
  oilType,
} from "@/api/cfg";
import {
  getStationList,
  addStationInfo,
  editStationInfo,
  delStationInfo,
  getStations,
} from "@/api/basicInformation/stationInfo";
import { getServiceList } from "@/api/basicInformation/serviceInfo";
import { stationDataFace } from "@/interface/basicInformation";
import { message, Modal } from "@/utils/ui";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  // {
  //   label: "服务区",
  //   propName: "serviceNo",
  //   propCode: "serviceName",
  //   width: "220px",
  // },
  {
    label: "站点",
    propName: "stationNo",
    propCode: "stationName",
    width: "220px",
  },
  // {
  //   label: '子母站',
  //   propName: 'stationGradeId',
  //   options: gradeStatus,
  //   width: '160px',
  // },
  {
    label: "站点类型",
    propName: "stationType",
    options: stationTypes,
    width: "100px",
  },
  {
    label: "油品类型",
    propName: "oilType",
    options: oilType,
    width: "180px",
  },
  {
    label: "联系电话",
    propName: "phone",
    copy: true,
    width: "190px",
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
    label: "地址",
    propName: "stationAddress",
  },
  {
    label: "状态",
    propName: "status",
    options: openType,
    switchProps: {
      name: "station:switch",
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
  // {
  //   inputProps: {},
  //   label: "服务区编号",
  //   propName: "serviceNo",
  //   placeholder: "请填写服务区编号",
  // },
  {
    inputProps: {},
    label: "服务区名称",
    propName: "serviceName",
    placeholder: "请填写服务区名称",
  },
  {
    inputProps: {},
    label: "站点编号",
    propName: "stationNo",
    placeholder: "请填写站点编号",
  },
  {
    inputProps: {},
    label: "站点名称",
    propName: "stationName",
    placeholder: "请填写站点名称",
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
    label: "子母站",
    propName: "stationGradeId",
    options: gradeStatus,
    placeholder: "请选择子母站",
  },
  {
    inputProps: {},
    label: "联系电话",
    propName: "phone",
    placeholder: "请填写联系电话",
  },
]);
const fieldData = refdata.itemsRef([
  // {
  //   label: "服务区编号",
  //   propName: "serviceNo",
  //   placeholder: "请输入服务区编号",
  //   rules: [
  //     {
  //       required: true,
  //       message: "请输入服务区编号",
  //     },
  //   ],
  //   span: 12,
  // },
  {
    radioBtn: {},
    label: "站点类型",
    propName: "stationType",
    options: stationTypes,
    placeholder: "请选择站点类型",
    rules: [
      {
        required: true,
        message: "请选择站点类型",
      },
    ],
    // defaultValue: '1',
    span: 12,
  },
  {
    label: "站点编号",
    propName: "stationNo",
    placeholder: "请输入站点编号",
    rules: [
      {
        required: true,
        message: "请输入站点编号",
      },
    ],
    span: 12,
  },
  {
    label: "站点名称",
    propName: "stationName",
    placeholder: "请输入站点名称",
    rules: [
      {
        required: true,
        message: "请输入站点名称",
      },
    ],
    span: 12,
  },
  {
    label: "联系电话",
    propName: "phone",
    placeholder: "请输入联系电话",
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

  //  {
  //   radioBtn: {},
  //   label: '子母站',
  //   propName: 'status',
  //   options: openType,
  //   placeholder: '请选择状态',
  //   rules: [
  //     {
  //       required: true,
  //       message: '请选择状态',
  //     },
  //   ],
  //   defaultValue: '1',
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
]);

const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);
const tableData = ref([] as stationDataFace[]);
let seach = ref({} as { [key: string]: any });

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await getStationList<stationDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: stationDataFace) {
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

function editFormChange(queryParams: stationDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  params.oilType = JSON.stringify(params.oilType);
  if (form.value.operType) {
    delete params.id;
    addStationInfo(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editStationInfo(params.id, params).then((res) => {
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

function edit(row: stationDataFace) {
  // fieldData.value.forEach((item) => {
  //   if (item.propName == 'orgCode') {
  //     item.disabled = true;
  //   }
  // });
  let {
    id,
    status,
    // serviceNo,
    stationType,
    stationNo,
    stationName,
    phone,
    longitude,
    latitude,
    oilType,
  } = row;
  if (oilType && oilType.length > 0) {
    oilType = JSON.parse(oilType);
  } else {
    oilType = [];
  }
  console.log("oilType", oilType);
  form.value = {
    operType: false,
    id,
  };
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        status,
        // serviceNo,
        stationType,
        stationNo,
        stationName,
        phone,
        longitude,
        latitude,
        oilType,
      });
    }
  });
}

//删除操作
function del(row: stationDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delStationInfo(row.id).then(() => {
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
  editStationInfo(row.id, row).then(() => {
    getTableData();
    message.success("状态切换成功");
  });
}

function getStation() {
  getStations({}).then(() => {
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
      ref="searchForm"
      name="sysStationInfo:query"
    >
      <cu-button name="station:add" type="primary" @click="add">
        新 增
      </cu-button>
      <cu-button
        type="primary"
        @click="getStation"
        name="sysStationInfo:station"
      >
        获取站点信息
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
            name="station:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="station:del"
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
      :okName="form.operType ? 'sysStationInfo:add' : 'sysStationInfo:update'"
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
