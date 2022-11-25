import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getMchTypeList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"mchType/query",
			method: "post",
			data,
            params,
		}
	)
}

export function addMchType(data:object) {
	return request(
		{
			url:"mchType",
			method: "post",
			data,
		}
	)
}

export function editMchType(data:object) {
	return request(
		{
			url:"mchType/1522036414081544193",
			method: "put",
			data,
		}
	)
}

export function deleteMchType(data:object) {
	return request(
		{
			url:"mchType/1522036414081544193",
			method: "delete",
			data,
		}
	)
}




