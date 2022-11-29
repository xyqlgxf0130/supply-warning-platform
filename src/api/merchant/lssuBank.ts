import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function sysIssuBankList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"sysIssuBank/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function addBank(data: object) {
	return request(
		{
			url: "sysIssuBank/add",
			method: "post",
			data,
		}
	)
}

export function editBank(id: string, data: object) {
	return request(
		{
			url: "sysIssuBank/" + id,
			method: "PUT",
			data,
		}
	)
}

export function delBank(id: string) {
	return request(
		{
			url: "sysIssuBank/" + id,
			method: "DELETE",
		}
	)
}