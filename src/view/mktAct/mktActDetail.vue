<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue';
import { mktActInfo, mktActDetail, addMktActDetail, editMktActDetail } from '@/api/mktAct/mktAct';
import { MktActInfoFace, DetailDataFace, InfoFace } from '@/interface/mktAct';
import { rightsTypes, actStatus, calcTypes, useSubFlagType, useMultiFlagType, giveTypes, subFlag, multiFlag, hdCycleFlags, calcParams } from '@/api/cfg';
import { refdata } from '@/hooks/refdata';
import { useRouter, useRoute } from 'vue-router';
import jsonTool from '@/utils/jsonTool';
import { message, Modal } from '@/utils/ui';

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
// const txnSearchDate = datetool.dayRange(-7);
const tableCols = refdata.columnsRef([
  {
    label: '权益名称',
    propName: 'rightsName',
    width: '150px',
  },
  {
    label: '权益类型',
    propName: 'rightsType',
    options: rightsTypes,
    width: '100px',
  },
  {
    label: '权益状态',
    propName: 'status',
    options: actStatus,
    width: '100px',
  },
  {
    label: '算法',
    propName: 'calcType',
    options: calcTypes,
    width: '100px',
  },
  {
    label: '券使用范围',
    propName: 'useSubFlag',
    options: useSubFlagType,
    width: '120px',
  },
  {
    label: '券使用条件',
    propName: 'useCondition',
    width: '200px',
  },
  {
    label: '前置条件处理',
    propName: 'calcCondition',
    width: '200px',
    overflow: true,
  },
  {
    label: '权益图片',
    propName: 'rightsImg',
    width: '200px',
    // overflow: true,
  },
  {
    label: '开始时间',
    propName: 'useStart',
    width: '180px',
  },
  {
    label: '截止时间',
    propName: 'useExp',
    width: '180px',
  },
  {
    label: '支持使用叠加',
    propName: 'useMultiFlag',
    options: useMultiFlagType,
    width: '100px',
  },

  {
    label: '活动优先级',
    propName: 'usePriority',
    width: '110px',
  },
  {
    label: '赠送有效期标识',
    propName: 'giveType',
    options: giveTypes,
    width: '150px',
  },
  {
    label: '优惠有效期天数',
    propName: 'giveDay',
    width: '150px',
  },
  {
    label: '更新时间',
    propName: 'updTime',
    width: '180px',
  },
  {
    label: '更新人',
    propName: 'updName',
  },
]);
const searchFiled = refdata.itemsRef([
  {
    selectProps: {},
    label: '活动名称',
    propName: 'actId',
    placeholder: '活动名称',
    width: '300px',
    defaultValue: useRoute().query.actId,
  },
]);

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
    propName: 'actId',
    placeholder: '请选择活动名称',
    span: 8,
    rules: [
      {
        required: true,
        message: '请选择活动名称',
      },
    ],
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
    onChange: showSomeInfo,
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
    onChange: showCouponInput,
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
    placeholder: '起始金额',
    // defaultValue: 0,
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
    placeholder: '积分数值',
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
    placeholder: '起始积分',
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
    placeholder: '增加积分',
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
    placeholder: '最大积分',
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
    max: 9.99,
    min: 1,
    step: 0.01,
    precision: 2,
    rules: [
      {
        required: true,
        message: '请输入折扣',
      },
    ],
    span: 8,
    // defaultValue: 1,
  },
  {
    numberProps: {},
    label: '最大优惠金额',
    propName: 'giveMax',
    placeholder: '最大优惠金额',
    rules: [
      {
        required: true,
        message: '请输入最大优惠金额',
      },
    ],
    span: 8,
    min: 0,
  },
  {
    numberProps: {},
    label: '金额',
    propName: 'amtValue',
    placeholder: '金额',
    rules: [
      {
        required: true,
        message: '请输入金额',
      },
    ],
    span: 8,
    min: 0,
  },
  {
    datePicker: {
      isRange: true,
      showTime: true,
    },
    label: '活动时间范围',
    propName: 'txntimeRange',
    propNames: {
      start: 'useStart',
      end: 'useExp',
    },
    placeholder: '时间范围',
    span: 16,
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
    radioBtn: {},
    label: '券使用叠加',
    propName: 'useMultiFlag',
    options: multiFlag,
    defaultValue: 'Y',
    span: 8,
  },
  {
    numberProps: {},
    label: '优先级',
    propName: 'usePriority',
    placeholder: '请填写优先级',
    span: 8,
    rules: [
      {
        required: true,
        message: '请填写优先级',
      },
    ],
    min: 1,
  },
  {
    selectProps: {},
    label: '换算条件',
    propName: 'calcParam',
    options: calcParams,
    placeholder: '请选择换算条件',
    span: 8,
    defaultValue: 'txnAmt',
    rules: [
      {
        required: true,
        message: '请选择换算条件',
      },
    ],
  },
  {
    numberProps: {},
    label: '有效期时间',
    propName: 'giveDay',
    span: 8,
    placeholder: '赠送有效期时间',
    rules: [
      {
        required: true,
        message: '请输入赠送有效期时间',
      },
    ],
    min: 1,
  },
  {
    selectProps: {},
    label: '有效期标识',
    propName: 'giveType',
    options: giveTypes,
    placeholder: '赠送有效期标识',
    span: 8,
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

const route = useRoute();
const router = useRouter();
const actId = route.query.actId;
const ifVisible = route.query.visible;
const tableData = ref([] as DetailDataFace[]);
let search = ref({} as { [key: string]: any });
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, 'propName');
const actFormItems = jsonTool.arrayToJson(fieldData.value, 'propName');
// const form = ref({} as DetailFormFace);
const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);

