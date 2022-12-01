import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function wxAppList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"wxApp/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function addWxApp(data: object) {
	return request(
		{
			url: "wxApp/add",
			method: "post",
			data,
		}
	)
}

export function editWxApp(id: string, data: object) {
	return request(
		{
			url: "wxApp/" + id,
			method: "PUT",
			data,
		}
	)
}

export function delWxApp(id: string) {
	return request(
		{
			url: "wxApp/" + id,
			method: "DELETE",
		}
	)
}