import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

export function getMktActInfo<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "mktActInfo/query",
      method: "post",
      data,
      params,
    }
  )
}

export function addMktAct<T>(data: object) {
  return request<T>(
    {
      url: "mktActInfo/addMktActInfo",
      method: "post",
      data,
    }
  )
}

export function actPre<T>(data: object) {
  return request<T>(
    {
      url: "mktActInfo/actPre",
      method: "post",
      data,
    }
  )
}

export function editMktAct(id: string, data: object) {
  return request(
    {
      url: `mktActInfo/editMktActInfo`,
      method: "post",
      data,
    }
  )
}




export function delMktAct(id: string) {
  return request(
    {
      url: `mktActInfo/${id}`,
      method: "DELETE",
    }
  )
}

// 立减信息
export function getReduceInfo<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "mktRandomRedu/query",
      method: "post",
      data,
      params,
    }
  )
}

export function addReduce<T>(data: object) {
  return request<T>(
    {
      url: "mktRandomRedu",
      method: "post",
      data,
    }
  )
}

export function editReduce(data: object, id?: string) {
  return request(
    {
      url: `mktRandomRedu/${id}`,
      method: "PUT",
      data,
    }
  )
}

export function delReduce(id?: string) {
  return request(
    {
      url: `mktRandomRedu/${id}`,
      method: "DELETE",
    }
  )
}

// 获取单条活动详细信息
export function getActInfo<T>(data: object) {
  return request<T>(
    {
      url: `mktActInfo/queryAct`,
      method: "post",
      data,
    }
  )
}

// 活动审核
export function auditActInfo<T>(data: object) {
  return request<T>(
    {
      url: `mktActInfo/auditMktActInfo`,
      method: "post",
      data,
    }
  )
}

export function mktActDown<T>(data: object) {
  return request<T>(
    {
      url: `mktActInfo/mktActDown`,
      method: "post",
      data,
    }
  )
}

export function mktOrder<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "mktOrder/query",
      method: "post",
      data,
      params,
    }
  )
}

export function mktActDetail<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "mktActDetail/query",
      method: "post",
      data,
      params,
    }
  )
}

export function addMktActDetail<T>(data: object) {
  return request<T>(
    {
      url: "mktActDetail/addMktActDetail",
      method: "post",
      data,
    }
  )
}

export function editMktActDetail(data: object) {
  return request(
    {
      url: `mktActDetail/editMktActDetail`,
      method: "post",
      data,
    }
  )
}

export function delMktActDetail(id: string) {
  return request(
    {
      url: `mktActDetail/${id}`,
      method: "DELETE",
    }
  )
}

//2023/1/16 新加
//营销模式查询?? 接口没出来暂用
export function getMartekType<T>(data: object) {
  return request<respFace<T>>(
    {
      url: "actOther/query",
      method: "post",
      data
    }
  )
}

// 营销周期
export function getActCycleList<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "MktActCycle/query",
      method: "post",
      data,
      params,
    }
  )
}

export function addMktActCycle<T>(data: object) {
  return request<T>(
    {
      url: "MktActCycle/addMktCycle",
      method: "post",
      data,
    }
  )
}

export function editMktActCycle(id: string, data: object) {
  return request(
    {
      url: `MktActCycle/${id}`,
      method: "PUT",
      data,
    }
  )
}

export function delActCycle(id: string) {
  return request(
    {
      url: `MktActCycle/${id}`,
      method: "DELETE",
    }
  )
}

// 活动类型管理
export function mktActType<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "mktActType/query",
      method: "post",
      data,
      params,
    }
  )
}

export function addActType<T>(data: object) {
  return request<T>(
    {
      url: "mktActType",
      method: "post",
      data,
    }
  )
}

export function editActType(id: string, data: object) {
  return request(
    {
      url: `mktActType/${id}`,
      method: "PUT",
      data,
    }
  )
}

export function delActType(id: string) {
  return request(
    {
      url: `mktActType/${id}`,
      method: "DELETE",
    }
  )
}

// 营销权限管理
export function mktBankInfo<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "mktBankInfo/query",
      method: "post",
      data,
      params,
    }
  )
}

export function addBankInfo<T>(data: object) {
  return request<T>(
    {
      url: "mktBankInfo",
      method: "post",
      data,
    }
  )
}

export function editBankInfo(id: string, data: object) {
  return request(
    {
      url: `mktBankInfo/${id}`,
      method: "PUT",
      data,
    }
  )
}

export function delBankInfo(id: string) {
  return request(
    {
      url: `mktBankInfo/${id}`,
      method: "DELETE",
    }
  )
}

// 营销商户组
export function mktGroupMer<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "mktGroupMer/query",
      method: "post",
      data,
      params,
    }
  )
}

export function addGroupMer<T>(data: object) {
  return request<T>(
    {
      url: "mktGroupMer",
      method: "post",
      data,
    }
  )
}

