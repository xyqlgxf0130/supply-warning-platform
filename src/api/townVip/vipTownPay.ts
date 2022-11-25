import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getVipTownPayList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"vipTownPay/query",
			method: "post",
			data,
      params,
		}
	)
}

export function addVipTownPay(data:object) {
	return request(
		{
			url:"vipTownPay/add",
			method: "post",
			data,
		}
	)
}

export function editVipTownPay(id:string,data:object) {
	return request(
		{
			url:"vipTownPay/"+ id,
			method: "put",
			data,
		}
	)
}

// 按照id查询
export function getVipTownPay<T>(id:string) {
	return request<T>(
		{
			url:"vipTownPay/" + id,
			method: "GET",
		}
	)
}

export function delVipTownPay(id:string) {
	return request(
		{
			url:"vipTownPay/" + id,
			method: "DELETE",
		}
	)
}