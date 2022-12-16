import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function posInfoList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"tPosInfo/query",
			method: "post",
			data,
            params,
		}
	)
}

export function addPosInfo(data: object) {
	return request(
		{
			url: "tPosInfo/",
			method: "post",
			data,
		}
	)
}

export function editPosInfo(id: string, data: object) {
	return request(
		{
			url: "tPosInfo/" + id,
			method: "PUT",
			data,
		}
	)
}

export function delPosInfo(id: string) {
	return request(
		{
			url: "tPosInfo/" + id,
			method: "DELETE",
		}
	)
}