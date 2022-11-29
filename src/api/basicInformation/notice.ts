import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function sysNoticeList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"sysNotice/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function addNotice(data: object) {
	return request(
		{
			url: "sysNotice/add",
			method: "post",
			data,
		}
	)
}

export function editNotice(id: string, data: object) {
	return request(
		{
			url: "sysNotice/" + id,
			method: "PUT",
			data,
		}
	)
}

export function delNotice(id: string) {
	return request(
		{
			url: "sysNotice/" + id,
			method: "DELETE",
		}
	)
}