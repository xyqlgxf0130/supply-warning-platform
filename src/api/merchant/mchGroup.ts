import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getMchGroupList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"mchGroup/query",
			method: "post",
			data,
            params,
		}
	)
}

export function addMchGroup(data:object) {
	return request(
		{
			url:"mchGroup",
			method: "post",
			data,
		}
	)
}

export function editMchGroup(data:object) {
	return request(
		{
			url:"mchGroup/12312312",
			method: "put",
			data,
		}
	)
}

export function deleteMchGroup(data:object) {
	return request(
		{
			url:"mchGroup/12312312",
			method: "delete",
			data,
		}
	)
}




