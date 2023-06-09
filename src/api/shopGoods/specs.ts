import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function specsList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "productSpecs/query",
			method: "post",
			data,
			params,
		}
	)
}

export function addSpecs(data: object) {
	return request(
		{
			url: "productSpecs",
			method: "POST",
			data,
		}
	)
}

export function editSpecs(data: object, id?: string) {
	return request(
		{
			url: "productSpecs/" + id,
			method: "PUT",
			data
		}
	)
}

export function delSpecs(id?: string) {
	return request(
		{
			url: "productSpecs/" + id,
			method: "DELETE",
		}
	)
}
