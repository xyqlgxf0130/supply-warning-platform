<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue';
import { refdata } from '@/hooks/refdata';
import { openType, upimgType } from '@/api/cfg';
import {
  getServiceList,
  addServiceInfo,
  editServiceInfo,
  delServiceInfo,
} from '@/api/basicInformation/serviceInfo';
import { serviceDataFace } from '@/interface/basicInformation';
import { message, Modal } from '@/utils/ui';
import richEditor from '@/components/editorTiny.vue';

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: '机构',
    propName: 'orgCode',
    propCode: 'orgName',
    width: '270px',
  },
  {
    label: '电话号码',
    propName: 'mobilePhone',
    width: '230px',
    copy: true,
  },
  {
    label: '服务区地址',
    propName: 'orgAddr',
    width: '300px',
    copy: true,
  },
  {
    label: '油型',
    propName: 'oilType',
    width: '200px',
  },
  {
    label: '服务项目',
    propName: 'orgJson',
    width: '300px',
  },

  {
    label: '经度',
    propName: 'longitude',
    width: '120px',
  },
  {
    label: '纬度',
    propName: 'latitude',
    width: '120px',
  },
  {
    label: '状态',
    propName: 'status',
    options: openType,
    switchProps: {
      // name: 'scenicSpot:switch',
      // onChange: statusChg,
      title: (scope: any) => (scope.status == '1' ? '停用' : '启用'),
    },
    width: '100px',
  },
  // {
  //   label: '服务区照片地址',
  //   propName: 'serviceImgUrl',
  //   width: '200px',
  // },
  // {
  //   label: '站点照片地址',
  //   propName: 'stationImgUrl',
  //   width: '200px',
  // },
  // {
  //   label: '站点名称',
  //   propName: 'stationName',
  //   width: '120px',
  // },
  {
    label: '操作员编号',
    propName: 'operNo',
    width: '120px',
  },
  {
    label: '更新人',
    propName: 'updName',
    width: '100px',
  },
  {
    label: '更新时间',
    propName: 'updTime',
    width: '180px',
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: '机构',
    orgSelect: {},
    propName: 'orgCode',
    placeholder: '请选择机构',
    replaceFields: {
      children: 'children',
      label: 'orgName',
      key: 'id',
      value: 'orgCode',
    },
  },
  {
    inputProps: {},
    label: '联系电话',
    propName: 'mobilePhone',
    placeholder: '请填写联系电话',
  },
  {
    inputProps: {},
    label: '服务区地址',
    propName: 'orgAddr',
    placeholder: '请填写服务区地址',
  },
  // {
  //   inputProps: {},
  //   label: '站点名称',
  //   propName: 'stationName',
  //   placeholder: '请填写站点名称',
  // },
  {
    selectProps: {},
    label: '状态',
    propName: 'status',
    options: openType,
    placeholder: '请选择状态',
  },
  {
    inputProps: {},
    label: '操作员编号',
    propName: 'operNo',
    placeholder: '请填写操作员编号',
  },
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
    span: 12,
  },
  {
    label: '轮播抬头',
    propName: 'imageTitle',
    placeholder: '请输入轮播抬头',
    rules: [
      {
        required: true,
        message: '请输入轮播抬头',
      },
    ],
    span: 12,
  },
  {
    selectProps: {},
    label: '状态',
    propName: 'status',
    placeholder: '请选择状态',
    options: openType,
    rules: [
      {
        required: true,
        message: '请选择状态',
      },
    ],
    defaultValue: '1',
    span: 12,
  },
  {
    selectProps: {},
    label: '图片类型',
    propName: 'type',
    placeholder: '请选择图片类型',
    options: upimgType,
    rules: [
      {
        required: true,
        message: '请选择图片类型',
      },
    ],
    span: 12,
  },

  {
    label: '轮播内容',
    propName: 'imageContent',
    slot: 'noticeMemo',
    placeholder: '请输入轮播内容',
    rules: [
      {
        required: true,
        message: '请输入轮播内容',
      },
    ],
  },
]);

const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);
const tableData = ref([] as serviceDataFace[]);
let seach = ref({} as { [key: string]: any });
const rtext = ref('');

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await getServiceList<serviceDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: serviceDataFace) {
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

// function handleOk(e: HTMLElement) {
//   //启动from表单里的提交editFormChange回调处理方法
//   if (editForm.value) {
//     editForm.value.submitForm(editFormChange);
//   }
// }
// function handleCancel() {
//   if (editForm.value) {
//     editForm.value.resetForm();
//   }
//   dlgVisible.value = false;
//   rtext.value = '';
// }

// function editFormChange(queryParams: imgDataFace) {
//   if (!queryParams) {
//     return;
//   }
//   let params = Object.assign(queryParams, form.value);
//   params.imageContent = rtext.value;
//   if (form.value.operType) {
//     // delete params.id;
//     addImg(params).then((res) => {
//       dlgVisible.value = false;
//       message.success('新增成功');
//       setTimeout(() => {
//         getTableData();
//       }, 1000);
//     });
//   } else {
//     editImg(params.id, params).then((res) => {
//       dlgVisible.value = false;
//       message.success('修改成功');
//       setTimeout(() => {
//         getTableData();
//       }, 1000);
//     });
//   }
// }

// function add() {
//   if (editForm.value) {
//     editForm.value.resetForm();
//   }
//   form.value.operType = true;
//   dlgVisible.value = true;
// }

// function edit(row: imgDataFace) {
//   fieldData.value.forEach((item) => {
//     if (item.propName == 'orgCode') {
//       item.disabled = true;
//     }
//   });
//   let { id, orgCode, imageTitle, status, imagePath, type, imageContent } = row;
//   form.value.operType = false;
//   rtext.value = row.imageContent;
//   dlgVisible.value = true;
//   nextTick(() => {
//     if (editForm.value) {
//       editForm.value.setFormVal({
//         id,
//         orgCode,
//         imageTitle,
//         status,
//         imagePath,
//         type,
//         imageContent,
//       });
//     }
//   });
// }

//删除操作
// function del(row: imgDataFace) {
//   Modal.confirm({
//     title: '确定删除操作？',
//     onOk() {
//       delImg(row.id).then(() => {
//         message.success('删除成功');
//         setTimeout(() => {
//           getTableData();
//         }, 1000);
//       });
//     },
//     onCancel() {},
//   });
// }

// function statusChg(checked: Boolean, row: any) {
//   row.status = checked ? '1' : '2';
//   editImg(row.id, row).then(() => {
//     getTableData();
//     message.success('状态切换成功');
//   });
// }
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
    >
      <!-- <cu-button name="img:add" type="primary" @click="add"> 新 增 </cu-button> -->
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
      <!-- <template #action="{ scope }">
        <button-grp>
          <cu-button
            @click="edit(scope)"
            size="small"
            shape="round"
            name="img:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="img:del"
            iconName="del"
            color="red"
          >
          </cu-button>
        </button-grp>
      </template> -->
    </cu-table>
    <!-- <cu-dialog
      width="700px"
      :title="form.operType ? '新增' : '修改'"
      :visible="dlgVisible"
      @ok="handleOk"
      @cancel="handleCancel"
    >
      <cu-form :form-items="fieldData" ref="editForm" :span="24">
        <template #noticeMemo>
          <rich-Editor
            v-model="rtext"
            v-if="dlgVisible"
            :height="800"
          ></rich-Editor> </template
      ></cu-form>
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
