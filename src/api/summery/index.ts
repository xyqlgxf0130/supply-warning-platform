import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

export function queryByPosNo<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "statisticsOrder/queryByPosNo",
      method: "post",
      data,
      params,
    }
  )
}

export function queryByPayType<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "statisticsOrder/queryByPayType",
      method: "post",
      data,
      params,
    }
  )
}

export function countByPosTeller<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "statisticsOrder/countByPosTeller",
      method: "post",
      data,
      params,
    }
  )
}

export function countByShiftNo<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "statisticsOrder/countByShiftNo",
      method: "post",
      data,
      params,
    }
  )
}

export function countByPosTellerAndShiftNo<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "statisticsOrder/countByPosTellerAndShiftNo",
      method: "post",
      data,
      params,
    }
  )
}

export function queryByShop<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "statisticsOrder/queryByShop",
      method: "post",
      data,
      params,
    }
  )
}

export function queryByPosTeller<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "statisticsOrder/queryByPosTeller",
      method: "post",
      data,
      params,
    }
  )
}

export function settTransDate<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "statisticsOrder/settTransDate",
      method: "post",
      data,
      params,
    }
  )
}

export function queryByShopAndPosAndStation<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "statisticsOrder/queryByShopAndPosAndStation",
      method: "post",
      data,
      params,
    }
  )
}

export function queryTransSum<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "trans/querySum",
      method: "post",
      data,
      params,
    }
  )
}

export function querySumSett<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "/orderPre/querySumSett",
      method: "post",
      data,
      params,
    }
  )
}

// 获取用户列表
export function getOrgUsers(data: object) {
  return request(
    {
      url: "baseUser/selectUserByOrg",
      method: "POST",
      data,
    }
  )
}

// 排障发票汇总
export function queryInvoiceTransSum<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "invoice/queryInvoiceTransSum",
      method: "post",
      data,
      params,
    }
  )
}

// 导出
export function Download(url: string, params: any, saveFile: string) {
  return file.export(url, params, saveFile)
}

