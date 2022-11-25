<script lang="ts" setup>
import { onMounted, ref, nextTick, reactive } from 'vue'
import { getMktActDetailList, addMktActDetail, editMktActDetail, getMktActList } from "@/api/mktAct/mktAct"//接口
import { DataFace, DetailDataFace, DetailFormFace, DetailParamsFace, InfoFace } from "@/interface/mktAct"
import { message,Modal, } from "@/utils/ui"
// 
import { rightsTypes, calcTypes, actStatus, subFlag, multiFlag, giveTypes, hdCycleFlags, calcParams } from "@/api/cfg"
import { Console } from 'console'
import { useRouter, useRoute } from 'vue-router'
import jsonTool from '@/utils/jsonTool'
import dayjs from "dayjs"
import { refdata } from '@/hooks/refdata'
const loading = ref(false)
const dlgVisible=ref(false)
const fieldData = refdata.columnsRef([
  {
    dividerProps:{},
    propName: 'divider',
    label: '基础信息',
    span: 24
  },
  {
    selectProps:{},
    label: '活动名称',
    propName: 'actId',
    placeholder: '请选择活动名称',
    span: 8,
    rules: [
      {
        required: true,
        message: '请选择活动名称'
      }
    ],
    disabled: true,
    defaultValue: useRoute().query.actId
  },
  {
    selectProps:{},
    label: '权益类型',
    propName: 'rightsType',
    placeholder: '请选择权益类型',
    options: rightsTypes,
    span: 8,
    rules: [
      {
        required: true,
        message: '请选择权益类型'
      }
    ],
    onChange: showSomeInfo
  },
  {
    inputProps: {},
    label: '权益名称',
    propName: 'rightsName',
    placeholder: '请输入权益名称',
    span: 8,
    rules: [
      {
        required: true,
        message: '请输入权益名称'
      }
    ],
  },
  {
    selectProps:{},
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
        message: '请选择权益状态'
      }
    ],
  },
  {
    selectProps:{},
    label: '算法',
    propName: 'calcType',
    placeholder: '请选择类型名称',
    options: calcTypes,
    span: 8,
    rules: [
      {
        required: true,
        message: '请选择类型名称'
      }
    ],
    onChange: showCouponInput
  },
  {
    inputProps: {},
    label: '权益图片',
    propName: 'rightsImg',
    span: 8,
    placeholder: '请输入权益图片',
  },
  {
    numberProps:{},
    label: '起始金额',
    propName: 'startAmt',
    placeholder: '请输入起始金额',
    span: 8,
    rules: [
      {
        required: true,
        message: '请选择起始金额'
      }
    ],
    defaultValue: '0'
  },
  {
    selectProps:{},
    label: '周期控制',
    propName: 'hdCycleFlag',
    placeholder: '请输入最大积分',
    span: 8,
    options: hdCycleFlags,
    rules: [
      {
        required: true,
        message: '请选择最大积分'
      }
    ],
  },
  {
    dividerProps:{},
    propName: 'divider',
    label: '限制条件',
    span: 24
  },
  {
    numberProps:{},
    label: '积分数值',
    span: 8,
    propName: 'point',
    placeholder: '请输入积分数值',
    rules: [
      {
        required: true,
        message: '请选择积分数值'
      }
    ],
    // defaultValue: '0'
  },
  {
    numberProps:{},
    label: '起始积分',
    propName: 'initPoint',
    placeholder: '请输入起始积分',
    span: 8,
    rules: [
      {
        required: true,
        message: '请选择起始积分'
      }
    ],
    // defaultValue: '0'
  },
  {
    numberProps:{},
    label: '增加积分',
    propName: 'stepPoint',
    placeholder: '请输入增加积分',
    span: 8,
    rules: [
      {
        required: true,
        message: '请选择增加积分'
      }
    ],
    // defaultValue: '0'
  },
  {
    numberProps:{},
    label: '最大积分',
    propName: 'maxPoint',
    placeholder: '请输入最大积分',
    span: 8,
    rules: [
      {
        required: true,
        message: '请选择最大积分'
      }
    ],
    // defaultValue: '0'
  },
  {
    numberProps:{},
    label: '折扣',
    propName: 'discount',
    placeholder: '请输入折扣',
    span: 8,
    rules: [
      {
        required: true,
        message: '请选择折扣'
      }
    ],
    min: 0,
    max: 1,
    step: 0.01,
    defaultValue: '1'
  },
  {
    numberProps:{},
    label: '最大优惠金额',
    propName: 'giveMax',
    placeholder: '请输入最大优惠金额',
    span: 8,
    rules: [
      {
        required: true,
        message: '请输入最大优惠金额'
      }
    ],
  },
  {
    numberProps:{},
    label: '金额',
    propName: 'amtValue',
    placeholder: '请输入金额',
    span: 8,
    rules: [
      {
        required: true,
        message: '请输入金额'
      }
    ],
  },

  {
    type: 'datetime',
    label: '开始时间',
    propName: 'startTime',
    placeholder: '请输入开始时间',
    span: 8,
    rules: [
      {
        required: true,
        message: '请填写开始时间'
      }
    ],
  },
  {
    type: 'datetime',
    label: '截止时间',
    propName: 'expTime',
    placeholder: '请输入截止时间',
    span: 8,
    rules: [
      {
        required: true,
        message: '请填写截止时间'
      }
    ],
  },
  {
    selectProps:{},
    label: '券使用范围',
    propName: 'useSubFlag',
    options: subFlag,
    placeholder: '请选择券使用范围',
    defaultValue: 'Y',
    span: 8,
    rules: [
      {
        required: true,
        message: '请填写券使用范围'
      }
    ],
  },
  {
    type: 'radio',
    label: '券使用叠加',
    propName: 'useMultiFlag',
    span: 8,
    options: multiFlag,
    defaultValue: 'Y',
  },
  {
    numberProps:{},
    label: '优先级',
    propName: 'usePriority',
    placeholder: '请填写预测配置id',
    defaultValue: 1,
    span: 8,
    rules: [
      {
        required: true,
        message: '请填写支付渠道'
      }
    ],
  },
  {
    selectProps:{},
    label: '换算条件',
    propName: 'calcParam',
    options: calcParams,
    span: 8,
    placeholder: '请选择换算条件',
    rules: [
      {
        required: true,
        message: '请选择换算条件'
      }
    ],
  },
  {
    numberProps:{},
    label: '有效期时间',
    propName: 'giveDay',
    span: 8,
    placeholder: '请输入赠送有效期时间',
    rules: [
      {
        required: true,
        message: '请填写赠送有效期时间'
      }
    ],
  },
  {
    selectProps:{},
    label: '有效期标识',
    propName: 'giveType',
    options: giveTypes,
    span: 8,
    placeholder: '请选择赠送有效期标识',
    rules: [
      {
        required: true,
        message: '请填写赠送有效期标识'
      }
    ],
  },
  {
    type: 'textarea',
    label: '活动说明',
    propName: 'memo',
    placeholder: '请填写活动说明',
    span: 24
  },
  {
      slot:'actionprev',
      label: '插槽',
      sapn:8,
    },
])
const actFormItems = jsonTool.arrayToJson(fieldData.value, 'propName')
const form = ref({} as DetailFormFace)
const editForm = ref()
// const editForm = ref<null | HTMLFormElement>(null);
const route = useRoute()
const router = useRouter()
let actId = route.query.actId
let Did = route.query.id

