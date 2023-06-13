import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

export function goodsList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "productInfo/query",
			method: "post",
			data,
			params,
		}
	)
}

export function addGoods(data: object) {
	return request(
		{
			url: "productInfo/add",
			method: "POST",
			data,
		}
	)
}

export function editGoods(data: object, id?: string) {
	return request(
		{
			url: "productInfo/update/" + id,
			method: "PUT",
			data
		}
	)
}

export function delGoods(id?: string) {
	return request(
		{
			url: "productInfo/delete/" + id,
			method: "DELETE",
		}
	)
}

// 按id查询
export function isEmptyStock<T>(id?: string) {
	return request<respFace<T>>(
		{
			url: "productInfo/isEmptyStock/" + id,
			method: "GET",
		}
	)
}

export function uploadImage(data: FormData, params: any, url = '/file/uploadImage') {
	return file.upload(data, params, url)
}
