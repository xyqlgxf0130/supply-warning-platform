import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function typeList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "productType/query",
			method: "post",
			data,
			params,
		}
	)
}

export function addType(data: object) {
	return request(
		{
			url: "productType",
			method: "POST",
			data,
		}
	)
}

export function editType(data: object, id?: string) {
	return request(
		{
			url: "productType/" + id,
			method: "PUT",
			data
		}
	)
}

export function delType(id?: string) {
	return request(
		{
			url: "productType/" + id,
			method: "DELETE",
		}
	)
}
