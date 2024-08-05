<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import {
  VipMonthCarList,
  uploadImage,
  addVipCar,
  editVipCar,
  editVipCarStatus,
  delCar,
  audit,
} from "@/api/vip/vipCar";
import { MCarDataFace } from "@/interface/mTicket";
import {
  tCarType,
  plateType,
  carTypeList,
  carTypeMap,
  carTypeMap1,
  carPropertiesList,
} from "@/api/cfg";
import { refdata } from "@/hooks/refdata";
import { message, Modal } from "@/utils/ui";

const loading = ref(false);
const dlgVisible = ref(false);
const isShow = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "会员编号",
    propName: "vipNo",
  },
  {
    label: "车辆类型",
    propName: "carType",
    options: carTypeList,
    width: "100px",
  },
  {
    label: "状态",
    propName: "status",
    options: tCarType,
    width: "100px",
  },
  {
    label: "车牌号码",
    propName: "plateNo",
  },
  {
    label: "车牌颜色",
    propName: "plateType",
    options: plateType,
    width: "100px",
  },
  {
    label: "车辆性质",
    propName: "carProperties",
    options: carPropertiesList,
  },
  {
    label: "分类",
    propName: "isMonthCar",
    options: carTypeMap,
  },
  {
    label: "更新时间",
    propName: "updTime",
  },
]);

const searchFiled = refdata.itemsRef([
  {
    inputProps: {},
    label: "车牌号",
    propName: "plateNo",
    placeholder: "请填写车牌号",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    options: tCarType,
    placeholder: "请选择状态",
  },
  {
    selectProps: {},
    label: "车牌颜色",
    propName: "plateType",
    options: plateType,
    placeholder: "请选择车牌颜色",
  },
  {
    selectProps: {},
    label: "车辆类型",
    propName: "carType",
    options: carTypeList,
    placeholder: "请选择车辆类型",
  },
  {
    selectProps: {},
    label: "车辆性质",
    propName: "carProperties",
    options: carPropertiesList,
    placeholder: "请选择车辆性质",
  },
  {
    selectProps: {},
    label: "分类",
    propName: "isMonthCar",
    options: carTypeMap,
    placeholder: "请选择分类",
  },
]);

