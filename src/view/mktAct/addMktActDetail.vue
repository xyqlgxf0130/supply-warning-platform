<script lang="ts" setup>
import { onMounted, ref, nextTick, reactive } from 'vue';
import { mktActDetail, addMktActDetail, editMktActDetail, mktActInfo } from '@/api/mktAct/mktAct'; //接口
import { MktActInfoFace, DetailDataFace, DetailFormFace, InfoFace, DetailParamsFace } from '@/interface/mktAct';
import { rightsTypes, calcTypes, actStatus, subFlag, multiFlag, giveTypes, hdCycleFlags, calcParams } from '@/api/cfg';
import { useRouter, useRoute } from 'vue-router';
import { message, Modal } from '@/utils/ui';
import jsonTool from '@/utils/jsonTool';
import { refdata } from '@/hooks/refdata';
import dayjs from 'dayjs';

const loading = ref(false);
const fieldData = refdata.itemsRef([
  {
    dividerProps: {},
    label: '基础信息',
    propName: 'divider',
    span: 24,
  },
  {
    selectProps: {},
    label: '活动名称',
    propName: 'actName',
    placeholder: '请选择活动名称',
    span: 8,
    rules: [
      {
        required: true,
        message: '请选择活动名称',
      },
    ],
    disabled: true,
    defaultValue: useRoute().query.actId,
  },
  {
    selectProps: {},
    label: '权益类型',
    propName: 'rightsType',
    options: rightsTypes,
    placeholder: '请选择权益类型',
    span: 8,
    rules: [
      {
        required: true,
        message: '请选择权益类型',
      },
    ],
    onSelect: showSomeInfo,
  },
  {
    inputProps: {},
    label: '权益名称',
    propName: 'rightsName',
    placeholder: '请输入权益名称',
    rules: [
      {
        required: true,
        message: '请输入权益名称',
      },
    ],
    span: 8,
  },
  {
    selectProps: {},
    label: '权益状态',
    propName: 'status',
    options: actStatus,
    placeholder: '请选择权益状态',
    span: 8,
    defaultValue: 'S',
    disabled: true,
    rules: [
      {
        required: true,
        message: '请选择权益状态',
      },
    ],
  },
  {
    selectProps: {},
    label: '算法',
    propName: 'calcType',
    options: calcTypes,
    placeholder: '请选择算法名称',
    span: 8,
    rules: [
      {
        required: true,
        message: '请选择算法名称',
      },
    ],
    onSelect: showCouponInput,
  },
  {
    inputProps: {},
    label: '权益图片',
    propName: 'rightsImg',
    placeholder: '请输入权益图片',
    span: 8,
  },
  {
    numberProps: {},
    label: '起始金额',
    propName: 'startAmt',
    placeholder: '请输入起始金额',
    defaultValue: '0',
    rules: [
      {
        required: true,
        message: '请输入起始金额',
      },
    ],
    span: 8,
  },
  {
    selectProps: {},
    label: '周期控制',
    propName: 'hdCycleFlag',
    options: hdCycleFlags,
    placeholder: '请选择周期',
    span: 8,
    rules: [
      {
        required: true,
        message: '请选择周期',
      },
    ],
  },
  {
    dividerProps: {},
    label: '限制条件',
    propName: 'divider',
    span: 24,
  },
  {
    numberProps: {},
    label: '积分数值',
    propName: 'point',
    placeholder: '请输入积分数值',
    rules: [
      {
        required: true,
        message: '请输入积分数值',
      },
    ],
    span: 8,
  },
  {
    numberProps: {},
    label: '起始积分',
    propName: 'initPoint',
    placeholder: '请输入起始积分',
    rules: [
      {
        required: true,
        message: '请输入起始积分',
      },
    ],
    span: 8,
  },
  {
    numberProps: {},
    label: '增加积分',
    propName: 'stepPoint',
    placeholder: '请输入增加积分',
    rules: [
      {
        required: true,
        message: '请输入增加积分',
      },
    ],
    span: 8,
  },
  {
    numberProps: {},
    label: '最大积分',
    propName: 'maxPoint',
    placeholder: '请输入最大积分',
    rules: [
      {
        required: true,
        message: '请输入最大积分',
      },
    ],
    span: 8,
  },
  {
    numberProps: {},
    label: '折扣',
    propName: 'discount',
    placeholder: '请输入折扣',
    rules: [
      {
        required: true,
        message: '请输入折扣',
      },
    ],
    span: 8,
    min: 0,
    max: 1,
    step: 0.01,
    defaultValue: '1',
  },
  {
    numberProps: {},
    label: '最大优惠金额',
    propName: 'giveMax',
    placeholder: '请输入最大优惠金额',
    rules: [
      {
        required: true,
        message: '请输入最大优惠金额',
      },
    ],
    span: 8,
  },
  {
    numberProps: {},
    label: '金额',
    propName: 'amtValue',
    placeholder: '请输入金额',
    rules: [
      {
        required: true,
        message: '请输入金额',
      },
    ],
    span: 8,
  },
  {
    datePicker: {
      isRange: true,
      showTime: true,
    },
    label: '开始日期',
    propName: 'txntimeRange',
    propNames: {
      start: 'startTime',
      end: 'expTime',
    },
    span: 8,
    // defaultValue: txnSearchDate,
    placeholder: '请输入日期',
    rules: [
      {
        required: true,
        message: '请填写日期',
      },
    ],
  },
  {
    selectProps: {},
    label: '券使用范围',
    propName: 'useSubFlag',
    options: subFlag,
    placeholder: '请选择券使用范围',
    span: 8,
    defaultValue: 'Y',
    rules: [
      {
        required: true,
        message: '请选择券使用范围',
      },
    ],
  },
  {
    radioProps: {},
    label: '券使用叠加',
    propName: 'useMultiFlag',
    options: multiFlag,
    defaultValue: 'Y',
    span: 8,
  },
  {
    numberProps: {},
    label: '优先级',
    propName: 'priority',
    placeholder: '请填写优先级',
    span: 8,
    rules: [
      {
        required: true,
        message: '请填写优先级',
      },
    ],
  },
  {
    selectProps: {},
    label: '换算条件',
    propName: 'calcParam',
    options: calcParams,
    placeholder: '请选择换算条件',
    span: 8,
    defaultValue: 'Y',
    rules: [
      {
        required: true,
        message: '请选择换算条件',
      },
    ],
  },
  {
    datePicker: {},
    label: '有效期时间',
    propName: 'giveDay',
    // propNames: {
    //   start: 'startTime',
    //   end: 'expTime',
    // },
    span: 8,
    placeholder: '请输入赠送有效期时间',
    rules: [
      {
        required: true,
        message: '请输入赠送有效期时间',
      },
    ],
  },
  {
    selectProps: {},
    label: '有效期标识',
    propName: 'giveType',
    options: giveTypes,
    placeholder: '请选择赠送有效期标识',
    span: 8,
    defaultValue: 'Y',
    rules: [
      {
        required: true,
        message: '请选择赠送有效期标识',
      },
    ],
  },
  {
    inputProps: {},
    label: '活动说明',
    propName: 'memo',
    placeholder: '请填写活动说明',
    span: 24,
  },
]);

