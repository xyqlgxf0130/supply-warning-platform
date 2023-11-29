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