/**
 * 获取数据相关
 * start
*/
async function getOptions() {
  //获取活动表
  const options = await getMktActList<DataFace>({}, { page: 1, pageSize: 99, })
  let ActIdItem = actFormItems.actId
  if (ActIdItem) {
    ActIdItem.options = options.rows.map(item => {
      return {
        label: item.actName,
        value: item.actId
      }
    })
    if (!Did) {
      if (ActIdItem.defaultValue) {
        ActIdItem.disabled = true
      } else {
        ActIdItem.disabled = false
      }
    }
  }
}

/**
 * Point相关input的显示控制 
 */
function showPoint(value: boolean) {
  let pointItem = actFormItems.point
  if (value) {
    pointItem.visible = true
    pointItem.rules = [{ required: true, }]
  } else {
    pointItem.visible = false
    pointItem.rules = []
  }
  editForm.value.setItemRule("point", pointItem.rules)
}

/**
 * PointSign相关input的显示控制 
 */
function showPointSign(value: boolean) {
  let initPointItem = actFormItems.initPoint
  let stepPointItem = actFormItems.stepPoint
  let maxPointItem = actFormItems.maxPoint
  if (value) {
    initPointItem.visible = true
    initPointItem.rules = [{ required: true, }]
    stepPointItem.visible = true
    stepPointItem.rules = [{ required: true, }]
    maxPointItem.visible = true
    maxPointItem.rules = [{ required: true, }]
  } else {
    initPointItem.visible = false
    initPointItem.rules = []
    stepPointItem.visible = false
    stepPointItem.rules = []
    maxPointItem.visible = false
    maxPointItem.rules = []
  }
  // editForm.value.setItemRule("initPoint", initPointItem.rules)
  // editForm.value.setItemRule("stepPoint", stepPointItem.rules)
  // editForm.value.setItemRule("maxPoint", maxPointItem.rules)
}

