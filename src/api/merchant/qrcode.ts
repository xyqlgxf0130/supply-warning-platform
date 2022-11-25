import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getQrcodeList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"qrcode/query",
			method: "post",
			data,
      params,
		}
	)
}

export function addQrcode(data:object) {
	return request(
		{
			url:"qrcode/add",
			method: "post",
			data,
		}
	)
}

export function editQrcode(data:object) {
	return request(
		{
			url:"qrcode/2",
			method: "put",
			data,
		}
	)
}

export function deleteQrcode(data:object) {
	return request(
		{
			url:"qrcode/2",
			method: "delete",
			data,
		}
	)
}




