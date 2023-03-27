import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

export function partyQuestionList<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "partyQuestionBank/query",
      method: "post",
      data,
      params,
    }
  )
}


// 新增题目
export function addPartyQuestion(data: object) {
  return request(
    {
      url: "vipInfo/addVip",
      method: "POST",
      data,
    }
  )
}

// 党员题库新增
export function addBank(data: object) {
  return request(
    {
      url: "/partyQuestionBank/addBank",
      method: "POST",
      data,
    }
  )
}

// 批量导入/新增
export function upload(data: FormData, params?: any, url = '/partyQuestionBank/batch') {
  return file.upload(data, params, url)
}