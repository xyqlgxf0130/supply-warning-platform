import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function mktActInfo<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "mktActInfo/query",
      method: "post",
      data,
      params,
    }
  )
}

export function mktOrder<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "mktOrder/query",
      method: "post",
      data,
      params,
    }
  )
}

export function mktActDetail<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "MktActDetail/query",
      method: "post",
      data,
      params,
    }
  )
}

//2023/1/16 新加
//营销活动新增 ?? 接口没出来暂用
export function addMktAct<T>(data: object) {
  return request<T>(
    {
      url: "mktAct/add",
      method: "post",
      data,
    }
  )
}

//营销活动修改?? 接口没出来暂用
export function editMktAct(data: object) {
  return request(
    {
      url: "mktAct/edit",
      method: "post",
      data,
    }
  )
}

//营销模式查询?? 接口没出来暂用
export function getMartekType<T>(data: object) {
  return request<respFace<T>>(
    {
      url: "actOther/query",
      method: "post",
      data
    }
  )
}






// 以下接口未出
//营销活动新增 ?? 接口没出来暂用
export function addMktActDetail<T>(data: object) {
  return request<T>(
    {
      url: "mktAct/add",
      method: "post",
      data,
    }
  )
}

//营销活动修改?? 接口没出来暂用
export function editMktActDetail(data: object) {
  return request(
    {
      url: "mktAct/edit",
      method: "post",
      data,
    }
  )
}






export function getActCycleList<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "MktActDetail/query",
      method: "post",
      data,
      params,
    }
  )
}

export function addMktActCycle(data: object) {
  // return request(
  //   {
  //     // url: "sysAccType",
  //     // method: "post",
  //     // data,
  //   }
  // )
}

export function editMktActCycle(id: string, data: object) {
  // return request(
  //   {
  //     url: "sysAccType/" + id,
  //     method: "PUT",
  //     data,
  //   }
  // )
}

export function delAccType(id: string) {
  // return request(
  //   {
  //     url: "sysAccType/" + id,
  //     method: "DELETE",
  //   }
  // )
}

//营销发券
export function addMktActCoupon<T>(data: object) {
  return request<T>(
    {
      url: "mktAct/batchCoupon",
      method: "post",
      data
    }
  )
}

//优惠券信息
export function getVipCoupon<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "VipCoupon/query",
      method: "post",
      data,
      params,
    }
  )
}

//预发放优惠券
export function getVipCouponPre<T>(data: object, params: object) {
  return request<respFace<T>>(
    {
      url: "VipCouponPre/query",
      method: "post",
      data,
      params,
    }
  )
}