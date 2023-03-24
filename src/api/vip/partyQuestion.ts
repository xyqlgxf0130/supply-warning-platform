import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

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