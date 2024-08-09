<script lang="ts">
import { emit } from "process";
import { computed, defineComponent, PropType } from "vue";
export default defineComponent({
  name: "eleManage",
});
</script>
<script lang="ts" setup>
import { onMounted, ref, nextTick, reactive, createVNode } from "vue";
import {
  getElementList,
  addElement,
  editElement,
  delElement,
} from "@/api/base/menu";
import {
  DataFace,
  queryParamsFace,
  ElementFace,
  formElementFace,
  ElementDataFace,
} from "@/interface/menuFace";
//import { DataFace as moduleDataFace } from '@/interface/moduleFace'
//import {   FormItemFace, ColumnsType } from "@/components/types/uiFace"
import { refdata } from "@/hooks/refdata";
import { message, Modal } from "@/utils/ui";

const loading = ref(false);
const props = defineProps({
  menu: {
    type: Object,
    default: () => {
      return {};
    },
  },
  // onCheck: {
  //   type: Function,
  // },
  // dataList: {
  //   type: Object,
  //   default: {},
  // },
  isSubMenu: {
    type: Boolean,
    default: true,
  },
  isEditable: {
    type: Boolean,
    default: true,
  },
});
const eltableCols = refdata.columnsRef([
  // {
  //   label: '编码',
  //   propName: 'code',
  //   width:'150px'
  // },
  {
    label: "功能按钮",
    propName: "name",
    width: "250px",
    propCode: "code",
  },
  // {
  //   label: '类型',
  //   propName: 'type',
  // },
  // {
  //   label: '资源地址',
  //   propName: 'uri',
  // },
  // {
  //   label: 'method方法',
  //   propName: 'method',
  // },
  // {
  //   label: '备注',
  //   name: 'memo',
  // },
]); //ref([] as columnsType)

const elFiled = refdata.itemsRef<ElementFace>([
  {
    label: "资源编码", // 控件显示的文本
    propName: "code",
    placeholder: "请输入资源编码", // 默认控件的空值文本
    rules: [
      {
        required: true,
        message: "请输入资源编码",
      },
    ],
  },
  {
    label: "资源名称", // 控件显示的文本
    propName: "name",
    placeholder: "请输入资源名称", // 默认控件的空值文本
    rules: [
      {
        required: true,
        message: "请输入资源名称",
      },
    ],
  },
  {
    label: "资源类型", // 控件显示的文本
    propName: "type",
    placeholder: "请输入资源类型", // 默认控件的空值文本
    defaultValue: "button",
    rules: [
      {
        required: true,
        message: "请输入资源类型",
      },
    ],
  },
  {
    label: "请求类型", // 控件显示的文本
    propName: "method",
    placeholder: "请输入资源请求类型", // 默认控件的空值文本
    defaultValue: "post",
    rules: [
      {
        required: true,
        message: "请输入资源请求类型",
      },
    ],
  },
  // {
  //   inputProps: {}, // 控件类型
  //   label: '资源地址', // 控件显示的文本
  //   propName: 'uri',
  //   placeholder: '请输入资源地址', // 默认控件的空值文本
  //   // rules: [
  //   //   {
  //   //     required: true,
  //   //     message: '请输入资源地址'
  //   //   }
  //   // ]
  // },

  {
    label: "描述", // 控件显示的文本
    propName: "memo",
    placeholder: "请输入资源描述", // 默认控件的空值文本
  },
]); //ref([] as formItemFace[])

// const searchName = ref<string>('')
let tableKey = ref<number>(0);
const form = refdata.formOper();
const eleditForm = ref<null | HTMLFormElement>(null);
const elementData = ref([] as ElementFace[]);
const editShow = ref(false);
async function search(menuId: string, keys: [] = []) {
  // console.log("search func...", menuId);
  let data = await getElementList<ElementDataFace>(menuId);
  elementData.value = data.records;
  if (keys) eleTable.value.setSelectedKeys(keys);
}

