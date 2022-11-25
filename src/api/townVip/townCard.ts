import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getListTownBank<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "vipTownBank/query",
			method: "post",
			data,
			params,
		}
	)
}

export function addTownCard(data: object) {
	return request(
		{
			url: "vipTownBank/add",
			method: "post",
			data,
		}
	)
}

export function editTownCard(id: string, data: object) {
	return request(
		{
			url: "vipTownBank/" + id,
			method: "PUT",
			data,
		}
	)
}

export function delTownCard(id: string) {
	return request(
		{
			url: "vipTownBank/" + id,
			method: "DELETE",
		}
	)
}

// 按照id查询
export function queryByIdCard<T>(idCard: string) {
	return request<T>(
		{
			url: "vipTownInfo/queryByIdCard?idCard=" + idCard,
			method: "get",
		}
	)
}

export function queryAll(data: object) {
	return request(
		{
			url: "vipCity/queryAll",
			method: "post",
			data,
		}
	)
}

export function crquery(data: object) {
	return request(
		{
			url: "vipCrInfo/queryAll",
			method: "post",
			data,
		}
	)
}