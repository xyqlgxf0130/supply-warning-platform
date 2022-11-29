import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function sysTransList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"sysTxnType/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function addType(data: object) {
	return request(
		{
			url: "sysTxnType/add",
			method: "post",
			data,
		}
	)
}

export function editType(id: string, data: object) {
	return request(
		{
			url: "sysTxnType/" + id,
			method: "PUT",
			data,
		}
	)
}

export function delType(id: string) {
	return request(
		{
			url: "sysTxnType/" + id,
			method: "DELETE",
		}
	)
}