/**
 * Discount和reduce相关input的显示控制
 */
function showDiscount(propName: string, value: boolean) {
  let discountItem = actFormItems.discount
  let giveMaxItem = actFormItems.giveMax
  if (value) {
    switch (propName) {
      case "discount":
        discountItem.visible = true
        discountItem.rules = [{ required: true, message: "请输入折扣" }]
        giveMaxItem.visible = true
        giveMaxItem.rules = []
        break;
      case "reduce":
        discountItem.visible = false
        discountItem.rules = []
        giveMaxItem.visible = true
        giveMaxItem.rules = [{ required: true, message: "请输入最大优惠金额" }]
        break;
    }
  } else {
    discountItem.visible = false
    discountItem.rules = []
    giveMaxItem.visible = false
    giveMaxItem.rules = []
  }
  editForm.value.setItemRule("discount", discountItem.rules)
  editForm.value.setItemRule("giveMax", giveMaxItem.rules)
}

/**
 * coupon相关input的显示控制
 */
function showCoupon(rightName: string, value: boolean, calcType?: string) {
  let discountItem = actFormItems.discount
  let amtValueItem = actFormItems.amtValue
  let startTimeItem = actFormItems.startTime
  let expTimeItem = actFormItems.expTime
  let useSubFlagItem = actFormItems.useSubFlag
  let useMultiFlagItem = actFormItems.useMultiFlag
  let usePriorityItem = actFormItems.usePriority
  let calcParamItem = actFormItems.calcParam
  let giveDayItem = actFormItems.giveDay
  let giveTypeItem = actFormItems.giveType
  if (value) {
    useSubFlagItem.visible = true
    useSubFlagItem.rules = [{ required: true }]
    useMultiFlagItem.visible = true
    useMultiFlagItem.rules = [{ required: true }]
    usePriorityItem.visible = true
    usePriorityItem.rules = [{ required: true }]
    if (rightName == "gift" || calcType == "fixValue" || calcType == "discount") {
      if (calcType == "discount") {
        discountItem.visible = true
        discountItem.rules = [{ required: true }]
      } else {
        amtValueItem.visible = true
        amtValueItem.rules = [{ required: true }]
      }
      startTimeItem.visible = true
      startTimeItem.rules = [{ required: true }]
      expTimeItem.visible = true
      expTimeItem.rules = [{ required: true }]
    } else if (rightName == "coupon" && calcType == "stairAmt") {
      calcParamItem.visible = true
      calcParamItem.rules = [{ required: true }]
      giveDayItem.visible = true
      giveDayItem.rules = [{ required: true }]
      giveTypeItem.visible = true
      giveTypeItem.rules = [{ required: true }]
    }
  } else {
    if (rightName == "all") {
      amtValueItem.visible = false
      amtValueItem.rules = []
      startTimeItem.visible = false
      startTimeItem.rules = []
      expTimeItem.visible = false
      expTimeItem.rules = []
      useSubFlagItem.visible = false
      useSubFlagItem.rules = []
      useMultiFlagItem.visible = false
      useMultiFlagItem.rules = []
      usePriorityItem.visible = false
      usePriorityItem.rules = []
      calcParamItem.visible = false
      calcParamItem.rules = []
      giveDayItem.visible = false
      giveDayItem.rules = []
      giveTypeItem.visible = false
      giveTypeItem.rules = []
    }
  }
  // editForm.value.setItemRule("discount", discountItem.rules)
  // editForm.value.setItemRule("amtValue", amtValueItem.rules)
  // editForm.value.setItemRule("startTime", startTimeItem.rules)
  // editForm.value.setItemRule("expTime", expTimeItem.rules)
  // editForm.value.setItemRule("useSubFlag", useSubFlagItem.rules)
  // editForm.value.setItemRule("useMultiFlag", useMultiFlagItem.rules)
  // editForm.value.setItemRule("usePriority", usePriorityItem.rules)
  // editForm.value.setItemRule("calcParam", calcParamItem.rules)
  // editForm.value.setItemRule("giveDay", giveDayItem.rules)
  // editForm.value.setItemRule("giveType", giveTypeItem.rules)
}



