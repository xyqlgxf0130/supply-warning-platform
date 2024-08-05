<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import {
  getMktActInfo,
  getActCycleList,
  addMktActCycle,
  editMktActCycle,
  mktActDetail,
} from "@/api/mktAct/mktAct"; //接口
import {
  MktActInfoFace,
  DetailDataFace,
  CycleDataFace,
} from "@/interface/mktAct";
import { refdata } from "@/hooks/refdata";
import jsonTool from "@/utils/jsonTool";
import { useRouter, useRoute } from "vue-router";
import { actStatus, cycleTypes, actCycles } from "@/api/cfg";
import { message, Modal } from "@/utils/ui";
const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "活动名称",
    propName: "actName",
    width: "150px",
  },
  // {
  //   label: '权益名称',
  //   propName: 'rightsName',
  //   width: '150px',
  // },
  {
    label: "周期类型",
    propName: "cycleType",
    options: cycleTypes,
    width: "150px",
  },
  {
    label: "活动周期",
    propName: "actCycle",
    options: actCycles,
    width: "150px",
  },
  {
    label: "周期数",
    propName: "cycleNum",
    width: "150px",
  },
  {
    label: "总额控制",
    propName: "cycleJson",
    width: "150px",
  },
  {
    label: "活动状态",
    propName: "status",
    options: actStatus,
    width: "100px",
  },

  {
    label: "更新人",
    propName: "updName",
  },
  {
    label: "更新时间",
    propName: "updTime",
    width: "180px",
  },
]);
const fieldData = refdata.itemsRef([
  {
    selectProps: {},
    label: "活动名称",
    propName: "actId",
    // options:bankDefault,
    placeholder: "请选择活动名称",
    defaultValue: useRoute().query.actId,
    disabled: false,
    span: 12,
    rules: [
      {
        required: true,
        message: "请选择活动名称",
      },
    ],
  },
  // {
  //   selectProps: {},
  //   label: '权益名称',
  //   propName: 'rightsId',
  //   // options:bankDefault,
  //   placeholder: '请选择权益名称',
  //   defaultValue: useRoute().query.id,
  //   disabled: false,
  //   span: 12,
  //   rules: [
  //     {
  //       required: true,
  //       message: '请选择权益名称',
  //     },
  //   ],
  // },
  {
    selectProps: {},
    label: "周期类型",
    propName: "cycleType",
    options: cycleTypes,
    placeholder: "请选择周期类型",
    span: 12,
    rules: [
      {
        required: true,
        message: "请选择周期类型",
      },
    ],
  },
  {
    selectProps: {},
    label: "活动周期",
    propName: "actCycle",
    options: actCycles,
    placeholder: "请选择活动周期",
    span: 12,
    rules: [
      {
        required: true,
        message: "请选择活动周期",
      },
    ],
  },
  {
    numberProps: {},
    label: "周期数",
    propName: "cycleNum",
    placeholder: "请输入周期数",
    rules: [
      {
        required: true,
        message: "请输入周期数",
      },
    ],
    span: 12,
  },
  {
    numberProps: {},
    label: "金额",
    propName: "amt",
    placeholder: "请输入金额",
    rules: [
      {
        required: true,
        message: "请输入金额",
      },
    ],
    span: 12,
  },

  {
    numberProps: {},
    label: "次数",
    propName: "cnt",
    placeholder: "请输入次数",
    rules: [
      {
        required: true,
        message: "请输入次数",
      },
    ],
    span: 12,
  },
  {
    numberProps: {},
    label: "数量",
    propName: "num",
    placeholder: "请输入数量",
    span: 12,
    rules: [
      {
        required: true,
        message: "请请输入数量",
      },
    ],
  },
  {
    selectProps: {},
    label: "活动状态",
    propName: "status",
    options: actStatus,
    placeholder: "请选择活动状态",
    defaultValue: "S",
    disabled: true,
    span: 12,
    rules: [
      {
        required: true,
        message: "请选择活动状态",
      },
    ],
  },
]);