const actFormItems = jsonTool.arrayToJson(fieldData.value, 'name');
const form = ref({} as DetailFormFace);
const formlist = ref();
// const formlist = ref<null | HTMLFormElement>(null);
const route = useRoute();
const router = useRouter();
let actId = route.query.actId;
let Did = route.query.id;

/**
 * 获取数据相关
 * start
 */
async function getOptions() {
  //获取活动表
  const options = await mktActInfo<MktActInfoFace>({}, { page: 1, pageSize: 99 });
  let ActIdItem = actFormItems.actId;
  if (ActIdItem) {
    ActIdItem.options = options.rows.map(item => {
      return {
        label: item.actName,
        value: item.actId,
      };
    });
    if (!Did) {
      if (ActIdItem.defaultValue) {
        ActIdItem.disabled = true;
      } else {
        ActIdItem.disabled = false;
      }
    }
  }
}

/**
 * Point相关input的显示控制
 */
function showPoint(value: boolean) {
  let pointItem = actFormItems.point;
  if (value) {
    pointItem.visible = true;
    pointItem.rules = [{ required: true }];
  } else {
    pointItem.visible = false;
    pointItem.rules = [];
  }
  formlist.value.setItemRule('point', pointItem.rules);
}

/**
 * PointSign相关input的显示控制
 */
