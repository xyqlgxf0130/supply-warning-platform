<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue';
import { getUserList, addUser, editUser, getRoleByOrg, getUserInfo, resetUserPwd, delUser } from '@/api/base/user';
import { mchFace, queryParamsFace, userInfoFace } from '@/interface/baseuserFace';
import { DataFace as roleDataFace } from '@/interface/roleFace';
import { PaginationFace, FormItemFace } from '@/components/types/uiFace';
import { message, Modal } from '@/utils/ui';
import { refdata } from '@/hooks/refdata';

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: '登录账号',
    propName: 'loginName',
    copy: true,
  },
  {
    label: '机构',
    propName: 'orgName',
    propCode: 'orgCode',
    width: '220px',
  },

  {
    label: '姓名',
    propName: 'realName',
  },
  {
    label: '启用状态',
    propName: 'status',
    // switchProps:{
    //     change:'statusChg'
    // },
    slot: 'status',
  },
  {
    label: '初始密码',
    propName: 'pciInitPwd',
    copy: true,
  },
  // {
  //     label: '操作',
  //     propName: 'action',
  //     slot: 'action',
  // },
]);
const fieldData = refdata.itemsRef([
  {
    label: '机构名称',
    propName: 'orgCode',
    placeholder: '请选择机构名称',
    orgSelect: {},
    rules: [
      {
        required: true,
        message: '请选择机构名称',
      },
    ],
    onChange: changeRoles,
  },
  {
    label: '登录账号', // 控件显示的文本
    propName: 'loginName',
    placeholder: '请输入登录账号', // 默认控件的空值文本
    rules: [
      {
        required: true,
        message: '请输入登录账号',
      },
    ],
  },
  {
    label: '姓名', // 控件显示的文本
    propName: 'realName',
    placeholder: '请输入姓名', // 默认控件的空值文本
    rules: [
      {
        required: true,
        message: '请输入姓名',
      },
    ],
  },
  {
    inputProps: {
      type: 'textarea',
      textRows: 3,
    },
    label: '备注', // 控件显示的文本
    propName: 'memo',
    placeholder: '请输入备注', // 默认控件的空值文本
    // rules: [
    //   {
    //     required: true,
    //     message: '请输入银行编号',
    //   },
    // ],
  },
  //   {
  //     label: '部门编号', // 控件显示的文本
  //     propName: 'departNo',
  //     placeholder: '请输入部门编号', // 默认控件的空值文本
  //     rules: [
  //       {
  //         required: true,
  //         message: '请输入部门编号',
  //       },
  //     ],
  //   },
  //   {
  //     label: '食堂列表', // 控件显示的文本
  //     propName: 'canteenList',
  //     placeholder: '请输入食堂编号', // 默认控件的空值文本
  //     rules: [
  //       {
  //         required: true,
  //         message: '请输入食堂编号',
  //       },
  //     ],
  //   },
  {
    label: '角色', // 控件显示的文本
    propName: 'roleIds',
    defaultValue: [],
    checkGrpProps: {},
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: '机构',
    propName: 'orgCode',
    orgSelect: {},
    placeholder: '请选择机构名称',
    span: 12,
  },
  {
    inputProps: {}, // 控件类型
    label: '', // 控件显示的文本
    propName: 'loginName',
    placeholder: '请填写登录账号',
    width: '200px',
  },
]);
let userStatus: any = [
  { value: 0, label: '初始' },
  { value: 1, label: '启用', active: true },
  { value: 2, label: '禁用' },
];
const tableData = ref([] as userInfoFace[]);
const form = refdata.formOper();
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);
/**
 * 获取数据相关
 * start
 */
async function getOptions() {}

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await getUserList<userInfoFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

// async function userInput() {
//   loading.value = true;
//   let { pageSize, current } = pageOptions;
//   let params = { pageSize, page: current };
//   let data = await userInput<userInfoFace>(seach.value, params);
// //   tableData.value = data.rows;
// //   pageOptions.total = data.total;
//   loading.value = false;
// }

