<script lang="ts" setup>
import { onMounted, ref, computed, reactive } from 'vue'
import { getMchPayList } from "@/api/merchant/mchPay"
import { getMktActList, addMktActCoupon } from "@/api/mktAct/mktAct"//接口
import { DataFace, DetailFormFace, Phone, CouponParamsFace } from "@/interface/mktAct"
import { MchPayDataFace } from "@/interface/merchant"
import { message,Modal, } from "@/utils/ui"
import { refdata } from '@/hooks/refdata'
import jsonTool from '@/utils/jsonTool'
import ActionBar from '@/components-ele/actionBar.vue'

const loading = ref(false)
const dlgVisible=ref(false)
const pageOptions = refdata.pageOptions()


const vipTableCols = refdata.columnsRef([
  {
    label: '会员手机',
    propName: 'phone',
  },
  {
    label: '发放数量',
    propName: 'couponNum',
    width: '90px'
  },
])
const resTableKeys = refdata.columnsRef([
  {
    label: '会员手机',
    propName: 'phone',
  },
  {
    label: '实发数量',
    propName: 'num',
  },
])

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
    replaceFields: {
      children: "children",
      label: "orgName",
      key: "id",
      value: "orgCode",
    },
    onChange: getMchPayData,
  },
  {
    selectProps:{},
    label: '商户编号',
    propName: 'merNo',
    placeholder: '请输入商户编号',
    // options:merNoList,
    visible: true,
    rules: [
      {
        required: true,
        message: '请选择商户编号'
      }
    ],
    // select:getshopNoData,
  },
  {
    selectProps:{},
    label: '活动名称',
    propName: 'actId',
    placeholder: '请选择活动名称',
    rules: [
      {
        required: true,
        message: '请选择活动名称'
      }
    ],
  },
  {
      slot:'action',
      label: '插槽',
    }
])
const fieldvip = refdata.itemsRef([
  {
      inputProps: {},
      label: '手机号',
      propName: 'phone',
      placeholder: '会员手机号',
      span: 9,
      rules: [
        {
          required: true,
          message: '会员手机号'
        }
      ],
    },
    {
      numberProps:{},
      label: '发放数量',
      propName: 'couponNum',
      placeholder: '发放数量',
      defaultValue: 1,
      span: 8,
      rules: [
        {
          required: true,
          message: '发放数量'
        }
      ],
    },
    {
      slot:'action',
      label: '插槽',
    }
])

const actFormItems = jsonTool.arrayToJson(fieldData.value, 'propName')
const form = ref({} as DetailFormFace)
const editForm = ref<null | HTMLFormElement>(null);
const vipForm = ref<null | HTMLFormElement>(null);
const vipNoList = ref([] as Phone[])
const resInfo = ref([] as Phone[])
const formState = reactive<Phone>({
  phone: '',
  couponNum: 1,
});

const onFinish = (values: any) => {
  if (values) {
    vipNoList.value.unshift(values)
  if (vipForm.value)
      vipForm.value.resetForm();
  }//每次清空输入框
};

const disabled = computed(() => {
  return !(formState.phone && formState.couponNum);
});
const onResetVip = () => {
  vipNoList.value = []
};

function del(row: Phone) {
  let index = vipNoList.value.indexOf(row, 0)
  vipNoList.value.splice(index, 1)
}
/**
 * 获取数据相关
 * start
*/
async function getOptions() {
  //获取活动表
  const MktActOptions = await getMktActList<DataFace>({}, { page: 1, pageSize: 99, })
  let ActIdItem = actFormItems.actId
  ActIdItem.options = MktActOptions.rows.map(item => {
    return {
      label: item.actName,
      value: item.actId
    }
  })
}

//获取支付商户数组
async function getMchPayData(value?: number) {
  const mchPayOptions = await getMchPayList<MchPayDataFace>({ orgCode: value, }, { page: 1, pageSize: 99, })
  let mchPayItem = actFormItems.merNo
  mchPayItem.options = mchPayOptions.rows.map(item => {
    return {
      label: item.merName,
      value: item.merNo
    }
  })
}

/**
* 获取数据相关
* end
* 浮窗提交和取消操作
* start
*/
// 优惠券发放
function handleOk(e: HTMLElement) {
  //启动from表单里的提交editFormChange回调处理方法
  if (editForm.value) {
    editForm.value.submitForm(editFormChange)
  }
}
function editFormChange(queryParams: CouponParamsFace) {
  if (!queryParams) {
    return
  }
  // console.log("queryParams", queryParams)
  queryParams.vipNoList = vipNoList.value
  addMktActCoupon(queryParams).then((res: any) => {
    // console.log(" addMktActCoupon  res", res)
    message.success('发放成功');
    resInfo.value = res

    setTimeout(() => {
      vipNoList.value = []
      if (editForm.value) {
        //editForm.value.resetForm()
      }
    }, 1000)
  })

}

onMounted(() => {
  getOptions()
})
</script>

<template>
  <div class="main">
    <el-card :loading="loading" title="" class="tel-info">
      <cu-form :form-items="fieldvip" ref="vipForm" :inline="true"  size="default" >
        <template #action>
          <button-grp >
            <cu-button  @click="vipForm?.submitForm(onFinish)" type="primary" size="default">添加</cu-button>      
            <cu-button  @click="onResetVip" size="default">清空</cu-button>
          </button-grp>
        </template>
      </cu-form>
      <cu-table :columns="vipTableCols" :data-list="vipNoList" :pagination="null" >
        <template #action="{ scope }">
          <cu-button @click="del(scope)" iconName="del" shape="round" color="red" >
          </cu-button>
        </template>

      </cu-table>
    </el-card>
    <el-card :loading="loading" title="" class="act-info">
      <cu-form :form-items='fieldData' :span="12" ref="editForm">
          <template #action>
              <cu-button type="primary" size='default'  @click="handleOk">确认发放</cu-button>
          </template>
      </cu-form>
      <cu-table :columns="resTableKeys" :data-list="resInfo" :pagination="null" :loading="loading">

      </cu-table>
    </el-card>

  </div>
</template>



<style lang="less" scoped>
.main {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;

  .tel-info {
    width: 80%;
  }

  .act-info {
    width: 80%;

    .submit-button {
      margin-left: 30px;
    }
  }
}
</style>