/**
 * 获取数据相关
 * start
 */
async function getOptions(actId?: any) {
  console.log('actId', actId);
  //获取活动表
  const options = await mktActInfo<MktActInfoFace>({}, { page: 1, pageSize: 99 });
  // console.log('options', options);
  let searchActIdItem = searchFormItems.actId;
  searchActIdItem.options = options.rows.map(item => {
    return {
      label: item.actName,
      value: item.actId,
    };
  });
  let ActIdItem = actFormItems.actId;
  ActIdItem.options = options.rows.map(item => {
    return {
      label: item.actName,
      value: item.actId,
    };
  });
  if (actId && ifVisible) {
    add(actId);
    nextTick(() => {
      dlgVisible.value = true;
      searchActIdItem.defaultValue = actId;
      ActIdItem.defaultValue = actId;
    });
  }
  // if (!Did) {
  //   if (searchActIdItem.defaultValue) {
  //     searchActIdItem.disabled = true;
  //   } else {
  //     searchActIdItem.disabled = false;
  //   }
  // }
}

async function getTableData() {
  loading.value = true;
  if (actId) {
    search.value.actId = actId;
  }
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await mktActDetail<DetailDataFace>(search.value, params);
  tableData.value = data.rows;
  // console.log("data.rows", data.rows)
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: DetailDataFace) {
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
 * 获取数据相关
 * end
 */

/**
 * 弹框内部点击事件处理 start
 */
// Point相关input的显示控制
function showPoint(value: boolean) {
  let pointItem = actFormItems.point;
  if (value) {
    nextTick(() => {
      pointItem.visible = true;
      pointItem.rules = [{ required: true, message: '请填写积分数值' }];
    });
  } else {
    nextTick(() => {
      pointItem.visible = false;
      pointItem.rules = [];
    });
  }
}

// PointSign相关input的显示控制
function showPointSign(value: boolean) {
  let initPointItem = actFormItems.initPoint;
  let stepPointItem = actFormItems.stepPoint;
  let maxPointItem = actFormItems.maxPoint;
  if (value) {
    nextTick(() => {
      initPointItem.visible = true;
      stepPointItem.visible = true;
      maxPointItem.visible = true;
      initPointItem.rules = [{ required: true, message: '请填写起始积分' }];
      stepPointItem.rules = [{ required: true, message: '请填写增加积分' }];
      maxPointItem.rules = [{ required: true, message: '请填写最大积分' }];
    });
  } else {
    nextTick(() => {
      initPointItem.visible = false;
      stepPointItem.visible = false;
      maxPointItem.visible = false;
      initPointItem.rules = [];
      stepPointItem.rules = [];
      maxPointItem.rules = [];
    });
  }
}

//Discount和reduce相关input的显示控制
function showDiscount(name: string, value: boolean) {
  let discountItem = actFormItems.discount;
  let giveMaxItem = actFormItems.giveMax;
  if (value) {
    switch (name) {
      case 'discount':
        nextTick(() => {
          discountItem.visible = true;
          giveMaxItem.visible = true;
          discountItem.rules = [{ required: true, message: '请输入折扣' }];
          giveMaxItem.rules = [];
        });
        break;
      case 'reduce':
        nextTick(() => {
          discountItem.visible = false;
          giveMaxItem.visible = true;
          discountItem.rules = [];
          giveMaxItem.rules = [{ required: true, message: '请输入最大优惠金额' }];
        });
        break;
    }
  } else {
    nextTick(() => {
      discountItem.visible = false;
      giveMaxItem.visible = false;
      discountItem.rules = [];
      giveMaxItem.rules = [];
    });
  }
}

// coupon相关input的显示控制
function showCoupon(rightName: string, value: boolean, calcType?: string) {
  let discountItem = actFormItems.discount;
  let amtValueItem = actFormItems.amtValue;
  let txntimeRangeItem = actFormItems.txntimeRange;
  // let expTimeItem = actFormItems.expTime;
  let useSubFlagItem = actFormItems.useSubFlag;
  let useMultiFlagItem = actFormItems.useMultiFlag;
  let usePriorityItem = actFormItems.usePriority;
  let calcParamItem = actFormItems.calcParam;
  let giveDayItem = actFormItems.giveDay;
  let giveTypeItem = actFormItems.giveType;
  if (value) {
    nextTick(() => {
      useSubFlagItem.visible = true;
      useMultiFlagItem.visible = true;
      usePriorityItem.visible = true;
      useSubFlagItem.rules = [{ required: true, message: '请选择券使用范围' }];
      useMultiFlagItem.rules = [{ required: true, message: '请选择券使用叠加' }];
      usePriorityItem.rules = [{ required: true, message: '请填写优先级' }];
    });
    if (rightName == 'gift' || calcType == 'fixValue' || calcType == 'discount') {
      if (calcType == 'discount') {
        nextTick(() => {
          discountItem.visible = true;
          discountItem.rules = [{ required: true, message: '请输入折扣' }];
        });
      } else {
        nextTick(() => {
          amtValueItem.visible = true;
          amtValueItem.rules = [{ required: true, message: '请输入金额' }];
        });
      }
      nextTick(() => {
        txntimeRangeItem.visible = true;
        // expTimeItem.visible = true;
        txntimeRangeItem.rules = [{ required: true, message: '请选择时间范围' }];
        // expTimeItem.rules = [{ required: true, message: '请选择结束时间' }];
      });
    } else if (rightName == 'coupon' && calcType == 'stairAmt') {
      nextTick(() => {
        calcParamItem.visible = true;
        giveDayItem.visible = true;
        giveTypeItem.visible = true;
        calcParamItem.rules = [{ required: true, message: '请选择换算条件' }];
        giveDayItem.rules = [{ required: true, message: '请输入赠送有效期时间' }];
        giveTypeItem.rules = [{ required: true, message: '请选择赠送有效期标识' }];
      });
    }
  } else {
    if (rightName == 'all') {
      nextTick(() => {
        amtValueItem.visible = false;
        txntimeRangeItem.visible = false;
        useSubFlagItem.visible = false;
        useMultiFlagItem.visible = false;
        usePriorityItem.visible = false;
        calcParamItem.visible = false;
        giveDayItem.visible = false;
        giveTypeItem.visible = false;
        amtValueItem.rules = [];
        txntimeRangeItem.rules = [];
        useSubFlagItem.rules = [];
        useMultiFlagItem.rules = [];
        usePriorityItem.rules = [];
        calcParamItem.rules = [];
        giveDayItem.rules = [];
        giveTypeItem.rules = [];
      });
    }
  }
}

// 几种rightsType的input显示总体控制
const rightsType = ref('');
function showSomeInfo(value: string) {
  rightsType.value = value;
  switch (value) {
    case 'discount':
      showPoint(false);
      showPointSign(false);
      showDiscount('discount', true);
      showCoupon('all', false);
      break;
    case 'score':
      showPoint(true);
      showPointSign(false);
      showDiscount('discount', false);
      showCoupon('all', false);
      break;
    case 'coupon':
      showPoint(false);
      showPointSign(false);
      showDiscount('discount', false);
      showCoupon('fixValue', false);
      break;
    case 'reduce':
      showPoint(false);
      showPointSign(false);
      showDiscount('reduce', true);
      showCoupon('all', false);
      break;

    case 'stored':
      showPoint(false);
      showPointSign(true);
      showDiscount('discount', false);
      showCoupon('all', false);
      break;
  }
}

// 选择算法来控制input显示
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
 * 弹框内部点击事件处理 end
 */

/**
 * 浮窗提交和取消操作
 * start
 */

/**
 * 添加或者修改提交
 */
function onFormListChange(queryParams: DetailDataFace) {
  console.log('queryParams', queryParams);
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  const { startAmt, hdCycleFlag, rightsType } = params;
  let info: InfoFace = {
    startAmt: startAmt ? startAmt : null,
    hdCycleFlag: hdCycleFlag,
  };
  switch (rightsType) {
    case 'score':
      info['point'] = params.point;
      break;
    // case 'pointSign':
    //   info['initPoint'] = params.initPoint;
    //   info['stepPoint'] = params.stepPoint;
    //   info['maxPoint'] = params.maxPoint;
    //   break;
    case 'discount':
      info['discount'] = params.discount;
      info['giveMax'] = params.giveMax;
      break;
    case 'reduce':
      info['giveMax'] = params.giveMax;
      break;
    // case 'gift':
    //   info['amtValue'] = params.amtValue;
    //   params.useCondition = JSON.stringify(params.startAmt);
    //   break;
    // case 'coupon':
    //   if (params.calcType == 'fixValue') {
    //     info['amtValue'] = params.amtValue;
    //   }
    //   if (params.calcType == 'discount') {
    //     info['discount'] = params.discount;
    //   }
    //   if (params.calcType == 'stairAmt') {
    //     info['calcParam'] = params.calcParam;
    //   }
    //   params.useCondition = JSON.stringify(params.startAmt);
    //   break;
  }
  params.calcCondition = JSON.stringify(info);
  if (form.value.operType) {
    delete params.id;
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
  } else {
    editMktActDetail(params.id, params).then(res => {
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
/**
 * 浮窗提交和取消操作
 * end
 */

// 新增
function add(actId: string) {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  if (actId) {
    fieldData.value.forEach(item => {
      item.visible = true;
      if (item.propName == 'actId') {
        item.disabled = true;
        item.defaultValue = actId;
      }
    });
  }
  fieldData.value.forEach(item => {
    item.visible = true;
    if (item.propName == 'actId') {
      item.disabled = false;
    }
  });
  form.value.operType = true;
  dlgVisible.value = true;
}

/**
 * 修改时内容回填
 */
//修改前面一页的

function edit(row: DetailDataFace) {
  console.log('row', row);
  dlgVisible.value = true;
  form.value.editType = true;

  //disabled设置
  // let ActIdItem = actFormItems.actId;
  // ActIdItem.disabled = true;
  // let statusItem = actFormItems.status;
  // statusItem.disabled = false;
  let { id, actId, calcCondition, calcType, giveDay, giveType, memo, rightsImg, rightsName, rightsType, status, useCondition, useMultiFlag, usePriority, useSubFlag, useStart, useExp } = row;
  console.log('权益类型', rightsType);
  // 时间格式转换
  let txntimeRange = [useStart, useExp];
  showSomeInfo(rightsType);
  showCouponInput(calcType);
  let startAmt = 0,
    point = 0,
    initPoint = 0,
    stepPoint = 0,
    maxPoint = 0,
    hdCycleFlag = '',
    giveMax = 0,
    discount = 1,
    calcParam = '',
    amtValue = 0;
  if (calcCondition) {
    let actParamInfo = JSON.parse(calcCondition);
    console.log('actParamInfo', actParamInfo);
    startAmt = parseInt(actParamInfo.startAmt);
    hdCycleFlag = actParamInfo.hdCycleFlag;
    switch (rightsType) {
      case 'score':
        point = parseInt(actParamInfo.point);
        break;
      // case 'pointSign':
      //   initPoint = parseInt(actParamInfo.initPoint);
      //   stepPoint = parseInt(actParamInfo.stepPoint);
      //   maxPoint = parseInt(actParamInfo.maxPoint);
      //   break;
      case 'discount':
        giveMax = +actParamInfo.giveMax;
        discount = +actParamInfo.discount;
        break;
      case 'reduce':
        giveMax = +actParamInfo.giveMax;
        break;
      // case 'gift':
      //   amtValue = +actParamInfo.amtValue;
      //   break;
      // case 'coupon':
      //   if (calcType == 'fixValue') {
      //     amtValue = +actParamInfo.amtValue;
      //   }
      //   if (calcType == 'discount') {
      //     discount = +actParamInfo.discount;
      //   }
      //   if (calcType == 'stairAmt') {
      //     calcParam = actParamInfo.calcParam;
      //   }
      //   break;
    }
  }

  form.value = {
    operType: false,
    id,
  };
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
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
        // startTime,
        // expTime,
        useMultiFlag,
        usePriority,
        useSubFlag,
        hdCycleFlag,
        amtValue,
        txntimeRange,
      });
    }
  });
}

