import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getMchAppList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"mchApp/query",
			method: "post",
			data,
            params,
		}
	)
}

export function addMchApp(data:object) {
	return request(
		{
			url:"mchApp",
			method: "post",
			data,
		}
	)
}

export function editMchApp(data:object) {
	return request(
		{
			url:"mchApp/1519875594954448898",
			method: "put",
			data,
		}
	)
}

export function deleteMchApp(data:object) {
	return request(
		{
			url:"mchApp/1519875594954448898",
			method: "delete",
			data,
		}
	)
}




