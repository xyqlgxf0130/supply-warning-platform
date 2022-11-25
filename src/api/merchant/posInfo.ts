import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getPosInfoList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"posInfo/query",
			method: "post",
			data,
            params,
		}
	)
}

export function addPosInfo(data:object) {
	return request(
		{
			url:"posInfo/add",
			method: "post",
			data,
		}
	)
}

export function editPosInfo(data:object) {
	return request(
		{
			url:"posInfo/1522094492307152897",
			method: "put",
			data,
		}
	)
}

export function deletePosInfo(data:object) {
	return request(
		{
			url:"posInfo/1522094492307152897",
			method: "delete",
			data,
		}
	)
}




