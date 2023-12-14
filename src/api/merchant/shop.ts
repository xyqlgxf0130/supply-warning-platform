import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function shopList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "tShop/query",
			method: "post",
			data,
			params,
		}
	)
}

export function addShop(data: object) {
	return request(
		{
			url: "tShop",
			method: "post",
			data,
		}
	)
}

export function editShop(id: string, data: object) {
	return request(
		{
			url: "tShop/" + id,
			method: "PUT",
			data,
		}
	)
}

export function delShop(id: string) {
	return request(
		{
			url: "tShop/" + id,
			method: "DELETE",
		}
	)
}

export function queryShopList() {
	return request(
		{
			url: "tShop/queryShopList",
			method: "get",
		}
	)
}