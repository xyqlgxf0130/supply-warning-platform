import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function addressList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "productAddress/query",
			method: "post",
			data,
			params,
		}
	)
}