import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

// 答题周期查询 
export function vipCarTypePriceList<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "vipCarTypePrice/query",
      method: "post",
      data,
      params,
    }
  )
}

export function querySelect<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "tMchPay/query",
      method: "post",
      data,
      params,
    }
  )
}

// 答题周期新增
export function addVipCarTypePrice(data: object) {
  return request(
    {
      url: "vipCarTypePrice/",
      method: "POST",
      data,
    }
  )
}

// 答题周期修改  
export function editVipCarTypePrice(data: object,id?: string) {
  return request(
    {
      url: `vipCarTypePrice/${id}`,
      method: "PUT",
      data,
    }
  )
}

// 答题周期删除 
export function delVipCarTypePrice(id?: string) {
  return request(
    {
      url: "vipCarTypePrice/" + id,
      method: "DELETE",
    }
  )
}
