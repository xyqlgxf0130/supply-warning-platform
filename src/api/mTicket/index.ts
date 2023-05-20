import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function monthCarInfo<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "VipMonthCar/query",
      method: "post",
      data,
      params,
    }
  )
}

export function editCarManage(id: string) {
  return request(
    {
      url: `VipMonthCar/update/${id}`,
      method: "PUT",
      // urlType: true
    }
  )
}