/**
 * 几种rightsType的input显示总体控制
 */
const rightsType = ref('')
function showSomeInfo(value: string) {
  // console.log("value", value);
  rightsType.value = value
  switch (value) {
    case "point":
      showPoint(true)
      showPointSign(false)
      showDiscount("discount", false)
      showCoupon("all", false)
      break;
    case "pointSign":
      showPoint(false)
      showPointSign(true)
      showDiscount("discount", false)
      showCoupon("all", false)
      break;
    case "discount":
      showPoint(false)
      showPointSign(false)
      showDiscount("discount", true)
      showCoupon("all", false)
      break;
    case "reduce":
      showPoint(false)
      showPointSign(false)
      showDiscount("reduce", true)
      showCoupon("all", false)
      break;
    case "gift":
      showPoint(false)
      showPointSign(false)
      showDiscount("discount", false)
      showCoupon("all", false)
      showCoupon("gift", true)
      break;
    case "coupon":
      showPoint(false)
      showPointSign(false)
      showDiscount("discount", false)
      showCoupon("fixValue", false)
      break;
  }

}

/**
 * 选择算法来控制input显示
 */
function showCouponInput(value?: string) {
  if (rightsType.value == "coupon" && value == "stairAmt") {
    showCoupon("all", false)
    showCoupon("coupon", true, "stairAmt")
  }
  if (rightsType.value == "coupon" && value == "fixValue") {
    showCoupon("all", false)
    showCoupon("coupon", true, "fixValue")
  }
}

/**
 * 修改时内容回填
 */
const actDetailInfo = ref({} as DetailDataFace)
async function getServerData() {
  if (Did) {
    let data = await getMktActDetailList<DetailDataFace>({ id: Did }, { page: 1, pageSize: 99, })
    actDetailInfo.value = data.rows[0]
    //disabled设置
    let ActIdItem = actFormItems.actId
    ActIdItem.disabled = true
    let statusItem = actFormItems.status
    statusItem.disabled = false
    //时间读取
    let startTime = actDetailInfo.value.useStart
    let expTime = actDetailInfo.value.useExp
    let { id, actId, calcCondition, calcType, giveDay, giveType, memo, rightsImg, rightsName, rightsType,
      status, useCondition, useMultiFlag, usePriority, useSubFlag } = actDetailInfo.value
    showSomeInfo(rightsType)
    showCouponInput(calcType)
    // calcCondition json格式转换
    let startAmt = '', point = '', initPoint = '', stepPoint = '', maxPoint = '', hdCycleFlag = '', giveMax = '', discount = '', calcParam = '', amtValue = ''
    if (calcCondition) {
      let actParamInfo = JSON.parse(calcCondition)
      startAmt = actParamInfo.startAmt
      hdCycleFlag = actParamInfo.hdCycleFlag
      switch (rightsType) {
        case "point":
          point = actParamInfo.point
          break;
        case "pointSign":
          initPoint = actParamInfo.initPoint
          stepPoint = actParamInfo.stepPoint
          maxPoint = actParamInfo.maxPoint
          break;
        case "discount":
          giveMax = actParamInfo.giveMax
          discount = actParamInfo.discount
          break;
        case "reduce":
          giveMax = actParamInfo.giveMax
          break;
        case "gift":
          amtValue = actParamInfo.amtValue
          break
        case "coupon":
          if (calcType == "fixValue") {
            amtValue = actParamInfo.amtValue
          }
          if (calcType == "discount") {
            discount = actParamInfo.discount
          }
          if (calcType == "stairAmt") {
            calcParam = actParamInfo.calcParam
          }
          break
      }
    }
    //时间格式转换
    if (startTime) {
      startTime = dayjs(startTime, 'YYYY-MM-DD hh:mm:ss')
    }
    if (expTime) {
      expTime = dayjs(expTime, 'YYYY-MM-DD hh:mm:ss')
    }
    form.value.editType = true
    nextTick(() => {
      if (editForm.value) {
        editForm.value.setFormVal({
          id, actId, startAmt, point, initPoint, stepPoint, maxPoint, giveMax, discount, calcType, giveDay, giveType, memo, rightsImg, rightsName, rightsType,
          status, useCondition, startTime, expTime, useMultiFlag, usePriority, useSubFlag, hdCycleFlag, amtValue
        })
      }
    })
  }

}


/**
 * 添加或者修改提交
 */
