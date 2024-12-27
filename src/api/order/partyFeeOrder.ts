import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

export function orderPartyList<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "orderParty/query",
      method: "post",
      data,
      params,
    }
  )
}

export function addOrderParty(data: object) {
  return request(
    {
      url: "orderParty/add",
      method: "post",
      data,
    }
  )
}

export function addBatchOrder(data: object) {
  return request(
    {
      url: "orderParty/addBatch",
      method: "post",
      data,
    }
  )
}

export function editOrderParty(data: object) {
  return request(
    {
      url: "orderParty/edit",
      method: "post",
      data,
    }
  )
}

export function delOrderParty(id: string) {
  return request(
    {
      url: "orderParty/" + id,
      method: "DELETE",
    }
  )
}

export function feetypeList<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "feeType/query",
      method: "post",
      data,
      params,
    }
  )
}

export function queryPartyByOrg(params: object) {
  return request({
    url: "/feeType/queryPartyByOrg",
    method: 'get',
    params
  });
}

// 批量导入/新增
export function upload(data: FormData, params?: any, url = '/orderParty/batch') {
  return file.upload(data, params, url)
}