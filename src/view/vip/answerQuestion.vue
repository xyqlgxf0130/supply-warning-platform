<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue';
import { refdata } from '@/hooks/refdata';
import { answerQuestionList } from '@/api/vip/answerQuestion';
import { answerQuestionFace } from '@/interface/vip';
import { vipLevels, openType, vipType, companyTypes, whetherTypes } from '@/api/cfg';
import { message, Modal } from '@/utils/ui';
import { downloadTemp } from '@/api/export/xls';
import jsonTool from '@/utils/jsonTool';
import datetool from '@/utils/dateTool';
const txnSearchDate = datetool.dayRange(-7);

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const dlgVisible = ref(false);
const tableCols = refdata.columnsRef([
  {
    label: '机构',
    propName: 'orgCode',
    propCode: 'orgName',
    width: '200px',
  },

  {
    label: '会员号',
    propName: 'vipNo',
    propCode: 'vipName',
    width: '200px',
  },
  {
    label: '会员等级',
    propName: 'vipLevel',
    options: vipLevels,
    width: '100px',
  },
  {
    label: '会员类型',
    propName: 'vipType',
    options: vipType,
    width: '120px',
  },
  {
    label: '手机号',
    propName: 'mobilePhone',
    copy: true,
    width: '120px',
  },

  {
    label: '企业会员',
    propName: 'companyType',
    options: companyTypes,
    width: '120px',
  },

  {
    label: '是否是党员',
    propName: 'isParty',
    options: whetherTypes,
    width: '120px',
  },

  {
    label: '状态',
    propName: 'status',
    options: openType,
    // switchProps: {
    //   name: 'carPark:switch',
    //   onChange: statusChg,
    //   title: (scope: any) => (scope.status == '1' ? '停用' : '启用'),
    // },
    width: '100px',
  },
  {
    label: '备注',
    propName: 'remark',
    // width: '200px',
  },
  {
    label: 'openId',
    propName: 'openId',
    // width: '180px',
  },
  {
    label: '证件类型',
    propName: 'idType',
    // width: '180px',
  },
  {
    label: '证件号',
    propName: 'idNum',
    // width: '180px',
  },
  {
    label: '部门编号',
    propName: 'departNo',
    propCode: 'departName',
    width: '200px',
  },
  {
    label: '推荐会员编号',
    propName: 'vipRec',
    width: '120px',
  },
  {
    label: '昵称',
    propName: 'nickName',
    width: '120px',
  },
  {
    label: '更新时间',
    propName: 'updTime',
    width: '180px',
  },
]);

const searchFiled = refdata.itemsRef([
  {
    datePicker: {
      isRange: true,
      showTime: true,
    },
    label: '答题时间',
    propName: 'txntimeRange',
    propNames: {
      start: 'startTime',
      end: 'endTime',
    },
    defaultValue: txnSearchDate,
    placeholder: '答题时间',
  },
  {
    inputProps: {},
    label: '会员号',
    propName: 'vipNo',
    placeholder: '请输入会员号',
  },
]);

