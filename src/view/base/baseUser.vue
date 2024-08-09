<script lang="ts" setup>
import { onMounted, ref, nextTick, onUpdated } from "vue";
import {
  getUserList,
  addUser,
  editUser,
  getRoleByOrg,
  getUserInfo,
  resetUserPwd,
  delUser,
  addAuth,
  editAuth,
  getAuth,
  getWechatCode,
  bindWechat,
  upload,
  uploadExit,
} from "@/api/base/user";
import {
  mchFace,
  queryParamsFace,
  userInfoFace,
} from "@/interface/baseuserFace";
import { DataFace as roleDataFace } from "@/interface/roleFace";
import { PaginationFace, FormItemFace } from "@/components/types/uiFace";
import { message, Modal } from "@/utils/ui";
import { refdata } from "@/hooks/refdata";
import {
  getCanteenList,
  getBankList,
  getShopList,
  getWxElem,
} from "@/api/canteenManage/affairCardSum";
import { downloadTemp } from "@/api/export/xls";
import { canteenListFace } from "@/interface/canteen";
import { lssuBankDataFace } from "@/interface/merchant";
import { ShopDataFace } from "@/interface/merchant";
import { Md5 } from "ts-md5";
import { useRoute } from "vue-router";

const loading = ref(false);
const route = useRoute();
const dlgVisible = ref(false);
const canteenKeys = ref([] as string[]);
const bankKeys = ref([] as string[]);
const shopKeys = ref([] as string[]);
const wxElemKeys = ref([] as string[]);
const departId = ref("");
const canteenOptions: any = ref([]);
const bankOptions: any = ref([]);
const shopOptions: any = ref([]);
const wxElemOptions: any = ref([]);
const isFlag = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "登录账号",
    propName: "loginName",
    copy: true,
  },
  {
    label: "机构",
    propName: "orgName",
    propCode: "orgCode",
    width: "220px",
  },

  {
    label: "姓名",
    propName: "realName",
  },
  {
    label: "启用状态",
    propName: "status",
    // switchProps:{
    //     change:'statusChg'
    // },
    slot: "status",
  },
  {
    label: "初始密码",
    propName: "pciInitPwd",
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
    onChange: changeRoles,
  },
  {
    label: "登录账号", // 控件显示的文本
    propName: "loginName",
    placeholder: "请输入登录账号", // 默认控件的空值文本
    rules: [
      {
        required: true,
        message: "请输入登录账号",
      },
    ],
  },
  {
    label: "姓名", // 控件显示的文本
    propName: "realName",
    placeholder: "请输入姓名", // 默认控件的空值文本
    rules: [
      {
        required: true,
        message: "请输入姓名",
      },
    ],
  },
  {
    label: "退款密码",
    propName: "tellerPwd",
    placeholder: "请输入退款密码",
    type: "password",
    maxlength: 8,
  },
  {
    inputProps: {
      type: "textarea",
      textRows: 3,
    },
    label: "备注", // 控件显示的文本
    propName: "memo",
    placeholder: "请输入备注", // 默认控件的空值文本
    // rules: [
    //   {
    //     required: true,
    //     message: '请输入银行编号',
    //   },
    // ],
  },
  {
    label: "角色", // 控件显示的文本
    propName: "roleIds",
    defaultValue: [],
    checkGrpProps: {},
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: "机构",
    propName: "orgCode",
    orgSelect: {},
    placeholder: "请选择机构名称",
    span: 12,
  },
  {
    inputProps: {}, // 控件类型
    label: "", // 控件显示的文本
    propName: "loginName",
    placeholder: "请填写登录账号",
    width: "200px",
  },
]);
const authData = refdata.itemsRef([
  {
    autoProps: {},
    label: "食堂",
    propName: "canteenNo",
    placeholder: "请选择食堂",
    options: canteenOptions,
    onSelect: canteenSelect,
  },
  {
    autoProps: {},
    label: "钱包",
    propName: "bankId",
    placeholder: "请选择钱包",
    options: bankOptions,
    onSelect: bankSelect,
  },
  {
    autoProps: {},
    label: "门店",
    propName: "shopNo",
    placeholder: "请选择门店",
    options: shopOptions,
    onSelect: shopSelect,
  },
  {
    autoProps: {},
    label: "微信权限",
    propName: "wxElem",
    placeholder: "请选择微信权限",
    options: wxElemOptions,
    onSelect: wxElemSelect,
  },
  {
    label: "党支部",
    departmentSelect: {},
    propName: "departId",
    placeholder: "请选择党支部",
    onSelect: departmentSelect,
  },
  {
    divider: {},
  },
  {
    tags: {},
    label: "食堂",
    options: canteenKeys,
    onClose: handleClose,
  },
  {
    tags: {},
    label: "钱包",
    options: bankKeys,
    onClose: handleClose,
  },
  {
    tags: {},
    label: "门店",
    options: shopKeys,
    onClose: handleClose,
  },
  {
    tags: {},
    label: "微信权限",
    options: wxElemKeys,
    onClose: handleClose,
  },
]);

