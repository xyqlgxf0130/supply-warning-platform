import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function mchAppList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"tMchApp/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function addMchApp(data: object) {
	return request(
		{
			url: "tMchApp",
			method: "post",
			data,
		}
	)
}

export function editMchApp(id: string, data: object) {
	return request(
		{
			url: "tMchApp/" + id,
			method: "PUT",
			data,
		}
	)
}

export function delMchApp(id: string) {
	return request(
		{
			url: "tMchApp/" + id,
			method: "DELETE",
		}
	)
}