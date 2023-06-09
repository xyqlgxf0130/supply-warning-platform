import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function cartList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "productCart/query",
			method: "post",
			data,
			params,
		}
	)
}