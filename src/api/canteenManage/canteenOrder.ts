import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

export function getCanteenOrder<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "shopOrderSum/querySum",
      method: "post",
      data,
      params,
    }
  )
}

// 导出
export function CanteenDownload(url: string, params: any, saveFile: string) {
  return file.export(url, params, saveFile)
}

// 获取食堂列表
export function getCanteenList<T>() {
  return request<T>(
    {
      url: "sysCanteenInfo/all",
      method: "GET",
    }
  )
}

