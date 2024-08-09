<script lang="ts" setup>
import { onMounted, ref, nextTick, reactive } from "vue";
import {
  getRoleList,
  addRole,
  editRole,
  getRoleAuth,
  setRoleAuth,
  delRole,
  updateRoleOrg,
} from "@/api/base/user";
import { getModuleList } from "@/api/base/menu";
import { DataFace, queryParamsFace, authFromFace } from "@/interface/roleFace";
import { DataFace as menuDataFace } from "@/interface/menuFace";
import {
  PaginationFace,
  CascaderFace,
  OptionFace,
} from "@/components/types/uiFace";
import { message, Modal } from "@/utils/ui";
import { DataFace as moduleDataFace } from "@/interface/moduleFace";
import { refdata } from "@/hooks/refdata";
import roleAuth from "./roleAuth.vue";
import { authData } from "@/api/cfg";
import { orgTableFace, paramsFace } from "@/interface/orgFace";
import { getOrgTree } from "@/api/base/org";
import { getmenuTree } from "@/api/base/menu";
import eleManage from "./menuElement.vue";

const moduleOptions = ref([] as OptionFace[]);
const tableCols = refdata.columnsRef([
  // {
  //     label:'角色ID',
  //     propName: 'roleId',
  // },
  {
    label: "机构",
    propName: "orgName",
    propCode: "orgCode",
    width: "220px",
  },
  {
    label: "角色名称",
    propName: "roleName",
  },
  {
    label: "角色Id",
    propName: "roleId",
    copy: true,
  },
  {
    label: "数据范围",
    propName: "dataScope",
    options: authData,
  },
  {
    label: "备注",
    propName: "memo",
  },
  // {
  //     label: '操作',
  //     key: 'action',
  // },
]);

let fieldData = refdata.itemsRef<DataFace>([
  {
    label: "机构选择",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构",
    rules: [
      {
        required: true,
        message: "请选择机构",
      },
    ],
    span: 24,
    //select:changeRoles
  },
  {
    inputProps: {}, // 控件类型
    label: "角色名称", // 控件显示的文本
    propName: "roleName",
    placeholder: "请输入角色名称", // 默认控件的空值文本
    rules: [
      {
        required: true,
        message: "请输入角色名称",
      },
    ],
    span: 24,
  },
  {
    inputProps: {}, // 控件类型
    label: "备注", // 控件显示的文本
    propName: "memo",
    placeholder: "请输入备注", // 默认控件的空值文本
    span: 24,
  },
  // {
  //     type: 'checkbox', // 控件类型
  //     label: '角色', // 控件显示的文本
  //     propName: 'roleIds',
  // },
]);
let searchFiled = refdata.itemsRef<DataFace>([
  {
    label: "机构名称",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构名称",
  },
  {
    inputProps: {}, // 控件类型
    label: "角色名称", // 控件显示的文本
    propName: "roleName",
    placeholder: "角色名称",
  },
]);
const fieldDataAuth = refdata.itemsRef([
  {
    inputProps: {}, // 控件类型
    label: "角色名称", // 控件显示的文本
    propName: "roleName",
    placeholder: "请输入角色名称", // 默认控件的空值文本
    span: 24,
  },
  {
    selectProps: {},
    label: "数据范围",
    propName: "dataScope",
    placeholder: "请选择数据范围",
    options: authData,
    rules: [
      {
        required: true,
        message: "请选择数据范围",
      },
    ],
    onChange: getScope,
    defaultValue: "2",
    span: 24,
  },
]);
let moduleFiled = refdata.itemsRef<moduleDataFace>([
  {
    label: "",
    propName: "moduleId",
    placeholder: "选择模块",
    options: moduleOptions,
    selectProps: {},
    //size:"default",
    onChange: chgSys,
    width: "180px",
  },
]);

const pageOptions = refdata.pageOptions();
const loading = ref(false);
const dlgVisible = ref(false);

const tableData = ref([] as DataFace[]);
const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);
const dataForm = ref<null | HTMLFormElement>(null);
const menuOptions = ref([] as menuDataFace[]);
const authVisible = ref<boolean>(false);
const tabsModule = ref<string | number>("");
const checkedKeys = ref([] as string[]);
const authFrom = reactive<authFromFace>({
  roleId: "",
  menu: [
    {
      moduleId: "",
      menuIds: [],
      elementIds: [],
    },
  ],
});
const authLoading = ref<boolean>(false);
const isShow = ref(false);

/**
 * 获取数据相关
 * start
 */
let search = ref({} as { [key: string]: any });
async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await getRoleList<DataFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

/**
 * 获取数据相关
 * end
 * 浮窗提交和取消操作
 * start
 */
