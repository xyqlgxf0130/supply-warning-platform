import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function sysMenuList<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "sysMenu/query",
      method: "post",
      data,
      params,
    }
  )
}

// 按id查询
export function getSysMenuInfo<T>(id: string) {
  return request<respFace<T>>(
    {
      url: "sysMenu/" + id,
      method: "GET",
    }
  )
}

export function addSysMenu(data: object) {
  return request(
    {
      url: "sysMenu/",
      method: "post",
      data,
    }
  )
}

export function editSysMenu(id: string, data: object) {
  return request(
    {
      url: "sysMenu/" + id,
      method: "PUT",
      data,
    }
  )
}

export function delSysMenu(id: string) {
  return request(
    {
      url: "sysMenu/" + id,
      method: "DELETE",
    }
  )
}