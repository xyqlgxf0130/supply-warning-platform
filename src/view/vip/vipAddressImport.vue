<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message, Modal, } from "@/utils/ui"
import { refdata } from '@/hooks/refdata';
import jsonTool from '@/utils/jsonTool'
import { file } from '@/api/fileApi'

const dlgVisible = ref(false)
const uploadProps = ref({
  uploadMethod: upload,
  fileType: 'xls',
  listType: '',
  query: {}
})
const fieldData = refdata.itemsRef([
  {
    label: '机构名称',
    orgSelect: {},
    propName: 'orgCode',
    placeholder: '请选择机构名称',
    rules: [
      {
        required: true,
        message: '请选择机构名称'
      }
    ],
    onChange: onOrgSelect,
  },
  {
    uploadProps: {
      uploadMethod: upload,
      fileType: 'xls',
      listType: 'text',
      query: {}
    },
    label: '上传文件',
    propName: 'posInfo',
    rules: [
      {
        required: true,
        message: '请上传文件'
      }
    ],
    span: 24,
    disabled: true,
  },
])

function onOrgSelect(code: String) {
  // console.log('onOrgSelect==>', code)
  let uploadItem = fieldData.value[1]
  uploadItem.disabled = !code
  uploadItem.uploadProps.query = { orgCode: code }
  //console.log('onOrgSelect==>', fieldData.value[1].query)
}

const formItems = jsonTool.arrayToJson(fieldData.value, 'fieldName')
let seach = ref({} as { [key: string]: any })
const editForm = ref<null | HTMLFormElement>(null);

/**
 * 获取数据相关
 * start
*/

const pageOptions = refdata.pageOptions()
async function getTableData() {

}

// function handleSearch(pagination: PaginationFace) {
//   let { pageSize, current } = pagination
//   pageOptions.pageSize = pageSize
//   pageOptions.current = current
//   getTableData()
// }

function searchChange(searchParams: object) {
  if (searchParams) {
    // 执行查询
    seach.value = searchParams
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    seach.value = {}
  }
  pageOptions.current = 1
  getTableData()
}

/**
* 获取数据相关
* end
* 浮窗提交和取消操作
* start
*/
const form = ref()


/**
 * 浮窗提交和取消操作
 * end
 * 浮窗相关操作
 * start
*/
// function add() {
//   let orgCodeItem = formItems.orgCode
//   let statusItem = formItems.status
//   orgCodeItem.disabled = false
//   statusItem.disabled = true
//   statusItem.defaultValue = '1'
//   if (editForm.value) {
//     editForm.value.resetForm()
//   }
//   form.value.addType = true
//   dlgVisible.value = true
// }

function downTmpXls() {
  let tidUrl = '/orderBill/download?fileName=ktTemplate'
  file.download(tidUrl, '宿舍地址模板')
}
function upload(data: FormData, params: any,) {
  let url = '/orderBill/importOrder'
  file.upload(data, params, url)
}

onMounted(() => {

})
</script>


<template>
  <div>
    <el-card class="card-info">
      <div slot="header" class="clearfix">
        <span>地址导入</span>
        <cu-button style="float: right;" @click="downTmpXls" color="#409eff" size='default'>
          下载模板
        </cu-button>
      </div>
      <cu-divider></cu-divider>
      <!-- <cu-form bordered :form-items="fieldData">
      </cu-form> -->
      <cu-form bordered :form-items="fieldData" @change="searchChange" ref="sFormRef" style="width:360px">
      </cu-form>
    </el-card>
    <!-- <cu-button @click="downTmpXls" color="blue" size='default'>
      下载模板
    </cu-button>
    <cu-divider></cu-divider>
    <cu-form bordered :form-items="fieldData" @change="searchChange" ref="sFormRef" style="width:360px">
    </cu-form> -->
    <!-- <cu-dialog :title="form.addType ? '新增' : '修改'" :visible="dlgVisible" @ok="handleOk" @cancel="handleCancel" >
        </cu-dialog> -->
  </div>
</template>


<style lang="less">
.el-card__body {
  display: block
}
</style>
<style lang="less" scoped>
.card-info {
  width: 500px;
  margin: 20px;
  // display: flex;
  // flex-direction: column;

  .button-box {
    width: 500px;
    margin: 0 auto;
    text-align: center;

    .add-submit {
      margin-left: 20px;
    }
  }

  .btn-submit {
    width: 500px;
    margin: 0 auto;
    text-align: center;
  }
}
</style>