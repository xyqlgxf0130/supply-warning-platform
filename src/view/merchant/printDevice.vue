<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue';
import { refdata } from '@/hooks/refdata';
import { printDeviceList, editPrintDevice, addPrintDevice, delPrintDevice } from '@/api/merchant/printDevice';
import { PrintDeviceDataFace } from '@/interface/merchant';
import { message, Modal } from '@/utils/ui';

const loading = ref(false);
const type = ref('list')
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const cardCol = refdata.columnsRef([
  {
    label: '机构',
    propName: 'orgCode',
    propCode: 'orgName',
    width: '200px',
  },
  {
    label: '商户编号',
    propName: 'mchNo',
    width: '190px',
  },
  {
    label: '门店编号',
    propName: 'shopNo',
    width: '110px',
  },
  {
    label: '播报类型',
    propName: 'printType',
    width: '100px',
  },
  {
    label: '播报接口',
    propName: 'printMethod',
    width: '100px',
  },
  {
    label: '语音播报打印设备id',
    propName: 'deviceId',
    width: '160px',
  }
]);
const tableCols = refdata.columnsRef([
  {
    label: '机构',
    propName: 'orgCode',
    propCode: 'orgName',
    width: '200px',
  },
  {
    label: '商户编号',
    propName: 'mchNo',
    width: '190px',
  },
  {
    label: '门店编号',
    propName: 'shopNo',
    width: '110px',
  },
  {
    label: '播报类型',
    propName: 'printType',
    width: '100px',
  },
  {
    label: '播报接口',
    propName: 'printMethod',
    width: '100px',
  },
  {
    label: '语音播报打印设备id',
    propName: 'deviceId',
    width: '160px',
  },
  {
    label: '语音播报用户id',
    propName: 'printUserId',
    width: '130px',
  },
  {
    label: '语音播报token',
    propName: 'printToken',
    width: '130px',
  },
  {
    label: '语音播报音量',
    propName: 'printVol',
    width: '120px',
  },
  {
    label: '打印页数',
    propName: 'printCnt',
    width: '100px',
  },
  {
    label: '语音播报收款消息后缀',
    propName: 'printSuffix',
    width: '180px',
  },
  {
    label: '语音播报打印模式',
    propName: 'printContext',
    width: '150px',
  },
  {
    label: '更新时间',
    propName: 'updTime',
    width: '160px',
  },
  {
    label: '更新人',
    propName: 'updName',
    width: '100px',
  },
]);
const fieldData = refdata.itemsRef([
  {
    label: '机构名称',
    orgSelect: {},
    propName: 'orgCode',
    placeholder: '请选择机构名称',
    rules: [
      {
        required: true,
        message: '请选择机构名称',
      },
    ],
    span: 24,
  },
  {
    inputProps: {},
    label: '商户编号',
    propName: 'mchNo',
    placeholder: '请输入支付商户编号',
    rules: [
      {
        required: true,
        message: '请填写支付商户编号',
      },
    ],
    span: 24,
  },
  {
    inputProps: {},
    label: '门店编号',
    propName: 'shopNo',
    placeholder: '请输入门店编号',
    span: 24,
  },
  {
    inputProps: {},
    label: '播报类型',
    propName: 'printType',
    placeholder: '请输入播报类型',
    span: 24,
  },
  {
    inputProps: {},
    label: '播报接口',
    propName: 'printMethod',
    placeholder: '请输入播报接口',
    span: 24,
  },
  {
    inputProps: {},
    label: '打印设备id',
    propName: 'deviceId',
    placeholder: '请输入语音播报打印设备id',
    rules: [
      {
        required: true,
        message: '请输入语音播报打印设备id',
      },
    ],
    span: 24,
  },
  {
    inputProps: {},
    label: '用户id',
    propName: 'printUserId',
    placeholder: '请输入语音播报用户id',
    span: 24,
  },
  {
    inputProps: {},
    label: '播报token',
    propName: 'printToken',
    placeholder: '请输入语音播报token',
    span: 24,
  },
  {
    inputProps: {},
    label: '播报音量',
    propName: 'printVol',
    placeholder: '请输入语音播报音量',
    span: 24,
  },
  {
    numberProps: {},
    label: '打印页数',
    propName: 'printCnt',
    placeholder: '请输入打印页数',
    span: 24,
  },
  {
    selectProps: {},
    label: '收款消息后缀',
    propName: 'printSuffix',
    placeholder: '请输入语音播报收款消息后缀',
    options: [{ label: '开启', value: 1 }],
    span: 24,
  },
  {
    inputProps: {},
    label: '打印模式',
    propName: 'printContext',
    placeholder: '请输入语音播报打印模式',
    span: 24,
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: '机构名称',
    orgSelect: {},
    propName: 'orgCode',
    placeholder: '请选择机构名称',
  },
  {
    inputProps: {},
    label: '支付商户编号',
    propName: 'mchNo',
    placeholder: '请填写支付商户编号',
  },
  {
    inputProps: {},
    label: '语音播报打印设备id',
    propName: 'deviceId',
    placeholder: '请填写语音播报打印设备id',
  },
  {
    inputProps: {},
    label: '语音播报用户id',
    propName: 'printUserId',
    placeholder: '请填写语音播报用户id',
  },
  {
    inputProps: {},
    label: '门店编码',
    propName: 'shopNo',
    placeholder: '请填写门店编码',
  },
]);

