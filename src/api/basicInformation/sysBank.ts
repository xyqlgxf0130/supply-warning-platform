import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function sysBankList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"sysBankInfo/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function addBankInfo(data: object) {
	return request(
		{
			url: "sysBankInfo",
			method: "post",
			data,
		}
	)
}

export function editBankInfo(id: string, data: object) {
	return request(
		{
			url: "sysBankInfo/" + id,
			method: "PUT",
			data,
		}
	)
}

export function delBankInfo(id: string) {
	return request(
		{
			url: "sysBankInfo/" + id,
			method: "DELETE",
		}
	)
}