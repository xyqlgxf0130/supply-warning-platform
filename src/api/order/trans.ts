import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function transList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"trans/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function transBillList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"transBill/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function preChargeAudit<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"transBill/preChargeAudit",
			method: "post",
			data,
      		params,
		}
	)
}