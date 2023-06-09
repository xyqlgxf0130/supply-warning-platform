import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function orderList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "productOrder/query",
			method: "post",
			data,
			params,
		}
	)
}

export function orderDetailList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "productOrderDetail/query",
			method: "post",
			data,
			params,
		}
	)
}