onMounted(() => {
  getOptions(route.query.actId);
  getTableData();
});
</script>

<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange" ref="searchForm">
      <cu-button name="mktActDetail:add" type="primary" @click="add"> 新 增 </cu-button>
    </cu-action>
    <cu-table :columns="tableCols" actionWidth="120px" :dataList="tableData" :pagination="pageOptions" :loading="loading" :defaultExpandAll="true" @pagechange="getTableData">
      <template #action="{ scope }">
        <button-grp>
          <cu-button @click="edit(scope)" size="small" shape="round" name="mktActDetail:edit" iconName="edit" color="blue"> </cu-button>
        </button-grp>
      </template>
    </cu-table>
    <cu-dialog :title="form.operType ? '新增' : '修改'" :visible="dlgVisible" @ok="handleOk" @cancel="handleCancel" width="1000px">
      <cu-form :form-items="fieldData" ref="editForm" :span="24" labelWidth="150px" btnHidden> </cu-form>
      <!-- <template #footer class="field">
        <cu-button @click="goBack">取消 </cu-button>
        <cu-button class="submit-button" type="primary" @click="handleOk" v-if="actId">修改</cu-button>
        <cu-button class="submit-button" type="primary" @click="handleOk" v-else>添加</cu-button>
        <cu-button class="submit-button" @click="resetForm">重置</cu-button>
        <cu-button class="submit-button" @click="toNext" v-if="actId">下一步</cu-button>
      </template> -->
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
