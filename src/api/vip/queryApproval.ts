import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getQueryApprovalList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"orderChange/queryPayType",
			method: "post",
			data,
            params,
		}
	)
}

export function payTypeChange<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"orderChange/payTypeChange",
			method: "post",
			data,
		}
	)
}