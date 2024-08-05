<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import {
  partyQuestionList,
  upload,
  addPartyQuestion,
  editPartyQuestion,
  editStatus,
  questionDownload,
  delPartyQuestion,
} from "@/api/vip/partyQuestion";
import { partyQuestionFace } from "@/interface/vip";
import { quesTypes, openType, quesAnswers } from "@/api/cfg";
import { message, Modal } from "@/utils/ui";
import { downloadTemp } from "@/api/export/xls";
import jsonTool from "@/utils/jsonTool";

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const dlgVisible = ref(false);
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgCode",
    propCode: "orgName",
    width: "200px",
  },
  {
    label: "题库类型",
    propName: "quesType",
    options: quesTypes,
    width: "100px",
  },
  {
    label: "题目内容",
    propName: "quesName",
    width: "500px",
    overflow: true,
  },

  {
    label: "正确答案",
    propName: "rightKey",
    width: "100px",
  },
  {
    label: "题目选项",
    propName: "quesAnswer1",
    overflow: true,
    width: "450px",
  },
  {
    label: "状态",
    propName: "status",
    options: openType,
    switchProps: {
      name: "partyQuestion:switch",
      onChange: statusChg,
      title: (scope: any) => (scope.status == "1" ? "停用" : "启用"),
    },
    width: "100px",
  },

  // {
  //   label: "会员编号",
  //   propName: "vipNo",
  //   // width: '200px',
  // },
  {
    label: "更新人",
    propName: "updName",
    // width: '180px',
  },
  {
    label: "更新时间",
    propName: "updTime",
    width: "180px",
  },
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
    span: 12,
  },
  {
    selectProps: {},
    label: "题目类型",
    propName: "quesType",
    options: quesTypes,
    placeholder: "请选择题目类型",
    rules: [
      {
        required: true,
        message: "请选择题目类型",
      },
    ],
    // defaultValue: "1",
    onChange: getRightKeyType,
    span: 12,
  },

  {
    inputProps: {
      type: "textarea",
      textRows: 2,
    },
    label: "题库内容",
    propName: "quesName",
    placeholder: "请输入题库内容",
    rules: [
      {
        required: true,
        message: "请输入题库内容",
      },
    ],
    span: 24,
  },
  {
    label: "选项A",
    propName: "answerA",
    placeholder: "请输入选项A",
    rules: [
      {
        required: true,
        message: "请输入选项A",
      },
    ],
    span: 12,
  },
  {
    label: "选项B",
    propName: "answerB",
    placeholder: "请输入选项B",
    rules: [
      {
        required: true,
        message: "请输入选项B",
      },
    ],
    span: 12,
  },
  {
    label: "选项C",
    propName: "answerC",
    placeholder: "请输入选项C",
    rules: [
      {
        required: true,
        message: "请输入选项C",
      },
    ],
    span: 12,
  },
  {
    label: "选项D",
    propName: "answerD",
    placeholder: "请输入选项D",
    rules: [
      {
        required: true,
        message: "请输入选项D",
      },
    ],
    span: 12,
  },
  {
    radioBtn: {},
    label: "正确选项",
    propName: "rightKey",
    options: quesAnswers,
    placeholder: "请输入正确选项",
    // defaultValue: "A",
    rules: [
      {
        required: true,
        message: "请输入正确选项",
      },
    ],
    span: 12,
  },
  {
    inputProps: {
      type: "textarea",
      textRows: 2,
    },
    label: "答案描述",
    propName: "quesMemo",
    placeholder: "请输入答案描述",
    rules: [
      {
        // required: true,
        message: "请输入答案描述",
      },
    ],
    span: 24,
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构",
  },
  {
    selectProps: {},
    label: "题库类型",
    propName: "quesType",
    options: quesTypes,
    placeholder: "请选择题库类型",
  },
]);

