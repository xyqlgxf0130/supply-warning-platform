<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message, Modal, } from "@/utils/ui"
import { refdata } from '@/hooks/refdata';
import jsonTool from '@/utils/jsonTool'
import { file } from '@/api/fileApi'
import { useRouter } from 'vue-router'
const router = useRouter()
/**
 * 居民信息导入 start
 */
const fieldData = refdata.itemsRef([
  {
    label: '乡镇名称',
    orgSelect: {},
    propName: 'orgCode',
    placeholder: '请选择乡镇',
    rules: [
      {
        required: true,
        message: '请选择乡镇'
      }
    ],
    onChange: onOrgSelect,
  },
  {
    label: '上传文件',
    uploadProps: {
      uploadMethod: denizenUpload,
      fileType: 'xls',
      listType: 'text',
      query: {}
    },
    propName: 'import',
    rules: [
      {
        required: true,
        message: '请上传文件'
      }
    ],
    disabled: true,
    span: 24,
  },
])

function onOrgSelect(code: String) {
  console.log('code', code)
  let uploadItem = fieldData.value[1]
  uploadItem.disabled = !code
  uploadItem.uploadProps.query = { orgCode: code }
}

function denizenDownTmpXls() {
  // let tidUrl = '/vipTownInfo/download?fileName=VipTownInfoTemplate'
  let tidUrl = '/downloadXlsx/download?fileName=VipTownInfoTemplate'
  file.download(tidUrl, '参保居民信息模板')
}
function denizenUpload(data: FormData, params: any,) {
  let url = '/vipTownInfo/batch'
  file.upload(data, params, url)
}

/**
 * 居民信息导入 end
 */

/**
* 缴费标准导入 start
*/
const normFieldData = refdata.itemsRef([
  {
    label: '乡镇名称',
    orgSelect: {},
    propName: 'orgCode',
    placeholder: '请选择乡镇',
    rules: [
      {
        required: true,
        message: '请选择乡镇'
      }
    ],
    onChange: normOrgSelect,
  },
  {
    label: '上传文件',
    uploadProps: {
      uploadMethod: normUpload,
      fileType: 'xls',
      listType: 'text',
      query: {}
    },
    propName: 'townUser',
    rules: [
      {
        required: true,
        message: '请上传文件'
      }
    ],
    disabled: true,
    span: 24,
  },
])

function normOrgSelect(code: String) {
  // console.log('code', code)
  let uploadItem = normFieldData.value[1]
  uploadItem.disabled = !code
  uploadItem.uploadProps.query = { orgCode: code }
}

function normDownTmpXls() {
  // let tidUrl = '/vipTownPay/download?fileName=vipTownPayTemplate'
  let tidUrl = '/downloadXlsx/download?fileName=vipTownPayTemplate'
  file.download(tidUrl, '乡镇缴费标准模板')
}
function normUpload(data: FormData, params: any,) {
  let url = '/vipTownPay/batch'
  file.upload(data, params, url)
}

/**
 * 缴费标准导入 end
 */


/**
* 报销信息导入 start
*/
const reimburseFieldData = refdata.itemsRef([
  {
    label: '乡镇名称',
    orgSelect: {},
    propName: 'orgCode',
    placeholder: '请选择乡镇',
    rules: [
      {
        required: true,
        message: '请选择乡镇'
      }
    ],
    onChange: reimburseOrgSelect,
  },
  {
    label: '上传文件',
    uploadProps: {
      uploadMethod: reimburseUpload,
      fileType: 'xls',
      listType: 'text',
      query: {}
    },
    propName: 'exlInfo',
    rules: [
      {
        required: true,
        message: '请上传文件'
      }
    ],
    disabled: true,
    span: 24,
  },
])

function reimburseOrgSelect(code: String) {
  let uploadItem = reimburseFieldData.value[1]
  uploadItem.disabled = !code
  uploadItem.uploadProps.query = { orgCode: code }
}

function reimburseDownTmpXls() {
  let tidUrl = '/downloadXlsx/download?fileName=vipDetail'
  file.download(tidUrl, '居民报销信息模板')
}
function reimburseUpload(data: FormData, params: any,) {
  let url = '/vipInfoDetail/importVip'
  file.upload(data, params, url)
  message.success('导入成功');
  router.push('/town-reimburse')
}

/**
 * 报销信息导入 end
 */
// const loading = ref(false)
// const dlgVisible = ref(false)
// const formItems = jsonTool.arrayToJson(fieldData.value, 'fieldName')
// const editForm = ref<null | HTMLFormElement>(null);

/**
 * 获取数据相关
 * start
*/
let seach = ref({} as { [key: string]: any })
function searchChange(searchParams: object) {
  if (searchParams) {
    // 执行查询
    seach.value = searchParams
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    seach.value = {}
  }
  // pageOptions.current = 1
  // getTableData()
}


onMounted(() => {

})
</script>
 

<template>
  <div class="main-box">
    <el-card class="card-info">
      <div slot="header" class="clearfix">
        <span>参保居民信息导入</span>
        <cu-button style="float: right;" @click="denizenDownTmpXls" color="#409eff" size='default'>
          下载模板
        </cu-button>
      </div>
      <cu-divider></cu-divider>
      <cu-form bordered :form-items="fieldData">
      </cu-form>
    </el-card>
    <el-card class="card-info">
      <div slot="header" class="clearfix">
        <span>乡镇缴费标准导入</span>
        <cu-button style="float: right;" @click="normDownTmpXls" color="#409eff" size='default'>
          下载模板
        </cu-button>
      </div>
      <cu-divider></cu-divider>
      <cu-form :form-items='fieldData'></cu-form>
    </el-card>
    <el-card class="card-info">
      <div slot="header" class="clearfix">
        <span>居民报销信息导入</span>
        <cu-button style="float: right;" @click="reimburseDownTmpXls" color="#409eff" size='default'>
          下载模板
        </cu-button>
      </div>
      <cu-divider></cu-divider>
      <cu-form :form-items='fieldData'></cu-form>
    </el-card>
  </div>
</template>


<style lang="less">
.el-card__body {
  display: block
}
</style>
<style lang="less" scoped>
.main-box {
  display: flex;
  justify-content: flex-start;
  flex-wrap: wrap;

}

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