const tableData = ref([] as PrintDeviceDataFace[]);
let seach = ref({} as { [key: string]: any });
const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await printDeviceList<PrintDeviceDataFace>(seach.value, params);
  tableData.value = data.rows;
  tableData.value.forEach(function (e) {
    e.printSuffix = e.printSuffix == 1 ? '开启' : '';
  });
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: PrintDeviceDataFace) {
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

function edit(row: PrintDeviceDataFace) {
  fieldData.value.forEach(item => {
    if (item.propName == 'orgCode') {
      item.disabled = true;
    }
  });
  let { id, orgCode, mchNo, shopNo, printType, printMethod, deviceId, printUserId, printToken, printVol, printCnt, printSuffix, printContext } = row;
  printSuffix = printSuffix == '开启' ? 1 : '';
  form.value = {
    operType: false,
    id,
  };
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        orgCode,
        mchNo,
        shopNo,
        printType,
        printMethod,
        deviceId,
        printUserId,
        printToken,
        printVol,
        printCnt,
        printSuffix,
        printContext,
      });
    }
  });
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

function editFormChange(queryParams: PrintDeviceDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    delete params.id;
    addPrintDevice(params).then(res => {
      dlgVisible.value = false;
      message.success('新增成功');
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editPrintDevice(params.id, params).then(res => {
      dlgVisible.value = false;
      message.success('修改成功');
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

//删除操作
function del(row: PrintDeviceDataFace) {
  Modal.confirm({
    title: '确定删除操作？',
    onOk() {
      delPrintDevice(row.id).then(() => {
        message.success('删除成功');
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

function changeType(){
  if(type.value == 'list'){
    type.value = 'card'
  }else{
    type.value = 'list'
  }
}
</script>

<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange" ref="searchForm">
      <cu-button name="printDevice:add" type="primary" @click="add"> 新 增 </cu-button>
      <cu-button type="primary" name="printDevice:change" @click="changeType" style="margin-left: 10px;"> 视图切换 </cu-button>
    </cu-action>
    <div v-if="type == 'list'">
      <cu-table :columns="tableCols" actionWidth="120px" :dataList="tableData" :pagination="pageOptions" :loading="loading" :defaultExpandAll="true" @pagechange="getTableData">
        <template #action="{ scope }">
          <button-grp>
            <cu-button @click="edit(scope)" size="small" shape="round" name="printDevice:edit" iconName="edit" color="blue"> </cu-button>
            <cu-button @click="del(scope)" size="small" shape="round" name="printDevice:del" iconName="del" color="red"> </cu-button>
          </button-grp>
        </template>
      </cu-table>
    </div>
    <div v-else class="cardBox">
      <cuCardList :dataList="tableData" :itemsCol="cardCol" :pagination="pageOptions" @pagechange="getTableData" @editCard="edit" @delCard="del"></cuCardList>
    </div>
    <cu-dialog :title="form.operType ? '新增' : '修改'" :visible="dlgVisible" @ok="handleOk" @cancel="handleCancel">
      <cu-form :form-items="fieldData" ref="editForm" :span="24" labelWidth="120px"> </cu-form>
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
