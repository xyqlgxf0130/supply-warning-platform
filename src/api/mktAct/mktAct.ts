import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function mktActInfo<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "mktActInfo/query",
      method: "post",
      data,
      params,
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

// export function addAccType(data: object) {
//   return request(
//     {
//       url: "sysAccType",
//       method: "post",
//       data,
//     }
//   )
// }

// export function editAccType(id: string, data: object) {
//   return request(
//     {
//       url: "sysAccType/" + id,
//       method: "PUT",
//       data,
//     }
//   )
// }

// export function delAccType(id: string) {
//   return request(
//     {
//       url: "sysAccType/" + id,
//       method: "DELETE",
//     }
//   )
// }