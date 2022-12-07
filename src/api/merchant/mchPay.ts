import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function mchPayList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"tMchPay/query",
			method: "post",
			data,
            params,
		}
	)
}

export function addMchPay(data: object) {
	return request(
		{
			url: "tMchPay",
			method: "post",
			data,
		}
	)
}

export function editMchPay(id: string, data: object) {
	return request(
		{
			url: "tMchPay/" + id,
			method: "PUT",
			data,
		}
	)
}

export function delMchPay(id: string) {
	return request(
		{
			url: "tMchPay/" + id,
			method: "DELETE",
		}
	)
}