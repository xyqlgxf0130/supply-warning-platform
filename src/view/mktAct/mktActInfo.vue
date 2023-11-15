<script lang="ts" setup>
  import { onMounted, ref, nextTick } from 'vue';
  import { showFlags, actTypes, useSubFlagType, useMultiFlagType, merFlags, sumTypes, actStatus, vehicleTypes, martekTypes, hdCycleFlags, userPoints, subFlag, multiFlag } from '@/api/cfg';
  import { refdata } from '@/hooks/refdata';
  import datetool from '@/utils/dateTool';
  import jsonTool from '@/utils/jsonTool';
  import { mchPayList } from '@/api/merchant/mchPay'; //商户号接口
  import { useRouter, useRoute } from 'vue-router';
  import { getMchGroupList } from '@/api/merchant/mchGroup'; //商户组接口
  import { mktActInfo, addMktAct, editMktAct, getMartekType, mktActType, uploadImage } from '@/api/mktAct/mktAct'; //接口
  import { MktActInfoFace, MartekType, MktActTypeFace } from '@/interface/mktAct';
  import { MchPayDataFace } from '@/interface/merchant';
  import { message, Modal } from '@/utils/ui';

  const loading = ref(false);
  const dlgVisible = ref(false);
  const pageOptions = refdata.pageOptions();
  const tableCols = refdata.columnsRef([
    {
      label: '发放机构',
      propName: 'orgCode',
      propCode: 'orgName',
      width: '200px',
    },
    {
      label: '受理机构',
      propName: 'acqOrgCode',
      propCode: 'acqOrgName',
      width: '200px',
    },
    {
      label: '活动名称',
      propName: 'actName',
      width: '200px',
    },
    {
      label: '活动别称',
      propName: 'actShowName',
      width: '200px',
    },
    {
      label: '活动展示',
      propName: 'showFlag',
      options: showFlags,
      width: '90px',
    },
    // {
    //   label: '活动编号',
    //   propName: 'actId',
    //   width: '200px',
    // },
    {
      label: '活动类型',
      propName: 'actType',
      options: actTypes,
      width: '100px',
    },
    {
      label: '活动范围',
      propName: 'subFlag',
      options: useSubFlagType,
      width: '130px',
    },
    {
      label: '开始时间',
      propName: 'start',
      width: '180px',
    },
    {
      label: '截止时间',
      propName: 'exp',
      width: '180px',
    },
    {
      label: '支持活动叠加',
      propName: 'multiFlag',
      options: useMultiFlagType,
      width: '120px',
    },
    {
      label: '活动优先级',
      propName: 'priority',
      width: '110px',
    },

    {
      label: '商户控制类型',
      propName: 'merFlag',
      options: merFlags,
      width: '110px',
    },
    {
      label: '数量类型',
      propName: 'sumType',
      options: sumTypes,
      width: '100px',
    },
    {
      label: '活动总数',
      propName: 'sumNum',
      precision: 2,
      width: '120px',
    },
    {
      label: '已用数量',
      propName: 'useNum',
      width: '150px',
    },
    {
      label: '活动状态',
      propName: 'status',
      options: actStatus,
      width: '100px',
    },
    {
      label: '预测配置id',
      propName: 'promiseId',
    },
    {
      label: '营销模式',
      propName: 'martekType',
      options: martekTypes,
    },

    {
      label: '活动图片',
      propName: 'actImg',
      overflow: true,
      width: '150px',
    },
    // {
    //   label: '分享标题',
    //   propName: 'shareTitle',
    //   width: '100px',
    // },
    {
      label: '支付渠道',
      propName: 'vehicleType',
      options: vehicleTypes,
    },
    {
      label: '周期控制',
      propName: 'cycleFlag',
      options: hdCycleFlags,
    },
    {
      label: '日控制次数',
      propName: 'dayLimitCnt',
    },
    {
      label: '活动是否消耗积分',
      propName: 'userPoints',
      options: userPoints,
    },

    {
      label: '活动说明',
      propName: 'memo',
      overflow: true,
      width: '200px',
    },
    {
      label: '审核时间',
      propName: 'auditTime',
      width: '180px',
    },
    {
      label: '审核人',
      propName: 'auditName',
    },
    {
      label: '审核内容',
      propName: 'auditMemo',
    },

    // {
    //   label: "更新人",
    //   propName: "updName",
    // },
    {
      label: '更新时间',
      propName: 'updTime',
      width: '180px',
    },
  ]);
  const searchFiled = refdata.itemsRef([
    {
      label: '发行机构',
      orgSelect: {},
      propName: 'orgCode',
      placeholder: '请选择发行机构',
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
      replaceFields: {
        children: 'children',
        label: 'orgName',
        key: 'id',
        value: 'orgCode',
      },
    },
    {
      inputProps: {},
      label: '活动名称',
      propName: 'actName',
      placeholder: '请填写活动名称',
    },
    {
      inputProps: {},
      label: '活动编号',
      propName: 'actId',
      placeholder: '请填写活动编号',
    },
    {
      selectProps: {},
      label: '活动状态',
      propName: 'status',
      options: actStatus,
      placeholder: '请选择活动状态',
    },
    {
      selectProps: {},
      label: '活动类型',
      propName: 'actType',
      options: actTypes,
      placeholder: '请选择活动类型',
    },
  ]);

  const fieldData = refdata.itemsRef([
    // {
    //   dividerProps: {},
    //   label: '基础信息',
    //   propName: 'divider',
    //   span: 24,
    // },
    {
      label: '运营机构',
      orgSelect: {},
      propName: 'orgCode',
      placeholder: '请选择运营机构',
      rules: [
        {
          required: true,
          message: '请选择运营机构',
        },
      ],
      replaceFields: {
        children: 'children',
        label: 'orgName',
        key: 'id',
        value: 'orgCode',
      },
      span: 8,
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
      span: 8,
      onSelect: getOrgCode,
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
      selectProps: {},
      label: '活动类型',
      propName: 'actType',
      placeholder: '请选择活动类型',
      span: 8,
      rules: [
        {
          required: true,
          message: '请填写活动类型',
        },
      ],
      // onChange: shareInfo,
    },

    {
      inputProps: {},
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
      radioBtn: {},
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
      datePicker: {
        isRange: true,
        showTime: true,
      },
      label: '活动时间范围',
      propName: 'txntimeRange',
      propNames: {
        start: 'startString',
        end: 'expString',
      },
      placeholder: '活动时间范围',
      span: 16,
    },

    {
      radioBtn: {},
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
      onChange: getMerIdOptions,
    },
    {
      selectProps: {},
      label: '商户',
      propName: 'merId',
      placeholder: '请选择商户',
      span: 8,
      rules: [
        {
          required: true,
          message: '请选择商户',
        },
      ],
    },

    // {
    //   dividerProps: {},
    //   label: '限制条件',
    //   propName: 'divider',
    //   span: 24,
    // },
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
      onChange: showSumNum,
    },
    {
      numberProps: {},
      label: '活动总数',
      propName: 'sumNum',
      placeholder: '活动总数',
      span: 8,
      rules: [
        {
          required: true,
          message: '活动总数',
        },
      ],
    },
    {
      selectProps: {},
      label: '活动状态',
      propName: 'status',
      options: actStatus,
      placeholder: '请选择活动状态',
      span: 8,
      rules: [
        {
          required: true,
          message: "请选择活动状态",
        },
      ],
    },

    {
      inputProps: {},
      label: '活动参数',
      propName: 'actParam',
      placeholder: '请填写活动参数',
      span: 24,
    },

    {
      inputProps: {},
      label: '活动说明',
      propName: 'memo',
      placeholder: '请填写活动说明',
      span: 24,
    },

    {
      selectProps: {},
      label: '周期控制',
      propName: 'cycleFlag',
      options: hdCycleFlags,
      placeholder: '请选择周期控制',
      span: 8,
      rules: [
        {
          required: true,
          message: "请选择周期控制",
        },
      ],
    },

    {
      numberProps: {},
      label: '日控制次数',
      propName: 'dayLimitCnt',
      defaultValue: 0,
      rules: [
        {
          required: true,
          message: "请填写日控制次数",
        },
      ],
      span: 8,
    },
    {
      radioBtn: {},
      label: '活动是否消耗积分',
      propName: 'userPoints',
      options: userPoints,
      defaultValue: '0',
      span: 8,
    },
    {
      uploadProps: {
        uploadMethod: uploadImage,
        maxCount: 5,
        // listType: "banner",
        showFileList: false,
        multiple: true,
        // imgWidth: 375,
        // imgHeight: 200,
      },
      label: "活动图片",
      propName: "actImg",
      placeholder: "请上传活动图片",
      rules: [
        {
          required: true,
          message: "请上传活动图片",
        },
      ],
      // span: 8,
    },
    {
      numberProps: {},
      label: '活动次数',
      propName: 'invNum',
      placeholder: '活动次数',
      span: 8,
      visible: false,
    },
    {
      numberProps: {},
      label: '活动数量',
      propName: 'expNum',
      placeholder: '活动数量',
      span: 8,
      visible: false,
    },

  ]);

  const actFormItems = jsonTool.arrayToJson(fieldData.value, 'propName');
  const tableData = ref([] as MktActInfoFace[]);
  let search = ref({} as { [key: string]: any });
  const editForm = ref < null | HTMLFormElement > (null);
  const form = refdata.formOper();
  // const form = ref({} as MktActInfoFormFace);
  const route = useRoute();
  const router = useRouter();
  // let actId = route.query.actId;
  const actPic = ref('');
  const actSharePic = ref('');
  /**
   * 表格数据 start
   */
  async function getTableData () {
    loading.value = true;
    let { pageSize, current } = pageOptions;
    let params = { pageSize, page: current };
    let data = await mktActInfo < MktActInfoFace > (search.value, params);
    tableData.value = data.rows;
    pageOptions.total = data.total;
    loading.value = false;
  }

  function searchChange (searchParams: MktActInfoFace) {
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
   * 表格数据 end
   */

  /**
   * 弹框内部点击事件处理 start
   */
  // 获取活动类型列表
  async function getActTypeList () {
    const ActTypeOptions = await mktActType < MktActTypeFace > ({});
    let ActTypeItem = actFormItems.actType;
    if (ActTypeItem) {
      ActTypeItem.options = ActTypeOptions.rows.map(item => {
        return {
          label: item.actTypeName,
          value: item.actTypeCode,
        };
      });
    }
  }
  //获取营销模式--搜索条件：受理机构号getOrgCode
  const orgCodeData = ref('');
  async function getOrgCode (value: string) {
    orgCodeData.value = value;
    console.log('受理机构号', orgCodeData.value);
    return false;
    // getMartekType 接口还未出来 写死的
    // const MartekTypeOptions = await getMartekType<MartekType> ({ orgCode: value });
    // let MartekTypeItem = actFormItems.martekType;
    // if (MartekTypeItem) {
    //   MartekTypeItem.options = MartekTypeOptions.rows.map(item => {
    //     return {
    //       label: item.actPartnerCode,
    //       value: item.actPartnerCode,
    //     };
    //   });
    // }
  }

  /* 活动展示showFlag:
   *     是 Y：活动别名actShowName为必填
   *     否 N：活动别名actShowName为非必填
   */
  function showOtherName (e: string) {
    let actShowNameItem = actFormItems.actShowName;
    if (actShowNameItem) {
      if (e === 'Y') {
        nextTick(() => {
          actShowNameItem.rules = [
            {
              required: true,
              message: '请填写活动别称',
            },
          ];
        });
      } else {
        nextTick(() => {
          actShowNameItem.rules = [];
        });
      }
    }
  }

  /* 活动类型actType:
   *     invitation：邀请部分可填
   *     其他值：邀请部分信息不可填
   */
  function shareInfo (value: string) {
    // console.log('签到');
    // let shareTitleItem = actFormItems.shareTitle;
    let invNumItem = actFormItems.invNum;
    let expNumItem = actFormItems.expNum;
    let actPicItem = actFormItems.actImg;
    // let actSharePicItem = actFormItems.actSharePic;
    if (value === 'invitation') {
      invNumItem.visible = true;
      expNumItem.visible = true;
      actPicItem.visible = true;
      nextTick(() => {
        invNumItem.rules = [{ required: true, message: '请填写活动次数' }];
        expNumItem.rules = [{ required: true, message: '请填写活动数量' }];
      });
    } else {
      invNumItem.visible = false;
      expNumItem.visible = false;
      actPicItem.visible = false;
      nextTick(() => {
        invNumItem.rules = [];
        expNumItem.rules = [];
      });
    }
  }

  /* 数量类型actType:
   *     不限 -1：活动总数sumNum 默认值为-1 为不可填
   *     其他值：活动总数sumNum 为输入数值
   *    当sumType == 3 | -1 sumNum填 -1
   */
  function showSumNum (value: string) {
    // console.log('数量类型:', value)
    let sumNumItem = actFormItems.sumNum;
    if (sumNumItem) {
      if (value == '-1' || value == '3') {
        sumNumItem.disabled = true;
        sumNumItem.defaultValue = '-1';
        nextTick(() => {
          sumNumItem.rules = [];
        });
      } else {
        sumNumItem.disabled = false;
        nextTick(() => {
          sumNumItem.rules = [
            {
              required: true,
              message: '请填写活动总数',
            },
          ];
        });
      }
    }
  }

  /* 商户控制类型merFlag:
   *     商户组 1：活动商户merId就显示 ：商户组下拉
   *     商户号 2：活动商户merId就显示 ：商户号下拉
   *     不限 -1：  活动商户merId就不能填，值为-1
   */
  async function getMerIdOptions (value: string, merId?: string) {
    console.log('商户号：', value);
    // return false;
    let mchPayItem = actFormItems.merId;
    if (mchPayItem) {
      mchPayItem.disabled = false;
      mchPayItem.defaultValue = '';
      mchPayItem.options = [];
    }
    if (value == '1') {
      //商户组
      // const mchGroupOptions = await getMchGroupList<MchGroupDataFace>({ orgCode: orgCodeData.value }, { page: 1, pageSize: 99 });
      // console.log("mchGroupOptions", mchGroupOptions)
      // if (mchPayItem) {
      //   mchPayItem.options = mchGroupOptions.rows.map(item => {
      //     return {
      //       label: item.groupName,
      //       value: item.merGroupId,
      //     };
      //   });
      // }
      // if (merId) {
      //   mchPayItem.defaultValue = merId;
      // }
    } else if (value == '2') {
      //商户号
      const mchPayOptions = await mchPayList < MchPayDataFace > ({ orgCode: orgCodeData.value }, { page: 1, pageSize: 99 });
      // console.log('mchPayOptions', mchPayOptions);
      if (mchPayItem) {
        mchPayItem.options = mchPayOptions.rows.map(item => {
          return {
            label: item.merName,
            value: item.merNo,
          };
        });
      }
      if (merId) {
        mchPayItem.defaultValue = merId;
      }
    } else {
      if (mchPayItem) {
        mchPayItem.disabled = true;
        mchPayItem.defaultValue = '-1';
      }
    }
  }
  /**
   * 弹框内部点击事件处理 end
   */

  /**
   * 浮窗提交和取消操作
   * start
   */
  function onFormListChange (queryParams: MktActInfoFace) {
    if (!queryParams) {
      return;
    }
    console.log('params', queryParams);
    // return false;
    if (queryParams.invNum && queryParams.expNum) {
      let cycle = {
        invNum: queryParams.invNum,
        expNum: queryParams.expNum,
      };
      queryParams.actParam = JSON.stringify(cycle);
    }
    let params = Object.assign(queryParams, form.value);

    if (form.value.operType) {
      params.status = 'O';
      params.useNum = 0
      params.cycleFlag = 'N';
      addMktAct(params).then((res: any) => {
        message.success('新增成功');
        setTimeout(() => {
          router.push({
            path: '/mkt-act-detail',
            query: {
              actId: res,
              visible: 1,
            },
          });
        }, 1000);
      });
    } else {
      console.log('修改');
      editMktAct(params.actId, params).then(res => {
        message.success('修改成功');
        setTimeout(() => {
          router.push({
            path: '/mkt-act-detail',
            query: {
              actId: actId,
              visible: 1,
            },
          });
        }, 1000);
      });
    }
  }

  function handleOk (e: HTMLElement) {
    //启动from表单里的提交editFormChange回调处理方法
    if (editForm.value) {
      editForm.value.submitForm(onFormListChange);
    }
  }

  function handleCancel () {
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
  function add () {
    fieldData.value.forEach(item => {
      if (item.propName == 'orgCode') {
        item.disabled = false;
      }
    });
    if (editForm.value) {
      editForm.value.resetForm();
    }
    form.value.operType = true;
    dlgVisible.value = true;
  }

  //修改
  function edit (row: MktActInfoFace) {
    fieldData.value.forEach(item => {
      if (item.propName == 'orgCode') {
        item.disabled = true;
      }
    });
    let { actId, orgCode, acqOrgCode, actImg, actName, actParam, actShowName, actType, auditMemo, martekType, memo, merFlag, merId, multiFlag, priority, promiseId, showFlag, status, subFlag, sumNum, sumType, useNum, vehicleType, start, exp } = row;
    form.value.operType = false;
    dlgVisible.value = true;
    let invNum = 0;
    let expNum = 0;
    if (actParam) {
      let actParamInfo = JSON.parse(actParam);
      invNum = parseInt(actParamInfo.invNum);
      expNum = parseInt(actParamInfo.expNum);
    }
    // 时间格式转换
    let txntimeRange = [start, exp];
    // 活动商户的下拉
    orgCodeData.value = orgCode;
    getMerIdOptions(merFlag, merId);
    //当活动类型为邀请时，邀请信息部分解封
    shareInfo(actType);
    nextTick(() => {
      if (editForm.value) {
        editForm.value.setFormVal({
          actId,
          orgCode,
          acqOrgCode,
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
          priority,
          promiseId,
          showFlag,
          status,
          subFlag,
          sumNum,
          sumType,
          useNum,
          vehicleType,
          start,
          exp,
          actPic,
          actSharePic,
          txntimeRange,
        });
      }
    });
  }

  // 删除操作
  // function del(row: MktActInfoFace) {
  //   let id = row.id
  //   console.log("row", row.id);
  //   Modal.confirm({
  //     title: () => '确定删除操作？',
  //     onOk() {
  //       deleteMchFee(id).then(() => {
  //         message.success('删除成功');
  //         setTimeout(() => {
  //           getTableData()
  //         }, 1000)
  //       })
  //     },
  //     onCancel() {
  //     },
  //     class: 'test',
  //   });
  // }

  onMounted(() => {
    getActTypeList()
  })
</script>

<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange" ref="searchForm">
      <cu-button name="mktActInfo:add" type="primary" @click="add"> 新 增 </cu-button>
    </cu-action>
    <cu-table :columns="tableCols" actionWidth="120px" :dataList="tableData" :pagination="pageOptions"
      :loading="loading" :defaultExpandAll="true" @pagechange="getTableData">
      <template #action="{ scope }">
        <button-grp>
          <cu-button @click="edit(scope)" size="small" shape="round" name="mktActInfo:edit" iconName="edit"
            color="blue"> </cu-button>
        </button-grp>
      </template>
    </cu-table>
    <cu-dialog :title="form.operType ? '新增' : '修改'" :visible="dlgVisible" @ok="handleOk" @cancel="handleCancel"
      width="1000px">
      <cu-form :form-items="fieldData" ref="editForm" :span="24" labelWidth="150px" btnHidden>
      </cu-form>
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
  /* .action-btn {
    margin-right: 10px;

    &:last-child {
      margin-right: 0px;
    }
  } */
</style>