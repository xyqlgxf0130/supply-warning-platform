import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

// export function answerQuestionList<T>(data: object, params: object) {
//   return request<respFace<T>>(
//     {
//       url: "vipInfo/querySumData",
//       method: "post",
//       data,
//       params,
//     }
//   )
// }

// 答题周期查询 
export function answerQuestionList<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "partyQuestionAnswer/query",
      method: "post",
      data,
      params,
    }
  )
}

// 周期查询 
export function cycleList<T>(vipNo: string) {
  return request<T>(
    {
      url: `partyQuestionAnswer/queryDetial/${vipNo}`,
      method: "post",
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



// 数据汇总 
export function cycleDataSum<T>(data: object) {
  return request<respFace<T>>(
    {
      url: "partyQuestionAnswer/sumData",
      data,
      method: "POST",
    }
  )
}


// 导出
export function answerDownload(url: string, params: any, saveFile: string) {
  return file.export(url, params, saveFile)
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
