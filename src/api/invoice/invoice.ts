import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

export function getInvoiceCompany<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "/invoiceCompany/query",
      method: "post",
      data,
      params,
    }
  )
}

export function addInvoiceCompany<T>(data: object) {
  return request<T>(
    {
      url: "invoiceCompany/",
      method: "post",
      data,
    }
  )
}

export function editInvoiceCompany(id: string, data: object) {
  return request(
    {
      url: `invoiceCompany/${id}`,
      method: "PUT",
      data,
    }
  )
}

export function delInvoiceCompany(id: string) {
  return request(
    {
      url: `invoiceCompany/${id}`,
      method: "DELETE",
    }
  )
}

// 发票抬头
export function getInvoiceHeader<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "/invoice/queryInvoiceHeader",
      method: "post",
      data,
      params,
    }
  )
}


// 开发票
export function invoiceOpen<T>(data: object) {
  return request<T>(
    {
      url: "invoice/open",
      method: "post",
      data,
    }
  )
}

// 开票重试
export function invoiceOpenRetry<T>(data: object) {
  return request<T>(
    {
      url: "invoice/openRetry",
      method: "post",
      data,
    }
  )
}

// 开票查询
export function invoiceQuery<T>(data: object) {
  return request<T>(
    {
      url: "invoice/query",
      method: "post",
      data,
    }
  )
}

// 红冲申请
export function redSave<T>(data: object) {
  return request<T>(
    {
      url: "invoice/redSave",
      method: "post",
      data,
    }
  )
}

// 电票红冲
export function elecRed<T>(data: object) {
  return request<T>(
    {
      url: "invoice/elecRed",
      method: "post",
      data,
    }
  )
}

// 红冲申请查询
export function redSaveQuery<T>(data: object) {
  return request<T>(
    {
      url: "invoice/redSaveQuery",
      method: "post",
      data,
    }
  )
}

// 红冲确认
export function redConfirm<T>(data: object) {
  return request<T>(
    {
      url: "invoice/redConfirm",
      method: "post",
      data,
    }
  )
}

// 红冲取消
export function redCancel<T>(data: object) {
  return request<T>(
    {
      url: "invoice/redCancel",
      method: "post",
      data,
    }
  )
}

// 红冲
export function red<T>(data: object) {
  return request<T>(
    {
      url: "invoice/red",
      method: "post",
      data,
    }
  )
}