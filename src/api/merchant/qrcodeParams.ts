import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function qrcodeParamsList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"tBrowserHeader/query",
			method: "post",
			data,
            params,
		}
	)
}

export function addQrcodeParams(data: object) {
	return request(
		{
			url: "tBrowserHeader",
			method: "post",
			data,
		}
	)
}

export function editQrcodeParams(id: string, data: object) {
	return request(
		{
			url: "tBrowserHeader/" + id,
			method: "PUT",
			data,
		}
	)
}

export function delQrcodeParams(id: string) {
	return request(
		{
			url: "tBrowserHeader/" + id,
			method: "DELETE",
		}
	)
}