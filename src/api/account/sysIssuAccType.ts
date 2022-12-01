import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function sysIssuAccTypeList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"sysIssuAccType/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function addIssuAccType(data: object) {
	return request(
		{
			url: "sysIssuAccType/add",
			method: "post",
			data,
		}
	)
}

export function editIssuAccType(id: string, data: object) {
	return request(
		{
			url: "sysIssuAccType/" + id,
			method: "PUT",
			data,
		}
	)
}

export function delIssuAccType(id: string) {
	return request(
		{
			url: "sysIssuAccType/" + id,
			method: "DELETE",
		}
	)
}