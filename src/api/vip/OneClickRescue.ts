import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

// 答题周期查询 
export function rescueWorkOrderList<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "rescueWorkOrder/query",
      method: "post",
      data,
      params,
      // urlType: true
    }
  )
}


// 党员题库新增
export function addRescueWork(data: object) {
  return request(
    {
      url: "rescueWorkOrder/add",
      method: "POST",
      data,
      // urlType: true
    }
  )
}


// 党员题库修改
export function editRescueWork(id: string) {
  return request(
    {
      url: `rescueWorkOrder/update/${id}`,
      method: "PUT",
      // urlType: true
    }
  )
}

export function delRescueWork(id: string) {
  return request(
    {
      url: "rescueWorkOrder/" + id,
      method: "DELETE",
      // urlType: true
    }
  )
}