import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function stockList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "productStock/query",
			method: "post",
			data,
			params,
		}
	)
}

export function addStock(data: object) {
	return request(
		{
			url: "productStock",
			method: "POST",
			data,
		}
	)
}

export function editStock(data: object, id?: string) {
	return request(
		{
			url: "productStock/" + id,
			method: "PUT",
			data
		}
	)
}

export function delStock(id?: string) {
	return request(
		{
			url: "productStock/" + id,
			method: "DELETE",
		}
	)
}