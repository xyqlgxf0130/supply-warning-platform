import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function menuFileList<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "sysMenuDocu/query",
      method: "post",
      data,
      params,
    }
  )
}

export function addMenuFile(data: object) {
  return request(
    {
      url: "sysMenuDocu",
      method: "post",
      data,
    }
  )
}

export function editMenuFile(id: string, data: object) {
  return request(
    {
      url: "sysMenuDocu/" + id,
      method: "PUT",
      data,
    }
  )
}

export function delMenuFile(id: string) {
  return request(
    {
      url: "sysMenuDocu/" + id,
      method: "DELETE",
    }
  )
}