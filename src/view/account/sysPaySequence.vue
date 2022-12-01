<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import {
  sysPaySequenceList,
  addPaySequence,
  editPaySequence,
  delPaySequence,
} from "@/api/account/sysPaySequence";
import { sysPaySequenceFace } from "@/interface/account";
import { message, Modal } from "@/utils/ui";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "帐户类型",
    propName: "accType",
    width: "300px",
  },
  {
    label: "序号",
    propName: "sequence",
    overflow: true,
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
    selectProps: {},
    label: "账户类型",
    propName: "accType",
    // options: openType,
    placeholder: "请选择账户类型",
  },
  {
    inputProps: {},
    label: "序号",
    propName: "sequence",
    placeholder: "请填写序号",
  },
]);
const fieldData = refdata.itemsRef([
  {
    selectProps: {},
    label: "帐户类型",
    propName: "accType",
    placeholder: "请选择帐户类型",
    // options: openType,
    rules: [
      {
        required: true,
        message: "请选择帐户类型",
      },
    ],
    defaultValue: "1",
    span: 12,
  },
  {
    label: "序号",
    propName: "sequence",
    placeholder: "请输入序号",
    rules: [
      {
        required: true,
        message: "请输入序号",
      },
    ],
  },
]);

const tableData = ref([] as sysPaySequenceFace[]);
const form = refdata.formOper();
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await sysPaySequenceList<sysPaySequenceFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: sysPaySequenceFace) {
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

function add() {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  dlgVisible.value = true;
}

function edit(row: sysPaySequenceFace) {
  let { id, accType, sequence } = row;
  form.value.operType = false;
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({ id, accType, sequence });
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

function editFormChange(queryParams: sysPaySequenceFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    // delete params.id;
    addPaySequence(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editPaySequence(params.id, params).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

//删除操作
function del(row: sysPaySequenceFace) {
  console.log("row", row);
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delPaySequence(row.id).then(() => {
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
