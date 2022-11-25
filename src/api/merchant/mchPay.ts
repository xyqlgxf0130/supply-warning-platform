import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getMchPayList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"mchPay/query",
			method: "post",
			data,
            params,
		}
	)
}

export function getMchSelect<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"mchPay/querySelect",
			method: "post",
			data,
            params,
		}
	)
}

export function addMchPay(data:object) {
	return request(
		{
			url:"mchPay",
			method: "post",
			data,
		}
	)
}

export function editMchPay(data:object) {
	return request(
		{
			url:"mchPay/1519975879248924674",
			method: "put",
			data,
		}
	)
}

export function deleteMchPay(data:object) {
	return request(
		{
			url:"mchPay/1519975879248924674",
			method: "delete",
			data,
		}
	)
}




