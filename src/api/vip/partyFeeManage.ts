import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

export function partyFeeList<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "partyFee/query",
      method: "post",
      data,
      params,
    }
  )
}

export function addPartyFee(data: object) {
  return request(
    {
      url: "partyFee/add",
      method: "post",
      data,
    }
  )
}

export function editPartyFee(data: object) {
  return request(
    {
      url: "partyFee/edit",
      method: "post",
      data,
    }
  )
}

export function delPartyFee(id: string) {
  return request(
    {
      url: "partyFee/" + id,
      method: "DELETE",
    }
  )
}

export function partyOrderStatic(data: object, params: object) {
  return request(
    {
      url: "orderParty/statistics",
      method: "post",
      data,
      params
    }
  )
}

// 批量导入/新增
export function upload(data: FormData, params?: any, url = '/partyFee/batch') {
  return file.upload(data, params, url)
}