<script lang="ts" setup>
import { onMounted, ref, computed, reactive } from 'vue';
// import { getMchPayList } from '@/api/merchant/mchPay';
import { mchPayList } from '@/api/merchant/mchPay'; //商户号接口
import { mktActInfo, addMktActCoupon } from '@/api/mktAct/mktAct'; //接口
import { MktActInfoFace, DetailFormFace, Phone, CouponParamsFace } from '@/interface/mktAct';
import { MchPayDataFace } from '@/interface/merchant';
import { message, Modal } from '@/utils/ui';
import jsonTool from '@/utils/jsonTool';
import { refdata } from '@/hooks/refdata';
const loading = ref(false);
// const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const actTableKeys = refdata.columnsRef([
  {
    label: '会员手机',
    propName: 'phone',
    width: '100px',
  },
  {
    label: '实发数量',
    propName: 'num',
    width: '60px',
  },
]);
const tableCols = refdata.columnsRef([
  {
    label: '会员手机',
    propName: 'phone',
    width: '100px',
  },
  {
    label: '实发数量',
    propName: 'couponNum',
    width: '60px',
  },
]);
// tableCols.value = [

//   {
//     title: '操作',
//     key: 'action',
//     width: '80px',
//     fixed: 'right',
//   },
// ];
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
    replaceFields: {
      children: 'children',
      label: 'orgName',
      key: 'id',
      value: 'orgCode',
    },
    onSelect: getMchPayData,
  },
  {
    selectProps: {},
    label: '商户编号',
    propName: 'merNo',
    placeholder: '请选择商户编号',
    rules: [
      {
        required: true,
        message: '请选择商户编号',
      },
    ],
    visible: true,
    // defaultValue: useRoute().query.actId,
  },
  {
    selectProps: {},
    label: '活动名称',
    propName: 'actId',
    placeholder: '请选择活动名称',
    rules: [
      {
        required: true,
        message: '请选择活动名称',
      },
    ],
  },
]);
const fieldvip = refdata.itemsRef([
  {
    inputProps: {},
    label: '手机号',
    propName: 'phone',
    placeholder: '请填写会员手机号',
    span: 9,
    rules: [
      {
        required: true,
        message: '请填写会员手机号',
      },
    ],
  },
  {
    numberProps: {},
    label: '发放数量',
    propName: 'couponNum',
    placeholder: '请填写发放数量',
    span: 8,
    defaultValue: 1,
    rules: [
      {
        required: true,
        message: '请填写发放数量',
      },
    ],
  },
]);

const actFormItems = jsonTool.arrayToJson(fieldData.value, 'name');
const form = ref({} as DetailFormFace);
const formlist = ref<null | HTMLFormElement>(null);
const vipForm = ref<null | HTMLFormElement>(null);
const vipNoList = ref([] as Phone[]);
const resInfo = ref([] as Phone[]);
const formState = reactive<Phone>({
  phone: '',
  couponNum: 1,
});

const onFinish = (values: any) => {
  if (values) {
    vipNoList.value.unshift(values);
    if (vipForm.value) vipForm.value.resetForm();
  }
};

const disabled = computed(() => {
  return !(formState.phone && formState.couponNum);
});
const onResetVip = () => {
  vipNoList.value = [];
};

function del(row: Phone) {
  let index = vipNoList.value.indexOf(row, 0);
  vipNoList.value.splice(index, 1);
}
/**
 * 获取数据相关
 * start
 */
async function getOptions() {
  //获取活动表
  const MktActOptions = await mktActInfo<MktActInfoFace>({}, { page: 1, pageSize: 99 });
  let ActIdItem = actFormItems.actId;
  ActIdItem.options = MktActOptions.rows.map(item => {
    return {
      label: item.actName,
      value: item.actId,
    };
  });
}

//获取支付商户数组
async function getMchPayData(value?: number) {
  const mchPayOptions = await mchPayList<MchPayDataFace>({ orgCode: value }, { page: 1, pageSize: 99 });
  let mchPayItem = actFormItems.merNo;
  mchPayItem.options = mchPayOptions.rows.map(item => {
    return {
      label: item.merName,
      value: item.merNo,
    };
  });
}

/**
 * 获取数据相关
 * end
 * 浮窗提交和取消操作
 * start
 */
// 优惠券发放
function handleOk(e: HTMLElement) {
  //启动from表单里的提交onFormListChange回调处理方法
  if (formlist.value) {
    formlist.value.submitForm(e);
  }
}
function onFormListChange(queryParams: CouponParamsFace) {
  if (!queryParams) {
    return;
  }
  // console.log("queryParams", queryParams)
  queryParams.vipNoList = vipNoList.value;
  addMktActCoupon(queryParams).then((res: any) => {
    // console.log(" addMktActCoupon  res", res)
    message.success('发放成功');
    resInfo.value = res;

    setTimeout(() => {
      vipNoList.value = [];
      if (formlist.value) {
        //formlist.value.resetForm()
      }
    }, 1000);
  });
}

onMounted(() => {
  getOptions();
});
</script>

<template>
  <div class="main">
    <a-card :loading="loading" title="" class="tel-info">
      <form-list
        @change="onFinish"
        :form-items="fieldvip"
        ref="vipForm"
        label-width="auto"
        :reset-btn="{ visible: false }"
        :submit-btn="{
          label: '添加',
          type: 'primary',
        }"
      >
        <template #button class="inner-toolbar">
          <cu-button size="default" @click="onResetVip"> 清空 </cu-button>
        </template>
      </form-list>
      <cu-table :columns="tableCols" :dataSource="vipNoList" :showPager="false" :scroll="{ y: 150 }">
        <template #action="{ scope }">
          <cu-button @click="del(scope)" size="small" shape="round" name="mktActCycle:del" iconName="del" color="red"> </cu-button>
        </template>
      </cu-table>
    </a-card>
    <a-card :loading="loading" title="" class="act-info">
      <cu-form :form-items="fieldData" ref="formlist" :span="12" @change="onFormListChange" btnHidden>
        <template #field class="field">
          <a-form-item>
            <a-button class="submit-button" type="primary" @click="handleOk">确认发放</a-button>
          </a-form-item>
        </template>
      </cu-form>
      <cu-table :tableCols="actTableKeys" :dataSource="resInfo" :showPager="false" :loading="loading" :scroll="{ y: 150 }"> </cu-table>
    </a-card>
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