const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);
const tableData = ref([] as answerQuestionFace[]);
let search = ref({} as { [key: string]: any });
// const fieldFormItems = jsonTool.arrayToJson(fieldData.value, 'propName');

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await answerQuestionList<answerQuestionFace>(search.value, params);
  tableData.value = data.rows;

  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: answerQuestionFace) {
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

// // 获取正确答案的选项类型 单选 or 判断 or 多选
// function getRightKeyType(value: string) {
//   // console.log();
//   if (value == '3') {
//     nextTick(() => {
//       if (editForm.value) {
//         editForm.value.setFormVal({
//           rightKey: '',
//         });
//       }
//     });
//     fieldFormItems.rightKey.radioBtn = true;
//     fieldFormItems.rightKey.checkGrpProps = false;
//     fieldFormItems.answerA.visible = false;
//     fieldFormItems.answerB.visible = false;
//     fieldFormItems.answerC.visible = false;
//     fieldFormItems.answerD.visible = false;
//     fieldFormItems.rightKey.options = [
//       { value: 'A', label: 'A 对' },
//       { value: 'B', label: 'B 错' },
//     ];
//   } else {
//     fieldFormItems.rightKey.options = quesAnswers;
//     fieldFormItems.answerA.visible = true;
//     fieldFormItems.answerB.visible = true;
//     fieldFormItems.answerC.visible = true;
//     fieldFormItems.answerD.visible = true;
//     if (value == '2') {
//       nextTick(() => {
//         if (editForm.value) {
//           editForm.value.setFormVal({
//             rightKey: [],
//           });
//         }
//       });
//       fieldFormItems.rightKey.radioBtn = false;
//       fieldFormItems.rightKey.checkGrpProps = true;
//     } else {
//       nextTick(() => {
//         if (editForm.value) {
//           editForm.value.setFormVal({
//             rightKey: '',
//           });
//         }
//       });
//       fieldFormItems.rightKey.radioBtn = true;
//       fieldFormItems.rightKey.checkGrpProps = false;
//     }
//   }
// }

function editFormChange(queryParams: answerQuestionFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (params.rightKey) {
    params.rightKey = params.rightKey.toString();
  }
  // console.log('params', params);
  // return;
  if (form.value.operType) {
    delete params.id;
    // addPartyQuestion(params).then(res => {
    //   dlgVisible.value = false;
    //   message.success('新增成功');
    //   setTimeout(() => {
    //     getTableData();
    //   }, 1000);
    // });
  } else {
    // editCarPark(params.id, params).then(res => {
    //   dlgVisible.value = false;
    //   message.success('修改成功');
    //   setTimeout(() => {
    //     getTableData();
    //   }, 1000);
    // });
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

// function add() {
//   if (editForm.value) {
//     editForm.value.resetForm();
//   }
//   getRightKeyType('1');
//   fieldData.value.forEach(item => {
//     if (item.propName == 'orgCode') {
//       item.disabled = false;
//     }
//   });
//   form.value.operType = true;
//   dlgVisible.value = true;
// }

// function downTmpXls() {
//   downloadTemp('partyQuestionImport', '党员题库批量导入模版');
// }

// function preQuestion(uploadInfo: any) {
//   const file = uploadInfo.file;
//   const formData = new FormData();
//   formData.append('file', file); // uploadFileNames
//   let params = {};
//   upload(formData, params).then(res => {
//     message.success('上传成功');
//     setTimeout(() => {
//       getTableData();
//     }, 1000);
//   });
// }

// function statusChg(checked: Boolean, row: any) {
//   row.status = checked ? '1' : '2';
//   // editCarPark(row.id, row).then(() => {
//   //   getTableData();
//   //   message.success('状态切换成功');
//   // });
// }
</script>

<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange" ref="searchForm">
      <!-- <cu-button name="partyQuestion:add" type="primary" @click="add"> 新 增 </cu-button>
      <cu-button name="partyQuestion:download" @click="downTmpXls"> 下载模板 </cu-button>
      <el-upload class="upload-demo" action="" :http-request="preQuestion" :show-file-list="false" style="margin-right: 10px; float: left">
        <cu-button size="small" type="primary" name="partyQuestion:import">批量新增</cu-button>
      </el-upload> -->
    </cu-action>
    <cu-table rowKey="id" :columns="tableCols" actionWidth="120px" :dataList="tableData" :pagination="pageOptions" :loading="loading" @pagechange="getTableData"> </cu-table>
    <!-- <cu-dialog width="700px" :title="form.operType ? '新增' : '修改'" :visible="dlgVisible" @ok="handleOk" @cancel="handleCancel">
      <cu-form :form-items="fieldData" ref="editForm" :span="24"> </cu-form>
    </cu-dialog> -->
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
