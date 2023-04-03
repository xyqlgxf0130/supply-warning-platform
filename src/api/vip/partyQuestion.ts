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



// 党员题库新增
export function addPartyQuestion(data: object) {
  return request(
    {
      url: "partyQuestionBank/addBank",
      method: "POST",
      data,
    }
  )
}


// 党员题库修改
export function editPartyQuestion(id: string, data: object) {
  return request(
    {
      url: `partyQuestionBank/update/${id}`,
      method: "PUT",
      data,
    }
  )
}

export function delPartyQuestion(id: string) {
  return request(
    {
      url: "partyQuestionBank/" + id,
      method: "DELETE",
    }
  )
}


// 状态修改
export function editStatus(id: string, status: string) {
  return request(
    {
      url: `partyQuestionBank/updateStatus?status=${status}&id=${id}`,
      method: "GET",
    }
  )
}

// 批量导入/新增
export function upload(data: FormData, params?: any, url = '/partyQuestionBank/batch') {
  return file.upload(data, params, url)
}

// 导出
export function questionDownload(url: string, params: any, saveFile: string) {
  return file.export(url, params, saveFile)
}