function editFormChange(queryParams: queryParamsFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    addRole(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editRole(params).then((res) => {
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
    editForm.value.submitForm();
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
function edit(row: DataFace) {
  let { roleId, roleName, orgCode, memo } = row;
  form.value = {
    operType: false,
    roleId,
  };
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({ roleName, orgCode, memo });
    }
  });
}
function del(row: DataFace) {
  Modal.confirm({
    title: "确定删除角色【" + row.roleName + "】？",
    ext: {
      showConfirmButton: "baseRole:deleteRole",
    },
    onOk: () => {
      delRole({ roleId: row.roleId }).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

async function getOptions() {
  let data = await getModuleList<moduleDataFace>({}, { page: 1, pageSize: 99 });
  moduleOptions.value = data.rows.map((item) => {
    return { label: item.moduleName, value: item.moduleId };
  });
}
/**
 * checkMenu只有角色拥有的权限，有可能只有部分模块的权限，缺失的模块menuIds需补齐
 *
 * 需求人：程
 * */
function getAuthByRoleId(roleId: string) {
  return new Promise((resolve) => {
    authFrom.menu = [];
    let roleMenu = moduleOptions.value.map((item) => {
      return { moduleId: item.value, menuIds: [], elementIds: [] };
    });
    getRoleAuth<
      Array<{ menuCode: string[]; menuId: string[]; moduleId: string }>
    >({ roleId }).then((checkMenu) => {
      if (Array.isArray(checkMenu) && checkMenu.length) {
        roleMenu.forEach((item) => {
          let menu = checkMenu.find((item2) => {
            return item2.moduleId === item.moduleId;
          });
          item.menuIds = menu ? menu.menuId : [];
          item.elementIds = menu ? menu.elementId : [];
        });
      }
      authFrom.menu = roleMenu;
      resolve(true);
    });
  });
}

const authTitle = ref("功能变更");
const treeRef = ref();
async function showAuth(row: DataFace) {
  let { roleId, roleName } = row;
  authTitle.value = "角色【" + roleName + "】权限变更";
  authFrom.roleId = row.roleId;
  await getAuthByRoleId(roleId);
  authVisible.value = true;
  tabsModule.value = moduleOptions.value[0].value;
  getMenuOptions();
}

let menuTree = ref([] as menuDataFace[]);
let menuData: any = {};
async function getMenuOptions() {
  let moduleId = tabsModule.value; //props.moduleId
  menuTree.value = [];
  let data = await getmenuTree<menuDataFace[]>({ moduleId });
  menuTree.value = data;
  chkMenu(authFrom.menu);
}

function chkMenu(roleMenu: any) {
  menuData = [];
  menuData = roleMenu.find((item: any) => {
    return item.moduleId == tabsModule.value;
  });
  if (menuData) {
    let tmp: any[] = [];
    tmp = tmp.concat(menuData.menuIds ? menuData.menuIds : []);
    // delSubMenu(menuTree.value, tmp);
    let a = findBottomElements(menuTree.value, menuData.menuIds);
    checkedKeys.value = a;
  }
}

function findBottomElements(data, arr) {
  let result = [];
  function traverse(items) {
    if (items) {
      items.forEach((item) => {
        if (item.children == null && arr.includes(item.id)) {
          result.push(item.id);
        } else {
          traverse(item.children);
        }
      });
    }
  }
  traverse(data);
  return result;
}

function delSubMenu(data: any, ids: any[]) {
  let tmp = [];
  data?.forEach((item: any) => {
    let key = item.id || item.key;
    if (item.children && item.children.length) {
      let pos = ids.indexOf(key);
      if (pos > -1) {
        ids.splice(pos, 1);
      }
      delSubMenu(item.children, ids);
    }
  });
  // console.log("ids", ids);
}

function chgSys(val: any) {
  tabsModule.value = val;
  getMenuOptions();
}

function changemenu(node: any, evt: any) {
  if (menuData) menuData.menuIds = [];
  evt.checkedKeys?.forEach((item: String) => {
    menuData.menuIds.push(item);
  });
  evt.halfCheckedKeys.forEach((x: String) => {
    menuData.menuIds.push(x);
  });
  checkedKeys.value = evt.checkedKeys;
}

const menu: any = ref({});
const eleTable = ref();
function treeClick(data: any, node: any) {
  menu.value = { id: data.id, title: data.label };
  nextTick(() => {
    eleTable.value?.search(data.id, menuData.elementIds);
  });
}

function changeElem(Keys: string[]) {
  if (menuData) menuData.elementIds = Keys;
}
const selectedRowKeys = ref([] as any);
function setCheckedKeys(selectedKeys?: any) {
  selectedRowKeys.value = selectedKeys ? selectedKeys : [];
  treeRef.value.setCheckedKeys(selectedRowKeys.value);
}

function setAuthOk() {
  setRoleAuth(authFrom).then((res) => {
    closeAuth();
    message.success("修改成功");
    getTableData();
  });
}

function closeAuth() {
  setCheckedKeys([]);
  authVisible.value = false;
}

function searchChange(searchParams: object) {
  if (searchParams) {
    // 执行查询
    search.value = searchParams;
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    search.value = {};
  }
  pageOptions.current = 1;
  getTableData();
}
const sFormRefRef = ref();

const defaultProps = {
  children: "children",
  label: "orgName",
};

const isFlag = ref(false);
function getScope(value?: string) {
  if (value == "4") {
    isFlag.value = true;
  } else {
    isFlag.value = false;
  }
}

function showData(row: DataFace) {
  let { roleName, roleId } = row;
  fieldDataAuth.value.forEach((item) => {
    switch (item.propName) {
      case "roleName":
        item.disabled = true;
        break;
    }
  });
  let dataScope = "2";
  isShow.value = true;
  nextTick(() => {
    if (dataForm.value) {
      dataForm.value.setFormVal({ roleName, dataScope, roleId });
    }
  });
}

const dataIds = ref([] as any);
function changeData(node: any, evt: any) {
  dataIds.value = evt.checkedKeys;
}

const authList = ref([] as any);
async function getOrg() {
  let params: paramsFace = { orgCode: "01" };
  authList.value = await getOrgTree<orgTableFace[]>(params);
}

function handleDataOk(e: HTMLElement) {
  //启动from表单里的提交editFormChange回调处理方法
  if (dataForm.value) {
    dataForm.value.submitForm(editDataChange);
  }
}
function handleDataCancel() {
  if (dataForm.value) {
    dataForm.value.submitForm();
  }
  dataIds.value = [];
  isShow.value = false;
  isFlag.value = false;
}

function editDataChange(queryParams: queryParamsFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, dataForm.value);
  let data = {
    dataScope: params.dataScope,
    roleId: params.roleId,
    orgCode: dataIds.value,
  };
  updateRoleOrg(data).then((res) => {
    isShow.value = false;
    isFlag.value = false;
    dataIds.value = [];
    message.success("编辑成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

/**
 * 授权操作
 * end
 * */
onMounted(() => {
  getOptions();
  getOrg();
});

const buttons = [
  {
    label: "编辑",
    name: "role:edit",
    onClick: edit,
    shape: "round",
    iconName: "edit",
  },
  {
    name: "baseRole:getCheckedMenuList",
    onClick: showAuth,
    shape: "round",
    label: "权限",
    iconName: "setting",
  },
  {
    name: "role:data",
    onClick: showData,
    shape: "round",
    label: "数据权限",
    iconName: "setting",
  },
  {
    name: "role:del",
    onClick: del,
    shape: "round",
    label: "删除",
    iconName: "del",
  },
];
</script>


<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      name="baseRole:query"
    >
      <cu-button name="role:add" type="primary" @click="add"> 新 增 </cu-button>
    </cu-action>

    <cu-table
      :columns="tableCols"
      actionWidth="180px"
      :dataList="tableData"
      :pagination="pageOptions"
      :loading="loading"
      :defaultExpandAll="true"
      @pagechange="getTableData"
    >
      <template #orgCode="{ scope }">
        <span>{{ `${scope.orgCode} / ${scope.orgName}` }}</span>
      </template>
      <template #action="{ scope }">
        <cu-popup :actions="buttons" :scope="scope"></cu-popup>
      </template>
    </cu-table>
    <cu-dialog
      :title="form.operType ? '新增' : '修改'"
      :visible="dlgVisible"
      width="500px"
      @ok="handleOk"
      @cancel="handleCancel"
      :okName="form.operType ? 'baseRole:addRole' : 'baseRole:updateRole'"
    >
      <cu-form :form-items="fieldData" ref="editForm"></cu-form>
    </cu-dialog>

    <cu-dialog
      :title="authTitle"
      :visible="authVisible"
      @ok="setAuthOk"
      okName="baseRole:updateRoleFunc"
      @cancel="closeAuth"
    >
      <div style="display: flex; flex-flow: row; justify-content: flex-start">
        <div>
          <cu-form
            :form-items="moduleFiled"
            :inline="true"
            size="default"
            ref="sFormRefRef"
          ></cu-form>
          <el-tree
            style="width: 220px"
            ref="treeRef"
            :height="580"
            node-key="id"
            :data="menuTree"
            @check="changemenu"
            show-checkbox
            @node-click="treeClick"
            :defaultExpandAll="true"
            :expand-on-click-node="false"
            :default-checked-keys="checkedKeys"
          />
        </div>
        <ele-manage
          style="align-items: center"
          :menu="menu"
          :isEditable="false"
          @check="changeElem"
          ref="eleTable"
        >
        </ele-manage>
      </div>
      <!-- <role-auth :roleMenu="authFrom.menu" ref="treeRef"></role-auth> -->
    </cu-dialog>

    <cu-dialog
      title="分配数据权限"
      :visible="isShow"
      width="500px"
      @ok="handleDataOk"
      okName="baseRole:updateRoleOrg"
      @cancel="handleDataCancel"
    >
      <cu-form :form-items="fieldDataAuth" ref="dataForm"></cu-form>
      <div v-if="isFlag">
        <div style="margin-left: 30px">数据权限</div>
        <el-tree
          style="margin-left: 20px; margin-top: 10px"
          ref="treeRef1"
          :data="authList"
          @check="changeData"
          show-checkbox
          node-key="orgCode"
          :defaultExpandAll="true"
          :expand-on-click-node="false"
          :props="defaultProps"
        />
      </div>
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