function showPointSign(value: boolean) {
  let initPointItem = actFormItems.initPoint;
  let stepPointItem = actFormItems.stepPoint;
  let maxPointItem = actFormItems.maxPoint;
  if (value) {
    initPointItem.visible = true;
    initPointItem.rules = [{ required: true }];
    stepPointItem.visible = true;
    stepPointItem.rules = [{ required: true }];
    maxPointItem.visible = true;
    maxPointItem.rules = [{ required: true }];
  } else {
    initPointItem.visible = false;
    initPointItem.rules = [];
    stepPointItem.visible = false;
    stepPointItem.rules = [];
    maxPointItem.visible = false;
    maxPointItem.rules = [];
  }
  formlist.value.setItemRule('initPoint', initPointItem.rules);
  formlist.value.setItemRule('stepPoint', stepPointItem.rules);
  formlist.value.setItemRule('maxPoint', maxPointItem.rules);
}

/**
 * Discount和reduce相关input的显示控制
 */
function showDiscount(name: string, value: boolean) {
  let discountItem = actFormItems.discount;
  let giveMaxItem = actFormItems.giveMax;
  if (value) {
    switch (name) {
      case 'discount':
        discountItem.visible = true;
        discountItem.rules = [{ required: true, message: '请输入折扣' }];
        giveMaxItem.visible = true;
        giveMaxItem.rules = [];
        break;
      case 'reduce':
        discountItem.visible = false;
        discountItem.rules = [];
        giveMaxItem.visible = true;
        giveMaxItem.rules = [{ required: true, message: '请输入最大优惠金额' }];
        break;
    }
  } else {
    discountItem.visible = false;
    discountItem.rules = [];
    giveMaxItem.visible = false;
    giveMaxItem.rules = [];
  }
  formlist.value.setItemRule('discount', discountItem.rules);
  formlist.value.setItemRule('giveMax', giveMaxItem.rules);
}

/**
 * coupon相关input的显示控制
 */
function showCoupon(rightName: string, value: boolean, calcType?: string) {
  let discountItem = actFormItems.discount;
  let amtValueItem = actFormItems.amtValue;
  let startTimeItem = actFormItems.startTime;
  let expTimeItem = actFormItems.expTime;
  let useSubFlagItem = actFormItems.useSubFlag;
  let useMultiFlagItem = actFormItems.useMultiFlag;
  let usePriorityItem = actFormItems.usePriority;
  let calcParamItem = actFormItems.calcParam;
  let giveDayItem = actFormItems.giveDay;
  let giveTypeItem = actFormItems.giveType;
  if (value) {
    useSubFlagItem.visible = true;
    useSubFlagItem.rules = [{ required: true }];
    useMultiFlagItem.visible = true;
    useMultiFlagItem.rules = [{ required: true }];
    usePriorityItem.visible = true;
    usePriorityItem.rules = [{ required: true }];
    if (rightName == 'gift' || calcType == 'fixValue' || calcType == 'discount') {
      if (calcType == 'discount') {
        discountItem.visible = true;
        discountItem.rules = [{ required: true }];
      } else {
        amtValueItem.visible = true;
        amtValueItem.rules = [{ required: true }];
      }
      startTimeItem.visible = true;
      startTimeItem.rules = [{ required: true }];
      expTimeItem.visible = true;
      expTimeItem.rules = [{ required: true }];
    } else if (rightName == 'coupon' && calcType == 'stairAmt') {
      calcParamItem.visible = true;
      calcParamItem.rules = [{ required: true }];
      giveDayItem.visible = true;
      giveDayItem.rules = [{ required: true }];
      giveTypeItem.visible = true;
      giveTypeItem.rules = [{ required: true }];
    }
  } else {
    if (rightName == 'all') {
      amtValueItem.visible = false;
      amtValueItem.rules = [];
      startTimeItem.visible = false;
      startTimeItem.rules = [];
      expTimeItem.visible = false;
      expTimeItem.rules = [];
      useSubFlagItem.visible = false;
      useSubFlagItem.rules = [];
      useMultiFlagItem.visible = false;
      useMultiFlagItem.rules = [];
      usePriorityItem.visible = false;
      usePriorityItem.rules = [];
      calcParamItem.visible = false;
      calcParamItem.rules = [];
      giveDayItem.visible = false;
      giveDayItem.rules = [];
      giveTypeItem.visible = false;
      giveTypeItem.rules = [];
    }
  }
  formlist.value.setItemRule('discount', discountItem.rules);
  formlist.value.setItemRule('amtValue', amtValueItem.rules);
  formlist.value.setItemRule('startTime', startTimeItem.rules);
  formlist.value.setItemRule('expTime', expTimeItem.rules);
  formlist.value.setItemRule('useSubFlag', useSubFlagItem.rules);
  formlist.value.setItemRule('useMultiFlag', useMultiFlagItem.rules);
  formlist.value.setItemRule('usePriority', usePriorityItem.rules);
  formlist.value.setItemRule('calcParam', calcParamItem.rules);
  formlist.value.setItemRule('giveDay', giveDayItem.rules);
  formlist.value.setItemRule('giveType', giveTypeItem.rules);
}