function handleSearch(pagination: PaginationFace) {
  let { pageSize, current } = pagination;
  pageOptions.pageSize = pageSize;
  pageOptions.current = current;
  getTableData();
}
function searchChange(searchParams: object) {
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
  // params.orgCode = params.orgCode[params.orgCode.length-1]
  if (form.value.operType) {
    addUser(params).then(res => {
      dlgVisible.value = false;
      message.success('新增成功');
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editUser(params).then(res => {
      dlgVisible.value = false;
      message.success('修改成功');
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
  fieldData.value.forEach(item => {
    if (item.propName == 'orgCode' || item.propName == 'loginName') {
      item.disabled = false;
    }
  });
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  dlgVisible.value = true;
}
async function edit(row: userInfoFace) {
  fieldData.value.forEach(item => {
    if (item.propName == 'orgCode' || item.propName == 'loginName') {
      item.disabled = true;
    }
  });
  let { userId, orgCode, loginName, realName, memo } = row;
  changeRoles(orgCode);
  let userinfo = await getUserInfo<userInfoFace>({ userId });
  let roleIds: string[] = [];
  if (userinfo.roles) {
    roleIds = userinfo.roles.map<string>((item: any) => {
      return item.roleId;
    });
  }
  form.value = {
    operType: false,
    userId,
  };
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({ loginName, realName, orgCode, roleIds, memo });
    }
  });
}
function del(row: userInfoFace) {
  Modal.confirm({
    title: '确定删除用户【' + row.loginName + '】？',
    onOk() {
      delUser({ userId: row.userId }).then(() => {
        message.success('删除成功');
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
  });
}
/**
 * 浮窗相关操作
 * end
 * 更换用户状态
 * start
 */
const title = ref();
function statusChg(checked: Boolean, row: userInfoFace) {
  row.status = checked ? 1 : 2;
  //console.log("========baseuser======statusChg============>",checked )
  editUser(row).then(() => {
    getTableData();
    message.success('修改成功');
  });
}
function statusChange(row: userInfoFace, index: number) {
  let status = row.status == 1 ? 2 : 1;
  row.status = status;
  editUser(row).then(() => {
    message.success('修改成功');
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}
/**
 *  更换用户状态
 *  end
 *  重置用户密码
 *  start
 * */
function resetPwd(row: userInfoFace) {
  Modal.confirm({
    title: '确定重置【' + row.loginName + '】的密码？',
    onOk() {
      resetUserPwd({ userId: row.userId }).then(res => {
        message.success('重置成功');
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

//查询机构对应的角色
async function changeRoles(value: string) {
  let roles = await getRoleByOrg<roleDataFace[]>({ orgCode: value });
  let roleItem = fieldData.value.find(item => {
    return item.propName == 'roleIds';
  });
  if (roleItem) {
    roleItem.options = roles.map(item => {
      return { label: item.roleName, value: item.roleId };
    });
  }
}

// 对用户进行食堂的权限赋值
// async function setPower(row: userInfoFace) {
//   // await userCanteen();
// }
//后端保存用户输入的：银行id，部门编号，食堂列表
// async function changeUserInfo(value: string) {
//   let inputs = await userInput<authFromFace[]>({ orgCode: value });
//   let inputItem = fieldData.value.find(item => {
//     return item.propName == 'bankId';
//   });
//   if (inputItem) {
//     inputItem.options = inputs.map(item => {
//       return { label: item.bankId, value: item.bankId };
//     });
//   }
// }

onMounted(() => {
  getOptions();
});

const buttons = [
  {
    name: 'baseUser:edit',
    label: '',
    onClick: edit,
    color: 'blue',
    shape: 'round',
    iconName: 'edit',
  },
  //   {
  //     name: 'baseUser:reset',
  //     label: '',
  //     onClick: setPower,
  //     shape: 'round',
  //     iconName: 'setting',
  //   },
  {
    name: 'baseUser:reset',
    label: '',
    onClick: resetPwd,
    shape: 'round',
    iconName: 'password',
  },
  {
    name: 'baseUser:del',
    label: '',
    onClick: del,
    color: 'red',
    shape: 'round',
    iconName: 'del',
    disabled: (scope: any) => {
      return scope.userId === 'root';
    },
  },
];
</script>

<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange">
      <cu-button name="baseUser:add" type="primary" @click="add"> 新 增 </cu-button>
    </cu-action>

    <cu-table :dataList="tableData" :columns="tableCols" :pagination="pageOptions" :loading="loading" @pagechange="getTableData">
      <template #status="{ scope }">
        <cu-switch :options="userStatus" :value="scope.status" :scope="scope" @change="statusChg" name="baseUser:switch" :disabled="scope.userId === 'root'" />
      </template>
      <template #action="{ scope }">
        <button-grp :actions="buttons" :scope="scope" />
      </template>
    </cu-table>
    <cu-dialog width="500px" :title="form.operType ? '新增' : '修改'" :visible="dlgVisible" @ok="handleOk" @cancel="handleCancel">
      <cu-form :form-items="fieldData" ref="editForm" :span="24"></cu-form>
    </cu-dialog>
  </div>
</template>