const fieldData = refdata.itemsRef([
  {
    selectProps: {},
    label: "分类",
    propName: "isMonthCar",
    placeholder: "请选择分类",
    options: carTypeMap1,
    rules: [
      {
        required: true,
        message: "请选择分类",
      },
    ],
    span: 12,
  },
  {
    label: "车牌号码",
    propName: "plateNo",
    placeholder: "请输入车牌号码",
    rules: [
      {
        required: true,
        message: "请输入车牌号码",
      },
    ],
    span: 12,
  },
  {
    selectProps: {},
    label: "车牌颜色",
    propName: "plateType",
    placeholder: "请选择车牌颜色",
    options: plateType,
    rules: [
      {
        required: true,
        message: "请选择车牌颜色",
      },
    ],
    span: 12,
  },
  {
    selectProps: {},
    label: "车辆类型",
    propName: "carType",
    placeholder: "请选择车辆类型",
    options: carTypeList,
    rules: [
      {
        required: true,
        message: "请选择车辆类型",
      },
    ],
    span: 12,
  },
  {
    label: "苏通卡号",
    propName: "cardNumber",
    placeholder: "请输入苏通卡号",
    maxlength: 20,
    rules: [
      {
        required: true,
        message: "请输入苏通卡号",
      },
    ],
    span: 12,
  },
  {
    selectProps: {},
    label: "车辆性质",
    propName: "carProperties",
    placeholder: "请选择车辆性质",
    options: carPropertiesList,
    rules: [
      {
        required: true,
        message: "请选择车辆性质",
      },
    ],
    span: 12,
  },
  {
    label: "联系人姓名",
    propName: "linkMan",
    placeholder: "请输入联系人姓名",
    rules: [
      {
        required: true,
        message: "请输入联系人姓名",
      },
    ],
    span: 12,
  },
  {
    label: "联系人电话",
    propName: "mobilePhone",
    placeholder: "请输入联系人电话",
    rules: [
      {
        required: true,
        message: "请输入联系人电话",
      },
    ],
    span: 12,
  },
  {
    label: "联系人地址",
    propName: "address",
    placeholder: "请输入联系人地址",
    rules: [
      {
        required: true,
        message: "请输入联系人地址",
      },
    ],
    span: 24,
  },
  {
    label: "初审意见",
    propName: "auditRemarkFirst",
    span: 12,
    visible: (scope: any) => {
      if (!form.value.operType) {
        return (
          scope.status == "0" || scope.status == "2" || scope.status == "3"
        );
        // if (scope.status == "0" || scope.status == "2" || scope.status == "3") {
        //   return true;
        // }else{
        //   return false
        // }
      } else {
        return false;
      }
    },
  },
  {
    label: "复审意见",
    propName: "auditRemarkSecond",
    span: 12,
    visible: (scope: any) => {
      if (!form.value.operType) {
        return (
          scope.status == "0" || scope.status == "2" || scope.status == "3"
        );
        // if (scope.status == "0" || scope.status == "2" || scope.status == "3") {
        //   return true;
        // }else{
        //   return false
        // }
      } else {
        return false;
      }
    },
  },
  {
    uploadProps: {
      uploadMethod: uploadImage,
      listType: "picture-card",
      showFileList: true,
      maxCount: 1,
    },
    label: "身份证",
    propName: "idCard",
    placeholder: "请上传身份证",
    rules: [
      {
        required: true,
        message: "请上传身份证",
      },
    ],
    span: 24,
  },
  {
    uploadProps: {
      uploadMethod: uploadImage,
      listType: "picture-card",
      showFileList: true,
      maxCount: 1,
    },
    label: "户口本",
    propName: "householdRegistrationBook",
    placeholder: "请上传户口本",
    rules: [
      {
        required: true,
        message: "请上传户口本",
      },
    ],
    span: 24,
  },
  {
    uploadProps: {
      uploadMethod: uploadImage,
      maxCount: 2,
      listType: "banner",
      showFileList: false,
      multiple: true,
      imgWidth: 200,
      imgHeight: 200,
    },
    label: "行驶证",
    propName: "vehicleLicenceDisc",
    placeholder: "请上传行驶证",
    rules: [
      {
        required: true,
        message: "请上传行驶证",
      },
    ],
    span: 24,
  },
  {
    uploadProps: {
      uploadMethod: uploadImage,
      listType: "picture-card",
      showFileList: true,
      maxCount: 1,
    },
    label: "营业执照",
    propName: "businessLicense",
    span: 24,
  },
  {
    uploadProps: {
      uploadMethod: uploadImage,
      listType: "picture-card",
      showFileList: true,
      maxCount: 1,
    },
    label: "租赁合同",
    propName: "leaseContract",
    span: 24,
  },
  {
    uploadProps: {
      uploadMethod: uploadImage,
      maxCount: 5,
      listType: "banner",
      showFileList: false,
      multiple: true,
      imgWidth: 200,
      imgHeight: 200,
    },
    label: "其他",
    propName: "otherImg",
    span: 24,
  },
  {
    inputProps: {
      type: "textarea",
      textRows: 3,
    },
    label: "审核意见", // 控件显示的文本
    propName: "auditRemark",
    placeholder: "请输入审核意见", // 默认控件的空值文本
    visible: (scope: any) => {
      return scope.status == "0" || scope.status == "3";
    },
  },
]);

const tableData = ref([] as MCarDataFace[]);
let seach = ref({} as { [key: string]: any });
const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);
const detailForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await VipMonthCarList<MCarDataFace>(seach.value, params);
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

function add() {
  fieldData.value.forEach((item) => {
    item.disabled = false;
  });
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  dlgVisible.value = true;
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

function editFormChange(queryParams: MCarDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    addVipCar(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editVipCar(params).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

function edit(row: MCarDataFace) {
  fieldData.value.forEach((item) => {
    if (
      item.propName == "auditRemarkSecond" ||
      item.propName == "auditRemarkFirst"
    ) {
      item.disabled = true;
    } else {
      item.disabled = false;
    }
  });
  let {
    id,
    isMonthCar,
    plateNo,
    plateType,
    carType,
    cardNumber,
    carProperties,
    linkMan,
    mobilePhone,
    address,
    idCard,
    householdRegistrationBook,
    vehicleLicenceDisc,
    businessLicense,
    leaseContract,
    otherImg,
    auditRemarkFirst,
    auditRemarkSecond,
    status,
  } = row;
  form.value = {
    operType: false,
  };
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        id,
        isMonthCar,
        plateNo,
        plateType,
        carType,
        cardNumber,
        carProperties,
        linkMan,
        mobilePhone,
        address,
        idCard,
        householdRegistrationBook,
        vehicleLicenceDisc,
        businessLicense,
        leaseContract,
        otherImg,
        auditRemarkFirst,
        auditRemarkSecond,
        status,
      });
    }
  });
}