/**
 * 几种rightsType的input显示总体控制
 */
const rightsType = ref('');
function showSomeInfo(value: string) {
  // console.log("value", value);
  rightsType.value = value;
  switch (value) {
    case 'point':
      showPoint(true);
      showPointSign(false);
      showDiscount('discount', false);
      showCoupon('all', false);
      break;
    case 'pointSign':
      showPoint(false);
      showPointSign(true);
      showDiscount('discount', false);
      showCoupon('all', false);
      break;
    case 'discount':
      showPoint(false);
      showPointSign(false);
      showDiscount('discount', true);
      showCoupon('all', false);
      break;
    case 'reduce':
      showPoint(false);
      showPointSign(false);
      showDiscount('reduce', true);
      showCoupon('all', false);
      break;
    case 'gift':
      showPoint(false);
      showPointSign(false);
      showDiscount('discount', false);
      showCoupon('all', false);
      showCoupon('gift', true);
      break;
    case 'coupon':
      showPoint(false);
      showPointSign(false);
      showDiscount('discount', false);
      showCoupon('fixValue', false);
      break;
  }
}

/**
 * 选择算法来控制input显示
 */
function showCouponInput(value?: string) {
  if (rightsType.value == 'coupon' && value == 'stairAmt') {
    showCoupon('all', false);
    showCoupon('coupon', true, 'stairAmt');
  }
  if (rightsType.value == 'coupon' && value == 'fixValue') {
    showCoupon('all', false);
    showCoupon('coupon', true, 'fixValue');
  }
}

/**
 * 修改时内容回填
 */
const actDetailInfo = ref({} as DetailDataFace);
async function getServerData() {
  if (Did) {
    let data = await mktActDetail<DetailDataFace>({ id: Did }, { page: 1, pageSize: 99 });
    actDetailInfo.value = data.rows[0];
    //disabled设置
    let ActIdItem = actFormItems.actId;
    ActIdItem.disabled = true;
    let statusItem = actFormItems.status;
    statusItem.disabled = false;
    //时间读取
    let startTime = actDetailInfo.value.useStart;
    let expTime = actDetailInfo.value.useExp;
    let { id, actId, calcCondition, calcType, giveDay, giveType, memo, rightsImg, rightsName, rightsType, status, useCondition, useMultiFlag, usePriority, useSubFlag } = actDetailInfo.value;
    showSomeInfo(rightsType);
    showCouponInput(calcType);
    // calcCondition json格式转换
    let startAmt = '',
      point = '',
      initPoint = '',
      stepPoint = '',
      maxPoint = '',
      hdCycleFlag = '',
      giveMax = '',
      discount = '',
      calcParam = '',
      amtValue = '';
    if (calcCondition) {
      let actParamInfo = JSON.parse(calcCondition);
      startAmt = actParamInfo.startAmt;
      hdCycleFlag = actParamInfo.hdCycleFlag;
      switch (rightsType) {
        case 'point':
          point = actParamInfo.point;
          break;
        case 'pointSign':
          initPoint = actParamInfo.initPoint;
          stepPoint = actParamInfo.stepPoint;
          maxPoint = actParamInfo.maxPoint;
          break;
        case 'discount':
          giveMax = actParamInfo.giveMax;
          discount = actParamInfo.discount;
          break;
        case 'reduce':
          giveMax = actParamInfo.giveMax;
          break;
        case 'gift':
          amtValue = actParamInfo.amtValue;
          break;
        case 'coupon':
          if (calcType == 'fixValue') {
            amtValue = actParamInfo.amtValue;
          }
          if (calcType == 'discount') {
            discount = actParamInfo.discount;
          }
          if (calcType == 'stairAmt') {
            calcParam = actParamInfo.calcParam;
          }
          break;
      }
    }
    //时间格式转换
    // if (startTime) {
    //   startTime = dayjs(startTime, 'YYYY-MM-DD hh:mm:ss');
    // }
    // if (expTime) {
    //   expTime = dayjs(expTime, 'YYYY-MM-DD hh:mm:ss');
    // }
    form.value.editType = true;
    nextTick(() => {
      if (formlist.value) {
        formlist.value.setFormVal({
          id,
          actId,
          startAmt,
          point,
          initPoint,
          stepPoint,
          maxPoint,
          giveMax,
          discount,
          calcType,
          giveDay,
          giveType,
          memo,
          rightsImg,
          rightsName,
          rightsType,
          status,
          useCondition,
          startTime,
          expTime,
          useMultiFlag,
          usePriority,
          useSubFlag,
          hdCycleFlag,
          amtValue,
        });
      }
    });
  }
}