export function editGroupMer(id: string, data: object) {
  return request(
    {
      url: `mktGroupMer/${id}`,
      method: "PUT",
      data,
    }
  )
}

export function delGroupMer(id: string) {
  return request(
    {
      url: `mktGroupMer/${id}`,
      method: "DELETE",
    }
  )
}

// 营销白名单
export function mktWhiteList<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "mktWhiteList/query",
      method: "post",
      data,
      params,
    }
  )
}

export function addWhiteList<T>(data: object) {
  return request<T>(
    {
      url: "mktWhiteList",
      method: "post",
      data,
    }
  )
}

export function editWhiteList(id: string, data: object) {
  return request(
    {
      url: `mktWhiteList/${id}`,
      method: "PUT",
      data,
    }
  )
}

export function delWhiteList(id: string) {
  return request(
    {
      url: `mktWhiteList/${id}`,
      method: "DELETE",
    }
  )
}

export function whiteListActPay<T>(data: object) {
  return request<T>(
    {
      url: "mktWhiteList/actPay",
      method: "post",
      data,
    }
  )
}


// 第三方活动
export function getOtherInfo<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "mktOtheractCycle/query",
      method: "post",
      data,
      params,
    }
  )
}

export function addOther<T>(data: object) {
  return request<T>(
    {
      url: "mktOtheractCycle",
      method: "post",
      data,
    }
  )
}

export function editOther(data: object, id?: string) {
  return request(
    {
      url: `mktOtheractCycle/${id}`,
      method: "PUT",
      data,
    }
  )
}

export function delOther(id?: string) {
  return request(
    {
      url: `mktOtheractCycle/${id}`,
      method: "DELETE",
    }
  )
}

export function otherActNum<T>(data: object) {
  return request<T>(
    {
      url: "mktOtheractCycle/otherActNum",
      method: "post",
      data,
    }
  )
}

// 预制优惠券
export function otherCouponInfo<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "vipCouponPre/query",
      method: "post",
      data,
      params,
    }
  )
}

// 优惠券
export function couponInfo<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "vipCoupon/query",
      method: "post",
      data,
      params,
    }
  )
}

export function sendWx<T>(data: object) {
  return request<T>(
    {
      url: "vipCoupon/sendWx",
      method: "post",
      data,
    }
  )
}

// baoxian
export function queryBx<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "vipCouponPre/queryBx",
      method: "post",
      data,
      params,
    }
  )
}

// baoxian汇总
export function queryBatch<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "vipCouponPre/queryBatch",
      method: "post",
      data,
      params,
    }
  )
}

export function delCoupon<T>(data: object) {
  return request<T>(
    {
      url: "vipCouponPre/deleteCoupon",
      method: "post",
      data,
    }
  )
}

export function downloadCoupon<T>(data: object) {
  return request<T>(
    {
      url: "vipCouponPre/downloadCoupon",
      method: "post",
      data,
    }
  )
}

export function getUnionCoupon<T>(data: object) {
  return request<T>(
    {
      url: "vipCouponPre/getUnionCoupon",
      method: "post",
      data,
    }
  )
}

export function bxStatusUpdate<T>(data: object) {
  return request<T>(
    {
      url: "vipCouponPre/bxStatusUpdate",
      method: "post",
      data,
    }
  )
}

export function batchBxStatusUpdate<T>(data: object) {
  return request<T>(
    {
      url: "vipCouponPre/batchBxStatusUpdate",
      method: "post",
      data,
    }
  )
}

export function batchBxPayStatusUpdate<T>(data: object) {
  return request<T>(
    {
      url: "vipCouponPre/batchBxPayStatusUpdate",
      method: "post",
      data,
    }
  )
}

export function updateReceipt<T>(data: object) {
  return request<T>(
    {
      url: "vipCouponPre/updateReceipt",
      method: "post",
      data,
    }
  )
}

export function uploadImage(data: FormData, params: any, url = '/file/uploadImage') {
  return file.upload(data, params, url)
}

export function downloadTemp(fileName: any, saveName: string) {
  file.download('/xls/downloadTemp?fileName=' + fileName, saveName)
}

// 导出
export function couponDownload(url: string, params: any, saveFile: string) {
  return file.export(url, params, saveFile)
}

// 保险批量导入/新增
export function uploadBx(data: FormData, params?: any, url = '/vipCouponPre/batchBx') {
  return file.upload(data, params, url)
}

// 保险批量核销
export function uploadHXBx(data: FormData, params?: any, url = '/vipCouponPre/batchBxStatus') {
  return file.upload(data, params, url)
}

// 批量导入/新增
export function upload(data: FormData, params?: any, url = '/vipCouponPre/batch') {
  return file.upload(data, params, url)
}

// 批量导入/新增
export function uploadWhite(data: FormData, params?: any, url = '/mktWhiteList/batch') {
  return file.upload(data, params, url)
}