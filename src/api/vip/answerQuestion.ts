import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

export function answerQuestionList<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "vipInfo/querySumData",
      method: "post",
      data,
      params,
    }
  )
}

// 导出
export function answerDownload(url: string, params: any, saveFile: string) {
  return file.export(url, params, saveFile)
}