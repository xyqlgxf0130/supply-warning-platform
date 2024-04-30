import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

export function vipDepartList<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "vipDepart/query",
      method: "post",
      data,
      params,
    }
  )
}

export function departTreeList<T>(params: object) {
  return request<T>(
    {
      url: "vipDepart/departTree",
      method: "GET",
      params,
    }
  )
}

export function vipDepartParent<T>() {
  return request<T>(
    {
      url: "vipDepart/queryParent",
      method: "post",
    }
  )
}


export function addVipDepart(data: object) {
  return request(
    {
      url: "vipDepart/",
      method: "post",
      data,
    }
  )
}

export function editVipDepart(id: string, data: object) {
  return request(
    {
      url: "vipDepart/" + id,
      method: "PUT",
      data,
    }
  )
}

export function delVipDepart(id: string) {
  return request(
    {
      url: "vipDepart/" + id,
      method: "DELETE",
    }
  )
}

// 批量导入/新增
export function upload(data: FormData, params?: any, url = '/vipDepart/batch') {
  return file.upload(data, params, url)
}