const searchFiled = refdata.itemsRef([
  {
    selectProps: {},
    label: "活动名称",
    propName: "actId",
    placeholder: "请选择权益名称",
    width: "300px",
    defaultValue: useRoute().query.actId,
  },
  // {
  //   selectProps: {},
  //   label: '权益名称',
  //   propName: 'rightsId',
  //   placeholder: '请选择权益名称',
  //   width: '300px',
  //   defaultValue: useRoute().query.id,
  // },
]);

const tableData = ref([] as CycleDataFace[]);
let search = ref({} as { [key: string]: any });
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const cycleFormItems = jsonTool.arrayToJson(fieldData.value, "propName");
const form = refdata.formOper();
// const form = ref({} as CycleDataFace);
const editForm = ref<null | HTMLFormElement>(null);
const route = useRoute();
const router = useRouter();
const actId = route.query.actId;
const rightsId = route.query.id;

/**
 * 获取数据相关
 * start
 */
async function getOptions() {
  //获取活动表
  const options = await getMktActInfo<MktActInfoFace>(
    {},
    { page: 1, pageSize: 99 }
  );
  //获取权益列表
  // const rightsOptions = await mktActDetail<DetailDataFace>({}, { page: 1, pageSize: 99 });
  let ActIdItem = cycleFormItems.actId;
  let searchActIdItem = searchFormItems.actId;
  // let rightsItem = cycleFormItems.rightsId;
  // let searchRightsItem = searchFormItems.rightsId;

  ActIdItem.options = options.rows.map((item) => {
    return {
      label: item.actName,
      value: item.actId,
    };
  });
  searchActIdItem.options = options.rows.map((item) => {
    return {
      label: item.actName,
      value: item.actId,
    };
  });
  // rightsItem.options = rightsOptions.rows.map(item => {
  //   return {
  //     label: item.rightsName,
  //     value: item.id,
  //   };
  // });
  // searchRightsItem.options = rightsOptions.rows.map(item => {
  //   return {
  //     label: item.rightsName,
  //     value: item.id,
  //   };
  // });
  // if (actId && rightsId) {
  //   ActIdItem.disabled = true;
  //   rightsItem.disabled = true;
  // }
}

async function getTableData() {
  loading.value = true;
  if (actId && rightsId) {
    search.value.actId = actId;
    search.value.rightsId = rightsId;
  }
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await getActCycleList<CycleDataFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: CycleDataFace) {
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
 * 获取数据相关
 * end
 * 浮窗提交和取消操作
 * start
 */

function onFormListChange(queryParams: CycleDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  let cycle = {
    amt: params.amt,
    cnt: params.cnt,
    num: params.num,
  };
  params.cycleJson = JSON.stringify(cycle);
  if (form.value.operType) {
    delete params.id;
    addMktActCycle(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editMktActCycle(params.id, params).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
    // delete params.id;
  }
}
function handleOk(e: HTMLElement) {
  //启动from表单里的提交onFormListChange回调处理方法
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
async function edit(row: CycleDataFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "actId") {
      item.disabled = true;
    }
    if (item.propName == "status") {
      item.disabled = false;
    }
  });
  let {
    id,
    actCycle,
    cycleJson,
    cycleNum,
    cycleType,
    rightsId,
    status,
    actId,
  } = row;
  let { amt, cnt, num } = JSON.parse(cycleJson);
  form.value = {
    operType: false,
    id,
  };
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        actCycle,
        cycleNum,
        cycleType,
        rightsId,
        status,
        amt,
        cnt,
        num,
        actId,
      });
    }
  });
}
onMounted(() => {
  getTableData();
  getOptions();
});
// 删除操作
// function del(row: MktActInfoFace) {
//   let id = row.id
//   console.log("row", row.id);
//   Modal.confirm({
//     title: () => '确定删除操作？',
//     onOk() {
//       deleteMchFee(id).then(() => {
//         message.success('删除成功');
//         setTimeout(() => {
//           getTableData()
//         }, 1000)
//       })
//     },
//     onCancel() {
//     },
//     class: 'test',
//   });
// }
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      name="MktActCycle:query"
    >
      <cu-button name="mktActCycle:add" type="primary" @click="add">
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
            name="mktActCycle:edit"
            iconName="edit"
            color="blue"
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
      :okName="form.operType ? 'MktActCycle:addMktCycle' : ''"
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
