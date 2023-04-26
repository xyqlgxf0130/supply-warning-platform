import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

// 答题周期查询 
export function partyQuestionCycleList<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "partyQuestionCycle/query",
      method: "post",
      data,
      params,
    }
  )
}

// 答题周期新增
export function addPartyQuestionCycle(data: object) {
  return request(
    {
      url: "partyQuestionCycle/add",
      method: "POST",
      data,
    }
  )
}

// 周期查询 
export function cycleList<T>(vipNo: string) {
  return request<T>(
    {
      url: "partyQuestionCycle/list?vipNo=" + vipNo,
      method: "GET",
    }
  )
}

// 答题周期修改  
export function editPartyQuestionCycle(id: string, data: object) {
  return request(
    {
      url: `partyQuestionCycle/update/${id}`,
      method: "PUT",
      data,
    }
  )
}

// 答题周期删除 
export function delPartyQuestionCycle(id: string) {
  return request(
    {
      url: "partyQuestionCycle/" + id,
      method: "DELETE",
    }
  )
}

// 数据汇总 
export function cycleDataSum<T>(data: object) {
  return request<T>(
    {
      url: "partyQuestionAnswer/sumData",
      data,
      method: "POST",
    }
  )
}