function check(row: MCarDataFace) {
  fieldData.value.forEach((item) => {
    if (item.propName != "auditRemark") {
      item.disabled = true;
    }
  });
  let {
    id,
    isMonthCar,
    plateNo,
    plateType,
    carType,
    cardNumber,
    carProperties,
    linkMan,
    mobilePhone,
    address,
    idCard,
    householdRegistrationBook,
    vehicleLicenceDisc,
    businessLicense,
    leaseContract,
    otherImg,
    status,
    auditRemarkFirst,
    auditRemarkSecond,
  } = row;
  form.value = {
    operType: false,
  };
  isShow.value = true;
  nextTick(() => {
    if (detailForm.value) {
      detailForm.value.setFormVal({
        id,
        isMonthCar,
        plateNo,
        plateType,
        carType,
        cardNumber,
        carProperties,
        linkMan,
        mobilePhone,
        address,
        idCard,
        householdRegistrationBook,
        vehicleLicenceDisc,
        businessLicense,
        leaseContract,
        otherImg,
        status,
        auditRemarkFirst,
        auditRemarkSecond,
      });
    }
  });
}

//删除操作
function del(row: MCarDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delCar(row.id).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

function unBind(row: MCarDataFace) {
  Modal.confirm({
    title: "是否解绑车辆？",
    ext: {
      showConfirmButton: "VipMonthCar:editVipCarStatus",
    },
    onOk() {
      editVipCarStatus({ id: row.id }).then(() => {
        message.success("解绑成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

function handleNoPass() {
  if (detailForm.value) {
    detailForm.value.resetForm();
  }
  isShow.value = false;
}

const isFlag = ref("");
function handlePass() {
  if (detailForm.value) {
    isFlag.value = "1";
    detailForm.value.submitForm(shenheFormChange);
  }
  console.log(isFlag.value);
}

function failShenhe() {
  if (detailForm.value) {
    isFlag.value = "2";
    detailForm.value.submitForm(shenheFormChange);
  }
}

function shenheFormChange(queryParams: MCarDataFace) {
  if (!queryParams) {
    return;
  }
  if (isFlag.value == "2") {
    if (!queryParams.auditRemark) {
      message.error("请输入审核意见");
      return;
    }
  }
  let params = {
    id: queryParams.id,
    statusStr: isFlag.value,
    auditRemark: queryParams.auditRemark,
  };
  audit(params).then(() => {
    message.success("操作成功");
    setTimeout(() => {
      isShow.value = false;
      isFlag.value = "";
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
      name="VipMonthCar:select"
    >
      <cu-button name="carManage:add" type="primary" @click="add">
        新 增
      </cu-button>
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
            @click="edit(scope)"
            size="small"
            shape="round"
            name="carManage:edit"
            iconName="edit"
            color="blue"
            v-if="scope.status == '2' && !scope.vipNo"
          >
          </cu-button>
          <cu-button
            @click="unBind(scope)"
            size="small"
            shape="round"
            name="carManage:unBind"
            label="解绑"
            color="blue"
            v-if="scope.status != '2' && !scope.vipNo"
          >
          </cu-button>
          <cu-button
            @click="check(scope)"
            size="small"
            shape="round"
            name="carManage:check1"
            v-if="scope.status == '0'"
            label="初审"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="check(scope)"
            size="small"
            shape="round"
            name="carManage:check2"
            v-if="scope.status == '3'"
            label="复审"
            color="blue"
          >
          </cu-button>
          <!-- <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="carManage:del"
            iconName="del"
            color="red"
          >
          </cu-button> -->
        </button-grp>
      </template>
    </cu-table>

    <cu-dialog
      width="800px"
      :title="form.operType ? '新增' : '修改'"
      :visible="dlgVisible"
      @ok="handleOk"
      @cancel="handleCancel"
      :okName="
        form.operType ? 'VipMonthCar:addVipCar' : 'VipMonthCar:editVipCar'
      "
    >
      <cu-form
        :form-items="fieldData"
        ref="editForm"
        :span="24"
        labelWidth="150px"
      >
      </cu-form>
    </cu-dialog>

    <cu-dialog
      width="800px"
      title="车辆详情"
      :visible="isShow"
      @cancel="handleNoPass"
      @ok="handlePass"
      @slotFun="failShenhe"
      cancelText=""
      okText="审核通过"
      slotFunText="审核不通过"
      okName="VipMonthCar:audit"
      slotName="VipMonthCar:audit"
    >
      <cu-form
        :form-items="fieldData"
        ref="detailForm"
        :span="24"
        labelWidth="150px"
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
