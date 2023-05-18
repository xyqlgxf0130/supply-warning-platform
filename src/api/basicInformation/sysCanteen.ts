import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function sysCanteenList<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "sysCanteenInfo/query",
      method: "post",
      data,
      params,
    }
  )
}

export function addSysCanteen(data: object) {
  return request(
    {
      url: "sysCanteenInfo/",
      method: "post",
      data,
    }
  )
}

export function editSysCanteen(id: string, data: object) {
  return request(
    {
      url: "sysCanteenInfo/" + id,
      method: "PUT",
      data,
    }
  )
}

export function delSysCanteen(id: string) {
  return request(
    {
      url: "sysCanteenInfo/" + id,
      method: "DELETE",
    }
  )
}

export function khdGoodsTrans(data: object) {
  return request(
    {
      url: "shopOrderSum/khdGoodsTrans",
      method: "post",
      data
    }
  )
}

export function queryGoods<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "shopOrderSum/queryGoods",
      method: "post",
      data,
      params,
    }
  )
}