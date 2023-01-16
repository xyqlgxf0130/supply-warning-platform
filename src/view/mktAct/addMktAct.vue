<script lang="ts" setup>
import { onMounted, ref, nextTick, computed } from 'vue';
import { mchPayList } from '@/api/merchant/mchPay'; //商户号接口
import { useRouter, useRoute } from 'vue-router';
// import { getMchGroupList } from '@/api/merchant/mchGroup'; //商户组接口
import { mktActInfo, addMktAct, editMktAct, getMartekType } from '@/api/mktAct/mktAct'; //接口
import { MktActInfoFace, MktActInfoFormFace, MartekType } from '@/interface/mktAct';
import { MchPayDataFace } from '@/interface/merchant';
import { actTypes, actStatus, showFlags, subFlag, multiFlag, merFlags, sumTypes, martekTypes, vehicleTypes, payTypes } from '@/api/cfg';
import jsonTool from '@/utils/jsonTool';
import { refdata } from '@/hooks/refdata';
import { message, Modal } from '@/utils/ui';
// import dayjs from 'dayjs';
// import { MchPayDataFace, MchGroupDataFace } from '@/interface/merchant';

const loading = ref(false);
const fieldData = refdata.itemsRef([
  {
    dividerProps: {},
    label: '基础信息',
    propName: 'divider',
    span: 24,
  },
  {
    label: '发行机构',
    orgSelect: {},
    propName: 'orgCode',
    placeholder: '请选择发行机构',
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
  },
  {
    label: '受理机构',
    orgSelect: {},
    propName: 'acqOrgCode',
    placeholder: '请选择受理机构',
    rules: [
      {
        required: true,
        message: '请选择受理机构',
      },
    ],
    replaceFields: {
      children: 'children',
      label: 'orgName',
      key: 'id',
      value: 'orgCode',
    },
    onSelect: getOrgCode,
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
  },
  {
    selectProps: {},
    label: '活动展示',
    propName: 'showFlag',
    options: showFlags,
    defaultValue: 'Y',
    span: 8,
    onChange: showOtherName,
  },
  {
    inputProps: {},
    label: '活动别称',
    propName: 'actShowName',
    placeholder: '请填写活动别称',
    rules: [
      {
        required: true,
        message: '请填写活动别称',
      },
    ],
    span: 8,
  },
  {
    selectProps: {},
    label: '活动类型',
    propName: 'actType',
    options: actTypes,
    placeholder: '请选择活动类型',
    span: 8,
    rules: [
      {
        required: true,
        message: '请填写活动类型',
      },
    ],
    onSelect: shareInfo,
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
      end: 'endTime',
    },
    span: 8,
    // defaultValue: txnSearchDate,
    placeholder: '请输入开始日期',
    rules: [
      {
        required: true,
        message: '请填写开始日期',
      },
    ],
  },
  {
    datePicker: {
      isRange: true,
      showTime: true,
    },
    label: '截止日期',
    propName: 'txntimeRange',
    propNames: {
      start: 'startTime',
      end: 'expTime',
    },
    span: 8,
    // defaultValue: txnSearchDate,
    placeholder: '请输入截止日期',
    rules: [
      {
        required: true,
        message: '请填写截止日期',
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
    selectProps: {},
    label: '数量类型',
    propName: 'sumType',
    options: sumTypes,
    placeholder: '请选择数量类型',
    span: 8,
    rules: [
      {
        required: true,
        message: '请选择数量类型',
      },
    ],
    onSelect: showSumNum,
  },
  {
    numberProps: {},
    label: '活动总数',
    propName: 'sumNum',
    placeholder: '请填写活动总数',
    span: 8,
    rules: [
      {
        required: true,
        message: '请填写活动总数',
      },
    ],
  },
  {
    radioProps: {},
    label: '活动叠加',
    propName: 'multiFlag',
    options: multiFlag,
    defaultValue: 'N',
    span: 8,
  },
  {
    selectProps: {},
    label: '商户控制类型',
    propName: 'merFlag',
    options: merFlags,
    placeholder: '请选择商户控制类型',
    span: 8,
    rules: [
      {
        required: true,
        message: '请选择商户控制类型',
      },
    ],
    onSelect: getMerIdOptions,
  },
  {
    selectProps: {},
    label: '活动商户',
    propName: 'merId',
    placeholder: '请选择活动商户',
    span: 8,
    rules: [
      {
        required: true,
        message: '请选择活动商户',
      },
    ],
  },
  {
    selectProps: {},
    label: '活动范围',
    propName: 'subFlag',
    options: subFlag,
    placeholder: '请选择活动范围',
    span: 8,
    rules: [
      {
        required: true,
        message: '请选择活动范围',
      },
    ],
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
    label: '支付渠道',
    propName: 'payType',
    options: payTypes,
    placeholder: '请选择支付渠道',
    span: 8,
  },
  {
    selectProps: {},
    label: '营销模式',
    propName: 'martekType',
    options: martekTypes,
    placeholder: '请选择营销模式',
    span: 8,
  },
  {
    inputProps: {},
    label: '备注',
    propName: 'memo',
    placeholder: '请填写备注',
    span: 24,
  },
  {
    dividerProps: {},
    label: '邀请信息',
    propName: 'divider',
    span: 24,
  },
  {
    inputProps: {},
    label: '分享标题',
    propName: 'shareTitle',
    placeholder: '请填写分享标题',
    span: 8,
  },
  {
    numberProps: {},
    label: '活动次数',
    propName: 'invNum',
    placeholder: '请填写活动次数',
    span: 8,
    disabled: true,
  },
  {
    numberProps: {},
    label: '活动数量',
    propName: 'expNum',
    placeholder: '请填写活动数量',
    span: 8,
    disabled: true,
  },
  {
    inputProps: {},
    label: '活动图片',
    propName: 'actPic',
    placeholder: '请填写活动图片url',
    span: 8,
    disabled: true,
  },
  {
    inputProps: {},
    label: '活动分享图片',
    propName: 'actSharePic',
    placeholder: '请填写活动分享图片url',
    span: 16,
    disabled: true,
  },
]);
const actFormItems = jsonTool.arrayToJson(fieldData.value, 'name');

const form = ref({} as MktActInfoFormFace);
const formlist = ref(); //<null | HTMLFormElement>(null);
const route = useRoute();
const router = useRouter();
let actId = route.query.actId;
const actPic = ref('');
const actSharePic = ref('');

/**
 * 修改时内容回填
 */
const actInfo = ref({} as MktActInfoFace);
async function getServerData() {
  if (actId) {
    let data = await mktActInfo<MktActInfoFace>({ actId: actId }, { page: 1, pageSize: 99 });
    // console.log("data", data)
    actInfo.value = data.rows[0];
    form.value.editType = true;
    let { acqOrgCode, acqOrgName, orgCode, orgName, actImg, actName, actParam, actShowName, actType, auditMemo, martekType, memo, merFlag, merId, multiFlag, payType, priority, promiseId, showFlag, status, subFlag, sumNum, sumType, useNum, vehicleType } = actInfo.value;
    //时间格式转换
    let expTime = actInfo.value.exp;
    let startTime = actInfo.value.start;
    // if (expTime) {
    //   expTime = dayjs(expTime, 'YYYY-MM-DD hh:mm:ss');
    // }
    // if (startTime) {
    //   startTime = dayjs(startTime, 'YYYY-MM-DD hh:mm:ss');
    // }
    //actParam json格式转换
    let invNum = '';
    let expNum = '';
    if (actParam) {
      let actParamInfo = JSON.parse(actParam);
      invNum = actParamInfo.invNum;
      expNum = actParamInfo.expNum;
    }
    //当活动类型为邀请时，邀请信息部分解封
    shareInfo(actType);
    nextTick(() => {
      if (formlist.value) {
        formlist.value.setFormVal({
          actId,
          acqOrgCode,
          acqOrgName,
          orgCode,
          orgName,
          actImg,
          actName,
          actShowName,
          invNum,
          expNum,
          actType,
          auditMemo,
          martekType,
          memo,
          merFlag,
          merId,
          multiFlag,
          payType,
          priority,
          promiseId,
          showFlag,
          status,
          subFlag,
          sumNum,
          sumType,
          useNum,
          vehicleType,
          expTime,
          startTime,
        });
      }
    });
  }
}

/**
 * 获取营销模式--搜索条件：受理机构号getOrgCode
 */
const orgCode = ref('');
async function getOrgCode(value: string) {
  orgCode.value = value;
  //console.log('受理机构号:', value)
  const MartekTypeOptions = await getMartekType<MartekType>({ orgCode: orgCode.value });
  let MartekTypeItem = actFormItems.martekType;
  if (MartekTypeItem) {
    MartekTypeItem.options = MartekTypeOptions.rows.map(item => {
      return {
        label: item.actPartnerCode,
        value: item.actPartnerCode,
      };
    });
  }
}

/* 活动展示showFlag:
 *     是 Y：活动别名actShowName为必填
 *     是 N：活动别名actShowName为非必填
 */
function showOtherName(e: Event) {
  //console.log('选择', (e.target as HTMLInputElement).value)
  let showFlagValue = (e.target as HTMLInputElement).value;
  let actShowNameItem = actFormItems.actShowName;
  if (actShowNameItem) {
    if (showFlagValue === 'Y') {
      actShowNameItem.rules = [
        {
          required: true,
          message: '请填写活动别称',
        },
      ];
    } else {
      actShowNameItem.rules = [];
    }
    formlist.value.setItemRule('actShowName', actShowNameItem.rules);
  }
}

/* 活动类型actType:
 *     invitation：邀请部分可填
 *     其他值：邀请部分信息不可填
 */
function shareInfo(value?: string) {
  // console.log('活动类型:', value)
  let shareTitleItem = actFormItems.shareTitle;
  let invNumItem = actFormItems.invNum;
  let expNumItem = actFormItems.expNum;
  let actPicItem = actFormItems.actPic;
  let actSharePicItem = actFormItems.actSharePic;
  if (value == 'invitation') {
    if (shareTitleItem) {
      shareTitleItem.disabled = false;
      shareTitleItem.rules = [
        {
          required: true,
          message: '请填写分享标题',
        },
      ];
      formlist.value.setItemRule('shareTitle', shareTitleItem.rules);
    }
    if (invNumItem) {
      invNumItem.disabled = false;
      invNumItem.rules = [
        {
          required: true,
          message: '请填写活动次数',
        },
      ];
      formlist.value.setItemRule('invNum', invNumItem.rules);
    }
    if (expNumItem) {
      expNumItem.disabled = false;
      expNumItem.rules = [
        {
          required: true,
          message: '请填写活动数量',
        },
      ];
      formlist.value.setItemRule('expNum', expNumItem.rules);
    }
    if (actPicItem) {
      actPicItem.disabled = false;
    }
    if (actSharePicItem) {
      actSharePicItem.disabled = false;
    }
  } else {
    if (shareTitleItem) {
      shareTitleItem.disabled = true;
      shareTitleItem.rules = [];
      formlist.value.setItemRule('shareTitle', shareTitleItem.rules);
    }
    if (invNumItem) {
      invNumItem.disabled = true;
      invNumItem.rules = [];
      formlist.value.setItemRule('invNum', invNumItem.rules);
    }
    if (expNumItem) {
      expNumItem.disabled = true;
      expNumItem.rules = [];
      formlist.value.setItemRule('expNum', expNumItem.rules);
    }
    if (actPicItem) {
      actPicItem.disabled = true;
    }
    if (actSharePicItem) {
      actSharePicItem.disabled = true;
    }
  }
}

/* 数量类型actType:
 *     不限 -1：活动总数sumNum 默认值为-1 为不可填
 *     其他值：活动总数sumNum 为输入数值
 */
function showSumNum(value: string) {
  // console.log('数量类型:', value)
  let sumNumItem = actFormItems.sumNum;
  if (sumNumItem) {
    if (value == '-1') {
      sumNumItem.disabled = true;
      sumNumItem.defaultValue = '-1';
      sumNumItem.rules = [];
      formlist.value.setItemRule('sumNum', sumNumItem.rules);
    } else {
      sumNumItem.disabled = false;
      sumNumItem.rules = [
        {
          required: true,
          message: '请填写活动总数',
        },
      ];
      formlist.value.setItemRule('sumNum', sumNumItem.rules);
    }
  }
}

/* 商户控制类型merFlag:
 *     商户组 1：活动商户merId就显示 ：商户组下拉
 *     商户号 2：活动商户merId就显示 ：商户号下拉
 *     不限 -1：  活动商户merId就不能填，值为-1
 */
async function getMerIdOptions(value?: number) {
  let mchPayItem = actFormItems.merId;
  if (mchPayItem) {
    mchPayItem.disabled = false;
    mchPayItem.defaultValue = '';
    mchPayItem.options = [];
  }
  if (value == 1) {
    //商户组
    // const mchGroupOptions = await getMchGroupList<MchGroupDataFace>({ orgCode: orgCode.value }, { page: 1, pageSize: 99 });
    // console.log("mchGroupOptions", mchGroupOptions)
    // if (mchPayItem) {
    //   mchPayItem.options = mchGroupOptions.rows.map(item => {
    //     return {
    //       label: item.groupName,
    //       value: item.merGroupId,
    //     };
    //   });
    // }
  } else if (value == 2) {
    //商户号
    const mchPayOptions = await mchPayList<MchPayDataFace>({ orgCode: orgCode.value }, { page: 1, pageSize: 99 });
    // console.log("mchPayOptions", mchPayOptions)
    if (mchPayItem) {
      mchPayItem.options = mchPayOptions.rows.map(item => {
        return {
          label: item.merName,
          value: item.merNo,
        };
      });
    }
  } else {
    if (mchPayItem) {
      mchPayItem.disabled = true;
      mchPayItem.defaultValue = '-1';
    }
  }
}

/**
 * 获取数据相关
 * end
 * 浮窗提交和取消操作
 * start
 */
//新增时 活动参数actParam = {}

function onFormListChange(queryParams: MktActInfoFormFace) {
  if (!queryParams) {
    return;
  }
  if (queryParams.startTime) {
    queryParams.startTime = queryParams.startTime.format('YYYY-MM-DD hh:mm:ss');
  }
  if (queryParams.expTime) {
    queryParams.expTime = queryParams.expTime.format('YYYY-MM-DD hh:mm:ss');
  }
  // let params = Object.assign(queryParams)
  if (queryParams.invNum && queryParams.expNum) {
    let cycle = {
      invNum: queryParams.invNum,
      expNum: queryParams.expNum,
    };
    queryParams.actParam = JSON.stringify(cycle);
  }
  let params = Object.assign(queryParams, form.value);
  // console.log("params", params)
  if (form.value.editType) {
    editMktAct(params).then(res => {
      message.success('修改成功');
      setTimeout(() => {
        router.push({
          path: '/mkt-act-detail',
          query: {
            actId: actId,
          },
        });
      }, 1000);
    });
  } else {
    params.status = 'O';
    addMktAct(params).then((res: any) => {
      message.success('新增成功');
      // actId = res
      setTimeout(() => {
        router.push({
          path: '/mkt-act-detail',
          query: {
            actId: res,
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
    path: '/mkt-act-detail',
    query: {
      actId: actId,
    },
  });
}
onMounted(() => {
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
            <a-button class="submit-button" type="primary" @click="handleOk" v-if="actId">修改</a-button>
            <a-button class="submit-button" type="primary" @click="handleOk" v-else>添加</a-button>
          </a-form-item>
          <a-form-item>
            <a-button class="submit-button" @click="resetForm">重置</a-button>
          </a-form-item>
          <a-form-item>
            <a-button class="submit-button" @click="toNext" v-if="actId">下一步</a-button>
          </a-form-item>
        </template>
      </cu-form>
    </a-card>
  </div>
</template>

<style lang="scss" scoped>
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
