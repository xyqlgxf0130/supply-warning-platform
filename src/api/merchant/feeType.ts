import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getFeeTypeList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"feeType/query",
			method: "post",
			data,
            params,
		}
	)
}

export function getFeeTypeSelect<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"feeType/querySelect",
			method: "post",
			data,
            params,
		}
	)
}

export function addFeeType(data:object) {
	return request(
		{
			url:"feeType",
			method: "post",
			data,
		}
	)
}

export function editFeeType(data:object) {
	return request(
		{
			url:"feeType/1527169992427786241",
			method: "put",
			data,
		}
	)
}

export function deleteFeeType(data:object) {
	return request(
		{
			url:"feeType/1527175140713648130",
			method: "delete",
			data,
		}
	)
}




