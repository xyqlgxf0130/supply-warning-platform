import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function qrcodeUrlList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"tQrcodeUrl/query",
			method: "post",
			data,
            params,
		}
	)
}

export function addQrcodeUrl(data: object) {
	return request(
		{
			url: "tQrcodeUrl",
			method: "post",
			data,
		}
	)
}

export function editQrcodeUrl(id: string, data: object) {
	return request(
		{
			url: "tQrcodeUrl/" + id,
			method: "PUT",
			data,
		}
	)
}

export function delQrcodeUrl(id: string) {
	return request(
		{
			url: "tQrcodeUrl/" + id,
			method: "DELETE",
		}
	)
}