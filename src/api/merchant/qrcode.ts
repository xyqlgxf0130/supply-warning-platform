import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function qrcodeList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"tQrcode/query",
			method: "post",
			data,
            params,
		}
	)
}

export function addQrcode(data: object) {
	return request(
		{
			url: "tQrcode/add",
			method: "post",
			data,
		}
	)
}

export function editQrcode(id: string, data: object) {
	return request(
		{
			url: "tQrcode/" + id,
			method: "PUT",
			data,
		}
	)
}

export function delQrcode(id: string) {
	return request(
		{
			url: "tQrcode/" + id,
			method: "DELETE",
		}
	)
}