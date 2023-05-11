import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

// 答题周期查询 
export function oneClickRescueList<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "",
      method: "post",
      data,
      params,
    }
  )
}