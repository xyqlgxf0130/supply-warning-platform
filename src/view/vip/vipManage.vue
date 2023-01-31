<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue';
import { refdata } from '@/hooks/refdata';
import { vipType, vipstatus, idType, sexStr, vipLevels, companyTypes } from '@/api/cfg';
import { vipInfoList, addVip, ToCompanyVip } from '@/api/vip/vipManage';
import { vipInfoFace } from '@/interface/vip';
import { message, Modal } from '@/utils/ui';

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: '机构',
    propName: 'orgCode',
    propCode: 'orgName',
    width: '200px',
  },
  // {
  //   label: "会员名称",
  //   propName: "vipName",
  // },
  {
    label: '手机号',
    propName: 'mobilePhone',
    width: '200px',
  },
  {
    label: '会员编号',
    propName: 'vipNo',
    width: '200px',
  },
  {
    label: '会员类型',
    propName: 'vipType',
    options: vipType,
  },
  {
    label: '企业会员',
    propName: 'companyType',
    options: companyTypes,
  },
  {
    label: '会员等级',
    propName: 'vipLevel',
    options: vipLevels,
  },
  // {
  //   label: "证件类型",
  //   propName: "idType",
  //   options: idType,
  // },
  // {
  //   label: "证件编号",
  //   propName: "idNum",
  //   width: "150px",
  // },
  {
    label: '昵称',
    propName: 'nickName',
    width: '200px',
  },
  // {
  //   label: "电子邮箱",
  //   propName: "email",
  // },
  // {
  //   label: "性别",
  //   propName: "sex",
  //   options: sexStr,
  // },
  // {
  //   label: "头像地址",
  //   propName: "avatarUrl",
  // },
  // {
  //   label: "会员状态",
  //   propName: "status",
  //   options: vipstatus,
  // },
  // {
  //   label: "推荐人编号",
  //   propName: "vipRec",
  // },
  {
    label: '备注',
    propName: 'remark',
    width: '200px',
  },
  {
    label: 'openId',
    propName: 'openId',
  },
  // {
  //   label: "更新人",
  //   propName: "updName",
  // },
  {
    label: '更新时间',
    propName: 'updTime',
    width: '180px',
  },
]);
const fieldData = refdata.itemsRef([
  {
    label: '开卡机构号',
    orgSelect: {},
    propName: 'orgCode',
    placeholder: '请选择开卡机构号',
    rules: [
      {
        required: true,
        message: '请选择开卡机构号',
      },
    ],
    replaceFields: {
      children: 'children',
      label: 'orgName',
      key: 'id',
      value: 'orgCode',
    },
    span: 24,
  },
  {
    inputProps: {},
    label: '手机号',
    propName: 'mobilePhone',
    placeholder: '请选择活动名称',
    span: 24,
    rules: [
      {
        required: true,
        message: '请选择活动名称',
      },
    ],
  },
  {
    selectProps: {},
    label: '会员等级',
    propName: 'vipLevel',
    placeholder: '请选择会员等级',
    options: vipLevels,
    defaultValue: '1',
    span: 24,
    rules: [
      {
        required: true,
        message: '请选择会员等级',
      },
    ],
  },
  {
    selectProps: {},
    label: '企业会员',
    propName: 'companyType',
    options: companyTypes,
    defaultValue: '1',
    placeholder: '请选择活动名称',
    span: 24,
    rules: [
      {
        required: true,
        message: '请选择活动名称',
      },
    ],
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: '机构',
    orgSelect: {},
    propName: 'orgCode',
    placeholder: '请选择机构',
  },
  {
    inputProps: {},
    label: '会员编号',
    propName: 'vipNo',
    placeholder: '请填写会员编号',
  },
  {
    inputProps: {},
    label: '手机号',
    propName: 'mobilePhone',
    placeholder: '请填写手机号',
  },
  {
    selectProps: {},
    label: '会员类型',
    propName: 'vipType',
    options: vipType,
    placeholder: '请选择会员类型',
  },
  {
    inputProps: {},
    label: '推荐人编号',
    propName: 'vipRec',
    placeholder: '请填写推荐人编号',
  },
  {
    selectProps: {},
    label: '会员状态',
    propName: 'status',
    options: vipstatus,
    placeholder: '请选择会员状态',
  },
  {
    inputProps: {},
    label: '会员名称',
    propName: 'vipName',
    placeholder: '请填写会员名称',
  },
  {
    selectProps: {},
    label: '证件类型',
    propName: 'idType',
    options: idType,
    placeholder: '请选择证件类型',
  },
  {
    inputProps: {},
    label: '证件编号',
    propName: 'idNum',
    placeholder: '请填写证件编号',
  },
  {
    selectProps: {},
    label: '性别',
    propName: 'sex',
    options: sexStr,
    placeholder: '请选择性别',
  },
]);

const tableData = ref([] as vipInfoFace[]);
const form = ref({} as vipInfoFace);
let search = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await vipInfoList<vipInfoFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: vipInfoFace) {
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
 * 浮窗提交和取消操作
 * start
 */
function onFormListChange(queryParams: vipInfoFace) {
  if (!queryParams) {
    return;
  }
  console.log('params', queryParams);
  let params = Object.assign(queryParams, form.value);

  if (form.value.editType) {
    console.log('修改');
    // editMktAct(params.actId, params).then(res => {
    //   message.success('修改成功');
    //   setTimeout(() => {
    //     router.push({
    //       path: '/mkt-act-detail',
    //       query: {
    //         actId: actId,
    //         visible: 1,
    //       },
    //     });
    //   }, 1000);
    // });
  } else {
    addVip(params).then((res: any) => {
      message.success('新增成功');
      dlgVisible.value = false;
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

function handleOk(e: HTMLElement) {
  //启动from表单里的提交editFormChange回调处理方法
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

function add() {
  fieldData.value.forEach(item => {
    if (item.propName == 'orgCode') {
      item.disabled = false;
    }
  });
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.editType = false;
  dlgVisible.value = true;
}
/**
 * 浮窗提交和取消操作
 * end
 */

//转企业微信

type Key = string | number;
const selectedRowKeys = ref([] as Key[]);
function onSelectChange(selectedKeys: Key[]) {
  console.log('element... changed: ', selectedKeys);
  selectedRowKeys.value = selectedKeys;
}
function turnWeCom() {
  if (selectedRowKeys.value.length == 0) {
    message.error('请选择要转换的会员信息');
    return false;
  }
  ToCompanyVip(selectedRowKeys.value).then(res => {
    message.success('转换成功');
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}
</script>

<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange" ref="searchForm">
      <cu-button name="vipManage:add" type="primary" @click="add"> + 新增 </cu-button>
      <cu-button name="vipManage:check" @click="turnWeCom"> 企业微信 </cu-button>
    </cu-action>
    <cu-table showCheckbox :columns="tableCols" actionWidth="120px" :dataList="tableData" :pagination="pageOptions" :loading="loading" :defaultExpandAll="true" @pagechange="getTableData" @select-change="onSelectChange" rowKey="vipNo"> </cu-table>
    <cu-dialog :title="form.editType ? '修改' : '新增'" :visible="dlgVisible" @ok="handleOk" @cancel="handleCancel" width="600px">
      <cu-form :form-items="fieldData" ref="editForm" :span="24" labelWidth="150px" btnHidden> </cu-form>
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