/**
 * 添加或者修改提交
 */
function onFormListChange(queryParams: DetailParamsFace) {
  // console.log("queryParams", queryParams)
  if (!queryParams) {
    return;
  }
  if (queryParams.startTime) {
    queryParams.startTime = queryParams.startTime.format('YYYY-MM-DD hh:mm:ss');
  }
  if (queryParams.expTime) {
    queryParams.expTime = queryParams.expTime.format('YYYY-MM-DD hh:mm:ss');
  }

  let params = Object.assign(queryParams, form.value);
  const { startAmt, hdCycleFlag, rightsType } = params;
  let info: InfoFace = {
    startAmt: startAmt ? startAmt : null,
    hdCycleFlag: hdCycleFlag,
  };
  switch (rightsType) {
    case 'point':
      info['point'] = params.point;
      break;
    case 'pointSign':
      info['initPoint'] = params.initPoint;
      info['stepPoint'] = params.stepPoint;
      info['maxPoint'] = params.maxPoint;
      break;
    case 'discount':
      info['discount'] = params.discount;
      info['giveMax'] = params.giveMax;
      break;
    case 'reduce':
      info['giveMax'] = params.giveMax;
      break;
    case 'gift':
      info['amtValue'] = params.amtValue;
      params.useCondition = JSON.stringify(params.startAmt);
      break;
    case 'coupon':
      if (params.calcType == 'fixValue') {
        info['amtValue'] = params.amtValue;
      }
      if (params.calcType == 'discount') {
        info['discount'] = params.discount;
      }
      if (params.calcType == 'stairAmt') {
        info['calcParam'] = params.calcParam;
      }
      params.useCondition = JSON.stringify(params.startAmt);
      break;
  }
  params.calcCondition = JSON.stringify(info);
  if (form.value.editType) {
    editMktActDetail(params).then(res => {
      message.success('修改成功');
      setTimeout(() => {
        router.push({
          path: '/mkt-act-cycle',
          query: {
            id: params.id,
            actId: params.actId,
          },
        });
      }, 1000);
    });
  } else {
    addMktActDetail(params).then((res: any) => {
      message.success('新增成功');
      setTimeout(() => {
        router.push({
          path: '/mkt-act-cycle',
          query: {
            id: res,
            actId: params.actId,
          },
        });
      }, 1000);
    });
  }
}
function handleOk(e: HTMLElement) {
  if (formlist.value) {
    formlist.value.submitForm(e);
  }
}

function goBack() {
  router.push('/mkt-act-info');
}

function resetForm() {
  if (formlist.value) {
    formlist.value.resetForm();
  }
}
function toNext() {
  router.push({
    path: '/mkt-act-cycle',
    query: {
      actId: actDetailInfo.value.actId,
      id: Did,
    },
  });
}

onMounted(() => {
  getOptions();
  getServerData();
});
</script>

<template>
  <div>
    <a-card :loading="loading" class="card-info">
      <cu-form :form-items="fieldData" ref="formlist" :span="24" btnHidden @change="onFormListChange">
        <template #field class="field">
          <a-form-item v-if="actId">
            <a-button @click="goBack">返回活动列表</a-button>
          </a-form-item>
          <a-form-item>
            <a-button class="submit-button" type="primary" @click="handleOk" v-if="Did">修改</a-button>
            <a-button class="submit-button" type="primary" @click="handleOk" v-else>添加</a-button>
          </a-form-item>
          <a-form-item>
            <a-button class="submit-button" @click="resetForm">重置</a-button>
          </a-form-item>
          <a-form-item>
            <a-button class="submit-button" @click="toNext" v-if="Did">下一步</a-button>
          </a-form-item>
        </template>
      </cu-form>
    </a-card>
  </div>
</template>

<style lang="less" scoped>
.card-info {
  width: 1100px;
  margin: 0 auto 10px;

  .button-box {
    width: 500px;
    margin: 0 auto;
    text-align: center;

    .add-submit {
      margin-left: 20px;
    }
  }
}
</style>
