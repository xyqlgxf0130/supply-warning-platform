import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function orderPreList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "orderPre/query",
			method: "post",
			data,
			params,
		}
	)
}

export function addPre<T>(data: object) {
	return request<respFace<T>>(
		{
			url: "orderPre/addPre",
			method: "post",
			data,
		}
	)
}
export function editPre<T>(data: object) {
	return request<respFace<T>>(
		{
			url: "orderPre/editPre",
			method: "post",
			data,
		}
	)
}