//添加
function addElements() {
  if (eleditForm.value) {
    eleditForm.value.resetForm();
  }
  form.value = {
    operType: true,
    menuId: props.menu.id,
  };
  editShow.value = true;
}
//修改
function editElements(row: ElementFace) {
  //console.log("row-edit", row)
  let { id, menuId, code, name, uri, method, type, memo } = row;
  form.value = {
    operType: false,
    menuId: menuId,
    id,
  };

  editShow.value = true;
  nextTick(() => {
    if (eleditForm.value) {
      eleditForm.value.setFormVal({ name, code, uri, method, type, memo });
    }
  });
}

type Key = string | number;
const eleTable = ref();
const selectedRowKeys = ref([] as Key[]);
function onSelectChange(selectedKeys: Key[]) {
  //console.log('element... changed: ', selectedKeys);
  //selectedRowKeys.value = selectedKeys;
  emits("check", selectedKeys);
}
function setCheckedKeys(selectedKeys: Key[]) {
  //console.log('element... setCheckedKeys: ', selectedKeys);
  selectedRowKeys.value = selectedKeys ? selectedKeys : [];
  eleTable.value.setSelectedKeys(selectedRowKeys.value);
}

const emits = defineEmits(["change", "check"]);
function editFormChange(queryParams: queryParamsFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  // console.log("params", params)
  if (form.value.operType) {
    addElement(params).then((res) => {
      editShow.value = false;
      message.success("新增成功");
      search(params.menuId);
    });
  } else {
    editElement(params).then((res) => {
      editShow.value = false;
      message.success("修改成功");
      search(params.menuId);
      // setTimeout(() => {
      //   emits("change", params.menuId)
      // }, 1000)
    });
  }
}
//删除
function delElements(row: ElementFace) {
  Modal.confirm({
    title: "确定删除操作？",
    ext: {
      showConfirmButton: "element:deleteElement",
    },
    onOk() {
      delElement({ id: row.id }).then(() => {
        message.success("删除成功");
        search(row.menuId);
      });
    },
  });
}

function handleOk(e: any) {
  //启动from表单里的提交editFormChange回调处理方法
  if (eleditForm.value) {
    eleditForm.value.submitForm(editFormChange);
  }
}
function handleCancel() {
  if (eleditForm.value) {
    eleditForm.value.resetForm();
  }
  editShow.value = false;
}

if (props.isEditable) {
  // eltableCols.value.push(
  //     {
  //       label: '操作',
  //       slot: 'action',
  //       width:'100px',
  //     }
  //   )
}

onMounted(() => {
  //console.log("elTableData")
});
defineExpose({
  search,
  setCheckedKeys,
});
</script>
<template>
  <div>
    <!--  -->
    <div class="inner-toolbar">
      <div class="toolbar-btns">
        <cu-button
          type="primary"
          @click="addElements"
          v-if="props.isEditable"
          size="small"
          :disabled="isSubMenu"
          >新增功能
        </cu-button>
        <cu-tag>《{{ menu.title }}》</cu-tag>
      </div>
    </div>
    <!--  -->
    <cu-table
      :columns="eltableCols"
      :dataList="elementData"
      :loading="loading"
      :pagination="null"
      :show-number="false"
      actionWidth="auto"
      :showCheckbox="!props.isEditable"
      @selectChange="onSelectChange"
      ref="eleTable"
    >
      <template #action="{ scope }" v-if="props.isEditable">
        <button-grp>
          <cu-button
            @click="editElements(scope)"
            iconName="edit"
            shape="round"
            size="small"
          >
          </cu-button>
          <cu-button
            @click="delElements(scope)"
            iconName="del"
            shape="round"
            color="orange"
            size="small"
            v-if="scope.code !== 'adminSys'"
          >
          </cu-button>
        </button-grp>
      </template>
    </cu-table>
    <cu-dialog
      :title="form.operType ? '新增' : '修改'"
      :visible="editShow"
      @ok="handleOk"
      @cancel="handleCancel"
      :okName="form.operType ? 'element:addElement' : 'element:updateElement'"
    >
      <cu-form :form-items="elFiled" ref="eleditForm"></cu-form>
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
