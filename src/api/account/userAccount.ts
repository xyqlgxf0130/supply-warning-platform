import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function userAccountList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"userAccount/query",
			method: "post",
			data,
            params,
		}
	)
}

export function queryVip<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"vipInfo/queryVip",
			method: "post",
			data,
		}
	)
}

export function charge<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"userAccount/charge",
			method: "post",
			data,
		}
	)
}
export function chargeBatch<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"userAccount/charge",
			method: "post",
			data,
		}
	)
}

export function adjust<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"userAccount/adjustAcc",
			method: "post",
			data,
		}
	)
}

