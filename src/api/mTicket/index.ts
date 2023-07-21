import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'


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

export function queryAmt(data: object) {
  return request(
    {
      url: "VipMonthCar/queryAmt",
      method: "post",
      data,
    }
  )
}

export function addApplyInfo(data: object) {
  return request(
    {
      url: "VipMonthCar/addApplyInfo",
      method: "post",
      data,
    }
  )
}

// 导出
export function Download(url: string, params: any, saveFile: string) {
  return file.export(url, params, saveFile)
}