function editFormChange(queryParams: DetailParamsFace) {
  // console.log("queryParams", queryParams)
  if (!queryParams) {
    return
  }
  if (queryParams.startTime) {
    queryParams.startTime = queryParams.startTime.format("YYYY-MM-DD hh:mm:ss")
  }
  if (queryParams.expTime) {
    queryParams.expTime = queryParams.expTime.format("YYYY-MM-DD hh:mm:ss")
  }

  let params = Object.assign(queryParams, form.value)
  const { startAmt, hdCycleFlag, rightsType } = params
  let info: InfoFace = {
    startAmt: startAmt ? startAmt : null,
    hdCycleFlag: hdCycleFlag
  }
  switch (rightsType) {
    case "point":
      info["point"] = params.point
      break;
    case "pointSign":
      info["initPoint"] = params.initPoint
      info["stepPoint"] = params.stepPoint
      info["maxPoint"] = params.maxPoint
      break;
    case "discount":
      info["discount"] = params.discount
      info["giveMax"] = params.giveMax
      break;
    case "reduce":
      info["giveMax"] = params.giveMax
      break;
    case "gift":
      info["amtValue"] = params.amtValue
      params.useCondition = JSON.stringify(params.startAmt)
      break;
    case "coupon":
      if (params.calcType == "fixValue") {
        info["amtValue"] = params.amtValue
      }
      if (params.calcType == "discount") {
        info["discount"] = params.discount
      }
      if (params.calcType == "stairAmt") {
        info["calcParam"] = params.calcParam
      }
      params.useCondition = JSON.stringify(params.startAmt)
      break;
  }
  params.calcCondition = JSON.stringify(info)
  if (form.value.editType) {
    editMktActDetail(params).then(res => {
      dlgVisible.value = false
      message.success('修改成功');
      setTimeout(() => {
        router.push({
          path: '/mkt-act-cycle',
          query: {
            id: params.id,
            actId: params.actId
          }
        })
      }, 1000)
    })
  } else {
    addMktActDetail(params).then((res: any) => {
      dlgVisible.value = false
      message.success('新增成功');
      setTimeout(() => {
        router.push({
          path: '/mkt-act-cycle',
          query: {
            id: res,
            actId: params.actId
          }
        })
      }, 1000)
    })
  }

}
function handleOk(e: HTMLElement) {
  if (editForm.value) {
    editForm.value.submitForm(editFormChange)
  }
}

function goBack() {
  router.push('/mkt-act-detail')
}

function resetForm() {
  if (editForm.value) {
    editForm.value.resetForm();
  }
}
function toNext() {
  router.push({
    path: '/mkt-act-cycle',
    query: {
      actId: actDetailInfo.value.actId,
      id: Did,
    }
  })
}

onMounted(() => {
  getOptions()
  getServerData()
})
</script>


<template>
  <div>
    <el-card :loading="loading" class="card-info">
      <cu-form :form-items='fieldData' ref="editForm" >
         <!-- <template #actionprev>
            <cu-button @click="goBack">返回活动列表</cu-button>
            <cu-button type="primary" @click="handleOk" icon="plus" v-if="Did">修改</cu-button>
            <cu-button type="primary" @click="handleOk" icon="edit" v-else>添加</cu-button>            
            <cu-button  @click="resetForm">重置</cu-button>
            <cu-button  @click="toNext" v-if="Did">下一步</cu-button>
          </template> -->
      </cu-form>     
      <cu-divider></cu-divider>
      <div style="display:flex;justify-content: space-around;" > 
          <button-grp>
              <cu-button size="default" color="blue"  @click="goBack">返回活动列表</cu-button>
          </button-grp>
          <button-grp>
              <cu-button type="primary" @click="handleOk" icon="plus" size="default" v-if="Did">修改</cu-button>
              <cu-button type="primary" @click="handleOk" icon="edit" size="default" v-else>添加</cu-button>            
              <cu-button  @click="resetForm" size="default">重置</cu-button>
          </button-grp>
          <button-grp>          
            <cu-button size="default" color="blue" @click="toNext" v-if="Did">下一步</cu-button>
          </button-grp>
      </div>

      <!-- <cu-form  :data-list="inviteFieldData" ref="invitefrom"  v-if="ifShow">
      </cu-form> -->
      <!-- <div class="button-box">
        <cu-button class="add-submit" type="primary" @click="addAct">添加</cu-button>
        <cu-button class="add-submit">重置</cu-button>
        <cu-button class="add-submit" type="primary">下一步</cu-button>
      </div> -->
    </el-card>
  </div>
</template>



<style lang="less" scoped>
.card-info {
  width: 1000px;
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