let userStatus: any = [
  { value: 0, label: "初始" },
  { value: 1, label: "启用", active: true },
  { value: 2, label: "禁用" },
];
const tableData = ref([] as userInfoFace[]);
const form = refdata.formOper();
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);
const authForm = ref<null | HTMLFormElement>(null);
/**
 * 获取数据相关
 * start
 */
async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await getUserList<userInfoFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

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
  if (params.tellerPwd) {
    params.tellerPwd = Md5.hashStr(params.tellerPwd);
  }
  if (form.value.operType) {
    addUser(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editUser(params).then((res) => {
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
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode" || item.propName == "loginName") {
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
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode" || item.propName == "loginName") {
      item.disabled = true;
    }
  });
  let { userId, orgCode, loginName, realName, memo, tellerPwd } = row;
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
      editForm.value.setFormVal({
        loginName,
        realName,
        orgCode,
        roleIds,
        memo,
        tellerPwd,
      });
    }
  });
}
function del(row: userInfoFace) {
  Modal.confirm({
    title: "确定删除用户【" + row.loginName + "】？",
    ext: {
      showConfirmButton: "baseUser:delUser",
    },
    onOk() {
      delUser({ userId: row.userId }).then(() => {
        message.success("删除成功");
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
    message.success("修改成功");
  });
}
function statusChange(row: userInfoFace, index: number) {
  let status = row.status == 1 ? 2 : 1;
  row.status = status;
  editUser(row).then(() => {
    message.success("修改成功");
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
    title: "确定重置【" + row.loginName + "】的密码？",
    ext: {
      showConfirmButton: "baseUser:resetPwd",
    },
    onOk() {
      resetUserPwd({ userId: row.userId }).then((res) => {
        message.success("重置成功");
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
  let roleItem = fieldData.value.find((item) => {
    return item.propName == "roleIds";
  });
  if (roleItem) {
    roleItem.options = roles.map((item) => {
      return { label: item.roleName, value: item.roleId };
    });
  }
}

const isAdd = ref(true);
const authId = ref("");
const isShow = ref(false);
const memberInfo: any = ref(null);
async function auth(row: userInfoFace) {
  isShow.value = true;
  memberInfo.value = row;
  await getAllCanteen(row.userId);
  await getAllBank(row.userId);
  await getAllShop(row.userId);
  await getAllWxElem(row.userId);
  await getAllList(row.userId);
}

async function getAllList(val: string) {
  let data: any = await getAuth(val);
  if (data == null) {
    isAdd.value = true;
    authId.value = "";
    bankKeys.value = [];
    canteenKeys.value = [];
    shopKeys.value = [];
    departId.value = "";
    nextTick(() => {
      if (authForm.value) {
        authForm.value.setFormVal({
          departId: "",
        });
      }
    });
  } else {
    isAdd.value = false;
    authId.value = data.id;
    departId.value = data.departId;
    if (data.bankId) {
      bankKeys.value = findObjectsById(bankOptions.value, data.bankId);
    }
    if (data.canteenId) {
      canteenKeys.value = findObjectsById(canteenOptions.value, data.canteenId);
    }
    if (data.shopId) {
      shopKeys.value = findObjectsById(shopOptions.value, data.shopId);
    }
    if (data.wxElem) {
      wxElemKeys.value = findObjectsById(wxElemOptions.value, data.wxElem);
    }
    nextTick(() => {
      if (authForm.value) {
        authForm.value.setFormVal({
          departId: data.departId,
        });
      }
    });
  }
}

function findObjectsById(arr: any, jsonStr: string) {
  const idArr = jsonStr.split(",");
  const resultArr: any = [];
  for (let i = 0; i < arr.length; i++) {
    if (idArr.includes(arr[i].value)) {
      resultArr.push(arr[i]);
    }
  }
  return resultArr;
}

async function getAllCanteen(val: string) {
  let data: any = await getCanteenList<canteenListFace>({ userId: val });
  canteenOptions.value = data.map((item: any) => {
    return {
      label: item.canteenName,
      value: item.canteenNo,
    };
  });
}

async function getAllBank(val: string) {
  let data: any = await getBankList<lssuBankDataFace>({ userId: val });
  bankOptions.value = data.map((item: any) => {
    return {
      label: item.walletName,
      value: item.bankId,
    };
  });
}

async function getAllShop(val: string) {
  let data: any = await getShopList<ShopDataFace>({ userId: val });
  shopOptions.value = data.map((item: any) => {
    return {
      label: item.shopName,
      value: item.shopNo,
    };
  });
}

async function getAllWxElem(val: string) {
  let data: any = await getWxElem({ userId: val });
  wxElemOptions.value = data.map((item: any) => {
    return {
      label: item.name,
      value: item.code,
    };
  });
}

function canteenSelect(item: any) {
  // 检查新数组中是否已存在相同的数据
  const existingItem = canteenKeys.value.find(
    (newItem: any) => newItem.value === item.value
  );
  if (!existingItem) {
    canteenKeys.value.push(item);
  }
}
function bankSelect(item: any) {
  // 检查新数组中是否已存在相同的数据
  const existingItem = bankKeys.value.find(
    (newItem: any) => newItem.value === item.value
  );
  if (!existingItem) {
    bankKeys.value.push(item);
  }
}
function shopSelect(item: any) {
  // 检查新数组中是否已存在相同的数据
  const existingItem = shopKeys.value.find(
    (newItem: any) => newItem.value === item.value
  );
  if (!existingItem) {
    shopKeys.value.push(item);
  }
}
function wxElemSelect(item: any) {
  // 检查新数组中是否已存在相同的数据
  const existingItem = wxElemKeys.value.find(
    (newItem: any) => newItem.value === item.value
  );
  if (!existingItem) {
    wxElemKeys.value.push(item);
  }
}

function departmentSelect(item: any) {
  console.log("item", item);

  departId.value = item;
}

function handleClose(item: any, options: []) {
  const index = options.findIndex(
    (newItem: any) => newItem.value === item.value
  );
  if (index !== -1) {
    options.splice(index, 1);
  }
}

function authCancel() {
  if (authForm.value) {
    authForm.value.resetForm();
  }
  isShow.value = false;
}

function authOk() {
  const canteen = canteenKeys.value.map((item: any) => item.value).join(",");
  const bank = bankKeys.value.map((item: any) => item.value).join(",");
  const shop = shopKeys.value.map((item: any) => item.value).join(",");
  const wxElem = wxElemKeys.value.map((item: any) => item.value).join(",");
  let params: any = {
    userId: memberInfo.value.userId,
    canteenId: canteen,
    bankId: bank,
    shopId: shop,
    wxElem: wxElem,
    departId: departId.value,
  };
  if (isAdd.value) {
    addAuth(params).then((res) => {
      isShow.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    params.id = authId.value;
    editAuth(authId.value, params).then((res) => {
      isShow.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

async function wxAuth(row: userInfoFace) {
  const result = await getWechatCode(row.userId);
  nextTick(() => {
    isFlag.value = true;
    //@ts-ignore
    window.WxLogin({
      id: "wxAuthCode",
      appid: result,
      scope: "snsapi_login",
      redirect_uri: encodeURIComponent(
        "https://meilin.cinlet.cn/estate-admin/#/login?appId=" +
          result +
          "&userId=" +
          row.userId
      ),
      href: "data:text/css;base64,LmltcG93ZXJCb3ggLnRpdGxlIHsKIGRpc3BsYXk6IG5vbmU7Cn0KLmltcG93ZXJCb3ggLnN0YXR1cy5zdGF0dXNfYnJvd3NlciB7CiBkaXNwbGF5OiBub25lOwp9Ci5pbXBvd2VyQm94IC5xcmNvZGUgewogYm9yZGVyOiBub25lOwogd2lkdGg6IDIwMHB4OwogaGVpZ2h0OiAyMDBweDsKIG1hcmdpbi10b3A6IDBweDsKfQoKLmltcG93ZXJCb3ggLmluZm97CiBkaXNwbGF5OiBub25lCn0=",
    });
  });
}

onUpdated(() => {
  const { code, appId, userId } = route.query;
  if (code && appId && userId) {
    let params = {
      userId: userId,
      appId: appId,
      authCode: code,
    };
    bindWechat(params).then(() => {
      message.success("绑定成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
});

function downTmpXls() {
  downloadTemp("baseUserImport", "用户批量导入模版");
}

function downTmpXlsOnce() {
  downloadTemp("UserCheckPwdImport", "初次密码批量导入模版");
}

function batchAdd(uploadInfo: any) {
  const file = uploadInfo.file;
  const formData = new FormData();
  formData.append("file", file); // uploadFileNames
  let params = {};
  upload(formData, params).then((res) => {
    message.success("上传成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

function batchEditOnce(uploadInfo: any) {
  const file = uploadInfo.file;
  const formData = new FormData();
  formData.append("file", file); // uploadFileNames
  let params = {};
  uploadExit(formData, params).then((res) => {
    message.success("上传成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

const buttons = [
  {
    name: "baseUser:edit",
    label: "修改",
    onClick: edit,
    color: "blue",
    shape: "round",
    iconName: "edit",
  },
  {
    name: "baseUser:reset",
    label: "重置密码",
    onClick: resetPwd,
    shape: "round",
    iconName: "password",
  },
  {
    name: "baseUser:auth",
    label: "数据权限",
    onClick: auth,
    shape: "round",
    iconName: "memberAuth",
  },
  {
    name: "baseUser:wechatCode",
    label: "微信授权",
    onClick: wxAuth,
    shape: "round",
    iconName: "wxAuth",
  },
  {
    name: "baseUser:del",
    label: "删除",
    onClick: del,
    color: "red",
    shape: "round",
    iconName: "del",
    disabled: (scope: any) => {
      return scope.userId === "root";
    },
  },
];
</script>

<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange">
      <cu-button name="baseUser:add" type="primary" @click="add">
        新 增
      </cu-button>
      <cu-button name="baseUser:download" @click="downTmpXls">
        下载模板
      </cu-button>
      <el-upload
        class="upload-demo"
        action=""
        :http-request="batchAdd"
        :show-file-list="false"
        style="float: left"
      >
        <cu-button size="small" type="primary" name="baseUser:batchAddUser"
          >批量新增</cu-button
        >
      </el-upload>
      <cu-button name="baseUser:downloadOnce" @click="downTmpXlsOnce">
        初次密码模板
      </cu-button>
      <el-upload
        class="upload-demo"
        action=""
        :http-request="batchEditOnce"
        :show-file-list="false"
        style="float: left"
      >
        <cu-button size="small" type="primary" name="baseUser:batchChOnePwd"
          >批量修改初次密码</cu-button
        >
      </el-upload>
    </cu-action>

    <cu-table
      actionWidth="120px"
      :dataList="tableData"
      :columns="tableCols"
      :pagination="pageOptions"
      :loading="loading"
      @pagechange="getTableData"
    >
      <template #status="{ scope }">
        <cu-switch
          :options="userStatus"
          :value="scope.status"
          :scope="scope"
          @change="statusChg"
          name="baseUser:edit"
          :disabled="scope.userId === 'root'"
        />
      </template>
      <template #action="{ scope }">
        <cu-popup :actions="buttons" :scope="scope"></cu-popup>
      </template>
    </cu-table>
    <cu-dialog
      width="500px"
      :title="form.operType ? '新增' : '修改'"
      :visible="dlgVisible"
      @ok="handleOk"
      @cancel="handleCancel"
      :okName="form.operType ? 'baseUser:addUser' : 'baseUser:updateUser'"
    >
      <cu-form :form-items="fieldData" ref="editForm" :span="24"></cu-form>
    </cu-dialog>
    <cu-dialog
      width="500px"
      title="数据权限"
      :visible="isShow"
      @ok="authOk"
      @cancel="authCancel"
    >
      <cu-form :form-items="authData" ref="authForm" :span="24"></cu-form>
    </cu-dialog>
    <div class="weChat-qrCode" id="wxAuthCode" v-show="isFlag"></div>
  </div>
</template>
