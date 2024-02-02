import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function supplyList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "supplyOrder/query",
			method: "post",
			data,
			params,
		}
	)
}

export function queryProduct<T>(data: object) {
	return request<respFace<T>>(
		{
			url: "supplyOrder/queryProduct",
			method: "post",
			data,
		}
	)
}

export function queryTemp<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "supplyOrder/queryTemp",
			method: "post",
			data,
			params,
		}
	)
}

export function addSupplyorderTemp(data:any) {
	return request(
		{
			url:"supplyOrder/addSupplyOrderTemp",
			method: "post",
			data,
		}
	)
}

export function editSupplyorderTemp(data:any) {
	return request(
		{
			url:"supplyOrder/editSupplyOrderTemp",
			method: "post",
			data,
		}
	)
}



export function deleteSupplyorderTemp(data:any) {
	return request(
		{
			url:"supplyOrder/deleteSupplyOrderTemp",
			method: "post",
			data,
		}
	)
}

export function addSupplyorder(data:any) {
	return request(
		{
			url:"supplyOrder/addSupplyOrder",
			method: "post",
			data,
		}
	)
}