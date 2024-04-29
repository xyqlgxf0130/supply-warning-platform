import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

export function getCardSum<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "shopOrderSum/queryCardSum",
      method: "post",
      data,
      params,
    }
  )
}


// 导出
// export function CanteenDownload(url: string, params: any, saveFile: string) {
//   return file.export(url, params, saveFile)
// }

// 获取食堂列表
export function getCanteenList<T>(params:object) {
  return request<T>(
    {
      url: "sysCanteenInfo/all",
      method: "GET",
      params,
      loading:false
    }
  )
}

// 获取钱包列表
export function getBankList<T>(params:object) {
  return request<T>(
    {
      url: "sysIssuBank/all",
      method: "GET",
      params,
      loading:false
    }
  )
}

// 获取门店列表
export function getShopList<T>(params:object) {
  return request<T>(
    {
      url: "tShop/all",
      method: "GET",
      params,
      loading:false
    }
  )
}

// 获取微信权限
export function getWxElem<T>(params:object) {
  return request<T>(
    {
      url: "wxFuncElem/all",
      method: "GET",
      params,
      loading:false
    }
  )
}

// 获取部门列表
// export function getDepartList<T>() {
//   return request<T>(
//     {
//       url: "/vipDepart/queryThirdPartyDepart",
//       method: "POST",
//     }
//   )
// }

//批量删除
// export function delCanteenList<T>(data: object) {
//   return request<T>(
//     {
//       url: "shopOrderSum/deleteSumData",
//       method: "POST",
//       data,
//     }
//   )
// }

// 汇总
// export function gatherCanteen<T>(data: object) {
//   return request<T>(
//     {
//       url: "shopOrderSum/sumData",
//       method: "POST",
//       data,
//     }
//   )
// }


