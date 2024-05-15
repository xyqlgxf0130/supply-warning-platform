import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function baishiCheckList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "baishiCheck/query",
			method: "post",
			data,
			params,
		}
	)
}

export function addBaishiCheck(data: object) {
	return request(
		{
			url: "baishiCheck/add",
			method: "post",
			data,
		}
	)
}

export function editBaishiCheck(data: object) {
	return request(
		{
			url: "baishiCheck/edit",
			method: "post",
			data,
		}
	)
}

export function delBaishiCheck(id: string) {
	return request(
		{
			url: "baishiCheck/" + id,
			method: "DELETE",
		}
	)
}