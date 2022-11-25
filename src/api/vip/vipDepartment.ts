import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getVipDepartmentList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"vipDepartment/query",
			method: "post",
			data,
            params,
		}
	)
}

export function addVipDepartment(data:object) {
	return request(
		{
			url:"vipDepartment",
			method: "post",
			data,
		}
	)
}

export function editVipDepartment(data:object) {
	return request(
		{
			url:"vipDepartment/1518506185387438081",
			method: "put",
			data,
		}
	)
}




