<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import {
  stationLandList,
  addStationLand,
  editStationLand,
  delStationLand,
} from "@/api/merchant/land";
import { shopList } from "@/api/merchant/shop";
import { LandDataFace, ShopDataFace } from "@/interface/merchant";
import { message, Modal } from "@/utils/ui";
import { openType } from "@/api/cfg";
import jsonTool from "@/utils/jsonTool";
import { refdata } from "@/hooks/refdata";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "站点",
    propName: "stationNo",
    propCode: "stationName",
    wdith: "300px",
  },
  {
    label: "车道",
    propName: "landNo",
    propCode: "landName",
    wdith: "200px",
  },
  {
    label: "状态",
    propName: "status",
    switchProps: {
      name: "land:switch",
      onChange: statusChg,
    },
    options: openType,
  },
  // {
  //   label: '排序',
  //   propName: 'priority',
  // },
  {
    label: "更新时间",
    propName: "updTime",
  },
  {
    label: "更新人",
    propName: "updName",
  },
]);

const fieldData = refdata.itemsRef([
  {
    selectProps: {},
    label: "站点",
    propName: "stationNo",
    placeholder: "请选择站点",
    rules: [
      {
        required: true,
        message: "请选择站点",
      },
    ],
    span: 24,
  },
  {
    selectProps: {},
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
    span: 24,
  },
  {
    inputProps: {},
    label: "车道名称",
    propName: "landName",
    placeholder: "请输入车道名称",
    rules: [
      {
        required: true,
        message: "请填写车道名称",
      },
    ],
    span: 24,
  },
  {
    inputProps: {},
    label: "车道编号",
    propName: "landNo",
    placeholder: "请输入车道编号",
    rules: [
      {
        required: true,
        message: "请填写车道编号",
      },
    ],
    span: 24,
  },
  // {
  //   inputProps: {},
  //   label: '排序',
  //   propName: 'priority',
  //   placeholder: '排序',
  //   rules: [
  //     {
  //       required: true,
  //       message: '请输入单价',
  //     },
  //   ],
  //   span: 12,
  // },
]);
const searchFiled = refdata.itemsRef([
  {
    selectProps: {},
    label: "站点",
    propName: "stationNo",
    placeholder: "请选择站点",
  },
  {
    inputProps: {},
    label: "车道名称",
    propName: "landName",
    placeholder: "请填写车道名称",
  },
  {
    inputProps: {},
    label: "车道编号",
    propName: "landNo",
    placeholder: "请填写车道编号",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    placeholder: "请选择状态",
    options: openType,
  },
  {
    datePicker: {
      isRange: true,
      showTime: true,
    },
    propName: "txntimeRange",
    propNames: {
      start: "startTime",
      end: "endTime",
    },
    placeholder: "请求时间",
  },
]);
const actFormItems = jsonTool.arrayToJson(fieldData.value, "propName");
const searchItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const tableData = ref([] as LandDataFace[]);
const form = refdata.formOper();
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);

/**
 * 获取支付商户数组
 * 参数 orgCode：value
 * @param value
 */
async function getshopData() {
  const mchPayOptions = await shopList<ShopDataFace>(
    {},
    { page: 1, pageSize: 99 }
  );
  actFormItems.stationNo.options = searchItems.stationNo.options =
    mchPayOptions.rows.map((item) => {
      return {
        label: item.shopName,
        value: item.shopNo,
      };
    });
}

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await stationLandList<LandDataFace>(seach.value, params);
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

function statusChg(checked: Boolean, row: LandDataFace) {
  row.status = checked ? 1 : 2;
  editStationLand(row, row.id).then(() => {
    getTableData();
    message.success("修改成功");
  });
}

function editFormChange(queryParams: LandDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);

  if (form.value.operType) {
    delete params.id;
    addStationLand(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editStationLand(params, params.id).then((res) => {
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
  form.value.operType = true;
  dlgVisible.value = true;
}
//修改
async function edit(row: LandDataFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = true;
    }
  });
  let { id, stationNo, landName, landNo, status, priority } = row;
  form.value = {
    operType: false,
    id,
  };
  dlgVisible.value = true;

  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        stationNo,
        landName,
        landNo,
        status,
        priority,
      });
    }
  });
}
//删除操作
function del(row: LandDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delStationLand(row.id).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

onMounted(() => {
  getshopData();
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      name="StationLand:query"
    >
      <cu-button name="land:add" type="primary" icon="plus" @click="add"
        >新增</cu-button
      >
    </cu-action>

    <cu-table
      :columns="tableCols"
      :data-list="tableData"
      :pagination="pageOptions"
      :loading="loading"
      @pagechange="getTableData"
      :scroll="{ x: 4000 }"
    >
      <template #action="{ scope }">
        <button-grp>
          <cu-button
            iconName="edit"
            @click="edit(scope)"
            shape="round"
            size="small"
            name="land:edit"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="land:del"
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
      width="500px"
    >
      <cu-form :form-items="fieldData" ref="editForm" label-width="120px">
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