const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);
const tableData = ref([] as partyQuestionFace[]);
let search = ref({} as { [key: string]: any });
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const fieldFormItems = jsonTool.arrayToJson(fieldData.value, "propName");

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await partyQuestionList<partyQuestionFace>(search.value, params);
  tableData.value = data.rows.map((item) => {
    let quesAnswer1 = "";
    JSON.parse(item.quesAnswer).forEach((item2: { id: any; answer: any }) => {
      quesAnswer1 += `${item2.id}:${item2.answer};`;
    });
    return { ...item, quesAnswer1 };
  });
  console.log(tableData.value, "bbbb");
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: partyQuestionFace) {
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

function statusChg(checked: Boolean, row: any) {
  row.status = checked ? "1" : "2";
  editStatus(row.id, row.status).then(() => {
    getTableData();
    message.success("状态切换成功");
  });
}

//获取正确答案的选项类型 单选 or 判断 or 多选
function getRightKeyType(value: string) {
  if (value == "3") {
    nextTick(() => {
      if (editForm.value) {
        editForm.value.setFormVal({
          rightKey: "",
        });
      }
    });
    fieldFormItems.rightKey.radioBtn = true;
    fieldFormItems.rightKey.checkGrpProps = false;
    fieldFormItems.answerA.visible = false;
    fieldFormItems.answerB.visible = false;
    fieldFormItems.answerC.visible = false;
    fieldFormItems.answerD.visible = false;
    fieldFormItems.rightKey.options = [
      { value: "A", label: "A 对" },
      { value: "B", label: "B 错" },
    ];
  } else {
    fieldFormItems.answerA.visible = true;
    fieldFormItems.answerB.visible = true;
    fieldFormItems.answerC.visible = true;
    fieldFormItems.answerD.visible = true;
    fieldFormItems.rightKey.options = quesAnswers;
    if (value == "1") {
      nextTick(() => {
        if (editForm.value) {
          editForm.value.setFormVal({
            rightKey: "",
          });
        }
      });
      fieldFormItems.rightKey.radioBtn = true;
      fieldFormItems.rightKey.checkGrpProps = false;
    } else {
      nextTick(() => {
        if (editForm.value) {
          editForm.value.setFormVal({
            rightKey: [],
          });
        }
      });
      fieldFormItems.rightKey.radioBtn = false;
      fieldFormItems.rightKey.checkGrpProps = true;
    }
  }
}

// 数据提交
function editFormChange(queryParams: partyQuestionFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  console.log("params.rightKey", params.rightKey);

  if (params.rightKey) {
    params.rightKey = params.rightKey.toString();
  }
  console.log(params, "1111");
  // return false;
  if (form.value.operType) {
    delete params.id;
    addPartyQuestion(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editPartyQuestion(params.id, params).then((res: any) => {
      message.success("修改成功");
      dlgVisible.value = false;
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

// 新增显示
function add() {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  getRightKeyType("1");
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = false;
    }
  });
  form.value.operType = true;
  dlgVisible.value = true;
}
// 修改显示
function edit(row: partyQuestionFace) {
  console.log("row", row);
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = true;
    }
  });

  let { id, orgCode, quesName, quesType, quesAnswer, rightKey, quesMemo } = row;
  // console.log('rightKey', rightKey);

  // 判断选项A B C D 是否需要回填
  // 当为单选或者多选时 需要回填 为判断则不会填
  let answerA: string;
  let answerB: string;
  let answerC: string;
  let answerD: string;
  let rightAnswer: string[] | string;
  // 对quesAnswer做数据处理，解析成数组类型
  let quesAnswerArr: any = [];
  JSON.parse(quesAnswer).forEach(
    (item: { id: string | number; answer: string }) => {
      quesAnswerArr[item.id] = item.answer;
    }
  );
  // console.log('quesAnswer', quesAnswerArr);
  if (quesType == "1" || quesType == "2") {
    answerA = quesAnswerArr["A"];
    answerB = quesAnswerArr["B"];
    answerC = quesAnswerArr["C"];
    answerD = quesAnswerArr["D"];
    if (quesType == "2") {
      rightAnswer = rightKey.split(",");
    } else {
      rightAnswer = rightKey;
    }
  } else {
    // 为判断题时 修改选项的值
    answerA = answerB = answerC = answerD = "";
    rightAnswer = rightKey;
  }

  // 正确显示 题目类型 和 选项显示
  getRightKeyType(quesType);
  form.value = {
    operType: false,
    id,
  };
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        orgCode,
        quesName,
        quesType,
        answerA,
        answerB,
        answerC,
        answerD,
        rightKey: rightAnswer,
        quesMemo,
      });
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

function downTmpXls() {
  downloadTemp("partyQuestionImport", "党员题库信息批量导入模版");
}

function preQuestion(uploadInfo: any) {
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

// 导出
function putOut() {
  // let form = {
  //   exportPage: 'xls/exportPartyQuestion',
  // };

  // let params = Object.assign(search.value, form);
  questionDownload("xls/exportPartyQuestion", search.value, "党员题库").then(
    () => {
      message.success("导出成功");
    }
  );
}

//删除操作
function del(row: partyQuestionFace) {
  // console.log('row', row);
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delPartyQuestion(row.id).then(() => {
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

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      name="partyQuestionBank:query"
    >
      <cu-button name="partyQuestion:add" type="primary" @click="add">
        新 增
      </cu-button>
      <cu-button
        size="small"
        type="primary"
        name="partyQuestion:export"
        @click="putOut"
        >导出</cu-button
      >
      <cu-button name="partyQuestion:download" @click="downTmpXls">
        下载模板
      </cu-button>
      <el-upload
        class="upload-demo"
        action=""
        :http-request="preQuestion"
        :show-file-list="false"
        style="margin-right: 10px; float: left"
      >
        <cu-button size="small" type="primary" name="partyQuestionBank:batch"
          >批量新增</cu-button
        >
      </el-upload>
    </cu-action>
    <cu-table
      :columns="tableCols"
      actionWidth="100px"
      :dataList="tableData"
      :pagination="pageOptions"
      :loading="loading"
      :defaultExpandAll="true"
      @pagechange="getTableData"
    >
      <template #action="{ scope }">
        <button-grp>
          <cu-button
            @click="edit(scope)"
            size="small"
            shape="round"
            name="partyQuestion:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="partyQuestion:del"
            iconName="del"
            color="red"
          >
          </cu-button>
        </button-grp>
      </template>
    </cu-table>
    <cu-dialog
      width="700px"
      :title="form.operType ? '新增' : '修改'"
      :visible="dlgVisible"
      @ok="handleOk"
      @cancel="handleCancel"
      :okName="
        form.operType ? 'partyQuestionBank:addBank' : 'partyQuestionBank:update'
      "
    >
      <cu-form :form-items="fieldData" ref="editForm" :span="24"> </cu-form>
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
