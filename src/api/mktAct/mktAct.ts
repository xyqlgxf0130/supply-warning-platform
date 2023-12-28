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

export function editReduce(data: object,id?: string) {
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

export function uploadImage(data: FormData, params: any, url = '/file/uploadImage') {
  return file.upload(data, params, url)
}