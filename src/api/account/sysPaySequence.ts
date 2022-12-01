import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function sysPaySequenceList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"sysPaySequence/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function addPaySequence(data: object) {
	return request(
		{
			url: "sysPaySequence/add",
			method: "post",
			data,
		}
	)
}

export function editPaySequence(id: string, data: object) {
	return request(
		{
			url: "sysPaySequence/" + id,
			method: "PUT",
			data,
		}
	)
}

export function delPaySequence(id: string) {
	return request(
		{
			url: "sysPaySequence/" + id,
			method: "DELETE",
		}
	)
}